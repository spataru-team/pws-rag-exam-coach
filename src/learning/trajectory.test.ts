import { describe, it, expect } from 'vitest'
import { buildTrajectory, effectiveGrade, normalizeProfileForGrade } from './trajectory'
import type { CurriculumModule, Subject, Topic } from '@/types'

function topic(id: string, gradeLevel: number, extra: Partial<Topic> = {}): Topic {
  return {
    id, subjectId: 'history', title: { en: id }, skillArea: 'x', prerequisites: [],
    difficulty: 'basic', gradeLevel, examRelevance: 'core', ...extra,
  }
}
function mod(id: string, gradeLevel: number, order: number, profiles?: CurriculumModule['profiles']): CurriculumModule {
  return { id, subjectId: 'history', gradeLevel, order, title: { en: id }, ...(profiles ? { profiles } : {}) }
}

const subject = {
  id: 'history', defaultGradeLevel: 9,
  modules: [
    mod('m10-b', 10, 2),
    mod('m10-a', 10, 1),
    mod('m10-uman', 10, 3, ['umanist']),
    mod('m11', 11, 1),
  ],
  topicTree: [
    topic('t9', 9),
    topic('t10-1', 10, { moduleId: 'm10-a' }),
    topic('t10-2', 10, { moduleId: 'm10-b' }),
    topic('t10-3', 10, { moduleId: 'm10-a' }),
    topic('t10-u', 10, { moduleId: 'm10-uman' }),
    topic('t10-real-only', 10, { moduleId: 'm10-b', profiles: ['real'] }),
    topic('t10-loose', 10),
    topic('t11', 11, { moduleId: 'm11' }),
  ],
} as unknown as Subject

describe('buildTrajectory', () => {
  it('returns only the student grade, modules in curriculum order, topics in tree order', () => {
    const tr = buildTrajectory(subject, { grade: 10, profile: 'real' })
    expect(tr.map((m) => m.module.id)).toEqual(['m10-a', 'm10-b', 'history-10-general'])
    expect(tr[0]!.topics.map((t) => t.id)).toEqual(['t10-1', 't10-3'])
    expect(tr[1]!.topics.map((t) => t.id)).toEqual(['t10-2', 't10-real-only'])
  })

  it('humanities profile gets the umanist module and loses real-only topics', () => {
    const tr = buildTrajectory(subject, { grade: 10, profile: 'umanist' })
    expect(tr.map((m) => m.module.id)).toEqual(['m10-a', 'm10-b', 'm10-uman', 'history-10-general'])
    expect(tr[1]!.topics.map((t) => t.id)).toEqual(['t10-2'])
  })

  it('topics without a module land in one synthetic module per grade, flagged as synthetic', () => {
    const tr = buildTrajectory(subject, { grade: 10, profile: 'real' })
    const general = tr.at(-1)!
    expect(general.synthetic).toBe(true)
    expect(general.topics.map((t) => t.id)).toEqual(['t10-loose'])
  })

  it('a subject without modules still yields a path (one synthetic module)', () => {
    const flat = { ...subject, modules: undefined } as unknown as Subject
    const tr = buildTrajectory(flat, { grade: 9 })
    expect(tr).toHaveLength(1)
    expect(tr[0]!.topics.map((t) => t.id)).toEqual(['t9'])
  })

  it('drops modules that end up empty after profile filtering', () => {
    const s = {
      ...subject,
      modules: [mod('only-real', 12, 1)],
      topicTree: [topic('r', 12, { moduleId: 'only-real', profiles: ['real'] })],
    } as unknown as Subject
    expect(buildTrajectory(s, { grade: 12, profile: 'umanist' })).toEqual([])
  })

  it('without a known profile nothing is filtered by profile', () => {
    const tr = buildTrajectory(subject, { grade: 10 })
    expect(tr.flatMap((m) => m.topics.map((t) => t.id))).toContain('t10-real-only')
    expect(tr.map((m) => m.module.id)).toContain('m10-uman')
  })
})

describe('effectiveGrade / normalizeProfileForGrade', () => {
  it('uses the student grade, falling back to the subject default for legacy profiles', () => {
    expect(effectiveGrade({ grade: 11 }, subject)).toBe(11)
    expect(effectiveGrade({}, subject)).toBe(9)
  })
  it('profile only exists from grade 10', () => {
    expect(normalizeProfileForGrade(9, 'real')).toBeUndefined()
    expect(normalizeProfileForGrade(10, 'umanist')).toBe('umanist')
    expect(normalizeProfileForGrade(12, undefined)).toBeUndefined()
  })
})
