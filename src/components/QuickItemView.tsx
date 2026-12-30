import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import type { QuickItem, QuickResponse, QuickResult } from '@/types'
import { orderShuffle } from '@/learning/quickGrader'
import { MapHotspot } from './MapHotspot'
import { MathInput } from './math/MathInput'
import { MathText } from './math/MathText'
import { GeoFigureView } from './math/GeoFigure'
import { MathReadStatus } from './math/MathReadStatus'

interface Props {
  item: QuickItem
  index: number
  response: QuickResponse
  onChange: (r: QuickResponse) => void
  /** After submission: shows the verdict and the correct answer, inputs locked. */
  result?: QuickResult
  /** The formula reader has loaded: show whether the notation is read while the student types. */
  readable?: boolean
}

/** Renders one quick item of any type and reports the student's response. Keyboard-accessible. */
export function QuickItemView({ item, index, response, onChange, result, readable }: Props) {
  const { t } = useTranslation()
  const locked = result !== undefined
  const name = `q-${item.id}`
  // Math items may carry $…$ LaTeX in the prompt and options.
  const isMath = item.subjectId === 'math'

  // Order items start shuffled (deterministically per item); the response is the
  // arrangement of ORIGINAL indices.
  const initialOrder = useMemo(
    () => (item.type === 'order' ? orderShuffle(item.items.length, item.id) : []),
    [item],
  )
  // Options (mcq/multi) and match answers are shown in a per-item shuffled order: the bank
  // lists the correct option first more often than not. Responses keep ORIGINAL indices.
  const optionOrder = useMemo(() => {
    const n = item.type === 'mcq' || item.type === 'multi' ? item.options.length : item.type === 'match' ? item.right.length : 0
    return n > 0 ? orderShuffle(n, `${item.id}:options`) : []
  }, [item])
  const arrangement = item.type === 'order' ? ((response as number[] | undefined) ?? initialOrder) : []

  function move(pos: number, delta: -1 | 1) {
    const next = [...arrangement]
    const j = pos + delta
    if (j < 0 || j >= next.length) return
    ;[next[pos], next[j]] = [next[j]!, next[pos]!]
    onChange(next)
  }

  return (
    <fieldset className="card" style={{ marginBottom: '1rem' }} disabled={locked} lang={item.lang} data-item-id={item.id}>
      <legend style={{ fontWeight: 600 }}>
        {index + 1}. {isMath ? <MathText text={item.prompt} /> : item.prompt}
      </legend>

      {item.figure && <GeoFigureView figure={item.figure} label={t('check.figure', { n: index + 1 })} />}

      {item.type === 'mcq' &&
        optionOrder.map((i) => ({ o: item.options[i]!, i })).map(({ o, i }) => (
          <label key={i} style={{ display: 'block', margin: '0.3rem 0' }}>
            <input type="radio" name={name} checked={response === i} onChange={() => onChange(i)} /> {isMath ? <MathText text={o} /> : o}
          </label>
        ))}

      {item.type === 'hotspot' && (
        <MapHotspot
          item={item}
          value={typeof response === 'number' ? response : undefined}
          onChange={(i) => onChange(i)}
          revealed={locked}
        />
      )}

      {item.type === 'multi' &&
        optionOrder.map((i) => ({ o: item.options[i]!, i })).map(({ o, i }) => {
          const picked = (response as number[] | undefined) ?? []
          return (
            <label key={i} style={{ display: 'block', margin: '0.3rem 0' }}>
              <input
                type="checkbox"
                checked={picked.includes(i)}
                onChange={(e) => onChange(e.target.checked ? [...picked, i] : picked.filter((x) => x !== i))}
              />{' '}
              {isMath ? <MathText text={o} /> : o}
            </label>
          )
        })}

      {item.type === 'match' &&
        item.left.map((l, i) => {
          const chosen = (response as number[] | undefined) ?? []
          return (
            <div key={i} className="row" style={{ margin: '0.3rem 0', alignItems: 'center' }}>
              <label htmlFor={`${name}-${i}`} style={{ minWidth: '12rem' }}>{l}</label>
              <select
                id={`${name}-${i}`}
                value={chosen[i] ?? ''}
                onChange={(e) => {
                  const next = [...chosen]
                  next[i] = Number(e.target.value)
                  onChange(next)
                }}
                style={{ width: 'auto' }}
              >
                <option value="">—</option>
                {optionOrder.map((j) => (
                  <option key={j} value={j}>{item.right[j]}</option>
                ))}
              </select>
            </div>
          )
        })}

      {item.type === 'order' && (
        <ol>
          {arrangement.map((orig, pos) => (
            <li key={orig} className="row" style={{ alignItems: 'center', margin: '0.25rem 0' }}>
              <span style={{ flex: 1 }}>{item.items[orig]}</span>
              <button type="button" aria-label={t('check.moveUp')} onClick={() => move(pos, -1)} disabled={pos === 0}>↑</button>
              <button type="button" aria-label={t('check.moveDown')} onClick={() => move(pos, 1)} disabled={pos === arrangement.length - 1}>↓</button>
            </li>
          ))}
        </ol>
      )}

      {item.type === 'cloze' && (
        <p style={{ lineHeight: 2.2 }}>
          {item.text.split('___').map((part, i, parts) => {
            const vals = (response as string[] | undefined) ?? []
            return (
              <span key={i}>
                {part}
                {i < parts.length - 1 && (
                  <input
                    aria-label={t('check.blank', { n: i + 1 })}
                    value={vals[i] ?? ''}
                    onChange={(e) => {
                      const next = [...vals]
                      next[i] = e.target.value
                      onChange(next)
                    }}
                    style={{ width: '9rem', display: 'inline-block' }}
                    autoComplete="off"
                    spellCheck={false}
                  />
                )}
              </span>
            )
          })}
        </p>
      )}

      {item.type === 'short' && (
        <input
          aria-label={t('check.answer')}
          value={(response as string | undefined) ?? ''}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
          spellCheck={false}
        />
      )}

      {item.type === 'math' && (
        <>
          {item.answer.kind === 'roots' && <p className="muted" style={{ margin: '0.2rem 0' }}>{t('check.rootsHint')}</p>}
          {item.answer.kind === 'interval' && <p className="muted" style={{ margin: '0.2rem 0' }}>{t('check.intervalHint')}</p>}
          <MathInput
            label={t('check.mathAnswer')}
            value={typeof response === 'string' ? response : ''}
            onChange={(v) => onChange(v)}
            disabled={locked}
          />
        </>
      )}

      {item.type === 'mathSteps' && (
        <MathSteps
          start={item.start}
          lines={Array.isArray(response) ? (response as string[]) : ['']}
          onChange={onChange}
          locked={locked}
          badLine={result?.diagnosis && result.diagnosis.step > 0 ? result.diagnosis.step : undefined}
        />
      )}

      {isMath && readable && !locked && <MathReadStatus item={item} response={response} />}

      {result && (
        <p role="status" className={result.correct ? '' : 'warning'} style={{ marginTop: '0.6rem' }}>
          {result.correct ? '✅ ' + t('check.correct') : result.score > 0 ? '◐ ' + t('check.partial') : '❌ ' + t('check.wrong')}
          {!result.correct && (
            <>
              {' '}· {t('check.expected')}:{' '}
              <strong>{item.type === 'math' || item.type === 'mathSteps' ? <MathText text={`$${result.expected}$`} /> : isMath ? <MathText text={result.expected} /> : result.expected}</strong>
            </>
          )}
          {result.diagnosis && (
            <>
              <br />
              {t(`check.${result.diagnosis.step > 0 ? 'diag' : 'diag0'}.${result.diagnosis.kind}`, { step: result.diagnosis.step, value: result.diagnosis.value ?? '' })}
            </>
          )}
          {' '}· {t('check.page', { page: item.source.page })}
          {item.explanation && <><br />{item.explanation}</>}
        </p>
      )}
    </fieldset>
  )
}

/** Line-by-line solution editor for 'mathSteps' items. */
function MathSteps({ start, lines, onChange, locked, badLine }: {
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
