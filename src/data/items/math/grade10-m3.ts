import type { QuickItem } from '@/types'

/**
 * Mathematics grade 10, module 3 «Корни. Степени. Логарифмы». Exercises in the style of the textbook
 * sections (ru, 2025); `$…$` is LaTeX, answers are typed with the formula keyboard and checked by
 * src/learning/math/grade.ts. Pages are printed page numbers.
 */
const b = { subjectId: 'math', status: 'approved', lang: 'ru' } as const
const T = (n: number) => `math10-m3-t${n}`

export const math10M3Items: QuickItem[] = [
  // t1 Корни (p. 25–28)
  { ...b, id: 'm10m3-t1-1', topicId: T(1), difficulty: 'basic', type: 'math', source: { page: 25 },
    prompt: 'Вычислите $\\sqrt[3]{-27}$.', answer: { kind: 'number', value: '-3' } },
  { ...b, id: 'm10m3-t1-2', topicId: T(1), difficulty: 'basic', type: 'math', source: { page: 26 },
    prompt: 'Вычислите $\\sqrt{12}\\cdot\\sqrt{3}$.', answer: { kind: 'number', value: '6' } },
  { ...b, id: 'm10m3-t1-3', topicId: T(1), difficulty: 'intermediate', type: 'math', source: { page: 27 },
    prompt: 'Упростите: $\\sqrt{50}-\\sqrt{8}$.', answer: { kind: 'number', value: '3\\sqrt{2}' } },
  { ...b, id: 'm10m3-t1-4', topicId: T(1), difficulty: 'intermediate', type: 'math', source: { page: 27 },
    prompt: 'Освободитесь от иррациональности в знаменателе: $\\frac{6}{\\sqrt{3}}$.', answer: { kind: 'number', value: '2\\sqrt{3}' } },
  { ...b, id: 'm10m3-t1-5', topicId: T(1), difficulty: 'intermediate', type: 'math', source: { page: 26 },
    prompt: 'Упростите $\\sqrt{x^2}$ для любого действительного $x$.', answer: { kind: 'expression', value: '|x|', form: 'any' } },
  { ...b, id: 'm10m3-t1-6', topicId: T(1), difficulty: 'advanced', type: 'mathSteps', source: { page: 27 },
    prompt: 'Упростите выражение, записывая каждое преобразование с новой строки.',
    start: '\\sqrt{75}-\\sqrt{27}+\\sqrt{12}', answer: { kind: 'number', value: '4\\sqrt{3}' } },
  { ...b, id: 'm10m3-t1-7', topicId: T(1), difficulty: 'basic', type: 'mcq', source: { page: 25 },
    prompt: 'При каких $n$ корень $\\sqrt[n]{a}$ определён для отрицательного $a$?',
    options: ['При нечётном $n$', 'При чётном $n$', 'При любом $n$', 'Ни при каком $n$'], correct: 0 },

  // t2 Степень с действительным показателем (p. 29–32)
  { ...b, id: 'm10m3-t2-1', topicId: T(2), difficulty: 'basic', type: 'math', source: { page: 29 },
    prompt: 'Вычислите $27^{\\frac{2}{3}}$.', answer: { kind: 'number', value: '9' } },
  { ...b, id: 'm10m3-t2-2', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 30 },
    prompt: 'Вычислите $16^{-\\frac{3}{4}}$.', answer: { kind: 'number', value: '\\frac{1}{8}' } },
  { ...b, id: 'm10m3-t2-3', topicId: T(2), difficulty: 'basic', type: 'math', source: { page: 30 },
    prompt: 'Вычислите $8^{\\frac{1}{3}}\\cdot 4^{\\frac{1}{2}}$.', answer: { kind: 'number', value: '4' } },
  { ...b, id: 'm10m3-t2-4', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 31 },
    prompt: 'Упростите $x^{\\frac{1}{2}}\\cdot x^{\\frac{3}{2}}$, $x>0$.', answer: { kind: 'expression', value: 'x^2' } },
  { ...b, id: 'm10m3-t2-5', topicId: T(2), difficulty: 'intermediate', type: 'mcq', source: { page: 31 },
    prompt: 'Сравните числа $2^{\\sqrt{3}}$ и $2^{1{,}7}$.',
    options: ['$2^{\\sqrt{3}}>2^{1{,}7}$', '$2^{\\sqrt{3}}<2^{1{,}7}$', '$2^{\\sqrt{3}}=2^{1{,}7}$', 'Сравнить нельзя'], correct: 0 },
  { ...b, id: 'm10m3-t2-6', topicId: T(2), difficulty: 'advanced', type: 'mathSteps', source: { page: 31 },
    prompt: 'Вычислите по шагам.', start: '\\left(\\frac{1}{27}\\right)^{-\\frac{1}{3}}+32^{0{,}2}', answer: { kind: 'number', value: '5' } },

  // t3 Логарифмы (p. 33–39)
  { ...b, id: 'm10m3-t3-1', topicId: T(3), difficulty: 'basic', type: 'math', source: { page: 33 },
    prompt: 'Вычислите $\\log_2 32$.', answer: { kind: 'number', value: '5' } },
  { ...b, id: 'm10m3-t3-2', topicId: T(3), difficulty: 'basic', type: 'math', source: { page: 34 },
    prompt: 'Вычислите $\\lg 0{,}01$.', answer: { kind: 'number', value: '-2' } },
  { ...b, id: 'm10m3-t3-3', topicId: T(3), difficulty: 'intermediate', type: 'math', source: { page: 35 },
    prompt: 'Вычислите $\\log_3 18-\\log_3 2$.', answer: { kind: 'number', value: '2' } },
  { ...b, id: 'm10m3-t3-4', topicId: T(3), difficulty: 'basic', type: 'math', source: { page: 33 },
    prompt: 'Вычислите $3^{\\log_3 7}$.', answer: { kind: 'number', value: '7' } },
  { ...b, id: 'm10m3-t3-5', topicId: T(3), difficulty: 'intermediate', type: 'math', source: { page: 35 },
    prompt: 'Вычислите $\\log_{\\frac{1}{2}} 8$.', answer: { kind: 'number', value: '-3' } },
  { ...b, id: 'm10m3-t3-6', topicId: T(3), difficulty: 'advanced', type: 'mathSteps', source: { page: 35 },
    prompt: 'Вычислите по шагам, используя свойства логарифмов.', start: '\\log_6 4+\\log_6 9', answer: { kind: 'number', value: '2' } },
  { ...b, id: 'm10m3-t3-7', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 33 },
    prompt: 'Чему равен $\\log_a 1$ при $a>0$, $a\\ne 1$?', options: ['$0$', '$1$', '$a$', 'Не определён'], correct: 0 },
]
