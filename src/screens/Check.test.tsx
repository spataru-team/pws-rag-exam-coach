import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { LearningEvent, StudentProfile } from '@/types'

const recordLearningEvent = vi.fn(async (e: LearningEvent) => ({
  subjectId: e.subjectId, topicId: e.topicId, masteryScore: 0.7 * e.score + 0.15, accuracy: e.score, confidence: 0.5, attempts: 1,
}))
vi.mock('@/services', () => ({ recordLearningEvent: (e: LearningEvent) => recordLearningEvent(e) }))

const { Check } = await import('./Check')
const { default: i18n } = await import('@/i18n')
const { useAppStore } = await import('@/app/store')
const { itemsForSubject } = await import('@/data/items')

const t = (k: string, o?: Record<string, unknown>) => i18n.t(k, o)
const profile = {
  localId: 'p', interfaceLanguage: 'ru', preferredLearningLanguage: 'ro', activeSubjects: ['history'],
  currentSubjectId: 'history', dyslexiaMode: false, theme: 'light', studyMode: 'sprint', grade: 10,
  curriculumProfile: 'umanist', createdAt: '', updatedAt: '',
} as unknown as StudentProfile

const renderAt = (url: string) => render(<MemoryRouter initialEntries={[url]}><Check /></MemoryRouter>)

describe('Check screen', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('ru')
    recordLearningEvent.mockClear()
    useAppStore.setState({ profile })
  })

  it('topic check: shows the topic items, grades instantly and records one event with the mean score', async () => {
    const topicId = 'hist10-m1-t3'
    const expected = itemsForSubject('history').filter((i) => i.topicId === topicId && i.status === 'approved')
    renderAt(`/check?topic=${topicId}`)
    expect(screen.getAllByRole('group')).toHaveLength(Math.min(5, expected.length))
    // Answer the short item ("рис") correctly, leave the rest blank.
    fireEvent.change(screen.getByRole('textbox', { name: t('check.answer') }), { target: { value: 'Рис' } })
    fireEvent.click(screen.getByRole('button', { name: t('check.submit') }))
    await waitFor(() => expect(recordLearningEvent).toHaveBeenCalledTimes(1))
    const ev = recordLearningEvent.mock.calls[0]![0]
    expect(ev).toMatchObject({ topicId, activityType: 'check', exerciseType: 'topic-check', result: 'partial' })
    expect(ev.score).toBeCloseTo(1 / expected.length)
    expect(await screen.findByText(t('check.score', { score: 1, max: expected.length, pct: Math.round(100 / expected.length) }))).toBeInTheDocument()
    expect(screen.getAllByText(/учебник, с\. 18/).length).toBe(expected.length)
  })

  it('module check: at most 2 items per topic, one event per topic', async () => {
    renderAt('/check?module=hist10-m1')
    const groups = screen.getAllByRole('group')
    expect(groups.length).toBeLessThanOrEqual(15)
    expect(groups.length).toBeGreaterThan(5)
    fireEvent.click(screen.getByRole('button', { name: t('check.submit') }))
    await waitFor(() => expect(recordLearningEvent).toHaveBeenCalled())
    const topics = new Set(recordLearningEvent.mock.calls.map((c) => c[0].topicId))
    expect(topics.size).toBe(recordLearningEvent.mock.calls.length)
    expect(recordLearningEvent.mock.calls.every((c) => c[0].exerciseType === 'module-check')).toBe(true)
    expect(await screen.findByText(t('check.moduleNotYet'))).toBeInTheDocument()
  })

  it('a topic without items says so', () => {
    renderAt('/check?topic=hist10-m10-t1')
    expect(screen.getByText(t('check.noItems'))).toBeInTheDocument()
  })
})
