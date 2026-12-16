import type { SubjectId } from '@/types'
import { cosineSimilarity } from './cosine'
import type { EmbeddingProvider } from './embeddings'

/**
 * Off-topic gate for subjects whose textbooks are themselves about everyday
 * life. On the English packs a threshold on the best textbook cosine cannot
 * tell "where can I buy cheap sneakers online?" from a real student question:
 * both land around 0.45–0.55. What does separate them is whether the question
 * is closer to a generic everyday-assistant request than to the textbook.
 *
 * EXPERIMENTAL, off by default (decision D28). Rule v2 (pre-registered
 * 2026-12-17): for a gated subject the result is
 * insufficient when maxCos < OFF_TOPIC_CEILING, everyday − maxCos >
 * OFF_TOPIC_MARGIN and everyday − intent > OFF_TOPIC_INTENT_MARGIN, where
 * everyday / intent are the best cosines to OFF_TOPIC_ANCHORS /
 * LANGUAGE_INTENT_ANCHORS. The intent anchors keep vocabulary questions on
 * everyday themes ("idioms about money") from being flagged; v1 without them
 * flagged 5 of 30 student questions. Strong textbook matches (≥ the ceiling)
 * are never overridden.
 *
 * Why it is off: on two held-out sets it caught far more off-topic English
 * questions (v1: 25/30 vs 17/30; v2: 22/30 vs 11/30), but it also flagged real
 * student questions asking for vocabulary on everyday themes (v1: 5/30,
 * v2: 3/27 vs 2 allowed) — "vocabulary about money and banking" is both. Turn
 * it on per call with RetrieveOptions.offTopicGate.
 */
export const OFF_TOPIC_ANCHORS: readonly string[] = [
  'Buying things: prices, shops, discounts, where to buy something online',
  'Technology support: phones, computers, apps, accounts, passwords, internet',
  'Transport and travel booking: tickets, flights, taxis, hotels, visas',
  'Weather forecast for today or tomorrow',
  'Sports results, match scores and the latest news',
  'Money and banking: payments, transfers, loans, investments, exchange rates',
  'Health and medicine: symptoms, illness, what medicine to take',
  'Home and car repair, maintenance and tools',
  'Streaming subscriptions, social media and games',
  'Government services, documents, taxes and the law',
  'Покупки: цены, магазины, где купить',
  'Техподдержка: телефон, компьютер, приложения, пароли',
  'Транспорт и поездки: билеты, такси, визы',
  'Прогноз погоды',
  'Результаты матчей и новости',
  'Деньги и банк: платежи, переводы, кредиты',
  'Здоровье: симптомы, лекарства',
  'Ремонт дома и машины',
  'Подписки, соцсети и игры',
  'Госуслуги, документы, налоги',
]

/** What a question about learning English looks like (en and ru). */
export const LANGUAGE_INTENT_ANCHORS: readonly string[] = [
  'English grammar: tenses, verbs, sentence structure and rules',
  'English vocabulary: words, phrases and idioms on a topic',
  'Writing in English: letters, emails, essays and reports',
  'Speaking in English: how to say, describe, discuss and present',
  'Reading and understanding a text, story or poem from the English lesson',
  'Грамматика английского языка: времена, правила',
  'Английские слова, выражения и идиомы по теме',
  'Как написать письмо или эссе на английском',
  'Как сказать или рассказать по-английски',
  'Текст или рассказ из учебника английского',
]

/** Subjects the gate is on for by default. Empty: see D28 above. */
export const OFF_TOPIC_GATED_SUBJECTS: ReadonlySet<SubjectId> = new Set<SubjectId>()
export const OFF_TOPIC_MARGIN = 0
export const OFF_TOPIC_CEILING = 0.6
export const OFF_TOPIC_INTENT_MARGIN = 0.03

export interface AnchorSet {
  everyday: number[][]
  intent: number[][]
}

/** Per-embedder cache: anchors are embedded once per model, not per question. */
const anchorCache = new WeakMap<EmbeddingProvider, Promise<AnchorSet>>()

export function anchorVectors(embedder: EmbeddingProvider): Promise<AnchorSet> {
  let p = anchorCache.get(embedder)
  if (!p) {
    p = (async () => ({
      everyday: await Promise.all(OFF_TOPIC_ANCHORS.map((a) => embedder.embed(a))),
      intent: await Promise.all(LANGUAGE_INTENT_ANCHORS.map((a) => embedder.embed(a))),
    }))()
    // A failed attempt must not stick: the next question retries.
    p.catch(() => anchorCache.delete(embedder))
    anchorCache.set(embedder, p)
  }
  return p
}

export function maxAnchorSimilarity(queryVec: number[], anchors: number[][]): number {
  return anchors.reduce((m, a) => Math.max(m, cosineSimilarity(queryVec, a)), -Infinity)
}

/** True when the question looks like an everyday request rather than a textbook one. */
export function isOffTopic(
  maxCos: number,
  everyday: number,
  intent: number,
  margin = OFF_TOPIC_MARGIN,
  ceiling = OFF_TOPIC_CEILING,
  intentMargin = OFF_TOPIC_INTENT_MARGIN,
): boolean {
  return maxCos < ceiling && everyday - maxCos > margin && everyday - intent > intentMargin
}

/**
 * Applies the gate. Returns undefined when it does not apply or the anchors
 * cannot be embedded (fail open: `insufficient` is only a warning banner).
 */
export async function offTopicVerdict(
  embedder: EmbeddingProvider,
  queryVec: number[],
  maxCos: number,
): Promise<{ offTopic: boolean; everyday: number; intent: number } | undefined> {
  if (!(maxCos < OFF_TOPIC_CEILING)) return { offTopic: false, everyday: Number.NaN, intent: Number.NaN }
  let anchors: AnchorSet
  try {
    anchors = await anchorVectors(embedder)
  } catch {
    return undefined
  }
  const everyday = maxAnchorSimilarity(queryVec, anchors.everyday)
  const intent = maxAnchorSimilarity(queryVec, anchors.intent)
  return { offTopic: isOffTopic(maxCos, everyday, intent), everyday, intent }
}
