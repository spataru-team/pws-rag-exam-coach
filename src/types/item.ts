import type { SubjectId } from './common'
import type { Difficulty } from './subject'

/**
 * Quick, automatically graded items for topic and module checks. No language model is
 * involved in grading: these are the fast, free part of the check (docs: plan decision 5).
 */
export type QuickItemType = 'mcq' | 'multi' | 'match' | 'order' | 'cloze' | 'short' | 'hotspot'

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
  /** Where the answer can be checked: printed textbook page (+ optional note). */
  source: { page: number; ref?: string }
  /** Shown after answering. */
  explanation?: string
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

export type QuickItem = McqItem | MultiItem | MatchItem | OrderItem | ClozeItem | ShortItem | HotspotItem

/** Response shapes, by type: mcq/hotspot → number; multi/match/order → number[]; cloze → string[]; short → string. */
export type QuickResponse = number | number[] | string | string[] | undefined

export interface QuickResult {
  itemId: string
  /** 0..1 */
  score: number
  /** Full marks. */
  correct: boolean
  answered: boolean
  /** The correct answer, human-readable, for feedback. */
  expected: string
}
