/**
 * Builds subject packs (public/packs/<subject>.pack.json) by embedding the
 * authored chunk drafts. Uses Ollama bge-m3 (1024-dim, multilingual) when
 * reachable, otherwise falls back to the deterministic offline stub so the app
 * always has data.
 *
 * Run: npm run seed                  (all subjects; auto Ollama → fallback)
 *      npm run seed -- english       (only the given subject ids)
 *      EMBED_MODE=ollama npm run seed
 *      EMBED_MODE=deterministic npm run seed
 *      EMBED_MODE=openai-compatible npm run seed
 *        # OpenVINO Model Server (OVMS) / Workers AI / OpenAI embeddings. Config via env:
 *        #   EMBED_BASE_URL  (default http://localhost:8000/v3)
 *        #   EMBED_MODEL     (default bge-m3; must match EMBED_DIMENSIONS if set)
 *        #   EMBED_API_KEY   (optional bearer key for cloud endpoints)
 *        #   EMBED_DIMENSIONS (optional; positive integer — omit for bge-m3, it's 1024
 *        #                     natively and ignores OpenAI-style truncation)
 *
 * Per-grade packs (MoldSEF 2027): besides the legacy all-grades `<subject>.pack.json`
 * (written only while it fits Cloudflare Pages' 25 MiB file limit), every grade gets its own
 * `<subject>-<grade>.pack.json`, listed in `index.json` (PackManifest). The app downloads only
 * the student's grade, so whole textbooks fit — no more 300-chunk cap per book. Unchanged
 * chunks reuse their vectors from the previous packs in the output dir (same model + dim),
 * so re-seeding after an ingest only embeds what changed. CORPUS_DIR points at another
 * corpus/out (e.g. the private content repo).
 *
 * Books in a second language: `corpus/out/ro/<subject>-<grade>-ro.chunks.json` (the Romanian editions of
 * the mathematics and history textbooks) become `<subject>-<grade>.ro.pack.json`, listed under
 * `localized` in `index.json`. They never get into the default or the all-grades packs.
 *
 * `corpus/edition-differences.json` (next to corpus/out, optional) adds an editor's note to the fragments
 * where the two editions of a book disagree. See scripts/edition-notes.ts.
 *
 * `npm run seed` is production / public-fallback only: it embeds the
 * hand-authored `src/data/chunks/*.chunks.ts` drafts plus any locally-generated
 * `corpus/out/*.chunks.json`. It NEVER pulls in synthetic demo content — that is
 * `npm run seed:demo` (scripts/seed-demo.ts), which calls `seedPacks({
 * includeDemo: true })`. See docs/JUDGE_REPRODUCIBILITY.md.
 */
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'
import { chunkDraftsBySubject, type ChunkDraft } from '@/data/chunks'
import { demoChunkDraftsBySubject } from '@/data/chunks/demo'
import { listSubjects } from '@/data/subjectRegistry'
import {
  resolveEmbeddingProvider,
  type EmbeddingFactoryOptions,
  type EmbeddingMode,
  type EmbeddingProvider,
  bareModelName,
} from '@/rag/embeddings'
import {
  PACK_MANIFEST_FILE,
  PACK_MAX_BYTES,
  PACK_SCHEMA_VERSION,
  type LocalizedPackEntry,
  type PackManifest,
  type PackManifestEntry,
  type SubjectPack,
} from '@/packs/types'
import type { Chunk } from '@/types'
import { applyEditionNotes, loadEditionDifferences } from './edition-notes'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT_DIR = process.env.PACKS_OUT_DIR ?? join(__dirname, '..', 'public', 'packs')
const CORPUS_OUT_DIR = process.env.CORPUS_DIR ?? join(__dirname, '..', 'corpus', 'out')

/** Languages of the second editions, each in its own folder of the corpus. */
const LOCALIZED_LANGUAGES = ['ro'] as const

/**
 * Generated chunk drafts (scripts/ingest-pdf.ts output) live alongside the
 * hand-authored TS drafts, named `<subjectId>-<grade>-<lang>.chunks.json`.
 * A subject can have zero, one, or several of these (e.g. chemistry-9-ru +
 * chemistry-12-ru). Missing corpus/out/ (not every checkout runs the PDF
 * pipeline) is not an error — just no generated content to add.
 */
async function loadGeneratedChunks(subjectId: string, corpusDir = CORPUS_OUT_DIR): Promise<ChunkDraft[]> {
  let files: string[]
  try {
    files = await readdir(corpusDir)
  } catch {
    return []
  }
  const matches = files.filter((f) => f.startsWith(`${subjectId}-`) && f.endsWith('.chunks.json'))
  const drafts: ChunkDraft[] = []
  for (const f of matches) {
    const parsed = JSON.parse(await readFile(join(corpusDir, f), 'utf8')) as ChunkDraft[]
    drafts.push(...parsed)
  }
  return drafts
}

/**
 * Chunk ids must be unique within a subject: the app stores chunks by id (IndexedDB key),
 * the embedding cache is keyed by id, and golden sets cite ids. Two books of one subject and
 * grade ingested without distinct ids (e.g. English A2 and B1 for grade 10, both numbered
 * `english-10-en-001…`) would silently overwrite each other on the student's device.
 * Throws with the colliding ids; fix by re-ingesting one book with `--id-tag`.
 */
export function assertUniqueChunkIds(subjectId: string, drafts: Pick<ChunkDraft, 'id'>[]): void {
  const seen = new Set<string>()
  const dups = new Set<string>()
  for (const d of drafts) {
    if (seen.has(d.id)) dups.add(d.id)
    seen.add(d.id)
  }
  if (dups.size > 0) {
    const sample = [...dups].slice(0, 5).join(', ')
    throw new Error(
      `[seed] ${subjectId}: ${dups.size} duplicate chunk id(s), e.g. ${sample}. ` +
        'Two corpus files number their chunks the same way; give one book its own --id-tag in ingest-pdf.',
    )
  }
}

/** Cloud backends (Workers AI in particular) occasionally drop a connection or
 * time out under the sustained load of a multi-thousand-chunk run — retrying
 * the single failed request is far cheaper than losing an hour-long subject
 * run to one transient blip. */
async function embedWithRetry(
  embedder: EmbeddingProvider,
  text: string,
  attempts = 4,
): Promise<number[]> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await embedder.embed(text)
    } catch (err) {
      if (attempt >= attempts) throw err
      const delayMs = 500 * 2 ** (attempt - 1)
      console.warn(`[seed]   embed retry ${attempt}/${attempts - 1} after error: ${(err as Error).message} (waiting ${delayMs}ms)`)
      await new Promise((resolve) => setTimeout(resolve, delayMs))
    }
  }
}

/** Bounded-concurrency map — sequential embedding of a full textbook's worth
 * of chunks (hundreds to low thousands) is slow enough to be annoying, but
 * unbounded parallelism can overwhelm a local Ollama/OVMS instance. */
const cacheKey = (id: string, text: string) => `${id}|${createHash('sha1').update(text).digest('hex')}`

/** Vectors of chunks in the packs already in `dir`, if they were built with the same model
 * (bare name, e.g. Ollama `bge-m3` = Workers AI `@cf/baai/bge-m3`, verified cosine 1.0000 by
 * scripts/verify-embedding-space.ts) and dimension. */
async function loadEmbeddingCache(dir: string, embedder: EmbeddingProvider): Promise<Map<string, number[]>> {
  const cache = new Map<string, number[]>()
  if (embedder.modelId === 'deterministic-stub') return cache
  let files: string[]
  try {
    files = (await readdir(dir)).filter((f) => f.endsWith('.pack.json'))
  } catch {
    return cache
  }
  for (const f of files) {
    try {
      const pack = JSON.parse(await readFile(join(dir, f), 'utf8')) as SubjectPack
      if (bareModelName(pack.embeddingModel) !== bareModelName(embedder.modelId)) continue
      if (pack.embeddingDim !== embedder.dim) continue
      for (const c of pack.chunks) cache.set(cacheKey(c.id, c.text), c.embedding)
    } catch {
      // unreadable / partial pack — just no cache from it
    }
  }
  return cache
}

async function embedAll(
  drafts: ChunkDraft[],
  embedder: EmbeddingProvider,
  concurrency = 4,
  cache: Map<string, number[]> = new Map(),
): Promise<Chunk[]> {
  const results: Chunk[] = new Array(drafts.length)
  let next = 0
  let done = 0
  let reused = 0
  async function worker(): Promise<void> {
    for (;;) {
      const i = next++
      if (i >= drafts.length) return
      const draft = drafts[i]!
      const cached = cache.get(cacheKey(draft.id, draft.text))
      if (cached) reused++
      const embedding = cached ?? (await embedWithRetry(embedder, draft.text))
      results[i] = { ...draft, embedding }
      done++
      if (done % 50 === 0 || done === drafts.length) {
        console.log(`[seed]   embedded ${done}/${drafts.length} (${reused} reused)`)
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, drafts.length) }, worker))
  return results
}

/** Rounds to 5 decimals before serializing — bge-m3's own precision is far
 * coarser than float64's default ~17-significant-digit JSON stringification
 * (e.g. "0.0006489753723144531" vs the "0.00065" this produces), and that
 * gap alone was pushing packs over Cloudflare Pages' 25 MiB per-file limit
 * (see docs/DEPLOY_CLOUDFLARE.md — math.pack.json still cleared it at 6
 * decimals). 5 decimals is still ~100x finer than cosine similarity ranking
 * needs. */
function roundEmbedding(vec: number[]): number[] {
  return vec.map((v) => Math.round(v * 1e5) / 1e5)
}

function factoryOptions(mode: EmbeddingMode): EmbeddingFactoryOptions {
  const dimsRaw = process.env.EMBED_DIMENSIONS
  const dims = dimsRaw === undefined ? undefined : Number(dimsRaw)
  if (dims !== undefined && (!Number.isInteger(dims) || dims <= 0)) {
    throw new Error(`EMBED_DIMENSIONS must be a positive integer, got: "${dimsRaw}"`)
  }

  if (mode === 'openai-compatible') {
    return {
      mode,
      openaiCompatible: {
        baseUrl: process.env.EMBED_BASE_URL ?? 'http://localhost:8000/v3',
        model: process.env.EMBED_MODEL ?? 'bge-m3',
        ...(process.env.EMBED_API_KEY ? { apiKey: process.env.EMBED_API_KEY } : {}),
        ...(dims !== undefined ? { dimensions: dims, expectedDim: dims } : {}),
      },
    }
  }
  return { mode }
}

export interface SeedOptions {
  /** Subject-id filter. Empty / omitted = every registered subject. */
  only?: string[]
  /** Embedding mode. Defaults to `EMBED_MODE` env, then `'auto'`. */
  mode?: EmbeddingMode
  /**
   * Fill subjects that would otherwise have ZERO chunks with the self-authored
   * synthetic drafts from `src/data/chunks/demo/`, and tag those packs
   * `synthetic: true`. Off by default — only `npm run seed:demo` sets this.
   * Subjects that already have real (authored or corpus/out) chunks are never
   * touched, so a regenerated real corpus is never clobbered by demo content.
   */
  includeDemo?: boolean
  /** Output directory for `<subject>.pack.json`. Defaults to `public/packs/`. */
  outDir?: string
  /** Directory of generated `<subject>-<grade>-<lang>.chunks.json`. Defaults to CORPUS_DIR or corpus/out. */
  corpusDir?: string
}

export interface SeedResult {
  subjectId: string
  chunkCount: number
  synthetic: boolean
  /** Per-grade pack files written for this subject. */
  grades: PackManifestEntry[]
  /** The same for the books in a second language. */
  localized: LocalizedPackEntry[]
  /** False when the all-grades `<subject>.pack.json` was too big and was not written. */
  legacyWritten: boolean
}

/** Changes only when a text changes (or its topic), not with the build date. */
const packVersion = (chunks: Chunk[]) =>
  createHash('sha1').update(chunks.map((c) => `${c.id}|${c.topicId}|${c.text}`).join('\n')).digest('hex').slice(0, 10)

/** Writes a pack, refusing anything over the Pages per-file limit. Returns its size in bytes. */
async function writePack(file: string, pack: SubjectPack, enforceLimit: boolean): Promise<number | undefined> {
  const json = JSON.stringify(pack)
  const bytes = Buffer.byteLength(json, 'utf8')
  if (bytes > PACK_MAX_BYTES) {
    if (enforceLimit) {
      throw new Error(`${file}: ${(bytes / 2 ** 20).toFixed(1)} MiB exceeds the ${PACK_MAX_BYTES / 2 ** 20} MiB pack limit`)
    }
    return undefined
  }
  await writeFile(file, json, 'utf8')
  return bytes
}

async function readManifest(dir: string): Promise<PackManifest | undefined> {
  try {
    return JSON.parse(await readFile(join(dir, PACK_MANIFEST_FILE), 'utf8')) as PackManifest
  } catch {
    return undefined
  }
}

/**
 * Core seeding routine, shared by `npm run seed` and `npm run seed:demo`.
 * Returns one row per seeded subject.
 */
export async function seedPacks(options: SeedOptions = {}): Promise<SeedResult[]> {
  const mode = options.mode ?? ((process.env.EMBED_MODE as EmbeddingMode) || 'auto')
  const outDir = options.outDir ?? OUT_DIR
  const embedder = await resolveEmbeddingProvider(factoryOptions(mode))
  console.log(`[seed] embedding model: ${embedder.modelId} (mode=${mode})${options.includeDemo ? ' — DEMO run (synthetic fallback enabled)' : ''}`)

  await mkdir(outDir, { recursive: true })
  const cache = await loadEmbeddingCache(outDir, embedder)
  if (cache.size > 0) console.log(`[seed] embedding cache: ${cache.size} vectors from existing packs`)
  // Keep other subjects' entries when seeding a subset.
  const previous = await readManifest(outDir)

  const differences = await loadEditionDifferences(join(options.corpusDir ?? CORPUS_OUT_DIR, '..', 'edition-differences.json'))
  const only = new Set(options.only ?? [])
  const subjects = listSubjects().filter((s) => only.size === 0 || only.has(s.id))
  const seeded: SeedResult[] = []

  for (const subject of subjects) {
    const authored = chunkDraftsBySubject[subject.id] ?? []
    const generated = applyEditionNotes(await loadGeneratedChunks(subject.id, options.corpusDir), differences)
    let drafts: ChunkDraft[] = [...authored, ...generated]
    let synthetic = false

    if (drafts.length === 0 && options.includeDemo) {
      const demo = demoChunkDraftsBySubject[subject.id] ?? []
      if (demo.length > 0) {
        drafts = demo
        synthetic = true
        console.log(`[seed] ${subject.id}: no real corpus — using ${demo.length} SYNTHETIC demo chunks`)
      }
    }

    assertUniqueChunkIds(subject.id, drafts)

    if (generated.length > 0) {
      console.log(`[seed] ${subject.id}: ${authored.length} authored + ${generated.length} generated (corpus/out/)`)
    }

    const chunks = (await embedAll(drafts, embedder, 4, cache)).map((c) => ({ ...c, embedding: roundEmbedding(c.embedding) }))
    const makePack = (cs: Chunk[]): SubjectPack => ({
      schemaVersion: PACK_SCHEMA_VERSION,
      subjectId: subject.id,
      embeddingModel: embedder.modelId,
      embeddingDim: embedder.dim,
      generatedAt: new Date().toISOString(),
      ...(synthetic ? { synthetic: true } : {}),
      chunks: cs,
    })

    // Legacy all-grades pack, for clients without manifest support — only while it fits.
    const legacyFile = join(outDir, `${subject.id}.pack.json`)
    const legacyBytes = await writePack(legacyFile, makePack(chunks), false)
    if (legacyBytes === undefined) {
      // An older all-grades file would otherwise stay behind with stale content.
      await rm(legacyFile, { force: true })
      console.log(`[seed] ${subject.id}: all-grades pack is over the limit — per-grade packs only`)
    }

    const grades: PackManifestEntry[] = []
    for (const grade of [...new Set(chunks.map((c) => c.gradeLevel))].sort((a, b) => a - b)) {
      const gradeChunks = chunks.filter((c) => c.gradeLevel === grade)
      const file = `${subject.id}-${grade}.pack.json`
      const bytes = (await writePack(join(outDir, file), makePack(gradeChunks), true))!
      grades.push({
        subjectId: subject.id,
        grade,
        file,
        version: packVersion(gradeChunks),
        chunkCount: gradeChunks.length,
        bytes,
        embeddingModel: embedder.modelId,
        embeddingDim: embedder.dim,
        ...(synthetic ? { synthetic: true } : {}),
      })
      console.log(`[seed] wrote ${file} (${gradeChunks.length} chunks, ${(bytes / 2 ** 20).toFixed(1)} MiB)`)
    }

    const localized: LocalizedPackEntry[] = []
    for (const language of LOCALIZED_LANGUAGES) {
      const extra = applyEditionNotes(await loadGeneratedChunks(subject.id, join(options.corpusDir ?? CORPUS_OUT_DIR, language)), differences)
      assertUniqueChunkIds(subject.id, [...drafts, ...extra])
      const embedded = (await embedAll(extra, embedder, 4, cache)).map((c) => ({ ...c, embedding: roundEmbedding(c.embedding) }))
      for (const grade of [...new Set(embedded.map((c) => c.gradeLevel))].sort((a, b) => a - b)) {
        const gradeChunks = embedded.filter((c) => c.gradeLevel === grade)
        const file = `${subject.id}-${grade}.${language}.pack.json`
        const bytes = (await writePack(join(outDir, file), makePack(gradeChunks), true))!
        localized.push({ subjectId: subject.id, grade, language, file, version: packVersion(gradeChunks), chunkCount: gradeChunks.length, bytes, embeddingModel: embedder.modelId, embeddingDim: embedder.dim })
        console.log(`[seed] wrote ${file} (${gradeChunks.length} chunks, ${(bytes / 2 ** 20).toFixed(1)} MiB)`)
      }
    }
    seeded.push({ subjectId: subject.id, chunkCount: chunks.length, synthetic, grades, localized, legacyWritten: legacyBytes !== undefined })
  }

  const seededIds = new Set(seeded.map((s) => s.subjectId))
  const localized = [
    ...(previous?.localized ?? []).filter((p) => !seededIds.has(p.subjectId)),
    ...seeded.flatMap((s) => s.localized),
  ].sort((a, b) => a.subjectId.localeCompare(b.subjectId) || a.grade - b.grade)
  const manifest: PackManifest = {
    schemaVersion: PACK_SCHEMA_VERSION,
    generatedAt: new Date().toISOString(),
    packs: [
      ...(previous?.packs ?? []).filter((p) => !seededIds.has(p.subjectId)),
      ...seeded.flatMap((s) => s.grades),
    ].sort((a, b) => a.subjectId.localeCompare(b.subjectId) || a.grade - b.grade),
    ...(localized.length > 0 ? { localized } : {}),
  }
  await writeFile(join(outDir, PACK_MANIFEST_FILE), JSON.stringify(manifest, null, 2) + '\n', 'utf8')
  console.log(`[seed] wrote ${PACK_MANIFEST_FILE} (${manifest.packs.length} per-grade packs)`)
  return seeded
}

async function main(): Promise<void> {
  // Optional subject-id filter from argv keeps unrelated packs untouched.
  const seeded = await seedPacks({ only: process.argv.slice(2) })
  const empty = seeded.filter((s) => s.chunkCount === 0).map((s) => s.subjectId)
  if (empty.length > 0) {
    console.log(
      `[seed] note: ${empty.join(', ')} produced empty packs (no public corpus). ` +
        `Regenerate locally, or run \`npm run seed:demo\` for synthetic demo content. ` +
        `See docs/JUDGE_REPRODUCIBILITY.md.`,
    )
  }
  console.log('[seed] done.')
}

// Only run the CLI when invoked directly (`tsx scripts/seed-packs.ts`), not when
// imported by scripts/seed-demo.ts or a test.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error('[seed] failed:', err)
    process.exit(1)
  })
}
