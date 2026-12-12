/**
 * On-demand loading of MathLive (formula input + static formula rendering). Only pages with math
 * items pay for it. Fonts come from MathLive's own stylesheet, which Vite bundles with the app (so
 * they work offline from the PWA cache); `fontsDirectory = null` stops MathLive fetching them again.
 * Sounds are off; the decimal separator is the comma used in Moldovan textbooks.
 */
type MathLive = typeof import('mathlive')

let loading: Promise<MathLive> | undefined

/** In unit tests (jsdom) MathLive is never loaded: components fall back to plain inputs. */
export const mathLiveEnabled = (): boolean => import.meta.env.MODE !== 'test' && typeof window !== 'undefined'

export function loadMathLive(): Promise<MathLive> {
  loading ??= Promise.all([import('mathlive'), import('mathlive/static.css')]).then(([m]) => {
    m.MathfieldElement.fontsDirectory = null
    m.MathfieldElement.soundsDirectory = null
    m.MathfieldElement.decimalSeparator = ','
    return m
  })
  return loading
}
