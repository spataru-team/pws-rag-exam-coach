import type { CurriculumProfile, ExamPaper, SubjectId } from '@/types'
import { romanianPr26 } from './romanian-pr26'
import { romanianSb26 } from './romanian-sb26'
import { romanianEs26a, romanianEs26b, romanianSs26 } from './romanian-2026-other'
import { mathSb26 } from './math-sb26'
import { math9Sb26 } from './math9-sb26'
import { romanian10SummativeA, romanian10SummativeB } from './romanian-10-summative'
import { history12Sb26, history9Sb26 } from './history-2026'
import { history10ModulePapers } from './history-10-modules'

/** Read-only exam papers per subject. pr26 stays first/default for the existing /exam screen. */
export const examPapersBySubject: Partial<Record<SubjectId, ExamPaper[]>> = {
  romanian: [romanianPr26, romanianSb26, romanianSs26, romanianEs26a, romanianEs26b, romanian10SummativeA, romanian10SummativeB],
  math: [mathSb26, math9Sb26],
  history: [...history10ModulePapers, history9Sb26, history12Sb26],
}

/**
 * All registered papers for a subject, optionally narrowed to one curriculum
 * profile (grade 10+ split — see CurriculumProfile). Omitting `profile` returns
 * the full flat array unchanged — existing callers (`/exam`'s `[0]` pick, the
 * registry tests) keep working exactly as before this filter existed. When a
 * `profile` IS passed, papers with no `profile` set (grade-9, or any subject the
 * split doesn't apply to) are always included — they're profile-agnostic, not a
 * mismatch.
 */
export function examPapersForSubject(subjectId: SubjectId, profile?: CurriculumProfile): ExamPaper[] {
  const all = examPapersBySubject[subjectId] ?? []
  if (!profile) return all
  return all.filter((p) => !p.profile || p.profile === profile)
}

/**
 * The papers a given student should sit: those written for the student's own school grade
 * when any exist (a grade-10 student gets the grade-10 summative papers, not the grade-9
 * national exam), otherwise every paper of the subject (the pre-grade behaviour). Then the
 * curriculum-profile filter, again falling back to the unfiltered list if it empties it.
 * Registry order is kept, so [0] is still the curated default within the chosen set.
 */
export function examPapersForStudent(
  subjectId: SubjectId,
  student: { grade?: number; profile?: CurriculumProfile },
): ExamPaper[] {
  const all = examPapersBySubject[subjectId] ?? []
  const ofGrade = student.grade === undefined ? [] : all.filter((p) => p.grade === student.grade)
  const base = ofGrade.length > 0 ? ofGrade : all
  if (!student.profile) return base
  const ofProfile = base.filter((p) => !p.profile || p.profile === student.profile)
  return ofProfile.length > 0 ? ofProfile : base
}

export function getExamPaper(paperId: string): ExamPaper | undefined {
  return Object.values(examPapersBySubject)
    .filter((papers): papers is ExamPaper[] => papers !== undefined)
    .flat()
    .find((p) => p.id === paperId)
}

/** The module paper ("модульная работа") registered for a curriculum module, if any. */
export function modulePaperFor(moduleId: string): ExamPaper | undefined {
  return Object.values(examPapersBySubject)
    .filter((papers): papers is ExamPaper[] => papers !== undefined)
    .flat()
    .find((p) => p.moduleId === moduleId)
}
