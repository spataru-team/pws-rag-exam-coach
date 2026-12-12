import type { QuickItem, SubjectId } from '@/types'
import { history10M1Items } from './history/grade10-m1'
import { history10M1MapItems } from './history/grade10-m1-maps'
import { romanian10M1Items } from './romanian/grade10-m1'

/** Every quick item, all subjects. Grows module by module; see validateQuickItem for the rules. */
export const itemBank: QuickItem[] = [...history10M1Items, ...history10M1MapItems, ...romanian10M1Items]

export function itemsForSubject(subjectId: SubjectId): QuickItem[] {
  return itemBank.filter((i) => i.subjectId === subjectId)
}

/** Approved items only — what students see. */
export function approvedItemsForTopic(subjectId: SubjectId, topicId: string): QuickItem[] {
  return itemBank.filter((i) => i.subjectId === subjectId && i.topicId === topicId && i.status === 'approved')
}
