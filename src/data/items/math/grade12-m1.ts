import type { QuickItem } from '@/types'

/**
 * Mathematics grade 12, module 1 «Первообразные и неопределённые интегралы» (ru, 2023).
 * Antiderivative answers are accepted up to a constant (C may be written or left out).
 */
const b = { subjectId: 'math', status: 'approved', lang: 'ru' } as const
const T = (n: number) => `math12-m1-t${n}`
const hint = ' Постоянную можно записать как $C$.'

export const math12M1Items: QuickItem[] = [
  // t1 Первообразная. Неопределённый интеграл (p. 6–13)
  { ...b, id: 'm12m1-t1-1', topicId: T(1), difficulty: 'basic', type: 'math', source: { page: 8 },
    prompt: `Найдите первообразную функции $f(x)=3x^2$.${hint}`, answer: { kind: 'antiderivative', value: 'x^3' } },
  { ...b, id: 'm12m1-t1-2', topicId: T(1), difficulty: 'basic', type: 'math', source: { page: 9 },
    prompt: `Найдите $\\int\\cos x\\,dx$.${hint}`, answer: { kind: 'antiderivative', value: '\\sin x' } },
  { ...b, id: 'm12m1-t1-3', topicId: T(1), difficulty: 'intermediate', type: 'math', source: { page: 9 },
    prompt: `Найдите $\\int\\frac{1}{x}\\,dx$.${hint}`, answer: { kind: 'antiderivative', value: '\\ln|x|' } },
  { ...b, id: 'm12m1-t1-4', topicId: T(1), difficulty: 'basic', type: 'math', source: { page: 10 },
    prompt: `Найдите $\\int(e^x+2x)\\,dx$.${hint}`, answer: { kind: 'antiderivative', value: 'e^x+x^2' } },
  { ...b, id: 'm12m1-t1-5', topicId: T(1), difficulty: 'intermediate', type: 'math', source: { page: 10 },
    prompt: `Найдите $\\int\\sqrt{x}\\,dx$.${hint}`, answer: { kind: 'antiderivative', value: '\\frac{2}{3}x^{\\frac{3}{2}}' } },
  { ...b, id: 'm12m1-t1-6', topicId: T(1), difficulty: 'intermediate', type: 'math', source: { page: 12 },
    prompt: 'Найдите первообразную $F$ функции $f(x)=2x$, для которой $F(1)=3$.', answer: { kind: 'expression', value: 'x^2+2', form: 'any' } },
  { ...b, id: 'm12m1-t1-7', topicId: T(1), difficulty: 'basic', type: 'mcq', source: { page: 6 },
    prompt: 'Функция $F$ — первообразная функции $f$ на промежутке $I$, если для всех $x\\in I$…',
    options: ["$F'(x)=f(x)$", "$F(x)=f''(x)$", '$F(x)=f(x)+C$', '$F(x)\\cdot f(x)=1$'], correct: 0 },

  // t2 Замена переменной (p. 14–16)
  { ...b, id: 'm12m1-t2-1', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 14 },
    prompt: `Найдите $\\int(2x+1)^5\\,dx$.${hint}`, answer: { kind: 'antiderivative', value: '\\frac{(2x+1)^6}{12}' } },
  { ...b, id: 'm12m1-t2-2', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 14 },
    prompt: `Найдите $\\int\\sin(3x)\\,dx$.${hint}`, answer: { kind: 'antiderivative', value: '-\\frac{\\cos(3x)}{3}' } },
  { ...b, id: 'm12m1-t2-3', topicId: T(2), difficulty: 'basic', type: 'math', source: { page: 15 },
    prompt: `Найдите $\\int e^{5x}\\,dx$.${hint}`, answer: { kind: 'antiderivative', value: '\\frac{e^{5x}}{5}' } },
  { ...b, id: 'm12m1-t2-4', topicId: T(2), difficulty: 'advanced', type: 'math', source: { page: 15 },
    prompt: `Найдите $\\int\\frac{2x}{x^2+1}\\,dx$.${hint}`, answer: { kind: 'antiderivative', value: '\\ln(x^2+1)' } },
  { ...b, id: 'm12m1-t2-5', topicId: T(2), difficulty: 'advanced', type: 'math', source: { page: 15 },
    prompt: `Найдите $\\int x e^{x^2}\\,dx$.${hint}`, answer: { kind: 'antiderivative', value: '\\frac{e^{x^2}}{2}' } },

  // t3 Интегрирование по частям (p. 17–22)
  { ...b, id: 'm12m1-t3-1', topicId: T(3), difficulty: 'intermediate', type: 'math', source: { page: 17 },
    prompt: `Найдите $\\int x e^x\\,dx$.${hint}`, answer: { kind: 'antiderivative', value: '(x-1)e^x' } },
  { ...b, id: 'm12m1-t3-2', topicId: T(3), difficulty: 'intermediate', type: 'math', source: { page: 18 },
    prompt: `Найдите $\\int x\\cos x\\,dx$.${hint}`, answer: { kind: 'antiderivative', value: 'x\\sin x+\\cos x' } },
  { ...b, id: 'm12m1-t3-3', topicId: T(3), difficulty: 'intermediate', type: 'math', source: { page: 18 },
    prompt: `Найдите $\\int\\ln x\\,dx$.${hint}`, answer: { kind: 'antiderivative', value: 'x\\ln x-x' } },
  { ...b, id: 'm12m1-t3-4', topicId: T(3), difficulty: 'intermediate', type: 'math', source: { page: 19 },
    prompt: `Найдите $\\int x\\sin x\\,dx$.${hint}`, answer: { kind: 'antiderivative', value: '\\sin x-x\\cos x' } },
  { ...b, id: 'm12m1-t3-5', topicId: T(3), difficulty: 'advanced', type: 'math', source: { page: 19 },
    prompt: `Найдите $\\int x\\ln x\\,dx$.${hint}`, answer: { kind: 'antiderivative', value: '\\frac{x^2\\ln x}{2}-\\frac{x^2}{4}' } },
  { ...b, id: 'm12m1-t3-6', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 17 },
    prompt: 'Формула интегрирования по частям:',
    options: ['$\\int u\\,dv=uv-\\int v\\,du$', '$\\int u\\,dv=uv+\\int v\\,du$', '$\\int u\\,dv=u\\int v\\,du$', "$\\int u\\,dv=u'v-\\int v\\,du$"], correct: 0 },
]
