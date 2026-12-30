import { useTranslation } from 'react-i18next'
import type { QuickResponse } from '@/types'
import { MathInput } from './MathInput'
import { MathText } from './MathText'

/** Line-by-line solution editor for 'mathSteps' items. */
export function MathSteps({ start, lines, onChange, locked, badLine }: {
  start: string
  lines: string[]
  onChange: (r: QuickResponse) => void
  locked: boolean
  badLine?: number
}) {
  const { t } = useTranslation()
  const set = (i: number, v: string) => onChange(lines.map((x, k) => (k === i ? v : x)))
  const remove = (i: number) => onChange(lines.filter((_, k) => k !== i))
  return (
    <div>
      <p className="muted" style={{ margin: '0.2rem 0' }}>{t('check.stepsHint')}</p>
      <p style={{ margin: '0.3rem 0' }}><MathText text={`$${start}$`} /></p>
      <ol style={{ paddingLeft: '1.4rem' }}>
        {lines.map((line, i) => (
          <li key={i} style={badLine === i + 1 ? { outline: '2px solid #d1242f', borderRadius: 4 } : undefined}>
            <div className="row" style={{ alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <MathInput label={t('check.mathStep', { n: i + 1 })} value={line} onChange={(v) => set(i, v)} disabled={locked} />
              </div>
              {!locked && lines.length > 1 && (
                <button type="button" aria-label={t('check.removeStep')} onClick={() => remove(i)}>×</button>
              )}
            </div>
          </li>
        ))}
      </ol>
      {!locked && lines.length < 12 && (
        <button type="button" onClick={() => onChange([...lines, ''])}>{t('check.addStep')}</button>
      )}
    </div>
  )
}
