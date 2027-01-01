import type { QuickItem } from '@/types'
import { mathVariants, type Made, type Rng, type VariantRule } from '@/data/items/math/variants'

export function makeRng(random: () => number = Math.random): Rng {
  const int = (lo: number, hi: number) => lo + Math.floor(random() * (hi - lo + 1))
  return {
    int,
    nz: (lo, hi) => {
      for (;;) {
        const x = int(lo, hi)
        if (x !== 0) return x
      }
    },
    pick: (xs) => xs[int(0, xs.length - 1)]!,
  }
}

export const hasVariant = (itemId: string): boolean => itemId in mathVariants

/** The formulas and the numbers that stand between them in the words of a task. */
const PARTS = /\$[^$]*\$|\d+(?:[.,]\d+)?/g

/** Puts the new formulas and numbers in place of the old ones; the words (in any language) stay. */
export function applyMade(item: QuickItem, made: Made): QuickItem {
  if (item.type !== 'math' && item.type !== 'mathSteps') return item
  let formula = 0
  let number = 0
  const point = item.lang === 'en' ? '.' : ','
  const prompt = item.prompt.replace(PARTS, (part) => {
    if (part.startsWith('$')) return made.m ? `$${made.m[formula++]}$` : part
    return made.w ? String(made.w[number++]).replace('.', point) : part
  })
  return {
    ...item, prompt, answer: made.a,
    ...(made.start !== undefined ? { start: made.start } : {}),
    ...(made.figure ? { figure: made.figure } : {}),
  } as QuickItem
}

const TRIES = 50

/** The item with new numbers, never the printed ones; the item itself when it has no rule. */
export function withNewNumbers(item: QuickItem, random?: () => number): QuickItem {
  const rule: VariantRule | undefined = mathVariants[item.id]
  if (!rule) return item
  const rng = makeRng(random)
  const printed = JSON.stringify(rule.make(...rule.base))
  for (let i = 0; i < TRIES; i++) {
    const made = rule.make(...rule.draw(rng))
    if (JSON.stringify(made) !== printed) return applyMade(item, made)
  }
  return item
}
