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
    localStorage.clear()
    recordLearningEvent.mockClear()
    useAppStore.setState({ profile })
  })

  it('topic check: 5 items drawn from the topic, graded instantly, one event with the mean score', async () => {
    const topicId = 'hist10-m1-t3'
    const bank = itemsForSubject('history').filter((i) => i.topicId === topicId && i.status === 'approved')
    expect(bank.length).toBeGreaterThan(5)
    renderAt(`/check?topic=${topicId}`)
    expect(screen.getAllByRole('group')).toHaveLength(5)
    // Answer the short "rice" item if it was drawn; everything else stays blank.
    const short = screen.queryByRole('textbox', { name: t('check.answer') })
    if (short) fireEvent.change(short, { target: { value: 'Рис' } })
    fireEvent.click(screen.getByRole('button', { name: t('check.submit') }))
    await waitFor(() => expect(recordLearningEvent).toHaveBeenCalledTimes(1))
    const ev = recordLearningEvent.mock.calls[0]![0]
    expect(ev).toMatchObject({ topicId, activityType: 'check', exerciseType: 'topic-check', result: short ? 'partial' : 'incorrect' })
    expect(ev.score).toBeCloseTo(short ? 1 / 5 : 0)
    expect(await screen.findByText(t('check.score', { score: short ? 1 : 0, max: 5, pct: short ? 20 : 0 }))).toBeInTheDocument()
    expect(screen.getAllByText(/учебник, с\. 18/).length).toBe(5)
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

  it('a repeated mathematics check brings new numbers, also after leaving the screen', async () => {
    useAppStore.setState({ profile: { ...profile, currentSubjectId: 'math', curriculumProfile: 'real' } })
    const topicId = 'math9-m4-t1'
    const printed = new Set(itemsForSubject('math').filter((i) => i.topicId === topicId).map((i) => i.id))
    const notice = () => screen.queryByText(t('check.newNumbers', { n: 4, count: 5 }))
    const texts = () => screen.getAllByRole('group').map((g) => g.querySelector('legend')!.textContent!.replace(/^\d+\. /, '')).sort()
    const first = renderAt(`/check?topic=${topicId}`)
    expect(screen.getAllByRole('group')).toHaveLength(printed.size)
    expect(notice()).toBeNull()
    const before = texts()
    fireEvent.click(screen.getByRole('button', { name: t('check.submit') }))
    fireEvent.click(await screen.findByRole('button', { name: t('check.retry') }))
    expect(notice()).toBeInTheDocument()
    // Only the multiple-choice item, which has no rule, is the same.
    expect(texts().filter((x) => before.includes(x))).toHaveLength(1)
    first.unmount()
    renderAt(`/check?topic=${topicId}`)
    expect(notice()).toBeInTheDocument()
  })

  it('a topic without items says so', () => {
    renderAt('/check?topic=hist10-m99-t1') // no such topic in the bank
    expect(screen.getByText(t('check.noItems'))).toBeInTheDocument()
  })

  it('an unreadable formula stops the submit once; sent anyway, it leaves the mastery alone', async () => {
    useAppStore.setState({ profile: { ...profile, currentSubjectId: 'math', curriculumProfile: 'real' } })
    renderAt('/check?topic=math10-m7-t2')
    const field = screen.getAllByRole('textbox')[0]!
    fireEvent.change(field, { target: { value: '\\frac{' } })
    fireEvent.click(screen.getByRole('button', { name: t('check.submit') }))
    expect(await screen.findByRole('alert')).toBeInTheDocument()
    expect(recordLearningEvent).not.toHaveBeenCalled()
    // Editing the entry withdraws the warning; a readable wrong answer is recorded as usual.
    fireEvent.change(field, { target: { value: '\\sqrt{' } })
    expect(screen.queryByRole('alert')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: t('check.submit') }))
    fireEvent.click(await screen.findByRole('button', { name: t('check.submitAnyway') }))
    expect(await screen.findByText(new RegExp(t('check.notCounted')))).toBeInTheDocument()
    expect(recordLearningEvent).not.toHaveBeenCalled()
  })
})
