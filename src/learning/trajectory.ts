import type { CurriculumModule, CurriculumProfile, Subject, Topic } from '@/types'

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
