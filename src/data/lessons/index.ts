import type { GeoFigure, InterfaceLanguage, MathAnswer, SubjectId, XY } from '@/types'
import { extraneousRoot } from './extraneousRoot'
import { grade9Lessons } from './math9'
import { grade10Lessons } from './math10'
import { grade11Lessons } from './math11'
import { romanian9Lessons } from './romanian9'

export type Text = Record<InterfaceLanguage, string>

/**
 * One screen of an interactive lesson. The student has to do something on every screen before
 * going on; `$…$` in texts is LaTeX. `choice` and `text` (a word or a sentence to type) fit any
 * subject; `graph`, `figure` and `answer` are for mathematics. Another subject adds its own widget
 * when a topic needs one (a map, a timeline, a reaction).
 */
export type LessonStep = { title: Text; text: Text; done: Text } & (
  | { kind: 'choice'; options: Text[]; correct: number; retry: Text }
  | { kind: 'graph'; graph: GraphTask }
  | { kind: 'figure'; figure: FigureTask }
  | { kind: 'answer'; answer: MathAnswer; retry: Text }
  | { kind: 'text'; accepted: string[]; retry: Text }
)

interface SliderTask {
  start: number
  /** The step is done when the slider stands here. */
  target: number
  /** Slider step, 0.5 by default. */
  step?: number
  /** Live values under the drawing, at the slider's value. */
  compare: { latex: string; value: (v: number) => number }[]
}

/**
 * Curves and one slider. By default the slider is x: a point is moved along the curves until two
 * of them meet. With `slider` it is a parameter `v` that changes the curves themselves; `dots` are
 * then the points to show.
 */
export interface GraphTask extends SliderTask {
  curves: { fn: (x: number, v: number) => number; latex: string; dashed?: boolean }[]
  x: [min: number, max: number]
  y: [min: number, max: number]
  slider?: { name: string; min: number; max: number }
  dots?: (v: number) => XY[]
}

/** A geometry drawing that changes with the slider. */
export interface FigureTask extends SliderTask {
  slider: { name: string; min: number; max: number; unit?: string }
  figure: (v: number) => GeoFigure
}

/** `page` = printed textbook page of the rule; absent when no textbook of that grade is in the packs. */
export interface LessonDef { subjectId?: SubjectId; topicId: string; title: Text; page?: number; steps: LessonStep[] }

const LESSONS: Record<string, LessonDef> = Object.fromEntries(
  [...romanian9Lessons, extraneousRoot, ...grade9Lessons, ...grade10Lessons, ...grade11Lessons].map((l) => [l.topicId, l]),
)

export const hasLesson = (topicId: string): boolean => topicId in LESSONS
export const lessonFor = (topicId: string | null): LessonDef | undefined => (topicId ? LESSONS[topicId] : undefined)
export const allLessons = (): LessonDef[] => Object.values(LESSONS)
