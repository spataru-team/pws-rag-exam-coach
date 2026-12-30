import type { MathDiagnosis, MathStepsItem } from '@/types'
import { gradeFinal, gradeMathSteps } from './math/grade'

/**
 * Volunteer trial (January 2027): two ways of entering a solution, compared within each person.
 *   answer — only the final answer is typed;
 *   steps  — the solution is typed line by line, and the first faulty line is named.
 * Each participant does both, with two parallel sets of three equations. Order of the ways and
 * pairing with the sets are balanced by the participant number, so neither practice nor an easier
 * set favours one way. Nothing is sent anywhere: the result is a file the participant hands over.
 * The hypothesis and the measures were written down before the first session (private repository).
 */
export type TrialMode = 'answer' | 'steps'
export type TrialSet = 'X' | 'Y'
export const TRIAL_VERSION = 1

const task = (id: string, start: string, ...values: string[]): MathStepsItem => ({
  id, type: 'mathSteps', subjectId: 'math', topicId: 'trial', difficulty: 'basic', status: 'approved', lang: 'ru',
  prompt: '', source: { page: 1 }, start, answer: { kind: 'roots', values },
})

/** Grade 9 material, so that every lyceum student knows it: linear, quadratic, fractional (extra root). */
export const TRIAL_TASKS: Record<TrialSet, MathStepsItem[]> = {
  X: [task('X1', '3(x-2)=x+8', '7'), task('X2', 'x^2-7x+10=0', '2', '5'), task('X3', '\\frac{x^2}{x-3}=\\frac{9}{x-3}', '-3')],
  Y: [task('Y1', '4(x-1)=x+11', '5'), task('Y2', 'x^2-8x+15=0', '3', '5'), task('Y3', '\\frac{x^2}{x-5}=\\frac{25}{x-5}', '-5')],
}

/** "P07", "7" → 7; undefined for anything that is not a number 1…99. */
export function parseCode(s: string): number | undefined {
  const m = /^\s*[PpРр]?\s*0*([1-9]\d?)\s*$/.exec(s)
  return m ? Number(m[1]) : undefined
}

export interface TrialStep { mode: TrialMode; task: MathStepsItem }

/** The six tasks of participant `n`, in order. Four consecutive numbers cover all four plans. */
export function trialPlan(n: number): TrialStep[] {
  const modes: TrialMode[] = n % 2 === 1 ? ['answer', 'steps'] : ['steps', 'answer']
  const sets: TrialSet[] = Math.floor((n - 1) / 2) % 2 === 0 ? ['X', 'Y'] : ['Y', 'X']
  return modes.flatMap((mode, i) => TRIAL_TASKS[sets[i]!].map((t) => ({ mode, task: t })))
}

export interface TrialAttempt {
  correct: boolean
  score: number
  diagnosis?: MathDiagnosis
  /** Lines (steps) or the single answer, as LaTeX. */
  entry: string[]
  /** Seconds from the task (or the previous feedback) to this submission. */
  seconds: number
}

export interface TrialTaskResult {
  taskId: string
  mode: TrialMode
  /** Submissions that could not be read; they do not count as attempts. */
  unreadable: number
  attempts: TrialAttempt[]
}

export interface TrialSurvey { easeAnswer: number; easeSteps: number; hintHelped: number; prefer: TrialMode | 'same' }

export interface TrialRecord {
  kind: 'trial-input-modes'
  version: number
  participant: number
  finishedAt: string
  device: 'touch' | 'mouse'
  tasks: TrialTaskResult[]
  survey: TrialSurvey
}

export const MAX_ATTEMPTS = 2

/** Grades one submission; `undefined` = nothing was entered. */
export function gradeTrial(step: TrialStep, entry: string[]): { correct: boolean; score: number; diagnosis?: MathDiagnosis } | undefined {
  const g = step.mode === 'steps' ? gradeMathSteps(step.task, entry) : gradeFinal(step.task.answer, entry[0] ?? '')
  if (!g.answered) return undefined
  return { correct: g.score === 1, score: g.score, ...(g.diagnosis ? { diagnosis: g.diagnosis } : {}) }
}

/* ------------------------------------------------------------ analysis */

export interface ModeSummary {
  tasks: number
  firstTry: number
  wrongFirst: number
  /** Primary measure: wrong at first, right at the second attempt. */
  corrected: number
  unreadable: number
  medianSeconds: number
}

const median = (xs: number[]): number => {
  const s = [...xs].sort((a, b) => a - b)
  return s.length === 0 ? 0 : s.length % 2 ? s[(s.length - 1) / 2]! : (s[s.length / 2 - 1]! + s[s.length / 2]!) / 2
}

export function summarize(records: TrialRecord[], mode: TrialMode): ModeSummary {
  const ts = records.flatMap((r) => r.tasks).filter((t) => t.mode === mode && t.attempts.length > 0)
  const wrong = ts.filter((t) => !t.attempts[0]!.correct)
  return {
    tasks: ts.length,
    firstTry: ts.length - wrong.length,
    wrongFirst: wrong.length,
    corrected: wrong.filter((t) => t.attempts[1]?.correct).length,
    unreadable: ts.reduce((s, t) => s + t.unreadable, 0),
    medianSeconds: Math.round(median(ts.map((t) => t.attempts.reduce((s, a) => s + a.seconds, 0)))),
  }
}
