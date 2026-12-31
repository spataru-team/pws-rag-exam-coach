import type { InterfaceLanguage, SubjectId } from '@/types'
import type { ScoredChunk } from '@/rag'
import type { ChatMessage } from '../types'
import { genericSystemPrompt, PROMPT_VERSION } from './generic'
import { subjectPromptRules } from './subjects'

export { PROMPT_VERSION } from './generic'
export { subjectPromptRules, SUBJECT_PROMPT_RULES } from './subjects'

export interface FeedbackPromptInput {
  subjectId: SubjectId
  supportLanguage: InterfaceLanguage
  question: string
  studentAnswer?: string
  retrieved: ScoredChunk[]
  /** When true, ask for a hint rather than full feedback. */
  hintOnly?: boolean
}

/** Renders retrieved chunks into a context block with [#id] citation markers. */
export function renderContext(retrieved: ScoredChunk[]): string {
  if (retrieved.length === 0) return '(no context retrieved)'
  return retrieved
    .map((r) => `[#${r.chunk.id}] (${r.similarity.toFixed(2)}) ${r.chunk.text}`)
    .join('\n\n')
}

// v3: rule, comparison, verdict, in that order. v2 put the verdict first; on practice questions ("write a short
// explanation and an example") it called right but brief answers incomplete, and a wrong formula correct once in
// 14 replies. v3: 14 of 14 right answers accepted, 0 of 14 wrong ones called correct (2026-12-30, maths, Russian).
const CHECK_ANSWER_TASK = [
  'Give feedback on the student answer, addressing the student directly. Write it in this order:',
  '1. The rule from the context, written out in full as a formula or a statement.',
  '2. What the student wrote, compared with that rule: name every factor, divisor, sign, power, term, order, date or name that differs. Equivalent forms are the same.',
  '3. The verdict. If anything in step 2 differs, say the answer is not correct yet and which parts are right; never call it correct. If nothing differs, say the answer is correct.',
  'Something the student only left out around a right statement (an example, an explanation, a condition, the meaning of a letter) is not a mistake: the answer is correct, and you suggest what to add. A factor or divisor missing inside the formula is a mistake.',
  'Do not number the parts. End with the cited chunk ids.',
].join('\n')

// v4, history and biology: the word-by-word comparison above suits formulas. On open questions about facts it called
// right answers "not correct yet" for an unnamed date or another order of words. Here only a contradiction is a mistake.
// 24 history answers, twice each, 2026-12-31: all 24 right ones accepted, all 24 wrong ones refused.
const CHECK_FACTS_TASK = [
  'Give feedback on the student answer, addressing the student directly. The answer is already written: do not ask to recall anything first.',
  'The question is open: the student chooses which facts to write about. Check each statement of the student against the context, silently, and sort it:',
  '- CONTRADICTED: the context says something that cannot be true together with it (another year, person, country, side, cause, result, or a different event).',
  '- FINE: everything else. Fewer details, a rounder date (a century or a year instead of a day), other words, another order of items, a fact the context does not mention, and a missing example are all FINE.',
  'Then write, in this order:',
  '1. The verdict in one sentence. No contradicted statement: say plainly that the answer is correct. At least one: say that the answer is not correct yet.',
  '2. For every contradicted statement: what the student wrote and what the context says instead. If there is none, confirm the main point with one fact from the context.',
  '3. One suggestion of what to add to make the answer fuller, worded as an addition, never as a correction. If the context does not mention something the student wrote, you may say so here.',
  'Do not number the parts and do not mention these labels. End with the cited chunk ids.',
].join('\n')
const FACT_SUBJECTS: SubjectId[] = ['history', 'biology']

/** Builds the chat messages for RAG-grounded feedback on a written answer. */
export function buildFeedbackPrompt(input: FeedbackPromptInput): ChatMessage[] {
  const system = [
    genericSystemPrompt(input.supportLanguage),
    subjectPromptRules(input.subjectId),
  ]
    .filter(Boolean)
    .join('\n\n')

  const task = input.hintOnly
    ? 'Give ONE short hint that nudges the student toward the rule. Do not reveal the full answer.'
    : input.studentAnswer
      ? FACT_SUBJECTS.includes(input.subjectId)
        ? CHECK_FACTS_TASK
        : CHECK_ANSWER_TASK
      : 'Give feedback: what is correct, what to fix, and the rule that applies. End with the cited chunk ids.'

  const user = [
    `CONTEXT:\n${renderContext(input.retrieved)}`,
    `QUESTION:\n${input.question}`,
    input.studentAnswer ? `STUDENT ANSWER:\n${input.studentAnswer}` : '',
    `TASK:\n${task}`,
  ]
    .filter(Boolean)
    .join('\n\n')

  return [
    { role: 'system', content: system },
    { role: 'user', content: user },
  ]
}

export const ACTIVE_PROMPT_VERSION = PROMPT_VERSION

export { buildBaremGradePrompt, type BaremGradeInput } from './barem'
