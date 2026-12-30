import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render as rtlRender, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { ReactElement } from 'react'
import '@/i18n'
import { useAppStore } from '@/app/store'
import { romanianPr26 } from '@/data/exams/romanian-pr26'
import { saveExamDraft, loadExamDraft } from '@/learning/examDraft'
import type { StudentProfile } from '@/types'

const gradeAttempt = vi.fn()
vi.mock('@/services', () => ({ gradeAttempt: (...args: unknown[]) => gradeAttempt(...args) }))
vi.mock('@/storage', () => ({ examAttemptRepo: { add: vi.fn(async () => undefined) } }))

import { Exam } from './Exam'

function render(ui: ReactElement, path = '/exam') {
  return rtlRender(<MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>)
}

const profile: StudentProfile = {
  localId: 'p-test', interfaceLanguage: 'ru', preferredLearningLanguage: 'ro',
  activeSubjects: ['romanian'], currentSubjectId: 'romanian', dyslexiaMode: false,
  theme: 'light', studyMode: 'year_long', createdAt: '', updatedAt: '',
} as unknown as StudentProfile

const paper = romanianPr26
const firstItem = paper.items[0]!

describe('Exam screen — draft recovery and time limit', () => {
  beforeEach(() => {
    localStorage.clear()
    gradeAttempt.mockReset()
    gradeAttempt.mockResolvedValue({ results: [], totalAwarded: 0, totalMax: paper.totalPoints })
    useAppStore.setState({ profile })
  })

  it('resumes an unfinished attempt after reload with the saved answers', async () => {
    saveExamDraft(profile.localId, paper.id, {
      answers: { [firstItem.id]: 'răspuns salvat' }, startedAtMs: Date.now() - 60_000, tabLeaves: 1,
    })
    render(<Exam />)
    expect(await screen.findByDisplayValue('răspuns salvat')).toBeInTheDocument()
    expect(gradeAttempt).not.toHaveBeenCalled()
  })

  it('auto-submits once when the time limit has already passed, then clears the draft', async () => {
    saveExamDraft(profile.localId, paper.id, {
      answers: { [firstItem.id]: 'x' }, startedAtMs: Date.now() - (paper.timeLimitMin * 60 + 5) * 1000, tabLeaves: 0,
    })
    render(<Exam />)
    await waitFor(() => expect(gradeAttempt).toHaveBeenCalledTimes(1))
    expect(gradeAttempt.mock.calls[0]?.[1]).toEqual({ [firstItem.id]: 'x' })
    await waitFor(() => expect(loadExamDraft(profile.localId, paper.id)).toBeNull())
  })
})

describe('Exam screen — paper chosen by the student\'s grade', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('a grade-10 student gets the grade-10 model paper, labelled as a model, not a past paper', async () => {
    useAppStore.setState({ profile: { ...profile, grade: 10 } as StudentProfile })
    render(<Exam />)
    expect(await screen.findByText(/model A: Biblioteca din pod/, { selector: 'p' })).toBeInTheDocument()
    expect(screen.getByText(/Модельный вариант/)).toBeInTheDocument()
    expect(screen.queryByText(/Реальный прошлогодний/)).not.toBeInTheDocument()
  })

  it('a grade-9 student still gets the official pr26 paper', async () => {
    useAppStore.setState({ profile: { ...profile, grade: 9 } as StudentProfile })
    render(<Exam />)
    expect((await screen.findAllByText(/Fapte, nu vorbe/)).length).toBeGreaterThan(0)
    expect(screen.getByText(/Реальный прошлогодний/)).toBeInTheDocument()
  })
})

describe('Exam screen — module papers', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('?paper= opens that paper of the current subject, with its lettered map', async () => {
    useAppStore.setState({ profile: { ...profile, currentSubjectId: 'history', activeSubjects: ['history'], grade: 10 } as StudentProfile })
    render(<Exam />, '/exam?paper=hist10-m2-mw')
    expect(await screen.findByText(/раздел II/)).toBeInTheDocument()
  })

  it('?paper= of another subject is ignored', async () => {
    useAppStore.setState({ profile: { ...profile, grade: 9 } as StudentProfile })
    render(<Exam />, '/exam?paper=hist10-m2-mw')
    expect((await screen.findAllByText(/Fapte, nu vorbe/)).length).toBeGreaterThan(0)
  })
})
