import { describe, it, expect } from 'vitest'
import { romanian10SummativeA, romanian10SummativeB } from './romanian-10-summative'
import { buildForecast } from '@/services/rescueService'
import { rescueThresholdsFor } from '@/learning/rescueConfig'
import { gradeShortDeterministic } from '@/learning/baremGrader'
import { microdrillsForSkill } from './microdrills'

describe.each([romanian10SummativeA, romanian10SummativeB])('$id (grade-10 summative model)', (paper) => {
  it('is a grade-10 romanian paper of 11 ordered items with unique ids', () => {
    expect(paper.subjectId).toBe('romanian')
    expect(paper.grade).toBe(10)
    expect(paper.source).toBe('model') // never shown as an authentic past paper
    expect(paper.items.map((i) => i.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
    expect(new Set(paper.items.map((i) => i.id)).size).toBe(11)
  })

  it('follows the textbook point split and sums to 60', () => {
    expect(paper.items.map((i) => i.maxPoints)).toEqual([3, 6, 3, 4, 2, 6, 3, 3, 4, 20, 6])
    expect(paper.items.reduce((s, i) => s + i.maxPoints, 0)).toBe(paper.totalPoints)
    expect(paper.totalPoints).toBe(60)
  })

  it('sub-criteria sum to their item total', () => {
    for (const item of paper.items) {
      if (item.subCriteria) expect(item.subCriteria.reduce((s, c) => s + c.maxPoints, 0)).toBe(item.maxPoints)
    }
  })

  it('every item (or its subCriteria) carries a skillTag, never both', () => {
    for (const item of paper.items) {
      if (item.subCriteria && item.subCriteria.length > 0) {
        expect(item.skillTag).toBeUndefined()
        for (const c of item.subCriteria) expect(c.skillTag).toBeTruthy()
      } else {
        expect(item.skillTag).toBeTruthy()
      }
    }
  })

  it('transcription answers are quoted from the reading text verbatim', () => {
    for (const a of paper.items[0]!.acceptedAnswers ?? []) expect(paper.sourceText).toContain(a)
  })

  it('short items grade deterministically: full marks for the key, partial for part of it', () => {
    for (const item of paper.items.filter((i) => i.type === 'short')) {
      expect(gradeShortDeterministic(item, (item.acceptedAnswers ?? []).join(', ')).awarded).toBe(item.maxPoints)
      expect(gradeShortDeterministic(item, item.acceptedAnswers![0]!).awarded).toBe(1)
    }
  })

  it('every skill it tests has Rescue microdrills, except the cross-cutting correctness', () => {
    const tags = new Set(paper.items.flatMap((i) => (i.subCriteria ? i.subCriteria.map((c) => c.skillTag) : [i.skillTag])))
    tags.delete('corectitudine')
    for (const tag of tags) expect(microdrillsForSkill(tag!).length).toBeGreaterThan(0)
  })
})

describe('Rescue thresholds for a 60-point paper', () => {
  it('scales the grade-9 fractions (13/50, 18/50) and rounds up', () => {
    expect(rescueThresholdsFor(romanian10SummativeA)).toEqual({ passThreshold: 16, safetyTarget: 22 })
    expect(rescueThresholdsFor({ totalPoints: 50 })).toEqual({ passThreshold: 13, safetyTarget: 18 })
  })

  it('the forecast reports the paper\'s own thresholds', () => {
    const f = buildForecast(20, [], [], 60)
    expect(f.passThreshold).toBe(16)
    expect(f.safetyTarget).toBe(22)
  })
})
