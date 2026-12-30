import type { Chunk, InterfaceLanguage, SubjectId } from '@/types'

/**
 * v2 (2026-08): added `embeddingDim` — the embedding space is no longer a fixed
 * global constant (see DEFAULT_EMBEDDING_DIM), so each pack must declare its own.
 * v1 packs (768-dim nomic-embed-text / text-embedding-3-small) are rejected by
 * SubjectDataManager and must be reseeded.
 */
export const PACK_SCHEMA_VERSION = 2 as const

/**
 * A downloadable subject pack: the heavy chunk + embedding payload. Structural
 * metadata (topic tree, rubrics) lives in the subject registry, not here.
 */
export interface SubjectPack {
  schemaVersion: number
  subjectId: SubjectId
  /** Model that produced the chunk vectors; queries must use the same model. */
  embeddingModel: string
  /** Vector length of every chunk's `embedding`; queries must match. */
  embeddingDim: number
  generatedAt: string
  /**
   * True when this pack was built from self-authored synthetic demo content
   * (`npm run seed:demo`), not from a real curriculum corpus. Kept out of any
   * benchmark or field-deployment claim. `npm run seed` never sets this.
   */
  synthetic?: boolean
  chunks: Chunk[]
}

/** Cloudflare Pages serves files up to 25 MiB; packs stay a little under. */
export const PACK_MAX_BYTES = 24 * 2 ** 20

/** Lists the per-grade packs (`public/packs/index.json`). */
export const PACK_MANIFEST_FILE = 'index.json'

export interface PackManifestEntry {
  subjectId: SubjectId
  grade: number
  /** File name next to the manifest, e.g. `history-10.pack.json`. */
  file: string
  /** Short hash of the texts. It goes into the download address, so a corrected book replaces the cached one. */
  version?: string
  chunkCount: number
  bytes: number
  embeddingModel: string
  embeddingDim: number
  synthetic?: boolean
}

export interface LocalizedPackEntry extends PackManifestEntry {
  language: InterfaceLanguage
}

export interface PackManifest {
  schemaVersion: number
  generatedAt: string
  packs: PackManifestEntry[]
  /**
   * The same books in another language (the Romanian editions of the mathematics and history
   * textbooks), for students whose interface is in that language. A list of its own, so that an
   * older app version, which takes every entry of `packs` for a grade, does not load both editions.
   */
  localized?: LocalizedPackEntry[]
}
