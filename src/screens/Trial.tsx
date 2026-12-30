import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { MathInput } from '@/components/math/MathInput'
import { MathText } from '@/components/math/MathText'
import { MathSteps } from '@/components/math/MathSteps'
import { loadMathParser } from '@/learning/math/parse'
import {
  gradeTrial, MAX_ATTEMPTS, parseCode, TRIAL_VERSION, trialPlan,
  type TrialRecord, type TrialSurvey, type TrialTaskResult,
} from '@/learning/trial'

const STORE = 'trial-draft'

interface Draft {
  participant: number
  index: number
  results: TrialTaskResult[]
  survey: Partial<TrialSurvey>
  finishedAt?: string
}

function loadDraft(): Draft | null {
  try {
    return JSON.parse(sessionStorage.getItem(STORE) ?? 'null') as Draft | null
  } catch {
    return null
  }
}

/**
 * Volunteer trial of two input ways (see src/learning/trial.ts). Reached by link only. Keeps its
 * draft in this tab (a reload does not lose it) and never touches mastery or sends anything.
 */
export function Trial() {
  const { t } = useTranslation()
  const [draft, setDraft] = useState<Draft | null>(loadDraft)
  const [code, setCode] = useState('')
  const [consent, setConsent] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    void loadMathParser().then(() => setReady(true))
  }, [])
  useEffect(() => {
    if (draft) sessionStorage.setItem(STORE, JSON.stringify(draft))
    else sessionStorage.removeItem(STORE)
  }, [draft])

  const n = parseCode(code)
  if (!draft) {
    return (
      <div>
        <h1>{t('trial.title')}</h1>
        <p>{t('trial.intro')}</p>
        <p>{t('trial.privacy')}</p>
        <p><Link to="/math-help" target="_blank">{t('trial.warmup')}</Link></p>
        <p>
          <label htmlFor="trial-code">{t('trial.code')}</label>
          <input id="trial-code" value={code} onChange={(e) => setCode(e.target.value)} placeholder="P01" autoComplete="off" style={{ width: '8rem' }} />
        </p>
        <p>
          <label><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> {t('trial.consent')}</label>
        </p>
        <button type="button" className="primary" disabled={!n || !consent || !ready}
          onClick={() => setDraft({ participant: n!, index: 0, results: [], survey: {} })}>
          {t('trial.start')}
        </button>
      </div>
    )
  }

  const plan = trialPlan(draft.participant)
  if (draft.index < plan.length) {
    return (
      <TrialTask
        key={draft.index}
        step={plan[draft.index]!}
        number={draft.index + 1}
        total={plan.length}
        newMode={draft.index === 0 || plan[draft.index - 1]!.mode !== plan[draft.index]!.mode}
        onDone={(r) => setDraft({ ...draft, index: draft.index + 1, results: [...draft.results, r] })}
      />
    )
  }
  if (!draft.finishedAt) {
    return <Survey value={draft.survey} onChange={(survey) => setDraft({ ...draft, survey })} onDone={() => setDraft({ ...draft, finishedAt: new Date().toISOString() })} />
  }
  return <Finish draft={draft} onReset={() => { setDraft(null); setCode(''); setConsent(false) }} />
}

function TrialTask({ step, number, total, newMode, onDone }: {
  step: ReturnType<typeof trialPlan>[number]
  number: number
  total: number
  newMode: boolean
  onDone: (r: TrialTaskResult) => void
}) {
  const { t } = useTranslation()
  const [entry, setEntry] = useState<string[]>([''])
  const [result, setResult] = useState<TrialTaskResult>({ taskId: step.task.id, mode: step.mode, unreadable: 0, attempts: [] })
  const [unreadable, setUnreadable] = useState(false)
  const since = useRef(0)
  useEffect(() => {
    since.current = Date.now()
    window.scrollTo?.({ top: 0 })
  }, [])

  const last = result.attempts.at(-1)
  const over = !!last && (last.correct || result.attempts.length >= MAX_ATTEMPTS)
  const changed = !last || JSON.stringify(last.entry) !== JSON.stringify(entry)
  const empty = entry.every((x) => !x.trim())

  function check() {
    const g = gradeTrial(step, entry)
    if (!g) return
    if (g.diagnosis?.kind === 'unparsed') {
      setUnreadable(true)
      setResult({ ...result, unreadable: result.unreadable + 1 })
      return
    }
    setUnreadable(false)
    const seconds = Math.round((Date.now() - since.current) / 1000)
    since.current = Date.now()
    setResult({ ...result, attempts: [...result.attempts, { ...g, entry, seconds }] })
  }

  const d = last?.diagnosis
  return (
    <div>
      <h1>{t('trial.task', { n: number, total })}</h1>
      <p className={newMode ? 'card' : 'muted'}>{t(`trial.mode.${step.mode}`)}</p>
      <div className="card" style={{ marginBottom: '1rem' }} data-trial-task={step.task.id} data-mode={step.mode}>
        <p>{t('trial.solve')}{step.mode === 'answer' && <> <MathText text={`$${step.task.start}$`} /></>}</p>
        {step.mode === 'steps' ? (
          <MathSteps start={step.task.start} lines={entry} onChange={(r) => setEntry(r as string[])} locked={over}
            {...(d && d.step > 0 && !changed ? { badLine: d.step } : {})} />
        ) : (
          <>
            <p className="muted">{t('check.rootsHint')}</p>
            <MathInput label={t('check.mathAnswer')} value={entry[0]!} onChange={(v) => setEntry([v])} disabled={over} />
          </>
        )}
        <p role="status" className={last && !last.correct ? 'warning' : ''} style={{ minHeight: '1.5em' }}>
          {unreadable
            ? t('trial.unreadable')
            : last && (last.correct
              ? '✅ ' + t('check.correct')
              : `${t('trial.wrong')} ${d ? t(`check.${d.step > 0 ? 'diag' : 'diag0'}.${d.kind}`, { step: d.step, value: d.value ?? '' }) : ''} ${over ? '' : t('trial.again')}`)}
        </p>
      </div>
      {over
        ? <button type="button" className="primary" onClick={() => onDone(result)}>{t('trial.next')}</button>
        : <button type="button" className="primary" onClick={check} disabled={empty || !changed}>{t('check.submit')}</button>}
      {!over && <button type="button" style={{ marginLeft: '0.5rem' }} onClick={() => onDone(result)}>{t('trial.skip')}</button>}
    </div>
  )
}

const SCALES = ['easeAnswer', 'easeSteps', 'hintHelped'] as const

function Survey({ value, onChange, onDone }: { value: Partial<TrialSurvey>; onChange: (v: Partial<TrialSurvey>) => void; onDone: () => void }) {
  const { t } = useTranslation()
  const done = SCALES.every((k) => value[k]) && !!value.prefer
  return (
    <div>
      <h1>{t('trial.survey')}</h1>
      <p className="muted">{t('trial.scale')}</p>
      {SCALES.map((k) => (
        <fieldset key={k} className="card" style={{ marginBottom: '1rem' }}>
          <legend>{t(`trial.q.${k}`)}</legend>
          <div className="row">
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n}><input type="radio" name={k} checked={value[k] === n} onChange={() => onChange({ ...value, [k]: n })} /> {n}</label>
            ))}
          </div>
        </fieldset>
      ))}
      <fieldset className="card" style={{ marginBottom: '1rem' }}>
        <legend>{t('trial.q.prefer')}</legend>
        {(['answer', 'steps', 'same'] as const).map((p) => (
          <label key={p} style={{ display: 'block' }}><input type="radio" name="prefer" checked={value.prefer === p} onChange={() => onChange({ ...value, prefer: p })} /> {t(`trial.prefer.${p}`)}</label>
        ))}
      </fieldset>
      <button type="button" className="primary" disabled={!done} onClick={onDone}>{t('trial.finish')}</button>
    </div>
  )
}

function Finish({ draft, onReset }: { draft: Draft; onReset: () => void }) {
  const { t } = useTranslation()
  const [saved, setSaved] = useState(false)
  const record: TrialRecord = {
    kind: 'trial-input-modes',
    version: TRIAL_VERSION,
    participant: draft.participant,
    finishedAt: draft.finishedAt!,
    device: window.matchMedia?.('(pointer: coarse)').matches ? 'touch' : 'mouse',
    tasks: draft.results,
    survey: draft.survey as TrialSurvey,
  }
  const name = `trial-P${String(draft.participant).padStart(2, '0')}.json`
  const text = JSON.stringify(record, null, 1)

  function download() {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
    a.download = name
    a.click()
    URL.revokeObjectURL(a.href)
    setSaved(true)
  }
  /** Phones: hands the text to a messenger the participant picks. */
  async function share() {
    try {
      await navigator.share({ title: name, text })
      setSaved(true)
    } catch {
      /* the participant closed the share sheet */
    }
  }

  return (
    <div>
      <h1>{t('trial.thanks')}</h1>
      <p>{t('trial.handOver')}</p>
      <div className="row">
        <button type="button" className="primary" onClick={download}>{t('trial.download')}</button>
        {typeof navigator.share === 'function' && <button type="button" onClick={() => void share()}>{t('trial.share')}</button>}
      </div>
      <details style={{ margin: '1rem 0' }}>
        <summary>{t('trial.show')}</summary>
        <pre style={{ whiteSpace: 'pre-wrap', fontSize: '0.75rem' }}>{text}</pre>
      </details>
      <button type="button" disabled={!saved} onClick={onReset}>{t('trial.reset')}</button>
    </div>
  )
}
