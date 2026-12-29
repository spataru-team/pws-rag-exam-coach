import { useEffect, useRef, useState } from 'react'
import type { MathfieldElement } from 'mathlive'
import { configureField, loadMathLive, mathLiveEnabled } from './mathlive'

interface Props {
  value: string
  onChange: (latex: string) => void
  label: string
  disabled?: boolean
}

/**
 * Formula input. Renders a MathLive field (with its on-screen formula keyboard on touch devices)
 * once MathLive has loaded; until then — and in unit tests — a plain text input that accepts the
 * same LaTeX or typed math ("sqrt(2)", "x^2-1"). The value is always LaTeX.
 */
export function MathInput({ value, onChange, label, disabled }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const field = useRef<MathfieldElement | null>(null)
  const onChangeRef = useRef(onChange)
  const initial = useRef(value)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    if (!mathLiveEnabled()) return
    let cancelled = false
    let cleanup: (() => void) | undefined
    loadMathLive()
      .then((m) => {
        if (cancelled || !host.current) return
        const mf = new m.MathfieldElement()
        mf.mathVirtualKeyboardPolicy = 'auto'
        mf.setAttribute('aria-label', label)
        mf.style.width = '100%'
        mf.style.fontSize = '1.25rem'
        mf.value = initial.current
        mf.addEventListener('input', () => onChangeRef.current(mf.value))
        host.current.appendChild(mf)
        cleanup = configureField(mf)
        field.current = mf
        setReady(true)
      })
      .catch(() => {
        /* stay on the plain input */
      })
    return () => {
      cancelled = true
      cleanup?.()
      field.current?.remove()
      field.current = null
    }
  }, [label])

  useEffect(() => {
    const mf = field.current
    if (mf && mf.value !== value) mf.value = value
  }, [value, ready])

  useEffect(() => {
    if (field.current) field.current.readOnly = !!disabled
  }, [disabled, ready])

  return (
    <div className="math-input" style={{ margin: '0.3rem 0' }}>
      {!ready && (
        <input
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          autoComplete="off"
          spellCheck={false}
          inputMode="text"
          style={{ fontFamily: 'ui-monospace, monospace' }}
        />
      )}
      <div ref={host} />
    </div>
  )
}
