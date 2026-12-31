import { readFile } from 'node:fs/promises'
import type { ChunkDraft } from '@/data/chunks'

/**
 * The Russian and Romanian editions of one textbook sometimes give different facts, and some of them are
 * misprints ("14 iunie 1776" for the Declaration of Independence). The tutor quotes the book, so without a
 * hint it would repeat the misprint. `corpus/edition-differences.json` lists such places; every entry with
 * a `match` gets its note appended to the fragment. The words of the book itself are never changed.
 */
export interface EditionDifference {
  id: string
  subject: string
  grade: number
  /** Text of the book that marks the place, by language of the edition. Spaces and line breaks are ignored. */
  match?: Record<string, string>
  /** What the reader should know, in the language of that edition. */
  note?: Record<string, string>
}

const LABEL: Record<string, string> = { ru: 'Пометка редактора', ro: 'Nota redactorului' }
const squash = (text: string) => text.replace(/\s+/g, '')

export async function loadEditionDifferences(file: string): Promise<EditionDifference[]> {
  try {
    return JSON.parse(await readFile(file, 'utf8')) as EditionDifference[]
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return []
    throw err
  }
}

/** Throws when a note finds no place although its book is loaded: the book was re-ingested or the entry has a typo. */
export function applyEditionNotes<T extends Pick<ChunkDraft, 'id' | 'subjectId' | 'gradeLevel' | 'language' | 'text'>>(
  drafts: T[],
  differences: EditionDifference[],
): T[] {
  const notes = new Map<string, string[]>()
  for (const d of differences) {
    for (const [language, match] of Object.entries(d.match ?? {})) {
      const note = d.note?.[language]
      if (!note) throw new Error(`[notes] ${d.id}: no ${language} note for its match`)
      const book = drafts.filter((c) => c.subjectId === d.subject && c.gradeLevel === d.grade && c.language === language)
      if (book.length === 0) continue
      const places = book.filter((c) => squash(c.text).includes(squash(match)))
      if (places.length === 0) throw new Error(`[notes] ${d.id}: "${match}" is not in the ${language} book`)
      for (const c of places) notes.set(c.id, [...(notes.get(c.id) ?? []), `[${LABEL[language] ?? 'Note'}: ${note}.]`])
    }
  }
  return drafts.map((c) => (notes.has(c.id) ? { ...c, text: [c.text, ...notes.get(c.id)!].join('\n') } : c))
}
