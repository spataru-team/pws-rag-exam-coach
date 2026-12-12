import { describe, it, expect } from 'vitest'
import { listSubjects } from '@/data/subjectRegistry'
import { history10Modules, history10Topics } from './history/grade10'

describe('curriculum data integrity (all subjects)', () => {
  for (const subject of listSubjects()) {
    describe(subject.id, () => {
      const modules = subject.modules ?? []
      const moduleById = new Map(modules.map((m) => [m.id, m]))

      it('topic and module ids are unique', () => {
        const topicIds = subject.topicTree.map((t) => t.id)
        expect(new Set(topicIds).size).toBe(topicIds.length)
        expect(moduleById.size).toBe(modules.length)
      })

      it('every topic.moduleId points to a module of the same subject and grade', () => {
        for (const t of subject.topicTree) {
          if (!t.moduleId) continue
          const m = moduleById.get(t.moduleId)
          expect(m, `${t.id} → ${t.moduleId}`).toBeDefined()
          expect(m!.subjectId).toBe(subject.id)
          expect(m!.gradeLevel, t.id).toBe(t.gradeLevel)
        }
      })

      it('every module has at least one topic and a stated source', () => {
        for (const m of modules) {
          expect(subject.topicTree.some((t) => t.moduleId === m.id), m.id).toBe(true)
          expect(m.source, m.id).toBeTruthy()
        }
      })

      it('prerequisites reference existing topics', () => {
        const ids = new Set(subject.topicTree.map((t) => t.id))
        for (const t of subject.topicTree) for (const p of t.prerequisites) expect(ids.has(p), `${t.id} → ${p}`).toBe(true)
      })
    })
  }
})

describe('history grade 10 (textbook ctice 653)', () => {
  it('has the textbook’s 10 sections and 94 lessons, with ascending page numbers', () => {
    expect(history10Modules).toHaveLength(10)
    expect(history10Topics).toHaveLength(94)
    const pages = history10Topics.map((t) => t.metadata?.page as number)
    expect([...pages].sort((a, b) => a - b)).toEqual(pages)
  })
  it('every title has Russian (textbook language) and English (presentation) text', () => {
    for (const x of [...history10Modules, ...history10Topics]) {
      expect(x.title.ru, x.id).toBeTruthy()
      expect(x.title.en, x.id).toBeTruthy()
    }
  })
})
