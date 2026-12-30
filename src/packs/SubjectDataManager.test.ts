import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { SubjectDataManager } from './SubjectDataManager'
import { PACK_SCHEMA_VERSION, type SubjectPack } from './types'
import { db } from '@/storage'

function packJson(over: Partial<SubjectPack> = {}): SubjectPack {
  return {
    schemaVersion: PACK_SCHEMA_VERSION,
    subjectId: 'chemistry',
    embeddingModel: 'deterministic-stub',
    embeddingDim: 4,
    generatedAt: '2026-01-01T00:00:00.000Z',
    chunks: [],
    ...over,
  }
}

function stubFetch(pack: SubjectPack | null) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () =>
      pack === null
        ? ({ ok: false, status: 404 } as Response)
        : ({ ok: true, status: 200, json: async () => pack } as Response),
    ),
  )
}

const mgr = new SubjectDataManager('https://example.test/packs')

describe('SubjectDataManager — empty & synthetic pack status', () => {
  beforeEach(async () => {
    await db.downloadedPacks.clear()
    await db.chunks.clear()
    await db.topics.clear()
  })
  afterEach(() => vi.unstubAllGlobals())

  it('flags a downloaded 0-chunk pack as empty (clean-clone chemistry/math/russian)', async () => {
    stubFetch(packJson({ chunks: [] }))
    await mgr.download('chemistry')

    const status = await mgr.getStatus('chemistry')
    expect(status.downloaded).toBe(true)
    expect(status.chunkCount).toBe(0)
    expect(status.empty).toBe(true)
    expect(status.synthetic).toBe(false)
  })

  it('flags a synthetic demo pack, and does not mark it empty', async () => {
    stubFetch(
      packJson({
        synthetic: true,
        chunks: [
          {
            id: 'demo-chem-001',
            subjectId: 'chemistry',
            topicId: 'chem-bonding',
            language: 'ru',
            text: '[DEMO] ...',
            source: 'SYNTHETIC DEMO — self-authored, not exam or textbook material',
            gradeLevel: 9,
            embedding: [0.1, 0.2, 0.3, 0.4],
          },
        ],
      }),
    )
    await mgr.download('chemistry')

    const status = await mgr.getStatus('chemistry')
    expect(status.empty).toBe(false)
    expect(status.synthetic).toBe(true)
    expect(status.chunkCount).toBe(1)
  })

  it('a normal populated pack is neither empty nor synthetic', async () => {
    stubFetch(
      packJson({
        chunks: [
          {
            id: 'chem-1',
            subjectId: 'chemistry',
            topicId: 'chem-bonding',
            language: 'ru',
            text: 'real content',
            source: 'Chimie IX',
            gradeLevel: 9,
            embedding: [0.1, 0.2, 0.3, 0.4],
          },
        ],
      }),
    )
    await mgr.download('chemistry')

    const status = await mgr.getStatus('chemistry')
    expect(status.empty).toBe(false)
    expect(status.synthetic).toBe(false)
  })

  it('throws when the pack file is absent (truly unseeded clean clone)', async () => {
    stubFetch(null)
    await expect(mgr.download('chemistry')).rejects.toThrow(/HTTP 404/)

    const status = await mgr.getStatus('chemistry')
    expect(status.downloaded).toBe(false)
    expect(status.empty).toBeFalsy()
  })
})

describe('SubjectDataManager — per-grade packs (index.json manifest)', () => {
  const chunk = (id: string, grade: number) => ({
    id, subjectId: 'history', topicId: 't', language: 'ru' as const, text: id, source: 's', gradeLevel: grade, embedding: [1, 0, 0, 0],
  })
  const entry = (grade: number, model = 'bge-m3') => ({
    subjectId: 'history', grade, file: `history-${grade}.pack.json`, chunkCount: 1, bytes: 10, embeddingModel: model, embeddingDim: 4,
  })
  const files: Record<string, unknown> = {
    'index.json': { schemaVersion: PACK_SCHEMA_VERSION, generatedAt: '', packs: [entry(9), entry(10, '@cf/baai/bge-m3')] },
    'history-9.pack.json': packJson({ subjectId: 'history', embeddingModel: 'bge-m3', chunks: [chunk('h9', 9)] }),
    'history-10.pack.json': packJson({ subjectId: 'history', embeddingModel: '@cf/baai/bge-m3', chunks: [chunk('h10', 10)] }),
  }
  const requested: string[] = []

  beforeEach(async () => {
    await db.downloadedPacks.clear()
    await db.chunks.clear()
    requested.length = 0
    vi.stubGlobal('fetch', vi.fn(async (url: string) => {
      const name = url.split('/').pop()!
      requested.push(name)
      return name in files
        ? ({ ok: true, status: 200, json: async () => files[name] } as Response)
        : ({ ok: false, status: 404 } as Response)
    }))
  })
  afterEach(() => vi.unstubAllGlobals())

  it('downloads only the student grade', async () => {
    const m = new SubjectDataManager('https://example.test/packs')
    await m.download('history', 10)
    expect(requested).toEqual(['index.json', 'history-10.pack.json'])
    expect((await db.chunks.toArray()).map((c) => c.id)).toEqual(['h10'])
    expect((await m.getStatus('history')).grades).toEqual([10])
  })

  it('a grade without its own pack gets all of the subject’s packs (same model family is accepted)', async () => {
    const m = new SubjectDataManager('https://example.test/packs')
    await m.download('history', 7)
    expect((await db.chunks.toArray()).map((c) => c.id).sort()).toEqual(['h10', 'h9'])
  })

  it('changing grade: flagged for update, and re-download replaces the old grade', async () => {
    const m = new SubjectDataManager('https://example.test/packs')
    await m.download('history', 9)
    expect(await m.needsUpdate('history', 9)).toBe(false)
    expect(await m.needsUpdate('history', 10)).toBe(true)
    await m.download('history', 10)
    expect((await db.chunks.toArray()).map((c) => c.id)).toEqual(['h10'])
  })
})

describe('SubjectDataManager — a textbook in two languages, and corrected textbooks', () => {
  const chunk = (id: string, language: 'ru' | 'ro') => ({
    id, subjectId: 'math', topicId: 't', language, text: id, source: 's', gradeLevel: 9, embedding: [1, 0, 0, 0],
  })
  const entry = { subjectId: 'math', grade: 9, chunkCount: 1, bytes: 10, embeddingModel: 'bge-m3', embeddingDim: 4 }
  const pack = (id: string, language: 'ru' | 'ro') => packJson({ subjectId: 'math', embeddingModel: 'bge-m3', chunks: [chunk(id, language)] })
  const manifest = (ruVersion: string) => ({
    schemaVersion: PACK_SCHEMA_VERSION,
    generatedAt: '',
    packs: [{ ...entry, file: 'math-9.pack.json', version: ruVersion }],
    localized: [{ ...entry, file: 'math-9.ro.pack.json', version: 'r1', language: 'ro' }],
  })
  let files: Record<string, unknown>
  const ids = async () => (await db.chunks.toArray()).map((c) => c.id)
  const fresh = () => new SubjectDataManager('https://example.test/packs')

  beforeEach(async () => {
    await db.downloadedPacks.clear()
    await db.chunks.clear()
    files = {
      'index.json': manifest('a'),
      'math-9.pack.json?v=a': pack('ru-a', 'ru'),
      'math-9.pack.json?v=b': pack('ru-b', 'ru'),
      'math-9.ro.pack.json?v=r1': pack('ro', 'ro'),
    }
    vi.stubGlobal('fetch', vi.fn(async (url: string) => {
      const name = url.split('/').pop()!
      return name in files ? ({ ok: true, status: 200, json: async () => files[name] } as Response) : ({ ok: false, status: 404 } as Response)
    }))
  })
  afterEach(() => vi.unstubAllGlobals())

  it('follows the interface language: Romanian edition for ro, the default one for ru and en', async () => {
    const m = fresh()
    await m.download('math', 9, 'ro')
    expect(await ids()).toEqual(['ro'])
    expect(await m.updateIfNeeded('math', 9, 'ro')).toBe(false)
    expect(await m.updateIfNeeded('math', 9, 'en')).toBe(true)
    expect(await ids()).toEqual(['ru-a'])
    expect(await m.updateIfNeeded('math', 9, 'ru')).toBe(false)
  })

  it('quick changes of language end with one edition, the last one asked for', async () => {
    const m = fresh()
    await m.download('math', 9, 'ru')
    await Promise.all([m.updateIfNeeded('math', 9, 'ro'), m.updateIfNeeded('math', 9, 'ru'), m.updateIfNeeded('math', 9, 'ro')])
    expect(await ids()).toEqual(['ro'])
  })

  it('a corrected book replaces the one on the device', async () => {
    await fresh().download('math', 9, 'ru')
    files['index.json'] = manifest('b')
    expect(await fresh().updateIfNeeded('math', 9, 'ru')).toBe(true)
    expect(await ids()).toEqual(['ru-b'])
  })

  it('a device that downloaded before versions existed gets the current book once', async () => {
    const m = fresh()
    await m.download('math', 9, 'ru')
    await db.downloadedPacks.update('math', { files: undefined })
    expect(await m.updateIfNeeded('math', 9, 'ru')).toBe(true)
    expect(await m.updateIfNeeded('math', 9, 'ru')).toBe(false)
  })

  it('a failed update keeps the edition on the device, and nothing is fetched for a subject not downloaded', async () => {
    const m = fresh()
    expect(await m.updateIfNeeded('math', 9, 'ro')).toBe(false)
    await m.download('math', 9, 'ru')
    delete files['math-9.ro.pack.json?v=r1']
    await expect(m.updateIfNeeded('math', 9, 'ro')).rejects.toThrow(/404/)
    expect(await ids()).toEqual(['ru-a'])
  })
})
