import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAppStore } from '@/app/store'
import { MathInput } from '@/components/math/MathInput'
import { MathText } from '@/components/math/MathText'
import { FigureExplorer, GraphExplorer } from '@/components/math/GraphExplorer'
import { lessonFor, type LessonStep } from '@/data/lessons'
import { gradeFinal } from '@/learning/math/grade'
import { textMatches } from '@/learning/quickGrader'
import { loadMathParser } from '@/learning/math/parse'

/** Interactive lesson (?topic=ID): a few screens, each with something to do. Works offline, no AI. */
export function Lesson() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const lang = useAppStore((s) => s.profile?.interfaceLanguage) ?? 'ru'
  const lesson = lessonFor(params.get('topic'))
  const [index, setIndex] = useState(0)
  const [solved, setSolved] = useState<ReadonlySet<number>>(new Set())
  useEffect(() => {
    void loadMathParser()
  }, [])

  if (!lesson) return <p className="card">{t('check.noItems')}</p>
  const step = lesson.steps[index]!
  const ok = solved.has(index)
  const last = index === lesson.steps.length - 1
  const go = (i: number) => { setIndex(i); window.scrollTo?.({ top: 0 }) }

  return (
    <div>
      <h1>{lesson.title[lang]}</h1>
      <p className="muted">{t('lesson.step', { n: index + 1, total: lesson.steps.length })}{lesson.page && <> · {t('lesson.page', { page: lesson.page })}</>}</p>
      <section className="card" data-lesson-step={index + 1}>
        <h2 style={{ marginTop: 0 }}>{step.title[lang]}</h2>
        <p><MathText text={step.text[lang]} /></p>
        <StepBody key={index} step={step} lang={lang} ok={ok} onSolved={() => setSolved((s) => new Set(s).add(index))} />
        <p role="status" style={{ minHeight: '3em' }}>{ok && <>✅ <MathText text={step.done[lang]} /></>}</p>
      </section>
      <div className="row" style={{ marginTop: '1rem' }}>
        {index > 0 && <button type="button" onClick={() => go(index - 1)}>{t('lesson.back')}</button>}
        {last
          ? <button type="button" className="primary" disabled={!ok} onClick={() => navigate(`/check?topic=${encodeURIComponent(lesson.topicId)}`)}>{t('lesson.toCheck')}</button>
          : <button type="button" className="primary" disabled={!ok} onClick={() => go(index + 1)}>{t('lesson.next')}</button>}
      </div>
    </div>
  )
}

function StepBody({ step, lang, ok, onSolved }: { step: LessonStep; lang: 'ru' | 'en' | 'ro'; ok: boolean; onSolved: () => void }) {
  const { t } = useTranslation()
  const [picked, setPicked] = useState<number>()
  const [value, setValue] = useState('')
  const [wrong, setWrong] = useState(false)

  if (step.kind === 'graph') return <GraphExplorer task={step.graph} onReached={onSolved} />
  if (step.kind === 'figure') return <FigureExplorer task={step.figure} onReached={onSolved} />
  if (step.kind === 'choice') {
    return (
      <div>
        {step.options.map((o, i) => (
          <label key={i} style={{ display: 'block', margin: '0.4rem 0' }}>
            <input type="radio" name="lesson-choice" checked={picked === i || (ok && picked === undefined && i === step.correct)} disabled={ok}
              onChange={() => { setPicked(i); if (i === step.correct) onSolved() }} /> <MathText text={o[lang]} />
          </label>
        ))}
        {!ok && picked !== undefined && picked !== step.correct && <p className="warning"><MathText text={step.retry[lang]} /></p>}
      </div>
    )
  }
  if (step.kind === 'text') {
    return (
      <div>
        <input type="text" aria-label={t('lesson.answer')} lang="ro" autoCapitalize="none" autoComplete="off" value={value} disabled={ok} style={{ width: '100%', marginBottom: '0.5rem' }}
          onChange={(e) => { setValue(e.target.value); setWrong(false) }} />
        {!ok && <button type="button" disabled={!value.trim()} onClick={() => (textMatches(value, step.accepted, true) ? onSolved() : setWrong(true))}>{t('check.submit')}</button>}
        {!ok && wrong && <p className="warning"><MathText text={step.retry[lang]} /></p>}
      </div>
    )
  }
  return (
    <div>
      <MathInput label={t('check.mathAnswer')} value={value} onChange={(v) => { setValue(v); setWrong(false) }} disabled={ok} />
      {!ok && <button type="button" disabled={!value} onClick={() => (gradeFinal(step.answer, value).score === 1 ? onSolved() : setWrong(true))}>{t('check.submit')}</button>}
      {!ok && wrong && <p className="warning"><MathText text={step.retry[lang]} /></p>}
    </div>
  )
}
