import type { GeoFigure, XY } from '@/types'
import { dist } from '@/learning/math/geometry'

const W = 300
const H = 210
const PAD = 26

/** Draws a plane-geometry figure to scale as inline SVG (theme colours, works offline). */
export function GeoFigureView({ figure: f, label }: { figure: GeoFigure; label: string }) {
  const hidden = new Set(f.hidden ?? [])
  const circles = f.circles ?? []
  const all: XY[] = [
    ...Object.values(f.points),
    ...circles.flatMap(({ center: [x, y], r }): XY[] => [[x - r, y - r], [x + r, y + r]]),
  ]
  const minX = Math.min(...all.map((p) => p[0]))
  const maxX = Math.max(...all.map((p) => p[0]))
  const minY = Math.min(...all.map((p) => p[1]))
  const maxY = Math.max(...all.map((p) => p[1]))
  const k = Math.min((W - 2 * PAD) / (maxX - minX || 1), (H - 2 * PAD) / (maxY - minY || 1))
  const w = (maxX - minX) * k + 2 * PAD
  const h = (maxY - minY) * k + 2 * PAD
  const S = ([x, y]: XY): XY => [PAD + (x - minX) * k, PAD + (maxY - y) * k]
  const P = (n: string): XY => S(f.points[n]!)
  const visible = Object.keys(f.points).filter((n) => !hidden.has(n))
  const mid: XY = [w / 2, h / 2]

  /** Is the direction `t` from point `n` inside an angle that carries an arc and a label? */
  const marked = (n: string, t: number): boolean =>
    [...(f.angles ?? []).map((a) => a.at), ...(f.asks && 'angle' in f.asks ? [f.asks.angle] : [])].some((at) => {
      if (at[1] !== n) return false
      const v = P(n)
      const [a, b] = [P(at[0]!), P(at[2]!)].map((q) => Math.atan2(q[1] - v[1], q[0] - v[0])) as [number, number]
      const turn = (x: number) => ((x % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI
      const sweep = turn(b - a)
      const off = turn(t - a)
      return sweep > 0 ? off > 0 && off < sweep : off < 0 && off > sweep
    })

  /** Letters go to the widest gap between the segments that meet at the point. */
  const letterAt = (n: string): XY => {
    const p = P(n)
    const dirs = f.segments
      .map((s) => [s[0]!, s[1]!])
      .flatMap(([a, b]) => {
        if (a === n || b === n) {
          const q = P(a === n ? b! : a!)
          return [Math.atan2(q[1] - p[1], q[0] - p[0])]
        }
        // A segment passing through the point leaves it in both directions.
        const [u, v] = [P(a!), P(b!)]
        if (Math.abs(dist(u, p) + dist(p, v) - dist(u, v)) > 0.5) return []
        const t = Math.atan2(v[1] - u[1], v[0] - u[0])
        return [t, t + Math.PI]
      })
      .map((t) => (t + 4 * Math.PI) % (2 * Math.PI))
      .sort((a, b) => a - b)
    let best = Math.atan2(p[1] - mid[1], p[0] - mid[0])
    if (dirs.length > 0) {
      let gap = -1
      dirs.forEach((d, i) => {
        const g = (i + 1 < dirs.length ? dirs[i + 1]! : dirs[0]! + 2 * Math.PI) - d
        const score = marked(n, d + g / 2) ? g - 0.7 : g // leave room for the angle's own label
        if (score > gap + 0.01) { gap = score; best = d + g / 2 }
      })
    }
    return [p[0] + 14 * Math.cos(best), p[1] + 14 * Math.sin(best)]
  }

  const askedAngle = f.asks && 'angle' in f.asks ? f.asks.angle : undefined
  const askedLength = f.asks && 'length' in f.asks ? f.asks.length : undefined
  const angles = [...(f.angles ?? []), ...(askedAngle ? [{ at: askedAngle, label: '?', right: false }] : [])]
  const lengths = [...(f.lengths ?? []), ...(askedLength ? [{ seg: askedLength, label: '?' }] : [])]

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} data-figure
      style={{ display: 'block', width: '100%', maxWidth: w * 1.15, margin: '0.4rem auto', color: 'var(--color-text)' }}
      fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      {circles.map(({ center, r }, i) => {
        const [cx, cy] = S(center)
        return <circle key={i} cx={cx} cy={cy} r={r * k} />
      })}
      {f.segments.map((s) => {
        const [a, b] = [P(s[0]!), P(s[1]!)]
        return <line key={s} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} {...(s.endsWith('-') ? { strokeDasharray: '5 4' } : {})} />
      })}
      {(f.equal ?? []).flatMap((group, g) =>
        group.map((s) => {
          const [a, b] = [P(s[0]!), P(s[1]!)]
          const d = dist(a, b)
          const [ux, uy] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
          return Array.from({ length: g + 1 }, (_, i) => {
            const c = (i - g / 2) * 4
            const [x, y] = [(a[0] + b[0]) / 2 + ux * c, (a[1] + b[1]) / 2 + uy * c]
            return <line key={`${s}${i}`} x1={x - uy * 5} y1={y + ux * 5} x2={x + uy * 5} y2={y - ux * 5} />
          })
        }),
      )}
      {angles.map(({ at, label: text, right }) => {
        const [p, v, q] = [P(at[0]!), P(at[1]!), P(at[2]!)]
        const a = Math.atan2(p[1] - v[1], p[0] - v[0])
        let sweep = Math.atan2(q[1] - v[1], q[0] - v[0]) - a
        if (sweep > Math.PI) sweep -= 2 * Math.PI
        if (sweep < -Math.PI) sweep += 2 * Math.PI
        const on = (r: number, t: number): XY => [v[0] + r * Math.cos(t), v[1] + r * Math.sin(t)]
        const asked = text === '?'
        const color = asked ? 'var(--color-primary)' : 'currentColor'
        if (right) {
          const [x, y] = [on(10, a), on(10, a + sweep)]
          return <path key={at} strokeWidth={1.2} d={`M${x} L${[x[0] + y[0] - v[0], x[1] + y[1] - v[1]]} L${y}`} />
        }
        const r = Math.min(20, 0.45 * Math.min(dist(p, v), dist(q, v)))
        // Narrow angles need the label further out to fit between the sides.
        const far = r + Math.min(34, Math.max(13, 9 / Math.sin(Math.min(Math.abs(sweep) / 2, Math.PI / 2))))
        const t = on(far, a + sweep / 2)
        return (
          <g key={at}>
            <path strokeWidth={1.2} stroke={color} d={`M${on(r, a)} A${r} ${r} 0 0 ${sweep > 0 ? 1 : 0} ${on(r, a + sweep)}`} />
            {text && <Label x={t[0]} y={t[1]} text={text} asked={asked} />}
          </g>
        )
      })}
      {lengths.map(({ seg, label: text }) => {
        const [a, b] = [P(seg[0]!), P(seg[1]!)]
        const d = dist(a, b)
        const m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
        let [nx, ny] = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]
        // Outside of the figure.
        if ((m[0] + nx - mid[0]) ** 2 + (m[1] + ny - mid[1]) ** 2 < (m[0] - nx - mid[0]) ** 2 + (m[1] - ny - mid[1]) ** 2) [nx, ny] = [-nx, -ny]
        return <Label key={seg} x={m[0] + nx * 13} y={m[1] + ny * 13} text={text} asked={text === '?'} />
      })}
      {visible.map((n) => {
        const [x, y] = P(n)
        const [lx, ly] = letterAt(n)
        return (
          <g key={n}>
            <circle cx={x} cy={y} r={2.2} fill="currentColor" stroke="none" />
            <text x={lx} y={ly} textAnchor="middle" dominantBaseline="central" fontSize={14} fontStyle="italic" fill="currentColor" stroke="none">{n}</text>
          </g>
        )
      })}
    </svg>
  )
}

/** A number on the drawing, on a small background so that lines do not cross it. */
function Label({ x, y, text, asked }: { x: number; y: number; text: string; asked: boolean }) {
  return (
    <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={asked ? 16 : 13} fontWeight={asked ? 700 : 400}
      fill={asked ? 'var(--color-primary)' : 'currentColor'} stroke="var(--color-surface)" strokeWidth={4} style={{ paintOrder: 'stroke' }}>
      {text}
    </text>
  )
}
