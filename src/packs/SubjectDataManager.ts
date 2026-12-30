import type { InterfaceLanguage, SubjectId } from '@/types'
import { contentRepo, packRepo, type DownloadedPack } from '@/storage'
import { getSubject } from '@/data/subjectRegistry'
import { bareModelName } from '@/rag/embeddings/types'
import {
  PACK_MANIFEST_FILE,
  PACK_SCHEMA_VERSION,
  type PackManifest,
  type PackManifestEntry,
  type SubjectPack,
} from './types'

/**
 * Which per-grade packs a student needs: their own grade's pack(s); if the subject has none
 * for that grade (or no grade is known), all of the subject's packs — same fallback as
 * topicsForStudent, so a grade without its own material still gets something. When the grade's
 * textbook also exists in the student's interface language, that edition replaces the default one.
 */
export function packsFor(
  manifest: PackManifest | undefined,
  subjectId: SubjectId,
  grade?: number,
  lang?: InterfaceLanguage,
): PackManifestEntry[] {
  const localized = (manifest?.localized ?? []).filter((p) => p.subjectId === subjectId && p.grade === grade && p.language === lang)
  if (localized.length > 0) return localized
  const all = (manifest?.packs ?? []).filter((p) => p.subjectId === subjectId)
  const own = grade === undefined ? [] : all.filter((p) => p.grade === grade)
  return own.length > 0 ? own : all
}

/** Address of a pack relative to the packs folder; it changes whenever the texts change. */
const packRef = (p: PackManifestEntry) => (p.version ? `${p.file}?v=${p.version}` : p.file)

export interface PackStatus {
  subjectId: SubjectId
  enabled: boolean
  downloaded: boolean
  embeddingModel?: string
  embeddingDim?: number
  chunkCount?: number
  /** Downloaded but chunkCount === 0 — the subject's corpus is absent from this
   * build and must be regenerated locally (chemistry / math / russian on a
   * clean public clone — see docs/JUDGE_REPRODUCIBILITY.md). */
  empty?: boolean
  /** Built from `npm run seed:demo` synthetic content, not a real corpus. */
  synthetic?: boolean
  /** Grades whose packs are downloaded; undefined = the legacy all-grades pack. */
  grades?: number[]
}

/**
 * Splits the single corpus into per-subject packs and downloads only what the
 * student needs. In the MVP packs are static files under a base URL; the same
 * code works against a remote repository URL later (configurable). Downloaded
 * data is cached in IndexedDB so the app stays fully offline afterwards.
 */
export class SubjectDataManager {
  private readonly baseUrl: string
  constructor(baseUrl: string = defaultBaseUrl()) {
    this.baseUrl = baseUrl
  }

  private fileUrl(file: string): string {
    return `${this.baseUrl.replace(/\/$/, '')}/${file}`
  }

  private manifestPromise: Promise<PackManifest | undefined> | undefined

  /** The per-grade pack list, or undefined for builds that only ship legacy packs. */
  manifest(): Promise<PackManifest | undefined> {
    this.manifestPromise ??= fetch(this.fileUrl(PACK_MANIFEST_FILE))
      .then(async (res) => (res.ok ? ((await res.json()) as PackManifest) : undefined))
      .catch(() => undefined)
      .then((m) => {
        if (!m) this.manifestPromise = undefined // retry next time (offline / not deployed yet)
        return m
      })
    return this.manifestPromise
  }

  private async fetchPack(file: string, subjectId: SubjectId): Promise<SubjectPack> {
    const res = await fetch(this.fileUrl(file))
    if (!res.ok) {
      throw new Error(`Failed to download pack for ${subjectId}: HTTP ${res.status}`)
    }
    const pack = (await res.json()) as SubjectPack
    validatePack(pack, subjectId)
    return pack
  }

  async isDownloaded(subjectId: SubjectId): Promise<boolean> {
    return packRepo.isDownloaded(subjectId)
  }

  async getStatus(subjectId: SubjectId): Promise<PackStatus> {
    const subject = getSubject(subjectId)
    const record = (await packRepo.list()).find((p) => p.subjectId === subjectId)
    return {
      subjectId,
      enabled: subject?.enabled ?? false,
      downloaded: record !== undefined,
      embeddingModel: record?.embeddingModel,
      embeddingDim: record?.embeddingDim,
      chunkCount: record?.chunkCount,
      empty: record !== undefined && record.chunkCount === 0,
      synthetic: record?.synthetic ?? false,
      ...(record?.grades ? { grades: record.grades } : {}),
    }
  }

  /** True when a new download would fetch something else than what is on the device: the grade or
   * the interface language has changed, or the texts of the book were corrected. */
  async needsUpdate(subjectId: SubjectId, grade: number | undefined, lang?: InterfaceLanguage): Promise<boolean> {
    const record = (await packRepo.list()).find((p) => p.subjectId === subjectId)
    if (!record) return false
    const wanted = packsFor(await this.manifest(), subjectId, grade, lang).map(packRef)
    if (wanted.length === 0) return false
    // Records made before `files` existed: the default packs of their grades, in an unknown version.
    const have = record.files ?? (record.grades ?? []).map((g) => `${subjectId}-${g}.pack.json`)
    return wanted.length !== have.length || wanted.some((f) => !have.includes(f))
  }

  private updates: Promise<unknown> = Promise.resolve()

  /**
   * Replaces an already downloaded subject's material when it no longer matches the grade or the
   * language. One at a time, so quick changes of language cannot mix two editions. Resolves to
   * true if something was downloaded.
   */
  updateIfNeeded(subjectId: SubjectId, grade: number | undefined, lang?: InterfaceLanguage): Promise<boolean> {
    const run = this.updates.then(async () => {
      if (!(await this.needsUpdate(subjectId, grade, lang))) return false
      await this.download(subjectId, grade, lang)
      return true
    })
    this.updates = run.catch(() => undefined)
    return run
  }

  /**
   * Downloads (fetch + validate + cache) a subject's material into IndexedDB: the per-grade
   * pack(s) for `grade` when the build has a manifest, otherwise the legacy all-grades pack.
   * Replaces whatever was cached for the subject before (e.g. another grade's pack).
   */
  async download(subjectId: SubjectId, grade?: number, lang?: InterfaceLanguage): Promise<DownloadedPack> {
    const entries = packsFor(await this.manifest(), subjectId, grade, lang)
    const packs =
      entries.length > 0
        ? await Promise.all(entries.map((e) => this.fetchPack(packRef(e), subjectId)))
        : [await this.fetchPack(`${subjectId}.pack.json`, subjectId)]
    const first = packs[0]!
    for (const p of packs) {
      if (bareModelName(p.embeddingModel) !== bareModelName(first.embeddingModel) || p.embeddingDim !== first.embeddingDim) {
        throw new Error(`Packs for ${subjectId} use different embedding spaces: ${p.embeddingModel}/${p.embeddingDim} vs ${first.embeddingModel}/${first.embeddingDim}`)
      }
    }
    const chunks = packs.flatMap((p) => p.chunks)

    await contentRepo.deleteChunksBySubject(subjectId)
    await contentRepo.putChunks(chunks)
    const subject = getSubject(subjectId)
    if (subject) await contentRepo.putTopics(subject.topicTree)

    const record: DownloadedPack = {
      subjectId,
      schemaVersion: first.schemaVersion,
      embeddingModel: first.embeddingModel,
      embeddingDim: first.embeddingDim,
      chunkCount: chunks.length,
      ...(packs.some((p) => p.synthetic) ? { synthetic: true } : {}),
      ...(entries.length > 0 ? { grades: entries.map((e) => e.grade), files: entries.map(packRef) } : {}),
      downloadedAt: new Date().toISOString(),
    }
    await packRepo.record(record)
    return record
  }

  /** Removes a downloaded pack and its cached content from IndexedDB. */
  async remove(subjectId: SubjectId): Promise<void> {
    await contentRepo.deleteChunksBySubject(subjectId)
    await contentRepo.deleteTopicsBySubject(subjectId)
    await packRepo.remove(subjectId)
  }

  /** The embedding model a downloaded pack was built with (for query matching). */
  async embeddingModelFor(subjectId: SubjectId): Promise<string | undefined> {
    return (await this.getStatus(subjectId)).embeddingModel
  }
}

function validatePack(pack: SubjectPack, expectedSubject: SubjectId): void {
  if (pack.schemaVersion !== PACK_SCHEMA_VERSION) {
    throw new Error(
      `Pack schema mismatch: expected ${PACK_SCHEMA_VERSION}, got ${pack.schemaVersion}. ` +
        `Packs built before the 1024-dim (bge-m3) migration must be reseeded (npm run seed).`,
    )
  }
  if (pack.subjectId !== expectedSubject) {
    throw new Error(`Pack subject mismatch: ${pack.subjectId} != ${expectedSubject}`)
  }
  if (!Number.isInteger(pack.embeddingDim) || pack.embeddingDim <= 0) {
    throw new Error(`Pack ${pack.subjectId} has invalid embeddingDim: ${pack.embeddingDim}`)
  }
  for (const chunk of pack.chunks) {
    if (chunk.embedding.length !== pack.embeddingDim) {
      throw new Error(
        `Chunk ${chunk.id} has ${chunk.embedding.length} dims, expected ${pack.embeddingDim}`,
      )
    }
  }
}

function defaultBaseUrl(): string {
  const base =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.BASE_URL
      : '/'
  return `${base.replace(/\/$/, '')}/packs`
}

export const subjectDataManager = new SubjectDataManager()
