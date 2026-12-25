import { describe, it, expect } from 'vitest'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import type { PackManifest, SubjectPack } from '@/packs/types'
import { mkdir, writeFile } from 'node:fs/promises'
import { seedPacks } from './seed-packs'

async function seedInto(only: string[], includeDemo: boolean) {
  const dir = await mkdtemp(join(tmpdir(), 'seed-test-'))
  try {
    const seeded = await seedPacks({ only, includeDemo, mode: 'deterministic', outDir: dir })
    const packs: Record<string, SubjectPack> = {}
    for (const s of seeded) {
      packs[s.subjectId] = JSON.parse(
        await readFile(join(dir, `${s.subjectId}.pack.json`), 'utf8'),
      ) as SubjectPack
    }
    return { seeded, packs }
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

describe('npm run seed (public / production) — copyright-safe by construction', () => {
  it('leaves chemistry / math / russian empty and untagged', async () => {
    const { seeded, packs } = await seedInto(['chemistry', 'math', 'russian'], false)
    for (const row of seeded) {
      expect(row).toMatchObject({ chunkCount: 0, synthetic: false })
      expect(packs[row.subjectId]!.chunks).toHaveLength(0)
      expect(packs[row.subjectId]!.synthetic).toBeUndefined()
    }
  })

  it('still seeds the hand-authored public-fallback subjects', async () => {
    const { seeded } = await seedInto(['biology', 'history'], false)
    expect(seeded.find((s) => s.subjectId === 'biology')!.chunkCount).toBeGreaterThan(0)
    expect(seeded.every((s) => !s.synthetic)).toBe(true)
  })
})

describe('npm run seed:demo — synthetic fallback', () => {
  it('fills each empty subject with a synthetic-tagged pack (5–8 chunks)', async () => {
    const { seeded, packs } = await seedInto(['chemistry', 'math', 'russian'], true)
    for (const row of seeded) {
      expect(row.synthetic).toBe(true)
      expect(row.chunkCount).toBeGreaterThanOrEqual(5)
      expect(row.chunkCount).toBeLessThanOrEqual(8)
      const pack = packs[row.subjectId]!
      expect(pack.synthetic).toBe(true)
      expect(pack.chunks.every((c) => c.id.startsWith('demo-'))).toBe(true)
      expect(pack.chunks.every((c) => c.embedding.length === pack.embeddingDim)).toBe(true)
    }
  })

  it('does NOT overwrite a subject that already has real authored chunks', async () => {
    const { seeded, packs } = await seedInto(['biology'], true)
    const bio = seeded.find((s) => s.subjectId === 'biology')!
    expect(bio.synthetic).toBe(false)
    expect(packs.biology!.synthetic).toBeUndefined()
    expect(packs.biology!.chunks.every((c) => !c.id.startsWith('demo-'))).toBe(true)
  })
})

describe('per-grade packs', () => {
  it('writes one pack per grade plus an index.json manifest; whole books, no chunk cap', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'seed-grade-'))
    const corpus = join(dir, 'corpus')
    try {
      await mkdir(corpus)
      const draft = (i: number, grade: number) => ({
        id: `history-${grade}-ru-${i}`, subjectId: 'history', topicId: `t${i % 7}`, language: 'ru',
        text: `Глава ${i}: текст урока ${grade} класса`, source: 'test', gradeLevel: grade, metadata: { pageFrom: i },
      })
      await writeFile(join(corpus, 'history-10-ru.chunks.json'), JSON.stringify(Array.from({ length: 450 }, (_, i) => draft(i, 10))))
      const out = join(dir, 'packs')
      const [row] = await seedPacks({ only: ['history'], mode: 'deterministic', outDir: out, corpusDir: corpus })
      const g10 = row!.grades.find((g) => g.grade === 10)!
      expect(g10).toMatchObject({ file: 'history-10.pack.json', chunkCount: 450 })
      const pack = JSON.parse(await readFile(join(out, 'history-10.pack.json'), 'utf8')) as SubjectPack
      expect(pack.chunks.every((c) => c.gradeLevel === 10)).toBe(true)
      const manifest = JSON.parse(await readFile(join(out, 'index.json'), 'utf8')) as PackManifest
      expect(manifest.packs.map((p) => p.file)).toContain('history-10.pack.json')
      // Hand-authored history chunks keep their own grade in a separate pack.
      expect(manifest.packs.filter((p) => p.subjectId === 'history').length).toBeGreaterThan(1)
      expect(manifest.packs.every((p) => p.bytes > 0)).toBe(true)
    } finally {
      await rm(dir, { recursive: true, force: true })
    }
  })
})

describe('all-grades pack over the size limit', () => {
  it('is not written, and a stale one from an earlier run is removed', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'seed-legacy-'))
    const corpus = join(dir, 'corpus')
    const out = join(dir, 'packs')
    try {
      await mkdir(corpus)
      await mkdir(out)
      await writeFile(join(out, 'history.pack.json'), '{"stale":true}')
      // Long texts: each grade fits the limit, both together do not.
      for (const grade of [10, 11]) {
        const drafts = Array.from({ length: 1900 }, (_, i) => ({
          id: `history-${grade}-ru-${i}`, subjectId: 'history', topicId: `t${i % 7}`, language: 'ru',
          text: `Урок ${i} истории ${grade} класса. ` + "слово ".repeat(600), source: 'test', gradeLevel: grade, metadata: { pageFrom: i },
        }))
        await writeFile(join(corpus, `history-${grade}-ru.chunks.json`), JSON.stringify(drafts))
      }
      const [row] = await seedPacks({ only: ['history'], mode: 'deterministic', outDir: out, corpusDir: corpus })
      expect(row!.legacyWritten).toBe(false)
      await expect(readFile(join(out, 'history.pack.json'), 'utf8')).rejects.toMatchObject({ code: 'ENOENT' })
      expect(row!.grades.map((g) => g.grade)).toEqual(expect.arrayContaining([10, 11]))
    } finally {
      await rm(dir, { recursive: true, force: true })
    }
  }, 120_000)
})
