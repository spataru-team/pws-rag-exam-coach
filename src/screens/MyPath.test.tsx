import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { StudentProfile } from '@/types'

const listBySubject = vi.fn(async () => [] as unknown[])
vi.mock('@/storage', () => ({ masteryRepo: { listBySubject: (...a: unknown[]) => listBySubject(...(a as [])) } }))

const { MyPath } = await import('./MyPath')
const { default: i18n } = await import('@/i18n')
const { useAppStore } = await import('@/app/store')
const { getSubject } = await import('@/data/subjectRegistry')

const t = (k: string, o?: Record<string, unknown>) => i18n.t(k, o)
const base = {
  localId: 'p', interfaceLanguage: 'ru', preferredLearningLanguage: 'ro', activeSubjects: ['romanian'],
  currentSubjectId: 'romanian', dyslexiaMode: false, theme: 'light', studyMode: 'sprint', createdAt: '', updatedAt: '',
} as unknown as StudentProfile

function renderPath(profile: Partial<StudentProfile>) {
  useAppStore.setState({ profile: { ...base, ...profile } })
  return render(<MemoryRouter><MyPath /></MemoryRouter>)
}

describe('MyPath screen', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('ru')
    listBySubject.mockReset().mockResolvedValue([])
  })

  it('grade 9 Romanian shows every grade-9 topic and marks the first one as the next step', async () => {
    renderPath({ grade: 9 })
    const subject = getSubject('romanian')!
    const grade9 = subject.topicTree.filter((tp) => tp.gradeLevel === 9)
    expect(grade9.length).toBeGreaterThan(0)
    expect(await screen.findAllByRole('button', { name: new RegExp(`^${t('path.practice')}: `) })).toHaveLength(grade9.length)
    expect(screen.getAllByText(new RegExp(t('path.next'))).length).toBe(1)
  })

  it('every action button names its topic for screen readers', async () => {
    renderPath({ grade: 9 })
    const first = getSubject('romanian')!.topicTree.find((tp) => tp.gradeLevel === 9)!
    expect(await screen.findByRole('button', { name: `${t('path.practice')}: ${first.title.ru ?? first.title.en}` })).toBeInTheDocument()
  })

  it('a grade without topics says so instead of showing an empty list', async () => {
    renderPath({ grade: 7 })
    expect(await screen.findByText(t('path.empty', { grade: 7 }))).toBeInTheDocument()
  })

  it('shows grade and track in the header for lyceum students', async () => {
    renderPath({ grade: 10, curriculumProfile: 'umanist' })
    expect(
      await screen.findByText(new RegExp(t('path.gradeTrack', { grade: 10, track: t('curriculumProfile.umanist') }))),
    ).toBeInTheDocument()
  })

  it('history grade 10: the modules with a module paper get a «Модульная работа» button', async () => {
    renderPath({ grade: 10, currentSubjectId: 'history', activeSubjects: ['history'] })
    const buttons = await screen.findAllByRole('button', { name: new RegExp(`^${t('path.modulePaper')}: `) })
    expect(buttons).toHaveLength(2)
    expect(buttons[0]!.getAttribute('aria-label')).toContain('Древние цивилизации')
  })
})
