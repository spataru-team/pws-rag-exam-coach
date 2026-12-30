import { describe, it, expect } from 'vitest'
import { listSubjects } from '@/data/subjectRegistry'
import { history10Modules, history10Topics } from './history/grade10'
import { romanian10Modules, romanian10Topics } from './romanian/grade10'
import { history11Modules, history11Topics } from './history/grade11'
import { history12Modules, history12Topics } from './history/grade12'
import {
  english10Modules, english10Topics, english11Modules, english11Topics, english12Modules, english12Topics,
} from './english/lyceum'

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

describe('romanian grade 10, alolingvi (textbook ctice 711)', () => {
  it('has 4 content units × 4 themes, printed pages ascending', () => {
    expect(romanian10Modules).toHaveLength(4)
    expect(romanian10Topics).toHaveLength(16)
    for (const m of romanian10Modules) expect(romanian10Topics.filter((t) => t.moduleId === m.id)).toHaveLength(4)
    const pages = romanian10Topics.map((t) => t.metadata?.page as number)
    expect([...pages].sort((a, b) => a - b)).toEqual(pages)
  })
  it('titles in ro (textbook), ru (students) and en (presentation); every theme lists texts and grammar', () => {
    for (const x of [...romanian10Modules, ...romanian10Topics]) {
      expect(x.title.ro && x.title.ru && x.title.en, x.id).toBeTruthy()
    }
    for (const t of romanian10Topics) {
      expect((t.metadata?.texts as string[]).length, t.id).toBeGreaterThan(0)
      expect((t.metadata?.language as string[]).length, t.id).toBeGreaterThan(0)
    }
  })
})

const ascending = (topics: { metadata?: Record<string, unknown> }[]) => {
  const pages = topics.map((t) => t.metadata?.page as number)
  return [...pages].sort((a, b) => a - b).join() === pages.join() && new Set(pages).size === pages.length
}

describe('history grades 11–12 (textbooks ctice 440, 637)', () => {
  it('grade 11: 8 chapters and 53 lessons, pages ascending', () => {
    expect(history11Modules).toHaveLength(8)
    expect(history11Topics).toHaveLength(53)
    expect(history11Topics.map((t) => t.moduleId).filter((m) => m === 'hist11-m3')).toHaveLength(3)
    expect(ascending(history11Topics)).toBe(true)
  })
  it('grade 12: 9 sections and 60 lessons, pages ascending', () => {
    expect(history12Modules).toHaveLength(9)
    expect(history12Topics).toHaveLength(60)
    expect(ascending(history12Topics)).toBe(true)
  })
  it('grade 12 BAC relevance follows the textbook’s star marks', () => {
    const byTitle = (s: string) => history12Topics.find((t) => t.title.ru!.startsWith(s))!
    expect(byTitle('Великое объединение 1918').examRelevance).toBe('high')
    expect(byTitle('Лига Наций').examRelevance).toBe('low')
    expect(byTitle('Падение коммунистических').examRelevance).toBe('medium')
    expect(history12Topics.filter((t) => t.examRelevance === 'high')).toHaveLength(26)
  })
  it('every title has Russian and English text', () => {
    for (const x of [...history11Modules, ...history11Topics, ...history12Modules, ...history12Topics]) {
      expect(x.title.ru && x.title.en, x.id).toBeTruthy()
    }
  })
})

describe('english grades 10–12, B1 line (textbooks ctice 565, 670, 489)', () => {
  const grades = [
    [10, english10Modules, english10Topics, 30],
    [11, english11Modules, english11Topics, 30],
    [12, english12Modules, english12Topics, 30],
  ] as const
  it.each(grades)('grade %i: 6 units, lessons with ascending pages', (_grade, modules, topics, n) => {
    expect(modules).toHaveLength(6)
    expect(topics).toHaveLength(n)
    for (const m of modules) expect(topics.filter((t) => t.moduleId === m.id).length).toBeGreaterThanOrEqual(4)
    expect(ascending(topics)).toBe(true)
    for (const m of modules) expect(m.title.en && m.title.ru, m.id).toBeTruthy()
  })
})

describe('math grades 9–12 (textbooks ctice 654, 675, 409, 540)', () => {
  it('has the modules, textbook sections, ascending printed pages', async () => {
    const { math9Modules, math9Topics, math10Modules, math10Topics, math11Modules, math11Topics, math12Modules, math12Topics } = await import('./math/lyceum')
    expect(math9Modules).toHaveLength(10)
    expect(math9Topics).toHaveLength(34)
    expect(math10Modules).toHaveLength(9)
    expect(math11Modules).toHaveLength(10)
    expect(math12Modules).toHaveLength(9)
    expect(math10Topics).toHaveLength(34)
    expect(math11Topics).toHaveLength(40)
    expect(math12Topics).toHaveLength(38)
    for (const ts of [math9Topics, math10Topics, math11Topics, math12Topics]) {
      const pages = ts.map((t) => t.metadata?.page as number)
      expect([...pages].sort((a, b) => a - b)).toEqual(pages)
      for (const t of ts) expect(t.title.ru && t.title.en, t.id).toBeTruthy()
    }
  })
})
