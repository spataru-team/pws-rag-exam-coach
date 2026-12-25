# Subject data packs

The per-subject data packs (`<id>.pack.json` — chunk text + `bge-m3` embedding
vectors) are **not included in this repository**. They are derived from
third-party copyrighted textbook material and are distributed separately.
`npm run seed` regenerates them locally.

## Which subjects seed to a usable pack on a clean clone

| Subject | Public chunk source | Clean `npm run seed` result |
|---|---|---|
| `romanian` | `src/data/chunks/romanian.chunks.ts` (hand-authored, 17) | populated |
| `english` | `src/data/chunks/english.chunks.ts` (hand-authored, 9) | populated |
| `biology` | `src/data/chunks/biology.chunks.ts` (hand-authored, 8) | populated |
| `history` | `src/data/chunks/history.chunks.ts` (hand-authored, 7) | populated |
| `chemistry` | none — `corpus/out/` only (gitignored) | **empty** (`chunks: []`) |
| `math` | none — `corpus/out/` only (gitignored) | **empty** (`chunks: []`) |
| `russian` | none — `corpus/out/` only (gitignored) | **empty** (`chunks: []`) |

**Chemistry, mathematics and Russian require local regeneration.** Either:

- regenerate the real corpora from Ministry textbook PDFs — see
  [`docs/SUBJECT_REGISTRY.md`](../../docs/SUBJECT_REGISTRY.md) → "Auto-ingested
  subjects" — then `npm run seed`; or
- run `npm run seed:demo` for a small, clearly-labelled self-authored synthetic
  corpus for exactly those three subjects (tagged `synthetic: true`, excluded
  from the retrieval benchmark).

See [`docs/JUDGE_REPRODUCIBILITY.md`](../../docs/JUDGE_REPRODUCIBILITY.md).

## Per-grade packs and the manifest (since 2026-12)

`npm run seed` also writes one pack per grade — `<subject>-<grade>.pack.json` — and lists
them in `index.json`. The app downloads only the student's grade (all of a subject's packs
if that grade has none), and re-downloads when the grade is changed in Settings. Whole
textbooks fit this way, so `scripts/ingest-pdf.ts` no longer needs `--max-chunks`. A pack
over 24 MiB fails the seed (Cloudflare Pages serves files up to 25 MiB). The legacy
all-grades `<subject>.pack.json` is still written while it fits, for builds without a
manifest.

- `CORPUS_DIR=<dir>` reads generated chunks from another `corpus/out` (the private content
  repo); `PACKS_OUT_DIR=<dir>` writes the packs there.
- Unchanged chunks reuse their vectors from the packs already in the output dir, so
  re-seeding after an ingest embeds only what changed.
- Local Ollama bge-m3 and the production Workers AI `@cf/baai/bge-m3` give the same vectors
  (cosine 1.0000 on 10 ru/ro/en probes, `scripts/verify-embedding-space.ts`, 2026-12-12), so
  packs can be embedded locally for free:
  `EMBED_MODE=openai-compatible EMBED_BASE_URL=http://localhost:11434/v1 EMBED_MODEL=bge-m3`.

`npm run coverage:report` then shows, per curriculum topic, how many textbook chunks and
approved quick items exist (see `scripts/coverage-report.ts`).
