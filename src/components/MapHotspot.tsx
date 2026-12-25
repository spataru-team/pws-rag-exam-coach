import { useTranslation } from 'react-i18next'
import type { HotspotItem } from '@/types'
import { getMap, mapHeight, mapImageSrc, project, regionAnchor } from '@/data/maps'
import { regionLetter } from '@/learning/quickGrader'

interface Props {
  item: HotspotItem
  value: number | undefined
  onChange: (i: number) => void
  /** After grading: highlight the right region (and the wrong pick). */
  revealed?: boolean
}

const COLORS = { idle: '#e0782f', picked: '#1f5fbf', right: '#1d8a3a', wrong: '#c0392b' }

/**
 * "Show it on the map": a self-made base map with the item's regions marked A, B, C…
 * Clicking a region or using the radio buttons under the map picks it. Region names are not
 * in the markup until the answer is revealed, so the markup gives nothing away.
 */
export function MapHotspot({ item, value, onChange, revealed }: Props) {
  const { t } = useTranslation()
  const map = getMap(item.mapId)
  if (!map) return <p className="warning">{t('check.mapMissing')}</p>
  const h = mapHeight(map)
  const regions = item.regions.map((id) => map.regions.find((r) => r.id === id)!).filter(Boolean)
  const lang = item.lang

  const color = (i: number) =>
    revealed && i === item.correct ? COLORS.right : revealed && i === value ? COLORS.wrong : i === value ? COLORS.picked : COLORS.idle

  return (
    <div>
      <svg
        viewBox={`0 0 ${map.width} ${h}`}
        style={{ width: '100%', height: 'auto', border: '1px solid var(--border, #ccc)', borderRadius: 6 }}
        aria-hidden="true"
        focusable="false"
      >
        <image href={mapImageSrc(map)} x={0} y={0} width={map.width} height={h} />
        {regions.map((r, i) => {
          const [ax, ay] = regionAnchor(map, r)
          const c = color(i)
          const pick = () => !revealed && onChange(i)
          const isPoint = r.shape.type === 'point'
          return (
            <g key={r.id} onClick={pick} style={{ cursor: revealed ? 'default' : 'pointer' }} data-region={i}>
              {r.shape.type === 'polygon' ? (
                <polygon
                  points={r.shape.coords.map(([lon, lat]) => project(map, lon, lat).join(',')).join(' ')}
                  fill={c}
                  fillOpacity={i === value || (revealed && i === item.correct) ? 0.45 : 0.25}
                  stroke={c}
                  strokeWidth={2.5}
                />
              ) : (
                <circle cx={ax} cy={ay} r={7} fill={c} stroke="#fff" strokeWidth={2} />
              )}
              <circle cx={isPoint ? ax + 17 : ax} cy={isPoint ? ay - 13 : ay} r={13} fill="#fff" stroke={c} strokeWidth={2.5} />
              <text
                x={isPoint ? ax + 17 : ax}
                y={(isPoint ? ay - 13 : ay) + 5}
                textAnchor="middle"
                fontSize={15}
                fontWeight={700}
                fill={c}
                fontFamily="sans-serif"
              >
                {regionLetter(i)}
              </text>
              {revealed && (i === item.correct || i === value) && (
                <text x={ax} y={i === item.correct ? ay + (isPoint ? 24 : 30) : ay - (isPoint ? 30 : 22)} textAnchor="middle" fontSize={14} fontFamily="sans-serif"
                  fill="#222" stroke="#fff" strokeWidth={3} paintOrder="stroke">
                  {r.name[lang] ?? r.name.en}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      <div className="row" role="radiogroup" aria-label={t('check.mapChoice')} style={{ marginTop: '0.4rem' }}>
        {regions.map((r, i) => (
          <label key={r.id} style={{ marginRight: '1.2rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <input
              type="radio"
              name={`hs-${item.id}`}
              checked={value === i}
              onChange={() => onChange(i)}
              style={{ width: 'auto', margin: 0 }}
            />
            {t('check.region', { letter: regionLetter(i) })}
          </label>
        ))}
      </div>
    </div>
  )
}
