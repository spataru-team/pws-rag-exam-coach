import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { FigureTask, GraphTask } from '@/data/lessons'
import { GeoFigureView } from './GeoFigure'
import { MathText } from './MathText'

const W = 340
const H = 255
const COLORS = ['var(--color-primary)', 'var(--color-warning)', 'var(--color-danger)']
const fmt = (v: number) => (Number.isFinite(v) ? String(Math.round(v * 100) / 100).replace('.', ',').replace('-', '−') : '—')

/** The slider's value; `onReached` is called when it is left at the target. */
function useSlider(task: { start: number; target: number }, onReached: () => void) {
  const [x, setX] = useState(task.start)
  // Counts only when the point is left there, not when it is dragged across.
  const reached = useRef(onReached)
  useEffect(() => {
    reached.current = onReached
  }, [onReached])
  useEffect(() => {
    if (Math.abs(x - task.target) > 1e-9) return
    const timer = setTimeout(() => reached.current(), 500)
    return () => clearTimeout(timer)
  }, [x, task.target])
  return [x, setX] as const
}

function Slider({ task, name, unit = '', min, max, value, onChange }: { task: GraphTask | FigureTask; name: string; unit?: string | undefined; min: number; max: number; value: number; onChange: (v: number) => void }) {
  const { t } = useTranslation()
  return (
    <>
      <input type="range" aria-label={name === 'x' ? t('lesson.slider') : t('lesson.sliderOf', { name })} min={min} max={max} step={task.step ?? 0.5} value={value} style={{ width: '100%' }}
        onChange={(e) => onChange(Number(e.target.value))} />
      <p className="row" style={{ justifyContent: 'center' }} aria-live="polite">
        <strong>{name} = {fmt(value)}{unit}</strong>
        {task.compare.map((c) => <span key={c.latex}><MathText text={`$${c.latex}$`} /> = <strong>{fmt(c.value(value))}{unit}</strong></span>)}
      </p>
    </>
  )
}

/** A drawing that follows the slider. */
export function FigureExplorer({ task, onReached }: { task: FigureTask; onReached: () => void }) {
  const [v, setV] = useSlider(task, onReached)
  const { name, unit, min, max } = task.slider
  return (
    <div>
      <GeoFigureView figure={task.figure(v)} label={`${name} = ${fmt(v)}${unit ?? ''}`} />
      <Slider task={task} name={name} unit={unit} min={min} max={max} value={v} onChange={setV} />
    </div>
  )
}

/** Curves with a slider: for x (a point moves along them) or for a parameter (they change). */
export function GraphExplorer({ task, onReached }: { task: GraphTask; onReached: () => void }) {
  const [x, setX] = useSlider(task, onReached)
  const name = task.slider?.name ?? 'x'
  const [x0, x1] = task.x
  const [y0, y1] = task.y
  const px = (v: number) => ((v - x0) / (x1 - x0)) * W
  const py = (v: number) => H - ((v - y0) / (y1 - y0)) * H
  const inside = (v: number) => Number.isFinite(v) && v >= y0 && v <= y1

  const path = (fn: (x: number, v: number) => number) => {
    let d = ''
    let pen = false
    for (let i = 0; i <= 240; i++) {
      const v = x0 + ((x1 - x0) * i) / 240
      const y = fn(v, x)
      if (!inside(y)) { pen = false; continue }
      d += `${pen ? 'L' : 'M'}${px(v).toFixed(1)} ${py(y).toFixed(1)}`
      pen = true
    }
    return d
  }
  // One unit per grid line, or ten when the range is long (percentages, prices).
  const unit = (a: number, b: number) => (b - a > 30 ? 10 : 1)
  const ticks = (a: number, b: number) => {
    const u = unit(a, b)
    return Array.from({ length: Math.floor(b / u) - Math.ceil(a / u) + 1 }, (_, i) => (Math.ceil(a / u) + i) * u)
  }

  return (
    <div>
      <svg viewBox={`-6 -6 ${W + 12} ${H + 12}`} role="img" aria-label={`${name} = ${fmt(x)}`} style={{ width: '100%', maxWidth: 480, display: 'block', margin: '0 auto' }} fill="none">
        {ticks(x0, x1).map((v) => <line key={`x${v}`} x1={px(v)} x2={px(v)} y1={0} y2={H} stroke="var(--color-border)" strokeWidth={v === 0 ? 0 : 0.6} />)}
        {ticks(y0, y1).map((v) => <line key={`y${v}`} y1={py(v)} y2={py(v)} x1={0} x2={W} stroke="var(--color-border)" strokeWidth={v === 0 ? 0 : 0.6} />)}
        <path d={`M0 ${py(0)}H${W}M${px(0)} 0V${H}`} stroke="var(--color-text-muted)" strokeWidth={1.2} />
        <g fill="var(--color-text-muted)" fontSize={10} textAnchor="middle">
          {ticks(x0, x1).filter((v) => v % (2 * unit(x0, x1)) === 0 && v !== 0).map((v) => <text key={v} x={px(v)} y={py(0) + 12}>{fmt(v)}</text>)}
        </g>
        {task.curves.map((c, i) => <path key={i} d={path(c.fn)} stroke={COLORS[i]} strokeWidth={2.4} {...(c.dashed ? { strokeDasharray: '6 5' } : {})} />)}
        {!task.slider && <line x1={px(x)} x2={px(x)} y1={0} y2={H} stroke="var(--color-text)" strokeWidth={1} strokeDasharray="2 3" />}
        {!task.slider && task.curves.map((c, i) => inside(c.fn(x, x)) && <circle key={i} cx={px(x)} cy={py(c.fn(x, x))} r={5} fill={COLORS[i]} stroke="var(--color-surface)" strokeWidth={1.5} />)}
        {task.dots?.(x).filter(([, y]) => inside(y)).map(([a, y], i) => <circle key={`d${i}`} cx={px(a)} cy={py(y)} r={5} fill="var(--color-text)" stroke="var(--color-surface)" strokeWidth={1.5} />)}
      </svg>
      <p className="row" style={{ justifyContent: 'center', fontSize: '0.9rem' }}>
        {task.curves.map((c, i) => <span key={i}><span aria-hidden="true" style={{ color: COLORS[i] }}>{c.dashed ? '┅' : '━'}</span> <MathText text={`$${c.latex}$`} /></span>)}
      </p>
      <Slider task={task} name={name} min={task.slider?.min ?? x0} max={task.slider?.max ?? x1} value={x} onChange={setX} />
    </div>
  )
}
