import type { LessonDef } from './index'

/** Grade 10, module 7, irrational equations (textbook p. 128–135): why squaring adds a root. */
const root = (x: number) => (x + 6 >= 0 ? Math.sqrt(x + 6) : NaN)

export const extraneousRoot: LessonDef = {
  topicId: 'math10-m7-t3',
  page: 132,
  title: { ru: 'Откуда берётся посторонний корень', en: 'Where an extraneous root comes from', ro: 'De unde apare o rădăcină străină' },
  steps: [
    {
      kind: 'graph',
      title: { ru: 'Найдите корень на графике', en: 'Find the root on the graph', ro: 'Găsiți rădăcina pe grafic' },
      text: {
        ru: 'Уравнение $\\sqrt{x+6}=x$ спрашивает: где кривая $y=\\sqrt{x+6}$ встречает прямую $y=x$? Двигайте точку, пока значения не совпадут.',
        en: 'The equation $\\sqrt{x+6}=x$ asks where the curve $y=\\sqrt{x+6}$ meets the line $y=x$. Move the point until the two values are equal.',
        ro: 'Ecuația $\\sqrt{x+6}=x$ întreabă unde curba $y=\\sqrt{x+6}$ întâlnește dreapta $y=x$. Mișcați punctul până când valorile coincid.',
      },
      done: { ru: 'Да: $\\sqrt{9}=3$. Встреча одна, значит и корень один: $x=3$.', en: 'Yes: $\\sqrt{9}=3$. They meet once, so there is one root: $x=3$.', ro: 'Da: $\\sqrt{9}=3$. Se întâlnesc o singură dată, deci rădăcina este una: $x=3$.' },
      graph: {
        curves: [{ fn: root, latex: 'y=\\sqrt{x+6}' }, { fn: (x) => x, latex: 'y=x' }],
        x: [-6, 6], y: [-4, 5], start: 0, target: 3,
        compare: [{ latex: '\\sqrt{x+6}', value: root }, { latex: 'x', value: (x) => x }],
      },
    },
    {
      kind: 'choice',
      title: { ru: 'Возводим в квадрат', en: 'Square both sides', ro: 'Ridicăm la pătrat' },
      text: {
        ru: 'Обычно избавляются от корня так: $x+6=x^2$, то есть $x^2-x-6=0$. Сколько корней у этого уравнения?',
        en: 'The usual way to remove the root is $x+6=x^2$, that is $x^2-x-6=0$. How many roots does this equation have?',
        ro: 'De obicei scăpăm de radical astfel: $x+6=x^2$, adică $x^2-x-6=0$. Câte rădăcini are această ecuație?',
      },
      options: [{ ru: 'Один', en: 'One', ro: 'Una' }, { ru: 'Два', en: 'Two', ro: 'Două' }, { ru: 'Ни одного', en: 'None', ro: 'Niciuna' }],
      correct: 1,
      retry: { ru: 'Посчитайте дискриминант: $D=1+24=25$.', en: 'Work out the discriminant: $D=1+24=25$.', ro: 'Calculați discriminantul: $D=1+24=25$.' },
      done: { ru: 'Два: $x=3$ и $x=-2$. Но на графике была одна встреча. Откуда взялось $-2$?', en: 'Two: $x=3$ and $x=-2$. But the graph showed one meeting point. Where did $-2$ come from?', ro: 'Două: $x=3$ și $x=-2$. Dar pe grafic era o singură întâlnire. De unde a apărut $-2$?' },
    },
    {
      kind: 'graph',
      title: { ru: 'Ищем лишнюю встречу', en: 'Find the extra meeting point', ro: 'Căutăm întâlnirea în plus' },
      text: {
        ru: 'После возведения в квадрат знак теряется: $x+6=x^2$ верно и для $\\sqrt{x+6}=x$, и для $-\\sqrt{x+6}=x$. Пунктир — вторая, лишняя кривая. Найдите, где прямая встречает её.',
        en: 'Squaring loses the sign: $x+6=x^2$ holds both for $\\sqrt{x+6}=x$ and for $-\\sqrt{x+6}=x$. The dashed curve is the second, extra one. Find where the line meets it.',
        ro: 'La ridicarea la pătrat semnul se pierde: $x+6=x^2$ este adevărată și pentru $\\sqrt{x+6}=x$, și pentru $-\\sqrt{x+6}=x$. Linia punctată este a doua curbă, în plus. Găsiți unde o întâlnește dreapta.',
      },
      done: {
        ru: 'Вот он: при $x=-2$ слева $\\sqrt{4}=2$, а справа $-2$. Стороны разные, но их квадраты равны: $4=4$. Корень принесло возведение в квадрат.',
        en: 'Here it is: at $x=-2$ the left side is $\\sqrt{4}=2$ and the right side is $-2$. The sides differ, but their squares are equal: $4=4$. Squaring brought this root in.',
        ro: 'Iată: pentru $x=-2$ în stânga avem $\\sqrt{4}=2$, iar în dreapta $-2$. Părțile diferă, dar pătratele lor sunt egale: $4=4$. Rădăcina a apărut la ridicarea la pătrat.',
      },
      graph: {
        curves: [{ fn: root, latex: 'y=\\sqrt{x+6}' }, { fn: (x) => x, latex: 'y=x' }, { fn: (x) => -root(x), latex: 'y=-\\sqrt{x+6}', dashed: true }],
        x: [-6, 6], y: [-4, 5], start: 1, target: -2,
        compare: [{ latex: '\\sqrt{x+6}', value: root }, { latex: 'x', value: (x) => x }, { latex: 'x+6', value: (x) => x + 6 }, { latex: 'x^2', value: (x) => x * x }],
      },
    },
    {
      kind: 'choice',
      title: { ru: 'Как не попасться', en: 'How not to be caught', ro: 'Cum evităm greșeala' },
      text: {
        ru: 'Вы решили уравнение возведением в квадрат и получили два числа. Что сделать дальше?',
        en: 'You solved an equation by squaring and got two numbers. What do you do next?',
        ro: 'Ați rezolvat ecuația prin ridicare la pătrat și ați obținut două numere. Ce faceți mai departe?',
      },
      options: [
        { ru: 'Записать оба в ответ', en: 'Write both in the answer', ro: 'Le scriu pe ambele în răspuns' },
        { ru: 'Всегда отбросить отрицательное', en: 'Always drop the negative one', ro: 'Elimin mereu numărul negativ' },
        { ru: 'Подставить каждое в исходное уравнение', en: 'Put each into the original equation', ro: 'Îl înlocuiesc pe fiecare în ecuația inițială' },
      ],
      correct: 2,
      retry: {
        ru: 'Заранее не угадать: у $\\sqrt{x+6}=x$ число $-2$ лишнее, а у $\\sqrt{x+6}=-x$ именно $-2$ — верный корень.',
        en: 'You can\'t guess in advance: for $\\sqrt{x+6}=x$ the number $-2$ is extra, but for $\\sqrt{x+6}=-x$ it is exactly $-2$ that is the true root.',
        ro: 'Nu se poate ghici dinainte: pentru $\\sqrt{x+6}=x$ numărul $-2$ este în plus, iar pentru $\\sqrt{x+6}=-x$ tocmai $-2$ este rădăcina adevărată.',
      },
      done: { ru: 'Верно. Проверка — это часть решения, а не формальность.', en: 'Right. The check is part of the solution, not a formality.', ro: 'Corect. Verificarea face parte din rezolvare, nu este o formalitate.' },
    },
    {
      kind: 'answer',
      title: { ru: 'Теперь сами', en: 'Now on your own', ro: 'Acum singuri' },
      text: { ru: 'Решите уравнение $\\sqrt{2x+3}=x$.', en: 'Solve the equation $\\sqrt{2x+3}=x$.', ro: 'Rezolvați ecuația $\\sqrt{2x+3}=x$.' },
      answer: { kind: 'roots', values: ['3'] },
      retry: {
        ru: 'Пока нет. Из $2x+3=x^2$ получаются два числа. Подставьте каждое в исходное уравнение.',
        en: 'Not yet. $2x+3=x^2$ gives two numbers. Put each into the original equation.',
        ro: 'Încă nu. Din $2x+3=x^2$ rezultă două numere. Înlocuiți-l pe fiecare în ecuația inițială.',
      },
      done: { ru: 'Да, $x=3$. А $x=-1$ — посторонний: $\\sqrt{1}=1$, а не $-1$.', en: 'Yes, $x=3$. And $x=-1$ is extraneous: $\\sqrt{1}=1$, not $-1$.', ro: 'Da, $x=3$. Iar $x=-1$ este străină: $\\sqrt{1}=1$, nu $-1$.' },
    },
  ],
}
