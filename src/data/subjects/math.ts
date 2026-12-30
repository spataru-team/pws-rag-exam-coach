import type { Subject } from '@/types'
import { math9Modules, math9Topics, math10Modules, math10Topics, math11Modules, math11Topics, math12Modules, math12Topics } from '@/data/curriculum/math/lyceum'
import { withRo } from '@/data/curriculum/titlesRo'

/**
 * Mathematics — grades 9 (algebra/geometry foundations) and 12 (BAC,
 * calculus + applied/humanities-profile math). Content sourced from real
 * Ministry-of-Education textbooks (Matematică, 9 și 12 clasă) via
 * scripts/ingest-pdf.ts — see corpus/manifest.json.
 */
export const mathSubject: Subject = {
  id: 'math',
  title: 'Matematică',
  interfaceTitleByLanguage: {
    en: 'Mathematics',
    ru: 'Математика',
    ro: 'Matematică',
  },
  learningLanguages: ['ro', 'ru'],
  enabled: true,
  examModeAvailable: true,
  defaultGradeLevel: 9,
  recommendedSessionLengthMin: 25,
  exerciseTypes: [
    {
      id: 'math-short',
      subjectId: 'math',
      title: { en: 'Short answer', ru: 'Краткий ответ', ro: 'Răspuns scurt' },
      inputMode: 'short_answer',
      feedbackMode: 'immediate',
    },
    {
      id: 'math-solve',
      subjectId: 'math',
      title: { en: 'Solve & explain', ru: 'Решить и объяснить', ro: 'Rezolvă și explică' },
      inputMode: 'explanation',
      feedbackMode: 'rubric_based',
      rubricId: 'math-answer-rubric',
    },
  ],
  assessmentRubrics: [
    {
      id: 'math-answer-rubric',
      subjectId: 'math',
      title: { en: 'Answer rubric', ru: 'Рубрика ответа', ro: 'Grilă de evaluare' },
      language: 'ru',
      scoringScale: { min: 0, max: 10, label: 'national 0–10' },
      criteria: [
        {
          id: 'method',
          title: { en: 'Method', ru: 'Метод решения', ro: 'Metoda de rezolvare' },
          description: {
            en: 'The chosen method/formula is correct for the problem.',
            ru: 'Выбранный метод/формула верны для данной задачи.',
            ro: 'Metoda/formula aleasă este corectă pentru problemă.',
          },
          maxPoints: 4,
        },
        {
          id: 'execution',
          title: { en: 'Execution', ru: 'Выполнение вычислений', ro: 'Execuția calculului' },
          description: {
            en: 'Calculations are carried out correctly, step by step.',
            ru: 'Вычисления выполнены верно, по шагам.',
            ro: 'Calculele sunt executate corect, pas cu pas.',
          },
          maxPoints: 4,
        },
        {
          id: 'answer',
          title: { en: 'Final answer', ru: 'Итоговый ответ', ro: 'Răspuns final' },
          description: {
            en: 'The final answer is stated clearly and matches the calculation.',
            ru: 'Итоговый ответ сформулирован ясно и соответствует вычислению.',
            ro: 'Răspunsul final este formulat clar și corespunde calculului.',
          },
          maxPoints: 2,
        },
      ],
    },
  ],
  topicTree: [
    {
      id: 'math-calculus-antiderivative',
      subjectId: 'math',
      title: {
        en: 'Antiderivatives / integrals',
        ru: 'Первообразная / интегралы',
        ro: 'Primitive / integrale',
      },
      skillArea: 'calculus',
      prerequisites: [],
      difficulty: 'advanced',
      gradeLevel: 12,
      examRelevance: 'core',
    },
    {
      id: 'math-calculus-applications',
      subjectId: 'math',
      title: {
        en: 'Applications of integrals',
        ru: 'Приложения интегралов',
        ro: 'Aplicații ale integralelor',
      },
      skillArea: 'calculus',
      prerequisites: ['math-calculus-antiderivative'],
      difficulty: 'advanced',
      gradeLevel: 12,
      examRelevance: 'medium',
    },
    {
      id: 'math-applied-finance',
      subjectId: 'math',
      title: {
        en: 'Applied math: budget, profit, interest',
        ru: 'Прикладная математика: бюджет, прибыль, проценты',
        ro: 'Matematică aplicată: buget, profit, dobândă',
      },
      skillArea: 'applied',
      prerequisites: [],
      difficulty: 'intermediate',
      gradeLevel: 12,
      examRelevance: 'core',
    },
    {
      id: 'math-exam-tasks',
      subjectId: 'math',
      title: { en: 'Exam-style problem sets', ru: 'Экзаменационные задания', ro: 'Sarcini de examen' },
      skillArea: 'exam',
      prerequisites: ['math-calculus-antiderivative', 'math-applied-finance'],
      difficulty: 'advanced',
      gradeLevel: 12,
      examRelevance: 'core',
    },
    ...withRo([...math9Topics, ...math10Topics, ...math11Topics, ...math12Topics]),
  ],
  modules: withRo([...math9Modules, ...math10Modules, ...math11Modules, ...math12Modules]),
  metadata: { supportLanguage: 'ru' },
}
