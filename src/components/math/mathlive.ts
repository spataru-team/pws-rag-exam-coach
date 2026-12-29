import type { MathfieldElement, VirtualKeyboardKeycap, VirtualKeyboardLayout } from 'mathlive'

/**
 * On-demand loading of MathLive (formula input + static formula rendering). Only pages with math
 * items pay for it. Fonts come from MathLive's own stylesheet, which Vite bundles with the app (so
 * they work offline from the PWA cache); `fontsDirectory = null` stops MathLive fetching them again.
 * Sounds are off; the decimal separator is the comma used in Moldovan textbooks.
 */
type MathLive = typeof import('mathlive')
type Key = string | Partial<VirtualKeyboardKeycap>

let loading: Promise<MathLive> | undefined

/** In unit tests (jsdom) MathLive is never loaded: components fall back to plain inputs. */
export const mathLiveEnabled = (): boolean => import.meta.env.MODE !== 'test' && typeof window !== 'undefined'

const key = (latex: string, insert = latex, extra: Partial<VirtualKeyboardKeycap> = {}): Key => ({ latex, insert, ...extra })
const BACKSPACE: Key = { class: 'action font-glyph', label: '&#x232b;', command: ['performWithFeedback', 'deleteBackward'] }
const LEFT: Key = { class: 'action', label: '◀', tooltip: '←', command: ['performWithFeedback', 'moveToPreviousChar'] }
const RIGHT: Key = { class: 'action', label: '▶', tooltip: '→', command: ['performWithFeedback', 'moveToNextChar'] }
const BOX = '\\placeholder{}'

/**
 * Formula keyboard with what lyceum answers need. MathLive's own first page has no ";" (roots and
 * intervals are separated by it), no logarithm and no brackets of intervals.
 */
const LAYOUTS: (VirtualKeyboardLayout | 'alphabetic')[] = [
  {
    id: 'lyceum',
    label: '123',
    rows: [
      ['x', '7', '8', '9', key('+'), key(`\\frac{${BOX}}{${BOX}}`, '\\frac{#@}{#?}'), key(`${BOX}^2`, '#@^2'), key(`${BOX}^{${BOX}}`, '#@^{#?}'), key(`\\sqrt{${BOX}}`, '\\sqrt{#0}'), BACKSPACE],
      [key(';'), '4', '5', '6', key('-'), key('('), key(')'), key(`\\log_{${BOX}}`, '\\log_{#?}'), key('\\lg'), key('\\ln')],
      [key('='), '1', '2', '3', key('\\cdot'), key('['), key(']'), key('<'), key('>'), key('\\infty')],
      [key('\\pm'), '0', key('{,}'), key('\\pi'), key('\\cup'), key('\\varnothing'), key('\\le'), key('\\ge'), LEFT, RIGHT],
    ],
  },
  {
    id: 'lyceum-functions',
    label: 'f(x)',
    rows: [
      [key('\\sin'), key('\\cos'), key('\\operatorname{tg}'), key('\\operatorname{ctg}'), key(`|${BOX}|`, '\\left|#0\\right|'), BACKSPACE],
      [key('\\arcsin', '\\arcsin', { class: 'small' }), key('\\arccos', '\\arccos', { class: 'small' }), key('\\operatorname{arctg}', '\\operatorname{arctg}', { class: 'small' }), key('\\operatorname{arcctg}', '\\operatorname{arcctg}', { class: 'small' }), key(`\\sqrt[${BOX}]{${BOX}}`, '\\sqrt[#?]{#0}'), key('e', 'e')],
      [key('x_1'), key('x_2'), key('x\\in', 'x\\in '), key('\\{'), key('\\}'), key('\\lor', '\\lor ')],
      [key('C'), key('t'), key('y'), key('D'), LEFT, RIGHT],
    ],
  },
  'alphabetic',
]

export function loadMathLive(): Promise<MathLive> {
  loading ??= Promise.all([import('mathlive'), import('mathlive/static.css')]).then(([m]) => {
    m.MathfieldElement.fontsDirectory = null
    m.MathfieldElement.soundsDirectory = null
    m.MathfieldElement.decimalSeparator = ','
    window.mathVirtualKeyboard.layouts = LAYOUTS
    return m
  })
  return loading
}

const EMPTY_LOG_BASE = /\\log_\{\\placeholder\{\}\}/
const ENDS_IN_LOG_BASE = /\\log_(\{[^{}]+\}|[^{}\\])$/

/** Room under the field for the "roots read: 2" line. */
const BELOW_FIELD = 56

/** Scrolls the page so that the on-screen keyboard does not cover the field being typed in. */
function keepAboveKeyboard(mf: MathfieldElement): void {
  const kbd = window.mathVirtualKeyboard
  if (!kbd.visible || !mf.hasFocus()) return
  const hidden = mf.getBoundingClientRect().bottom + BELOW_FIELD - (window.innerHeight - kbd.boundingRect.height)
  if (hidden > 0) window.scrollBy({ top: hidden })
}

/**
 * Typing help for a formula field. Call after the field is attached to the page; the returned
 * function removes the listeners that live outside the field.
 */
export function configureField(mf: MathfieldElement): () => void {
  mf.smartFence = true
  mf.menuItems = [] // MathLive's own menu (matrices, colours, …) only distracts here
  mf.inlineShortcuts = { ...mf.inlineShortcuts, abs: '\\left|#?\\right|', emptyset: '\\varnothing' }
  // "log" opens the base at once. Students go on typing "_2 3" or "2(3)": skip the extra "_", and
  // let a space or "(" leave the base when the cursor stands at its end.
  mf.addEventListener(
    'keydown',
    (e) => {
      if (e.key === '_' && EMPTY_LOG_BASE.test(mf.value)) {
        e.preventDefault()
        e.stopPropagation()
      } else if ((e.key === ' ' || e.key === '(') && ENDS_IN_LOG_BASE.test(mf.value) && mf.position === mf.lastOffset - 1) {
        mf.position = mf.lastOffset
        if (e.key === ' ') {
          e.preventDefault()
          e.stopPropagation()
        }
      }
    },
    { capture: true },
  )
  const onKeyboard = () => requestAnimationFrame(() => keepAboveKeyboard(mf))
  mf.addEventListener('focusin', onKeyboard)
  window.mathVirtualKeyboard.addEventListener('geometrychange', onKeyboard)
  return () => window.mathVirtualKeyboard.removeEventListener('geometrychange', onKeyboard)
}
