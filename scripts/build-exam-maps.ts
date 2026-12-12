/**
 * Builds the lettered maps of exam papers (public/assets/exams/<paper>/<name>.svg): the base
 * map of public/maps (Natural Earth, see build-maps.ts) plus letters A, B, C… on regions,
 * via letterOverlay. Run: npx tsx scripts/build-exam-maps.ts
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { getMap, letterOverlay } from '../src/data/maps'

export const EXAM_MAPS: { out: string; mapId: string; regions: string[] }[] = [
  { out: 'hist10-m1/civilisations.svg', mapId: 'ancient-east', regions: ['mesopotamia', 'china', 'egypt', 'indus'] },
  { out: 'hist10-m1/colonies.svg', mapId: 'black-sea', regions: ['olbia', 'istria', 'chersonesos', 'tiras'] },
]

async function main(): Promise<void> {
  for (const m of EXAM_MAPS) {
    const map = getMap(m.mapId)
    if (!map) throw new Error(`unknown map ${m.mapId}`)
    const base = await readFile(join('public', 'maps', `${m.mapId}.svg`), 'utf8')
    const svg = base.replace(/<\/svg>\s*$/, `${letterOverlay(map, m.regions)}</svg>\n`)
    const path = join('public', 'assets', 'exams', m.out)
    await mkdir(dirname(path), { recursive: true })
    await writeFile(path, svg, 'utf8')
    console.log(`[exam-maps] ${m.out} ${(svg.length / 1024).toFixed(0)} KB`)
  }
}

void main()
