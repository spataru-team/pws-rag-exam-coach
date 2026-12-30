import type { ReactNode } from 'react'

/** Opens a lesson in a new tab, so that a finished check stays on screen. A plain link: no router needed. */
export function LessonLink({ topicId, children }: { topicId: string; children: ReactNode }) {
  return <a href={`/lesson?topic=${encodeURIComponent(topicId)}`} target="_blank" rel="noreferrer">{children}</a>
}
