import { describe, it, expect } from 'vitest'
import { buildDiagnostic } from './diagnostics'
import type { Subject, Topic } from '@/types'

function topic(id: string, difficulty: Topic['difficulty']): Topic {
  return {
    id, subjectId: 's', title: id, skillArea: id, prerequisites: [],
    difficulty, examRelevance: 'core', gradeLevel: 10,
  } as unknown as Topic
}

describe('buildDiagnostic', () => {
  it('orders equally relevant topics by pedagogical difficulty, not alphabetically', () => {
    const subject = {
      id: 's', exerciseTypes: [],
      topicTree: [topic('a', 'advanced'), topic('b', 'intermediate'), topic('c', 'basic'), topic('d', 'intro')],
    } as unknown as Subject
    expect(buildDiagnostic(subject).map((i) => i.topicId)).toEqual(['d', 'c', 'b', 'a'])
  })
})
