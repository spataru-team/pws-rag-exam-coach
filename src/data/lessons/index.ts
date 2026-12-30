import type { InterfaceLanguage, MathAnswer } from '@/types'
import { extraneousRoot } from './extraneousRoot'

export type Text = Record<InterfaceLanguage, string>

/**
 * One screen of an interactive lesson. The student has to do something on every screen before
 * going on; `$…$` in texts is LaTeX. New subjects reuse `choice` and `text` as they are and add
 * their own widget when a topic needs one (a map, a timeline, a reaction).
 */
export type LessonStep = { title: Text; text: Text; done: Text } & (
  | { kind: 'choice'; options: Text[]; correct: number; retry: Text }
  | { kind: 'graph'; graph: GraphTask }
  | { kind: 'answer'; answer: MathAnswer; retry: Text }
)

/** Two curves and a point the student moves along the x-axis until the sides become equal. */
export interface GraphTask {
  curves: { fn: (x: number) => number; latex: string; dashed?: boolean }[]
  x: [min: number, max: number]
  y: [min: number, max: number]
  start: number
  /** The step is done when the slider stands here. */
  target: number
  /** Live values under the graph: what is compared at x. */
  compare: { latex: string; value: (x: number) => number }[]
}

export interface LessonDef { topicId: string; title: Text; page: number; steps: LessonStep[] }

const LESSONS: Record<string, LessonDef> = { [extraneousRoot.topicId]: extraneousRoot }

export const hasLesson = (topicId: string): boolean => topicId in LESSONS
export const lessonFor = (topicId: string | null): LessonDef | undefined => (topicId ? LESSONS[topicId] : undefined)
export const allLessons = (): LessonDef[] => Object.values(LESSONS)
