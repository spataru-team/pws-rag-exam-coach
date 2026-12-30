import type { SubjectId } from './common'
import type { Difficulty } from './subject'

/**
 * Quick, automatically graded items for topic and module checks. No language model is
 * involved in grading: these are the fast, free part of the check (docs: plan decision 5).
 */
export type QuickItemType = 'mcq' | 'multi' | 'match' | 'order' | 'cloze' | 'short' | 'hotspot' | 'math' | 'mathSteps'

/** A point in ordinary math coordinates (y grows upwards). */
export type XY = [number, number]

/**
 * A plane-geometry drawing, described by coordinates and drawn by src/components/math/GeoFigure.tsx.
 * It is drawn to scale: a test measures every labelled angle and length on the drawing, and measures
 * the answer (`asks`) too, so a drawing cannot contradict its task or its key.
 */
export interface GeoFigure {
  /** Single-letter points. */
  points: Record<string, XY>
  /** Points that only support the construction: no dot, no letter. */
  hidden?: string[]
  /** "AB", or "AB-" for a dashed segment. */
  segments: string[]
  circles?: { center: XY; r: number }[]
  /** `at` = three letters, vertex in the middle. */
  angles?: { at: string; label?: string; right?: boolean }[]
  lengths?: { seg: string; label: string }[]
  /** Groups of congruent segments, marked with one, two… ticks. */
  equal?: string[][]
  /** What the task asks for; marked "?" on the drawing. */
  asks?: { angle: string } | { length: string } | { perimeter: string } | { area: string } | { radius: number }
}

interface QuickItemBase {
  id: string
  subjectId: SubjectId
  topicId: string
  difficulty: Difficulty
  /** Only `approved` items are shown to students; `draft` items wait for review. */
  status: 'draft' | 'approved'
  /** Language the item is written in (Romanian items in ro, history items in ru, …). */
  lang: 'ro' | 'ru' | 'en'
  prompt: string
  /** Where the answer can be checked: a printed textbook page, or (no textbook in the packs) `ref`, in words. */
  source: { page?: number; ref?: string }
  /** Shown after answering. */
  explanation?: string
  /** Drawing to the task (geometry). The prompt alone must carry all the data. */
  figure?: GeoFigure
}

/** One correct option. */
export interface McqItem extends QuickItemBase { type: 'mcq'; options: string[]; correct: number }
/** Several correct options; partial credit, wrong picks subtract. */
export interface MultiItem extends QuickItemBase { type: 'multi'; options: string[]; correct: number[] }
/** pairs[i] = index in `right` that matches left[i]; `right` may hold extra distractors. */
export interface MatchItem extends QuickItemBase { type: 'match'; left: string[]; right: string[]; pairs: number[] }
/** `items` in the CORRECT order; the UI shuffles them. */
export interface OrderItem extends QuickItemBase { type: 'order'; items: string[] }
/** `text` with one `___` per blank. */
export interface ClozeItem extends QuickItemBase {
  type: 'cloze'
  text: string
  blanks: { accepted: string[] }[]
  /** Spelling items: a missing ă/â/î/ș/ț is an error (ş/ţ cedilla variants still accepted). */
  strictDiacritics?: boolean
}
/** Short typed answer. */
export interface ShortItem extends QuickItemBase { type: 'short'; accepted: string[]; strictDiacritics?: boolean }

/**
 * "Show it on the map": `regions` (ids from src/data/maps, map `mapId`) are drawn on the map
 * and labelled A, B, C… in this order; the student picks one. Names appear only after answering.
 */
export interface HotspotItem extends QuickItemBase { type: 'hotspot'; mapId: string; regions: string[]; correct: number }

/**
 * The key of a math item, in LaTeX (the notation MathLive produces). See src/learning/math/grade.ts.
 *  number         — a constant in final form ("2\sqrt{3}", "\frac{1}{4}", "-3");
 *  expression     — equivalent expression; `form` 'simplified' (default), 'factored' or 'any';
 *  roots          — all real roots of an equation ([] = no roots);
 *  interval       — solution set of an inequality, interval notation ("[1;3)\cup(5;+\infty)");
 *  antiderivative — any antiderivative (differs from the key by a constant).
 */
export type MathAnswer =
  | { kind: 'number'; value: string }
  | { kind: 'expression'; value: string; form?: 'any' | 'simplified' | 'factored' }
  | { kind: 'roots'; values: string[]; variable?: string }
  | { kind: 'interval'; value: string; variable?: string }
  | { kind: 'antiderivative'; value: string }

/** Final-answer math item: the student types the answer with the formula keyboard. `$…$` in the prompt is LaTeX. */
export interface MathItem extends QuickItemBase { type: 'math'; answer: MathAnswer }

/**
 * Worked solution: starting from `start` (an expression or an equation, LaTeX), the student writes the
 * solution line by line; the grader names the first faulty line. `window` = where roots are searched
 * (default [-20; 20]).
 */
export interface MathStepsItem extends QuickItemBase {
  type: 'mathSteps'
  start: string
  answer: Extract<MathAnswer, { kind: 'number' | 'expression' | 'roots' }>
  window?: [number, number]
}

/** Why a math answer lost marks. `step` = 1-based line of a worked solution; 0 = the final answer. */
export interface MathDiagnosis {
  step: number
  kind: 'unparsed' | 'notEquivalent' | 'lostRoot' | 'extraRoot' | 'wrongComputation' | 'notSimplified' | 'wrongAnswer' | 'noFinalAnswer'
  /** The root concerned, for lostRoot/extraRoot. */
  value?: string
}

/**
 * A translation of an item's text into another interface language (for the English demo:
 * the jury sees the items in English). Only text is translated: keys, order, pairs, regions
 * and math answers stay those of the original. Arrays must have the original's length.
 * `accepted` / `blanks` replace the accepted answers (the student now types in that language).
 */
export interface QuickItemTranslation {
  prompt: string
  explanation?: string
  /** mcq, multi */
  options?: string[]
  /** match */
  left?: string[]
  right?: string[]
  /** order */
  items?: string[]
  /** cloze */
  text?: string
  blanks?: { accepted: string[] }[]
  /** short */
  accepted?: string[]
}

export type QuickItem = McqItem | MultiItem | MatchItem | OrderItem | ClozeItem | ShortItem | HotspotItem | MathItem | MathStepsItem

/** Response shapes, by type: mcq/hotspot → number; multi/match/order → number[]; cloze/mathSteps → string[]; short/math → string (LaTeX for math). */
export type QuickResponse = number | number[] | string | string[] | undefined

export interface QuickResult {
  itemId: string
  /** 0..1 */
  score: number
  /** Full marks. */
  correct: boolean
  answered: boolean
  /** The correct answer, human-readable, for feedback (LaTeX for math items). */
  expected: string
  /** Math items: what went wrong, and where. */
  diagnosis?: MathDiagnosis
}
