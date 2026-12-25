import type { CurriculumModule, CurriculumProfile, Subject, Topic, TopicMastery } from '@/types'
import { WEAK_THRESHOLD } from './mastery'

/** First grade with real/umanist tracks (liceu). */
export const FIRST_LYCEUM_GRADE = 10

/** One step of the student's path: a module with the topics the student must master. */
export interface TrajectoryModule {
  module: CurriculumModule
  topics: Topic[]
  /** true = not an official module; built from topics the curriculum data has not grouped yet. */
  synthetic: boolean
}

export interface TrajectoryInput {
  grade: number
  profile?: CurriculumProfile
}

/** The student's grade, or the subject's default for profiles created before grades existed. */
export function effectiveGrade(student: { grade?: number }, subject: Pick<Subject, 'defaultGradeLevel'>): number {
  return student.grade ?? subject.defaultGradeLevel
}

/** Tracks start in grade 10; below that a stored profile is meaningless and is dropped. */
export function normalizeProfileForGrade(
  grade: number,
  profile: CurriculumProfile | undefined,
): CurriculumProfile | undefined {
  return grade >= FIRST_LYCEUM_GRADE ? profile : undefined
}

function inTrack(item: { profiles?: CurriculumProfile[] }, profile: CurriculumProfile | undefined): boolean {
  return !profile || !item.profiles || item.profiles.includes(profile)
}

/**
 * The ordered path for one subject: the student's grade, filtered to their track, grouped
 * topic → module. Modules follow curriculum order; topics keep topic-tree order. Topics with no
 * (known) module go into one synthetic module at the end, so a subject that is still a flat list
 * yields a usable path. Modules left empty after filtering are dropped.
 */
export function buildTrajectory(subject: Subject, input: TrajectoryInput): TrajectoryModule[] {
  const profile = normalizeProfileForGrade(input.grade, input.profile)
  const modules = (subject.modules ?? [])
    .filter((m) => m.gradeLevel === input.grade && inTrack(m, profile))
    .sort((a, b) => a.order - b.order)
  const knownModuleIds = new Set((subject.modules ?? []).map((m) => m.id))
  const topics = subject.topicTree.filter((t) => t.gradeLevel === input.grade && inTrack(t, profile))

  const path: TrajectoryModule[] = modules.map((module) => ({
    module,
    topics: topics.filter((t) => t.moduleId === module.id),
    synthetic: false,
  }))

  const loose = topics.filter((t) => !t.moduleId || !knownModuleIds.has(t.moduleId))
  if (loose.length > 0) {
    path.push({
      module: {
        id: `${subject.id}-${input.grade}-general`,
        subjectId: subject.id,
        gradeLevel: input.grade,
        order: Number.MAX_SAFE_INTEGER,
        title: { en: `Grade ${input.grade} topics`, ru: `Темы ${input.grade} класса`, ro: `Teme clasa a ${input.grade}-a` },
      },
      topics: loose,
      synthetic: true,
    })
  }
  return path.filter((step) => step.topics.length > 0)
}

export type PathStatus = 'not_started' | 'in_progress' | 'mastered'

export interface AnnotatedTopic {
  topic: Topic
  status: PathStatus
  masteryScore: number
}
export interface AnnotatedModule extends Omit<TrajectoryModule, 'topics'> {
  topics: AnnotatedTopic[]
  status: PathStatus
  masteredCount: number
}
export interface AnnotatedTrajectory {
  modules: AnnotatedModule[]
  /** Where the student should go next; null when every topic is mastered. */
  next: { moduleId: string; topicId: string } | null
}

/** Mastery threshold shared with learning/mastery.ts (WEAK_THRESHOLD). */
const MASTERED_AT = WEAK_THRESHOLD

function topicStatus(m: TopicMastery | undefined): PathStatus {
  if (!m || m.attempts === 0) return 'not_started'
  return m.masteryScore >= MASTERED_AT ? 'mastered' : 'in_progress'
}

/**
 * Adds progress to a path: per-topic status from stored mastery, per-module status (mastered only
 * when every topic is), and the next step — the first unmastered topic of the first unmastered
 * module, so the student goes topic → module in curriculum order.
 */
export function annotateTrajectory(
  path: TrajectoryModule[],
  masteries: Pick<TopicMastery, 'topicId' | 'masteryScore' | 'attempts'>[],
): AnnotatedTrajectory {
  const byTopic = new Map(masteries.map((m) => [m.topicId, m as TopicMastery]))
  const modules: AnnotatedModule[] = path.map((step) => {
    const topics = step.topics.map((topic) => {
      const m = byTopic.get(topic.id)
      return { topic, status: topicStatus(m), masteryScore: m?.masteryScore ?? 0 }
    })
    const masteredCount = topics.filter((t) => t.status === 'mastered').length
    const status: PathStatus =
      masteredCount === topics.length
        ? 'mastered'
        : topics.some((t) => t.status !== 'not_started')
          ? 'in_progress'
          : 'not_started'
    return { ...step, topics, status, masteredCount }
  })
  let next: AnnotatedTrajectory['next'] = null
  for (const mod of modules) {
    const t = mod.topics.find((x) => x.status !== 'mastered')
    if (t) {
      next = { moduleId: mod.module.id, topicId: t.topic.id }
      break
    }
  }
  return { modules, next }
}

/**
 * The topics that belong to this student: their grade and track. Subjects that do not yet
 * have topics for that grade fall back to the whole topic tree — the behaviour before grades
 * existed — so no screen goes empty while curriculum data is being added grade by grade.
 */
export function topicsForStudent(
  subject: Subject,
  student: { grade?: number; curriculumProfile?: CurriculumProfile },
): Topic[] {
  const grade = effectiveGrade(student, subject)
  const profile = normalizeProfileForGrade(grade, student.curriculumProfile)
  const own = subject.topicTree.filter((t) => t.gradeLevel === grade && inTrack(t, profile))
  return own.length > 0 ? own : subject.topicTree
}
