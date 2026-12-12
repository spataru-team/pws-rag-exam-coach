import type { QuickItem } from '@/types'

/**
 * Mathematics grade 10, module 7 «Функции. Уравнения. Неравенства» — the equation and inequality
 * types of the BAC. Worked-solution items (mathSteps) let the grader name the first wrong line:
 * a lost root, or an extraneous root kept in the answer.
 */
const b = { subjectId: 'math', status: 'approved', lang: 'ru' } as const
const T = (n: number) => `math10-m7-t${n}`

export const math10M7Items: QuickItem[] = [
  // t1 Линейные уравнения и неравенства (p. 102–112)
  { ...b, id: 'm10m7-t1-1', topicId: T(1), difficulty: 'basic', type: 'math', source: { page: 104 },
    prompt: 'Решите уравнение $3x-7=2x+5$.', answer: { kind: 'roots', values: ['12'] } },
  { ...b, id: 'm10m7-t1-2', topicId: T(1), difficulty: 'basic', type: 'math', source: { page: 105 },
    prompt: 'Решите уравнение $\\frac{x}{3}+\\frac{x}{2}=5$.', answer: { kind: 'roots', values: ['6'] } },
  { ...b, id: 'm10m7-t1-3', topicId: T(1), difficulty: 'basic', type: 'math', source: { page: 108 },
    prompt: 'Решите неравенство $2x-5>3$. Ответ запишите промежутком.', answer: { kind: 'interval', value: '(4;+\\infty)' } },
  { ...b, id: 'm10m7-t1-4', topicId: T(1), difficulty: 'intermediate', type: 'math', source: { page: 108 },
    prompt: 'Решите неравенство $-3x\\le 12$.', answer: { kind: 'interval', value: '[-4;+\\infty)' } },
  { ...b, id: 'm10m7-t1-5', topicId: T(1), difficulty: 'intermediate', type: 'mathSteps', source: { page: 110 },
    prompt: 'Решите уравнение, записывая каждый шаг с новой строки.', start: '5(x-1)=3x+7', answer: { kind: 'roots', values: ['6'] } },
  { ...b, id: 'm10m7-t1-6', topicId: T(1), difficulty: 'intermediate', type: 'math', source: { page: 110 },
    prompt: 'Решите уравнение $|x-2|=5$.', answer: { kind: 'roots', values: ['-3', '7'] } },

  // t2 Квадратные уравнения и неравенства (p. 113–127)
  { ...b, id: 'm10m7-t2-1', topicId: T(2), difficulty: 'basic', type: 'math', source: { page: 115 },
    prompt: 'Решите уравнение $x^2-5x+6=0$.', answer: { kind: 'roots', values: ['2', '3'] } },
  { ...b, id: 'm10m7-t2-2', topicId: T(2), difficulty: 'basic', type: 'math', source: { page: 115 },
    prompt: 'Решите уравнение $x^2+4=0$ на множестве $\\mathbb{R}$.', answer: { kind: 'roots', values: [] } },
  { ...b, id: 'm10m7-t2-3', topicId: T(2), difficulty: 'basic', type: 'math', source: { page: 116 },
    prompt: 'Решите уравнение $x^2-6x+9=0$.', answer: { kind: 'roots', values: ['3'] } },
  { ...b, id: 'm10m7-t2-4', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 120 },
    prompt: 'Решите неравенство $x^2-4x+3<0$.', answer: { kind: 'interval', value: '(1;3)' } },
  { ...b, id: 'm10m7-t2-5', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 120 },
    prompt: 'Решите неравенство $x^2-9\\ge 0$.', answer: { kind: 'interval', value: '(-\\infty;-3]\\cup[3;+\\infty)' } },
  { ...b, id: 'm10m7-t2-6', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 117 },
    prompt: 'Разложите на множители: $x^2-5x+6$.', answer: { kind: 'expression', value: '(x-2)(x-3)', form: 'factored' } },
  { ...b, id: 'm10m7-t2-7', topicId: T(2), difficulty: 'advanced', type: 'mathSteps', source: { page: 124 },
    prompt: 'Решите уравнение через дискриминант, по строкам.', start: '2x^2-3x-2=0', answer: { kind: 'roots', values: ['-\\frac{1}{2}', '2'] } },
  { ...b, id: 'm10m7-t2-8', topicId: T(2), difficulty: 'basic', type: 'math', source: { page: 113 },
    prompt: 'Найдите абсциссу вершины параболы $y=x^2-4x+1$.', answer: { kind: 'number', value: '2' } },

  // t3 Иррациональные уравнения и неравенства (p. 128–138)
  { ...b, id: 'm10m7-t3-1', topicId: T(3), difficulty: 'basic', type: 'math', source: { page: 131 },
    prompt: 'Решите уравнение $\\sqrt{x+3}=2$.', answer: { kind: 'roots', values: ['1'] } },
  { ...b, id: 'm10m7-t3-2', topicId: T(3), difficulty: 'intermediate', type: 'math', source: { page: 132 },
    prompt: 'Решите уравнение $\\sqrt{2x-1}=x-2$.', answer: { kind: 'roots', values: ['5'] } },
  { ...b, id: 'm10m7-t3-3', topicId: T(3), difficulty: 'advanced', type: 'mathSteps', source: { page: 132 },
    prompt: 'Решите уравнение по строкам. Не забудьте проверку.', start: '\\sqrt{x+6}=x', answer: { kind: 'roots', values: ['3'] } },
  { ...b, id: 'm10m7-t3-4', topicId: T(3), difficulty: 'basic', type: 'math', source: { page: 131 },
    prompt: 'Решите уравнение $\\sqrt[3]{x-1}=2$.', answer: { kind: 'roots', values: ['9'] } },
  { ...b, id: 'm10m7-t3-5', topicId: T(3), difficulty: 'advanced', type: 'math', source: { page: 135 },
    prompt: 'Решите неравенство $\\sqrt{x-2}<3$.', answer: { kind: 'interval', value: '[2;11)' } },
  { ...b, id: 'm10m7-t3-6', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 129 },
    prompt: 'Область допустимых значений уравнения $\\sqrt{x-4}=x-6$ задаётся условием…',
    options: ['$x\\ge 4$', '$x>4$', '$x\\ge 6$', '$x\\in\\mathbb{R}$'], correct: 0 },

  // t4 Показательные уравнения и неравенства (p. 139–146)
  { ...b, id: 'm10m7-t4-1', topicId: T(4), difficulty: 'basic', type: 'math', source: { page: 140 },
    prompt: 'Решите уравнение $2^x=32$.', answer: { kind: 'roots', values: ['5'] } },
  { ...b, id: 'm10m7-t4-2', topicId: T(4), difficulty: 'basic', type: 'math', source: { page: 140 },
    prompt: 'Решите уравнение $3^{x-1}=27$.', answer: { kind: 'roots', values: ['4'] } },
  { ...b, id: 'm10m7-t4-3', topicId: T(4), difficulty: 'intermediate', type: 'math', source: { page: 141 },
    prompt: 'Решите уравнение $4^x=\\frac{1}{16}$.', answer: { kind: 'roots', values: ['-2'] } },
  { ...b, id: 'm10m7-t4-4', topicId: T(4), difficulty: 'intermediate', type: 'math', source: { page: 143 },
    prompt: 'Решите неравенство $2^x>8$.', answer: { kind: 'interval', value: '(3;+\\infty)' } },
  { ...b, id: 'm10m7-t4-5', topicId: T(4), difficulty: 'intermediate', type: 'math', source: { page: 143 },
    prompt: 'Решите неравенство $\\left(\\frac{1}{2}\\right)^x\\ge 4$.', answer: { kind: 'interval', value: '(-\\infty;-2]' } },
  { ...b, id: 'm10m7-t4-6', topicId: T(4), difficulty: 'advanced', type: 'mathSteps', source: { page: 142 },
    prompt: 'Решите уравнение заменой $t=2^x$, по строкам.', start: '4^x-3\\cdot 2^x+2=0', answer: { kind: 'roots', values: ['0', '1'] } },

  // t5 Логарифмические уравнения и неравенства (p. 147–158)
  { ...b, id: 'm10m7-t5-1', topicId: T(5), difficulty: 'basic', type: 'math', source: { page: 148 },
    prompt: 'Решите уравнение $\\log_2 x=3$.', answer: { kind: 'roots', values: ['8'] } },
  { ...b, id: 'm10m7-t5-2', topicId: T(5), difficulty: 'basic', type: 'math', source: { page: 148 },
    prompt: 'Решите уравнение $\\log_3(x-1)=2$.', answer: { kind: 'roots', values: ['10'] } },
  { ...b, id: 'm10m7-t5-3', topicId: T(5), difficulty: 'intermediate', type: 'math', source: { page: 149 },
    prompt: 'Решите уравнение $\\lg(x+2)=\\lg(2x-1)$.', answer: { kind: 'roots', values: ['3'] } },
  { ...b, id: 'm10m7-t5-4', topicId: T(5), difficulty: 'intermediate', type: 'math', source: { page: 152 },
    prompt: 'Решите неравенство $\\log_2 x<3$.', answer: { kind: 'interval', value: '(0;8)' } },
  { ...b, id: 'm10m7-t5-5', topicId: T(5), difficulty: 'advanced', type: 'math', source: { page: 153 },
    prompt: 'Решите неравенство $\\log_{\\frac{1}{2}}(x-1)\\ge -1$.', answer: { kind: 'interval', value: '(1;3]' } },
  { ...b, id: 'm10m7-t5-6', topicId: T(5), difficulty: 'advanced', type: 'mathSteps', source: { page: 150 },
    prompt: 'Решите уравнение по строкам; учтите ОДЗ.', start: '\\log_2(x+1)+\\log_2(x-1)=3', answer: { kind: 'roots', values: ['3'] } },
  { ...b, id: 'm10m7-t5-7', topicId: T(5), difficulty: 'basic', type: 'mcq', source: { page: 147 },
    prompt: 'При каком основании $a$ функция $y=\\log_a x$ убывает?',
    options: ['$0<a<1$', '$a>1$', '$a<0$', 'При любом $a>0$'], correct: 0 },
]
