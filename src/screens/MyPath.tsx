import { hasLesson } from '@/data/lessons'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { TopicMastery } from '@/types'
import { useAppStore } from '@/app/store'
import { getSubject } from '@/data/subjectRegistry'
import { masteryRepo } from '@/storage'
import { itemsForSubject } from '@/data/items'
import { modulePaperFor } from '@/data/exams'
import { localize } from '@/i18n/localize'
import {
  annotateTrajectory,
  buildTrajectory,
  effectiveGrade,
  normalizeProfileForGrade,
  type PathStatus,
} from '@/learning/trajectory'

const STATUS_ICON: Record<PathStatus, string> = { not_started: '○', in_progress: '◐', mastered: '●' }

/** "My path": the student's grade + track as an ordered list of modules, each with its topics. */
export function MyPath() {
  const { t } = useTranslation()
  const profile = useAppStore((s) => s.profile)
  const navigate = useNavigate()
  const [masteries, setMasteries] = useState<TopicMastery[]>([])
  const subjectId = profile?.currentSubjectId

  useEffect(() => {
    if (!subjectId) return
    let cancelled = false
    void masteryRepo.listBySubject(subjectId).then((m) => {
      if (!cancelled) setMasteries(m)
    })
    return () => {
      cancelled = true
    }
  }, [subjectId])

  if (!profile) return <p>{t('common.loading')}</p>
  const subject = getSubject(profile.currentSubjectId)
  if (!subject) return <p>{t('common.loading')}</p>

  const lang = profile.interfaceLanguage
  const grade = effectiveGrade(profile, subject)
  const track = normalizeProfileForGrade(grade, profile.curriculumProfile)
  // Topics that already have approved quick items can be checked; others only practised.
  const checkable = new Set(itemsForSubject(subject.id).filter((i) => i.status === 'approved').map((i) => i.topicId))
  const { modules, next } = annotateTrajectory(buildTrajectory(subject, { grade, profile: track }), masteries)

  return (
    <div>
      <h1>{t('path.title')}</h1>
      <p className="muted">
        {localize(subject.interfaceTitleByLanguage, lang)} ·{' '}
        {track
          ? t('path.gradeTrack', { grade, track: t(`curriculumProfile.${track}`) })
          : t('path.gradeOnly', { grade })}
      </p>

      {modules.length === 0 && <p className="card">{t('path.empty', { grade })}</p>}
      {modules.length > 0 && next === null && <p className="card">✅ {t('path.allDone')}</p>}
      {modules.length > 0 && <p className="muted">{t('path.moduleCheck')}</p>}

      <ol style={{ listStyle: 'none', padding: 0 }}>
        {modules.map((mod, i) => (
          <li key={mod.module.id} className="card" style={{ marginBottom: '1rem' }}>
            <h2 style={{ marginTop: 0 }}>
              {STATUS_ICON[mod.status]} {i + 1}. {localize(mod.module.title, lang)}
            </h2>
            {!mod.synthetic && mod.topics.some(({ topic }) => checkable.has(topic.id)) && (
              <button
                type="button"
                style={{ float: 'right' }}
                onClick={() => navigate(`/check?module=${encodeURIComponent(mod.module.id)}`)}
                aria-label={`${t('check.checkModule')}: ${localize(mod.module.title, lang)}`}
              >
                {t('check.checkModule')}
              </button>
            )}
            {!mod.synthetic && modulePaperFor(mod.module.id) && (
              <button
                type="button"
                style={{ float: 'right', marginRight: '0.5rem' }}
                onClick={() => navigate(`/exam?paper=${encodeURIComponent(modulePaperFor(mod.module.id)!.id)}`)}
                aria-label={`${t('path.modulePaper')}: ${localize(mod.module.title, lang)}`}
              >
                {t('path.modulePaper')}
              </button>
            )}
            <p className="muted">
              {t('path.progress', { done: mod.masteredCount, total: mod.topics.length })} · {t(`path.status.${mod.status}`)}
              {mod.synthetic && <> · {t('path.synthetic')}</>}
            </p>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {mod.topics.map(({ topic, status }) => {
                const isNext = next?.topicId === topic.id
                return (
                  <li
                    key={topic.id}
                    className="row"
                    style={{ justifyContent: 'space-between', padding: '0.35rem 0', fontWeight: isNext ? 700 : 400 }}
                  >
                    <span>
                      <span aria-hidden="true">{STATUS_ICON[status]}</span> {localize(topic.title, lang)}{' '}
                      <span className="muted">({t(`path.status.${status}`)})</span>
                      {isNext && <strong> — {t('path.next')}</strong>}
                    </span>
                    <span className="row">
                    {hasLesson(topic.id) && (
                      <button type="button" onClick={() => navigate(`/lesson?topic=${encodeURIComponent(topic.id)}`)} aria-label={`${t('lesson.open')}: ${localize(topic.title, lang)}`}>
                        {t('lesson.open')}
                      </button>
                    )}
                    {checkable.has(topic.id) && (
                      <button
                        type="button"
                        onClick={() => navigate(`/check?topic=${encodeURIComponent(topic.id)}`)}
                        aria-label={`${t('check.checkTopic')}: ${localize(topic.title, lang)}`}
                      >
                        {t('check.checkTopic')}
                      </button>
                    )}
                    {status !== 'mastered' && (
                      <button
                        type="button"
                        className={isNext ? 'primary' : ''}
                        onClick={() => navigate(`/practice?topic=${encodeURIComponent(topic.id)}`)}
                        aria-label={`${t('path.practice')}: ${localize(topic.title, lang)}`}
                      >
                        {t('path.practice')}
                      </button>
                    )}
                    </span>
                  </li>
                )
              })}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  )
}
