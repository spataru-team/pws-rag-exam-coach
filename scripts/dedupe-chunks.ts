/**
 * Removes from one book's chunks the passages another book of the same grade already has.
 *
 * Two editions of a textbook (e.g. math grade 10: ctice 15, the earlier edition, and ctice 675,
 * the 2025 one) share most passages with small rewording. In one pack both copies compete for the
 * five retrieved slots. A chunk of the --from book is dropped when at least --min-overlap of its
 * 4-word sequences occur anywhere in the --keep book(s). Sequences, not single words: math books
 * share vocabulary («функция», «значение»), and word overlap does not separate editions from
 * different books, while 4-word sequences do (2026-12-15: grade 9 and 11 books vs ctice 675 —
 * about 1% of chunks reach 0.3; the earlier edition — over half).
 *
 * Run:
 *   npx tsx scripts/dedupe-chunks.ts \
 *     --keep corpus/out/math-10-ru.chunks.json \
 *     --from corpus/out/math-10-ru-b.chunks.json --min-overlap 0.3 \
 *     --out corpus/out/math-10-ru-b.chunks.json
 *
 * Chunks with fewer than 15 sequences (headings, short answers) are always kept.
 */
import { readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import type { ChunkDraft } from '@/data/chunks/types'

const N = 4
const MIN_SEQUENCES = 15

/** 4-word sequences of a chunk's text, without the "[subject · grade · section]" prefix line. */
export function wordSequences(text: string): string[] {
  const words = (text.replace(/^\[.*?\]\n/, '').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter((w) => w.length > 1)
  const out: string[] = []
  for (let i = 0; i + N <= words.length; i++) out.push(words.slice(i, i + N).join(' '))
  return out
}

/** Share of a chunk's sequences found in `known`, or null when the chunk is too short to judge. */
export function overlapShare(text: string, known: Set<string>): number | null {
  const seqs = wordSequences(text)
  if (seqs.length < MIN_SEQUENCES) return null
  return seqs.filter((s) => known.has(s)).length / seqs.length
}

export function dedupe(
  from: ChunkDraft[],
  keep: ChunkDraft[],
  minOverlap: number,
): { kept: ChunkDraft[]; dropped: { id: string; overlap: number }[] } {
  const known = new Set(keep.flatMap((c) => wordSequences(c.text)))
  const kept: ChunkDraft[] = []
  const dropped: { id: string; overlap: number }[] = []
  for (const c of from) {
    const share = overlapShare(c.text, known)
    if (share !== null && share >= minOverlap) dropped.push({ id: c.id, overlap: share })
    else kept.push(c)
  }
  return { kept, dropped }
}

async function readChunks(path: string): Promise<ChunkDraft[]> {
  const raw = JSON.parse(await readFile(path, 'utf8')) as ChunkDraft[] | { chunks: ChunkDraft[] }
  return Array.isArray(raw) ? raw : raw.chunks
}

async function main(): Promise<void> {
  const a = process.argv.slice(2)
  const all = (flag: string) => a.flatMap((v, i) => (a[i - 1] === flag ? [v] : []))
  const keepPaths = all('--keep')
  const [fromPath] = all('--from')
  const [outPath] = all('--out')
  const minOverlap = Number(all('--min-overlap')[0] ?? 0.3)
  if (keepPaths.length === 0 || !fromPath || !outPath) {
    throw new Error('Required: --keep <chunks.json> [--keep ...] --from <chunks.json> --out <chunks.json> [--min-overlap 0.3]')
  }
  const keep = (await Promise.all(keepPaths.map(readChunks))).flat()
  const from = await readChunks(fromPath)
  const { kept, dropped } = dedupe(from, keep, minOverlap)
  await writeFile(outPath, JSON.stringify(kept, null, 2) + '\n', 'utf8')
  console.log(`[dedupe] ${fromPath}: kept ${kept.length}, dropped ${dropped.length} (overlap >= ${minOverlap}) → ${outPath}`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(err)
    process.exit(1)
  })
}
