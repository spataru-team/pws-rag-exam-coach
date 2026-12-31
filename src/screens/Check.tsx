import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import type { InterfaceLanguage, LearningEvent, QuickItem, QuickResponse, QuickResult, Subject, Topic } from '@/types'
import { useAppStore } from '@/app/store'
import { getSubject } from '@/data/subjectRegistry'
import { itemsForSubject, localizeItem } from '@/data/items'
import { buildModuleCheck, buildTopicCheck, scoresByTopic } from '@/learning/check'
import { markSeen, seenItems } from '@/learning/seenItems'
import { hasVariant, withNewNumbers } from '@/learning/variants'
import { gradeQuickItem } from '@/learning/quickGrader'
import { loadMathParser } from '@/learning/math/parse'
import { isUnreadable } from '@/learning/math/read'
import { WEAK_THRESHOLD } from '@/learning/mastery'
import { recordLearningEvent } from '@/services'
import { QuickItemView } from '@/components/QuickItemView'
import { localize } from '@/i18n/localize'
import { newId, nowIso } from '@/app/ids'

/**
 * Draws the items for a topic or module check from the subject's bank (random each call), in the
 * interface language where a translation exists (otherwise in the textbook's language). Items the
 * learner has not answered yet come first; mathematics items seen before get new numbers.
 */
function pickItems(subject: Subject | undefined, topicId: string | null, moduleId: string | null, lang: InterfaceLanguage, profileId: string): Drawn {
  if (!subject) return { items: [], renewed: 0 }
  const seen = seenItems(profileId)
  const bank = itemsForSubject(subject.id)
  let picked: QuickItem[] = []
  if (moduleId) {
    const ids = subject.topicTree.filter((tp) => tp.moduleId === moduleId).map((tp) => tp.id)
    picked = buildModuleCheck(bank, ids, { seen })
  } else if (topicId) picked = buildTopicCheck(bank, topicId, { seen })
  const again = (it: QuickItem) => seen.has(it.id) && hasVariant(it.id)
  return {
    items: picked.map((it) => (again(it) ? withNewNumbers(localizeItem(it, lang)) : localizeItem(it, lang))),
    renewed: picked.filter(again).length,
  }
}

/** `renewed` — how many of the items carry new numbers. */
interface Drawn { items: QuickItem[]; renewed: number }

interface Outcome {
  results: QuickResult[]
  timeSpentSec: number
  /** `counted: false` — an entry of the topic could not be read, so its mastery was left alone. */
  topics: { topic: Topic; score: number; mastered: boolean; counted: boolean }[]
}

/**
 * Topic check (?topic=ID, ≈5 items) or module check (?module=ID, ≈2 items per topic).
 * Graded instantly in the browser, no language model; each topic's mean score becomes one
 * learning event, which updates its mastery.
 */
export function Check() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const profile = useAppStore((s) => s.profile)
  const subject = profile ? getSubject(profile.currentSubjectId) : undefined
  const lang = profile?.interfaceLanguage ?? 'ru'
  const topicId = params.get('topic')
  const moduleId = params.get('module')

  const mod = moduleId ? subject?.modules?.find((m) => m.id === moduleId) : undefined
  const topic = topicId ? subject?.topicTree.find((tp) => tp.id === topicId) : undefined

  const profileId = profile?.localId ?? ''
  const [{ items, renewed }, setDrawn] = useState<Drawn>(() => pickItems(subject, topicId, moduleId, lang, profileId))
  // A repeat starts with empty fields even when an item comes back under the same id.
  const [round, setRound] = useState(0)
  const [responses, setResponses] = useState<Record<string, QuickResponse>>({})
  const [outcome, setOutcome] = useState<Outcome | null>(null)
  const [saving, setSaving] = useState(false)
  // Items whose formula could not be read at the last attempt to submit.
  const [unreadable, setUnreadable] = useState<string[]>([])
  const [parserReady, setParserReady] = useState(false)
  const startRef = useRef(0)
  useEffect(() => {
    startRef.current = Date.now()
  }, [])
  const hasMath = items.some((it) => it.type === 'math' || it.type === 'mathSteps')
  // The LaTeX reader is loaded only for checks that contain math items.
  useEffect(() => {
    if (hasMath) void loadMathParser().then(() => setParserReady(true))
  }, [hasMath])

  if (!profile || !subject) return <p>{t('common.loading')}</p>

  const title = mod
    ? t('check.moduleTitle', { title: localize(mod.title, lang) })
    : topic
      ? t('check.topicTitle', { title: localize(topic.title, lang) })
      : t('check.title')

  /**
   * An entry the app cannot read says nothing about what the student knows. The first attempt to
   * submit stops and shows such entries; if they are sent anyway, the topic's mastery stays as it was.
   */
  async function submit(force = false) {
    if (!profile || !subject) return
    setSaving(true)
    if (hasMath) await loadMathParser()
    const results = items.map((it) => gradeQuickItem(it, responses[it.id]))
    const bad = results.filter(isUnreadable).map((r) => r.itemId)
    if (bad.length > 0 && !force) {
      setUnreadable(bad)
      setSaving(false)
      document.querySelector(`[data-item-id="${bad[0]}"]`)?.scrollIntoView?.({ block: 'center' })
      return
    }
    const skipped = new Set(items.filter((it) => bad.includes(it.id)).map((it) => it.topicId))
    const timeSpentSec = Math.round((Date.now() - startRef.current) / 1000)
    const perTopic = scoresByTopic(items, results)
    const topics: Outcome['topics'] = []
    const topicIds = Object.keys(perTopic)
    for (const id of topicIds) {
      const score = perTopic[id]!
      const tp = subject.topicTree.find((x) => x.id === id)
      if (skipped.has(id)) {
        if (tp) topics.push({ topic: tp, score, mastered: false, counted: false })
        continue
      }
      const event: LearningEvent = {
        id: newId('evt'),
        timestamp: nowIso(),
        subjectId: subject.id,
        topicId: id,
        activityType: 'check',
        exerciseType: moduleId ? 'module-check' : 'topic-check',
        result: score === 1 ? 'correct' : score > 0 ? 'partial' : 'incorrect',
        score,
        timeSpentSec: Math.round(timeSpentSec / topicIds.length),
        retrievedChunkIds: [],
      }
      const mastery = await recordLearningEvent(event)
      if (tp) topics.push({ topic: tp, score, mastered: mastery.masteryScore >= WEAK_THRESHOLD, counted: true })
    }
    markSeen(profileId, items.map((it) => it.id))
    setOutcome({ results, timeSpentSec, topics })
    setSaving(false)
    window.scrollTo?.({ top: 0 })
  }

  function retry() {
    setDrawn(pickItems(subject, topicId, moduleId, lang, profileId))
    setRound((r) => r + 1)
    window.scrollTo?.({ top: 0 })
    setResponses({})
    setUnreadable([])
    setOutcome(null)
    startRef.current = Date.now()
  }

  if (items.length === 0) {
    return (
      <div>
        <h1>{title}</h1>
        <p className="card">{t('check.noItems')}</p>
        <button type="button" onClick={() => navigate('/path')}>{t('check.backToPath')}</button>
      </div>
    )
  }

  const total = outcome ? outcome.results.reduce((s, r) => s + r.score, 0) : 0
  const allMastered = outcome ? outcome.topics.every((x) => x.mastered) : false

  return (
    <div>
      <h1>{title}</h1>
      {!outcome && <p className="muted">{t('check.intro', { count: items.length })}</p>}
      {!outcome && renewed > 0 && <p className="muted">{t('check.newNumbers', { n: renewed, count: items.length })}</p>}
      {!outcome && hasMath && <p><Link to="/math-help" target="_blank">{t('mathHelp.link')}</Link></p>}

      {outcome && (
        <section className="card" style={{ marginBottom: '1rem' }} aria-live="polite">
          <h2 style={{ marginTop: 0 }}>
            {t('check.score', { score: Math.round(total * 10) / 10, max: items.length, pct: Math.round((total / items.length) * 100) })}
          </h2>
          <p className="muted">{t('check.time', { min: Math.floor(outcome.timeSpentSec / 60), sec: outcome.timeSpentSec % 60 })}</p>
          <ul>
            {outcome.topics.map(({ topic: tp, score, mastered, counted }) => (
              <li key={tp.id}>
                {mastered ? '●' : '◐'} {localize(tp.title, lang)} — {Math.round(score * 100)}% ·{' '}
                {!counted ? t('check.notCounted') : mastered ? t('path.status.mastered') : t('check.notYet')}
              </li>
            ))}
          </ul>
          {mod && <p>{allMastered ? '✅ ' + t('check.moduleDone') : t('check.moduleNotYet')}</p>}
          <div className="row">
            <button type="button" className="primary" onClick={() => navigate('/path')}>{t('check.backToPath')}</button>
            <button type="button" onClick={retry}>{t('check.retry')}</button>
          </div>
        </section>
      )}

      {items.map((it, i) => (
        <QuickItemView
          key={`${round}:${it.id}`}
          item={it}
          index={i}
          response={responses[it.id]}
          onChange={(r) => {
            setResponses((prev) => ({ ...prev, [it.id]: r }))
            setUnreadable((prev) => prev.filter((id) => id !== it.id))
          }}
          readable={parserReady}
          {...(outcome ? { result: outcome.results[i]! } : {})}
        />
      ))}

      {!outcome && unreadable.length > 0 && (
        <div role="alert" className="card warning" style={{ marginBottom: '1rem' }}>
          <p style={{ marginTop: 0 }}>
            {t('check.unreadable', { list: unreadable.map((id) => items.findIndex((it) => it.id === id) + 1).join(', ') })}
          </p>
          <button type="button" onClick={() => void submit(true)} disabled={saving}>{t('check.submitAnyway')}</button>
        </div>
      )}
      {!outcome && (
        <button type="button" className="primary" onClick={() => void submit()} disabled={saving}>
          {saving ? t('common.loading') : t('check.submit')}
        </button>
      )}
    </div>
  )
}
