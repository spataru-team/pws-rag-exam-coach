import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import i18n from '@/i18n'
import type { HotspotItem } from '@/types'
import { MapHotspot } from './MapHotspot'

const item: HotspotItem = {
  id: 'hs', subjectId: 'history', topicId: 't', difficulty: 'basic', status: 'approved', lang: 'ru',
  prompt: 'Где Месопотамия?', source: { page: 20 }, type: 'hotspot', mapId: 'ancient-east',
  regions: ['egypt', 'mesopotamia', 'indus'], correct: 1,
}

describe('MapHotspot', () => {
  it('region names are not in the page before answering; letters and radios are', () => {
    const { container } = render(<MapHotspot item={item} value={undefined} onChange={() => {}} />)
    expect(container.textContent).not.toMatch(/Месопотамия|Нил|Инд/)
    expect(screen.getAllByRole('radio')).toHaveLength(3)
    expect(screen.getByLabelText(i18n.t('check.region', { letter: 'B' }))).toBeInTheDocument()
  })

  it('clicking an area on the map or a radio picks it', () => {
    const onChange = vi.fn()
    const { container } = render(<MapHotspot item={item} value={undefined} onChange={onChange} />)
    fireEvent.click(container.querySelector('g[data-region="2"]')!)
    fireEvent.click(screen.getAllByRole('radio')[1]!)
    expect(onChange.mock.calls).toEqual([[2], [1]])
  })

  it('after answering, the right area is named; clicks no longer change the answer', () => {
    const onChange = vi.fn()
    const { container } = render(<MapHotspot item={item} value={0} onChange={onChange} revealed />)
    expect(container.textContent).toContain('Месопотамия')
    fireEvent.click(container.querySelector('g[data-region="2"]')!)
    expect(onChange).not.toHaveBeenCalled()
  })
})
