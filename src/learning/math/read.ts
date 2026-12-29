import type { QuickItem, QuickResponse, QuickResult } from '@/types'
import { readRootList } from './grade'
import { gradeQuickItem } from '../quickGrader'
import { mathParserReady } from './parse'

/**
 * What the app made of a formula, shown while the student is still typing. It says only whether the
 * notation can be read (and how many roots were found in it), never whether the answer is right.
 */
export interface ReadStatus {
  /** 1-based line of a worked solution that cannot be read; 0 = the single answer field. */
  unreadable?: number
  /** Number of roots read from a root-list answer: "2,3" is one root (2.3), "2;3" is two. */
  roots?: number
}

/** The result is about notation, not mathematics: the entry could not be read at all. */
export const isUnreadable = (r: QuickResult | undefined): boolean => r?.diagnosis?.kind === 'unparsed'

export function readStatus(item: QuickItem, response: QuickResponse): ReadStatus | undefined {
  if ((item.type !== 'math' && item.type !== 'mathSteps') || !mathParserReady()) return undefined
  const result = gradeQuickItem(item, response)
  if (!result.answered) return undefined
  if (isUnreadable(result)) return { unreadable: result.diagnosis!.step }
  if (item.type === 'math' && item.answer.kind === 'roots' && typeof response === 'string') {
    const roots = readRootList(response, item.answer.variable)
    if (roots) return { roots: roots.length }
  }
  return {}
}
