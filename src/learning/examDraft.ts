/**
 * In-progress exam drafts, so a page refresh or a crashed tab does not lose the student's
 * answers or reset the clock. Stored in localStorage (synchronous, survives reloads), keyed
 * by profile + paper. Cleared after a successful submit.
 */
export interface ExamDraft {
  answers: Record<string, string>
  /** Epoch ms of the original start — the timer keeps counting across reloads. */
  startedAtMs: number
  tabLeaves: number
}

const key = (profileId: string, paperId: string) => `examDraft:${profileId}:${paperId}`

export function saveExamDraft(profileId: string, paperId: string, draft: ExamDraft): void {
  try {
    localStorage.setItem(key(profileId, paperId), JSON.stringify(draft))
  } catch {
    // Storage full or disabled: the exam still works, just without crash recovery.
  }
}

export function loadExamDraft(profileId: string, paperId: string): ExamDraft | null {
  try {
    const raw = localStorage.getItem(key(profileId, paperId))
    if (!raw) return null
    const d = JSON.parse(raw) as Partial<ExamDraft>
    if (
      !d || typeof d !== 'object' ||
      typeof d.answers !== 'object' || d.answers === null || Array.isArray(d.answers) ||
      typeof d.startedAtMs !== 'number' || typeof d.tabLeaves !== 'number'
    ) return null
    return { answers: d.answers, startedAtMs: d.startedAtMs, tabLeaves: d.tabLeaves }
  } catch {
    return null
  }
}

export function clearExamDraft(profileId: string, paperId: string): void {
  try {
    localStorage.removeItem(key(profileId, paperId))
  } catch {
    // ignore
  }
}

/** Seconds left in the exam, measured from the original start; never negative. */
export function remainingSec(startedAtMs: number, timeLimitMin: number, nowMs: number): number {
  return Math.max(0, timeLimitMin * 60 - Math.floor((nowMs - startedAtMs) / 1000))
}
