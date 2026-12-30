import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { GraphTask } from '@/data/lessons'
import { MathText } from './MathText'

const W = 340
const H = 255
const COLORS = ['var(--color-primary)', 'var(--color-warning)', 'var(--color-danger)']
const fmt = (v: number) => (Number.isFinite(v) ? String(Math.round(v * 100) / 100).replace('.', ',').replace('-', '−') : '—')

/** Curves with a slider for x: the student moves a point until the compared values meet. */
export function GraphExplorer({ task, onReached }: { task: GraphTask; onReached: () => void }) {
  const { t } = useTranslation()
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
  const [x0, x1] = task.x
  const [y0, y1] = task.y
  const px = (v: number) => ((v - x0) / (x1 - x0)) * W
  const py = (v: number) => H - ((v - y0) / (y1 - y0)) * H
  const inside = (v: number) => Number.isFinite(v) && v >= y0 && v <= y1

  const path = (fn: (x: number) => number) => {
    let d = ''
    let pen = false
    for (let i = 0; i <= 240; i++) {
      const v = x0 + ((x1 - x0) * i) / 240
      const y = fn(v)
      if (!inside(y)) { pen = false; continue }
      d += `${pen ? 'L' : 'M'}${px(v).toFixed(1)} ${py(y).toFixed(1)}`
      pen = true
    }
    return d
  }
  const ticks = (a: number, b: number) => Array.from({ length: Math.floor(b) - Math.ceil(a) + 1 }, (_, i) => Math.ceil(a) + i)

  return (
    <div>
      <svg viewBox={`-6 -6 ${W + 12} ${H + 12}`} role="img" aria-label={`x = ${fmt(x)}`} style={{ width: '100%', maxWidth: 480, display: 'block', margin: '0 auto' }} fill="none">
        {ticks(x0, x1).map((v) => <line key={`x${v}`} x1={px(v)} x2={px(v)} y1={0} y2={H} stroke="var(--color-border)" strokeWidth={v === 0 ? 0 : 0.6} />)}
        {ticks(y0, y1).map((v) => <line key={`y${v}`} y1={py(v)} y2={py(v)} x1={0} x2={W} stroke="var(--color-border)" strokeWidth={v === 0 ? 0 : 0.6} />)}
        <path d={`M0 ${py(0)}H${W}M${px(0)} 0V${H}`} stroke="var(--color-text-muted)" strokeWidth={1.2} />
        <g fill="var(--color-text-muted)" fontSize={10} textAnchor="middle">
          {ticks(x0, x1).filter((v) => v % 2 === 0 && v !== 0).map((v) => <text key={v} x={px(v)} y={py(0) + 12}>{fmt(v)}</text>)}
        </g>
        {task.curves.map((c, i) => <path key={i} d={path(c.fn)} stroke={COLORS[i]} strokeWidth={2.4} {...(c.dashed ? { strokeDasharray: '6 5' } : {})} />)}
        <line x1={px(x)} x2={px(x)} y1={0} y2={H} stroke="var(--color-text)" strokeWidth={1} strokeDasharray="2 3" />
        {task.curves.map((c, i) => inside(c.fn(x)) && <circle key={i} cx={px(x)} cy={py(c.fn(x))} r={5} fill={COLORS[i]} stroke="var(--color-surface)" strokeWidth={1.5} />)}
      </svg>
      <p className="row" style={{ justifyContent: 'center', fontSize: '0.9rem' }}>
        {task.curves.map((c, i) => <span key={i}><span aria-hidden="true" style={{ color: COLORS[i] }}>{c.dashed ? '┅' : '━'}</span> <MathText text={`$${c.latex}$`} /></span>)}
      </p>
      <input type="range" aria-label={t('lesson.slider')} min={x0} max={x1} step={0.5} value={x} style={{ width: '100%' }}
        onChange={(e) => setX(Number(e.target.value))} />
      <p className="row" style={{ justifyContent: 'center' }} aria-live="polite">
        <strong>x = {fmt(x)}</strong>
        {task.compare.map((c) => <span key={c.latex}><MathText text={`$${c.latex}$`} /> = <strong>{fmt(c.value(x))}</strong></span>)}
      </p>
    </div>
  )
}
