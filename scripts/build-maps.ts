/**
 * Builds the base images of the hotspot maps (public/maps/<id>.svg) from Natural Earth
 * 1:50m data (public domain, https://www.naturalearthdata.com — no attribution required,
 * credited anyway). No textbook map is copied: coastlines, lakes and rivers come from
 * Natural Earth, regions/markers are drawn by the app on top (src/data/maps).
 *
 * Get the data (once), into its own folder:
 *   for f in ne_50m_land ne_50m_lakes ne_50m_rivers_lake_centerlines; do
 *     curl -sSL -o $f.geojson https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/$f.geojson
 *   done
 * Run:  GEO_DIR=<that folder> npx tsx scripts/build-maps.ts
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { maps, mapHeight, project, type MapDef } from '@/data/maps'

type Ring = [number, number][]
interface Feature {
  properties: Record<string, unknown>
  geometry: { type: string; coordinates: unknown }
}

const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'maps')

/** Rings or lines of any (Multi)Polygon / (Multi)LineString geometry. */
function parts(g: Feature['geometry']): Ring[] {
  switch (g.type) {
    case 'Polygon':
      return g.coordinates as Ring[]
    case 'MultiPolygon':
      return (g.coordinates as Ring[][]).flat()
    case 'LineString':
      return [g.coordinates as Ring]
    case 'MultiLineString':
      return g.coordinates as Ring[]
    default:
      return []
  }
}

function intersects(ring: Ring, [w, s, e, n]: MapDef['bbox'], margin = 2): boolean {
  return ring.some(([lon, lat]) => lon >= w - margin && lon <= e + margin && lat >= s - margin && lat <= n + margin)
}

/** SVG path data, dropping points closer than half a pixel to the previous one. */
export function pathData(map: MapDef, rings: Ring[], close: boolean): string {
  const out: string[] = []
  for (const ring of rings) {
    if (!intersects(ring, map.bbox)) continue
    let prev: [number, number] | undefined
    const pts: string[] = []
    for (const [lon, lat] of ring) {
      const [x, y] = project(map, lon, lat)
      if (prev && Math.abs(prev[0] - x) < 0.5 && Math.abs(prev[1] - y) < 0.5) continue
      pts.push(`${x},${y}`)
      prev = [x, y]
    }
    if (pts.length < 2) continue
    out.push(`M${pts.join('L')}${close ? 'Z' : ''}`)
  }
  return out.join('')
}

function graticule(map: MapDef, step: number): string {
  const [w, s, e, n] = map.bbox
  const lines: Ring[] = []
  for (let lon = Math.ceil(w / step) * step; lon <= e; lon += step) lines.push([[lon, s], [lon, n]])
  for (let lat = Math.ceil(s / step) * step; lat <= n; lat += step) lines.push([[w, lat], [e, lat]])
  return pathData(map, lines, false)
}

export function buildSvg(map: MapDef, land: Feature[], lakes: Feature[], rivers: Feature[]): string {
  const h = mapHeight(map)
  const landD = pathData(map, land.flatMap((f) => parts(f.geometry)), true)
  const lakesD = pathData(map, lakes.flatMap((f) => parts(f.geometry)), true)
  const wanted = new Set(map.rivers)
  const riverD = pathData(
    map,
    rivers.filter((f) => wanted.has(String(f.properties.name ?? ''))).flatMap((f) => parts(f.geometry)),
    false,
  )
  const step = map.bbox[2] - map.bbox[0] > 60 ? 10 : 5
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${map.width} ${h}" width="${map.width}" height="${h}">`,
    `<title>${map.title.en}</title>`,
    `<rect width="100%" height="100%" fill="#cfe3f2"/>`,
    `<path d="${graticule(map, step)}" fill="none" stroke="#b5cfe3" stroke-width="0.6"/>`,
    `<path d="${landD}" fill="#f1ead8" stroke="#9c927a" stroke-width="0.7" stroke-linejoin="round"/>`,
    `<path d="${lakesD}" fill="#cfe3f2" stroke="#9c927a" stroke-width="0.5"/>`,
    `<path d="${riverD}" fill="none" stroke="#5b93c7" stroke-width="1.3" stroke-linecap="round"/>`,
    `<text x="${map.width - 6}" y="${h - 6}" font-size="11" text-anchor="end" fill="#6b6b6b" font-family="sans-serif">Natural Earth (public domain)</text>`,
    `</svg>`,
    '',
  ].join('\n')
}

async function main(): Promise<void> {
  const dir = process.env.GEO_DIR
  if (!dir) throw new Error('Set GEO_DIR to the folder with the Natural Earth *.geojson files (see header).')
  const load = async (name: string) =>
    (JSON.parse(await readFile(join(dir, `${name}.geojson`), 'utf8')) as { features: Feature[] }).features
  const [land, lakes, rivers] = await Promise.all([
    load('ne_50m_land'),
    load('ne_50m_lakes'),
    load('ne_50m_rivers_lake_centerlines'),
  ])
  await mkdir(OUT_DIR, { recursive: true })
  for (const map of maps) {
    const svg = buildSvg(map, land, lakes, rivers)
    await writeFile(join(OUT_DIR, `${map.id}.svg`), svg, 'utf8')
    console.log(`[maps] ${map.id}.svg ${(svg.length / 1024).toFixed(0)} KB`)
  }
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop()!)) {
  main().catch((err) => {
    console.error('[maps] failed:', err)
    process.exit(1)
  })
}
