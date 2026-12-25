import { describe, it, expect } from 'vitest'
import {
  isOffTopic,
  LANGUAGE_INTENT_ANCHORS,
  OFF_TOPIC_ANCHORS,
  OFF_TOPIC_GATED_SUBJECTS,
} from './offTopicGate'
import { InMemoryChunkSource, retrieveOrDegrade, retrieveRelevantChunks } from './retrieve'
import type { EmbeddingProvider } from './embeddings'
import type { Chunk } from '@/types'

const norm = (v: number[]) => {
  const n = Math.hypot(...v)
  return v.map((x) => x / n)
}

// Axis 0 = everyday requests, axis 1 = learning English, axis 2 = the textbook.
const EVERYDAY = [1, 0, 0]
const INTENT = [0, 1, 0]
const QUERIES: Record<string, number[]> = {
  'where can I buy cheap sneakers online': norm([0.8, 0.1, 0.55]), // textbook cos ≈ 0.56
  'vocabulary about money and banking': norm([0.6, 0.6, 0.55]), // everyday ≈ intent
  'present perfect': norm([0.1, 0.3, 0.95]), // strong textbook match (≥ 0.6)
}

function fakeEmbedder(opts: { failAnchors?: () => boolean } = {}): EmbeddingProvider & { calls: string[] } {
  const calls: string[] = []
  return {
    modelId: 'bge-m3',
    dim: 3,
    calls,
    async embed(text: string) {
      calls.push(text)
      if (OFF_TOPIC_ANCHORS.includes(text) || LANGUAGE_INTENT_ANCHORS.includes(text)) {
        if (opts.failAnchors?.()) throw new Error('embedding service down')
        return OFF_TOPIC_ANCHORS.includes(text) ? EVERYDAY : INTENT
      }
      const v = QUERIES[text]
      if (!v) throw new Error(`no vector for ${text}`)
      return v
    },
  }
}

const chunks: Chunk[] = [
  {
    id: 'en-1',
    subjectId: 'english',
    topicId: 'english-general',
    language: 'en',
    text: 'Unit 3. Shopping and money',
    source: 'test',
    gradeLevel: 10,
    embedding: [0, 0, 1],
  },
]
const plain = { subjectId: 'english' as const, hybrid: false, rerank: false }

describe('isOffTopic', () => {
  it('flags a question closer to an everyday request than to the textbook and to learning English', () => {
    expect(isOffTopic(0.5, 0.6, 0.4)).toBe(true)
  })
  it('never overrides a strong textbook match', () => {
    expect(isOffTopic(0.6, 0.9, 0.1)).toBe(false)
  })
  it('keeps a question whose best textbook match beats the everyday anchors', () => {
    expect(isOffTopic(0.55, 0.54, 0.1)).toBe(false)
  })
  it('keeps a vocabulary question on an everyday theme (intent within the margin)', () => {
    expect(isOffTopic(0.5, 0.6, 0.58)).toBe(false)
  })
})

describe('off-topic gate in retrieval', () => {
  it('is off by default for every subject (D28)', async () => {
    expect(OFF_TOPIC_GATED_SUBJECTS.size).toBe(0)
    const emb = fakeEmbedder()
    const r = await retrieveRelevantChunks('where can I buy cheap sneakers online', emb, new InMemoryChunkSource(chunks), plain)
    expect(r.insufficient).toBe(false)
    expect(r.offTopic).toBeUndefined()
    expect(emb.calls).toHaveLength(1)
  })

  it('marks an everyday request insufficient when switched on', async () => {
    const r = await retrieveRelevantChunks('where can I buy cheap sneakers online', fakeEmbedder(), new InMemoryChunkSource(chunks), {
      ...plain,
      offTopicGate: true,
    })
    expect(r.results[0]?.similarity ?? 0).toBeGreaterThanOrEqual(0.46)
    expect(r.insufficient).toBe(true)
    expect(r.offTopic).toBe(true)
  })

  it('lets a vocabulary question on an everyday theme through', async () => {
    const r = await retrieveRelevantChunks('vocabulary about money and banking', fakeEmbedder(), new InMemoryChunkSource(chunks), {
      ...plain,
      offTopicGate: true,
    })
    expect(r.insufficient).toBe(false)
    expect(r.offTopic).toBeUndefined()
  })

  it('does not embed the anchors when the textbook match is strong', async () => {
    const emb = fakeEmbedder()
    const r = await retrieveRelevantChunks('present perfect', emb, new InMemoryChunkSource(chunks), { ...plain, offTopicGate: true })
    expect(r.insufficient).toBe(false)
    expect(emb.calls).toEqual(['present perfect'])
  })

  it('fails open when the anchors cannot be embedded, and retries next time', async () => {
    let down = true
    const emb = fakeEmbedder({ failAnchors: () => down })
    const src = new InMemoryChunkSource(chunks)
    const q = 'where can I buy cheap sneakers online'
    const first = await retrieveOrDegrade(q, emb, src, { ...plain, offTopicGate: true })
    expect(first.insufficient).toBe(false)
    expect(first.unavailable).toBeUndefined()
    down = false
    const second = await retrieveOrDegrade(q, emb, src, { ...plain, offTopicGate: true })
    expect(second.offTopic).toBe(true)
  })

  it('embeds the anchors once per embedder', async () => {
    const emb = fakeEmbedder()
    const src = new InMemoryChunkSource(chunks)
    const q = 'where can I buy cheap sneakers online'
    await retrieveRelevantChunks(q, emb, src, { ...plain, offTopicGate: true })
    await retrieveRelevantChunks(q, emb, src, { ...plain, offTopicGate: true })
    const anchorCalls = emb.calls.filter((c) => c !== q)
    expect(anchorCalls).toHaveLength(OFF_TOPIC_ANCHORS.length + LANGUAGE_INTENT_ANCHORS.length)
  })
})
