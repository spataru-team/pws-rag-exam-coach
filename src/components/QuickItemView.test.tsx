import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import i18n from '@/i18n'
import { QuickItemView } from './QuickItemView'
import { orderShuffle } from '@/learning/quickGrader'
import type { QuickItem } from '@/types'

const base = { subjectId: 'history', topicId: 't', difficulty: 'basic', status: 'approved', lang: 'ru', prompt: 'Q', source: { page: 5 } } as const
const t = (k: string) => i18n.t(k)

describe('QuickItemView', () => {
  it('order: starts shuffled; moving an item down swaps it with the next one', () => {
    const item: QuickItem = { ...base, id: 'o1', type: 'order', items: ['a', 'b', 'c'] }
    const onChange = vi.fn()
    render(<QuickItemView item={item} index={0} response={undefined} onChange={onChange} />)
    const start = orderShuffle(3, 'o1')
    fireEvent.click(screen.getAllByRole('button', { name: t('check.moveDown') })[0]!)
    expect(onChange).toHaveBeenCalledWith([start[1], start[0], start[2]])
  })

  it('match: choosing in a select reports the right-hand index for that row', () => {
    const item: QuickItem = { ...base, id: 'm1', type: 'match', left: ['L0', 'L1'], right: ['R0', 'R1'], pairs: [1, 0] }
    const onChange = vi.fn()
    render(<QuickItemView item={item} index={0} response={undefined} onChange={onChange} />)
    fireEvent.change(screen.getByLabelText('L1'), { target: { value: '0' } })
    expect(onChange).toHaveBeenCalledWith([undefined, 0])
  })

  it('mcq: options are shown in a per-item shuffled order, the response is the original index', () => {
    const item: QuickItem = { ...base, id: 's1', type: 'mcq', options: ['right', 'w1', 'w2', 'w3'], correct: 0 }
    const onChange = vi.fn()
    render(<QuickItemView item={item} index={0} response={undefined} onChange={onChange} />)
    const shown = screen.getAllByRole('radio').map((r) => r.parentElement!.textContent!.trim())
    expect(shown).toEqual(orderShuffle(4, 's1:options').map((i) => item.options[i]))
    expect(shown).not.toEqual(item.options)
    fireEvent.click(screen.getByLabelText('right'))
    expect(onChange).toHaveBeenCalledWith(0)
  })

  it('cloze: one input per gap', () => {
    const item: QuickItem = { ...base, id: 'c1', type: 'cloze', text: 'A ___ B ___.', blanks: [{ accepted: ['x'] }, { accepted: ['y'] }] }
    const onChange = vi.fn()
    render(<QuickItemView item={item} index={0} response={['x']} onChange={onChange} />)
    expect(screen.getAllByRole('textbox')).toHaveLength(2)
    fireEvent.change(screen.getAllByRole('textbox')[1]!, { target: { value: 'y' } })
    expect(onChange).toHaveBeenCalledWith(['x', 'y'])
  })

  it('after grading: inputs locked, the correct answer and the textbook page are shown', () => {
    const item: QuickItem = { ...base, id: 'q1', type: 'mcq', options: ['no', 'yes'], correct: 1 }
    render(
      <QuickItemView item={item} index={0} response={0} onChange={() => {}}
        result={{ itemId: 'q1', score: 0, correct: false, answered: true, expected: 'yes' }} />,
    )
    expect(screen.getByRole('group')).toBeDisabled()
    expect(screen.getByRole('status')).toHaveTextContent('yes')
    expect(screen.getByRole('status')).toHaveTextContent(i18n.t('check.page', { page: 5 }))
  })
})
