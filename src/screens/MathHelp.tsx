import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { MathAnswer } from '@/types'
import { MathInput } from '@/components/math/MathInput'
import { MathText } from '@/components/math/MathText'
import { gradeFinal } from '@/learning/math/grade'
import { loadMathParser } from '@/learning/math/parse'

/** What to press: `phone` lists keys of the lyceum keyboard (src/components/math/mathlive.ts). */
const ROWS: { latex: string; type: string; phone: string; tab?: boolean }[] = [
  { latex: '\\frac{1}{8}', type: '1/8', phone: '1  □/□  8' },
  { latex: 'x^2+1', type: 'x^2 → +1', phone: 'x  □²  +  1' },
  { latex: '3\\sqrt{2}', type: '3sqrt2', phone: '3  √□  2' },
  { latex: '\\sqrt[3]{5}', type: 'cbrt5', phone: '³√', tab: true },
  { latex: '\\log_2 3', type: 'log2 → 3', phone: 'log□  2  ▶  3' },
  { latex: '|x|', type: '|x|', phone: '|□|', tab: true },
  { latex: 'x_1=2;\\ x_2=3', type: 'x=2;x=3', phone: 'x = 2 ; x = 3' },
  { latex: 'x=\\pm 3', type: 'x=+-3', phone: 'x = ± 3' },
  { latex: '(-\\infty;1]\\cup(3;+\\infty)', type: '(-oo;1]U(3;+oo)', phone: '( − ∞ ; 1 ] ∪ …' },
  { latex: 'x\\ge 2', type: 'x>=2', phone: 'x ≥ 2' },
  { latex: '\\varnothing', type: 'emptyset', phone: '∅' },
]

const TRY: { latex: string; answer: MathAnswer }[] = [
  { latex: '\\frac{3}{4}', answer: { kind: 'number', value: '\\frac{3}{4}' } },
  { latex: '2\\sqrt{5}', answer: { kind: 'number', value: '2\\sqrt{5}' } },
  { latex: 'x^3-1', answer: { kind: 'expression', value: 'x^3-1' } },
  { latex: '\\log_2 7', answer: { kind: 'number', value: '\\log_2 7' } },
  { latex: 'x_1=-1;\\ x_2=4', answer: { kind: 'roots', values: ['-1', '4'] } },
  { latex: '[2;+\\infty)', answer: { kind: 'interval', value: '[2;+\\infty)' } },
]

/** How to type formulas, with a few fields to practise on. Nothing here is graded or stored. */
export function MathHelp() {
  const { t } = useTranslation()
  const [values, setValues] = useState<string[]>(() => TRY.map(() => ''))
  const [ready, setReady] = useState(false)
  useEffect(() => {
    void loadMathParser().then(() => setReady(true))
  }, [])
  const ok = TRY.map((x, i) => ready && gradeFinal(x.answer, values[i]!).score === 1)

  return (
    <div>
      <h1>{t('mathHelp.title')}</h1>
      <p>{t('mathHelp.intro')}</p>
      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr><th>{t('mathHelp.colWant')}</th><th>{t('mathHelp.colType')}</th><th>{t('mathHelp.colPhone')}</th></tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.latex}>
                <td style={{ padding: '0.4rem 0.6rem 0.4rem 0' }}><MathText text={`$${r.latex}$`} /></td>
                <td style={{ padding: '0.4rem 0.6rem 0.4rem 0' }}><code style={{ whiteSpace: 'nowrap' }}>{r.type}</code></td>
                <td>{r.phone}{r.tab ? ` (${t('mathHelp.tab')})` : ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul>
        <li>{t('mathHelp.move')}</li>
        <li>{t('mathHelp.roots')}</li>
        <li>{t('mathHelp.layout')}</li>
      </ul>

      <h2>{t('mathHelp.tryTitle')}</h2>
      <p className="muted">{t('mathHelp.tryIntro')} {t('mathHelp.done', { n: ok.filter(Boolean).length, max: TRY.length })}</p>
      {TRY.map((x, i) => (
        <div key={x.latex} className="card" style={{ marginBottom: '0.8rem' }} data-try={i}>
          <MathText text={`$${x.latex}$`} />
          <MathInput label={t('mathHelp.field', { n: i + 1 })} value={values[i]!} onChange={(v) => setValues((prev) => prev.map((y, k) => (k === i ? v : y)))} />
          <p className="muted" aria-live="polite" style={{ margin: 0, minHeight: '1.4em' }}>
            {values[i] ? (ok[i] ? '✅ ' + t('mathHelp.ok') : t('mathHelp.notYet')) : ''}
          </p>
        </div>
      ))}
    </div>
  )
}
