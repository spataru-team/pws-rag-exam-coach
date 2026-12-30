import type { XY } from '@/types'
import { polar } from '@/learning/math/geometry'
import type { LessonDef } from './index'
import { L, same } from './text'

const zero = () => 0

/** Circle with centre O, chord AB seen from O under `alpha` degrees, and C on the larger arc at `c` degrees. */
const inscribed = (alpha: number, c: number) => {
  const O: XY = [0, 0]
  return {
    points: { O, A: polar(1, 270 - alpha / 2), B: polar(1, 270 + alpha / 2), C: polar(1, c) },
    segments: ['OA', 'OB', 'CA', 'CB'],
    circles: [{ center: O, r: 1 }],
    angles: [{ at: 'AOB', label: `${alpha}°` }, { at: 'ACB', label: `${alpha / 2}°` }],
  }
}

/** Grade 10 (textbook ctice 675). */
export const grade10Lessons: LessonDef[] = [
  {
    topicId: 'math10-m4-t2',
    page: 47,
    title: L('Вписанный угол: почему ровно половина', 'The inscribed angle: exactly one half', 'Unghiul înscris: exact jumătate'),
    steps: [
      {
        kind: 'figure',
        title: L('Меняем дугу', 'Change the arc', 'Schimbăm arcul'),
        text: L('Углы $AOB$ и $ACB$ опираются на одну дугу $AB$. Сделайте центральный угол равным $120^\\circ$ и следите за вписанным.',
          'The angles $AOB$ and $ACB$ stand on the same arc $AB$. Make the central angle equal to $120^\\circ$ and watch the inscribed one.',
          'Unghiurile $AOB$ și $ACB$ se sprijină pe același arc $AB$. Faceți unghiul la centru egal cu $120^\\circ$ și urmăriți unghiul înscris.'),
        done: L('Вписанный угол стал $60^\\circ$. Он всё время был вдвое меньше центрального.', 'The inscribed angle became $60^\\circ$. It was half of the central angle all the time.', 'Unghiul înscris a devenit $60^\\circ$. Tot timpul a fost de două ori mai mic decât unghiul la centru.'),
        figure: { slider: { name: '∠AOB', min: 40, max: 160, unit: '°' }, step: 10, start: 60, target: 120, figure: (v) => inscribed(v, 105), compare: [{ latex: '\\angle ACB', value: (v) => v / 2 }] },
      },
      {
        kind: 'figure',
        title: L('Двигаем вершину', 'Move the vertex', 'Mișcăm vârful'),
        text: L('Теперь дуга $AB$ не меняется, а точка $C$ едет по окружности. Доведите её до самого правого положения. Что происходит с углом $ACB$?',
          'Now the arc $AB$ stays the same and the point $C$ travels along the circle. Take it to the far right. What happens to the angle $ACB$?',
          'Acum arcul $AB$ nu se schimbă, iar punctul $C$ se mișcă pe cerc. Duceți-l în poziția cea mai din dreapta. Ce se întâmplă cu unghiul $ACB$?'),
        done: L('Ничего: он остался $50^\\circ$. Все вписанные углы, опирающиеся на одну дугу, равны.', 'Nothing: it is still $50^\\circ$. All inscribed angles standing on the same arc are equal.', 'Nimic: a rămas $50^\\circ$. Toate unghiurile înscrise care se sprijină pe același arc sunt egale.'),
        figure: { slider: { name: 'C', min: 10, max: 170, unit: '°' }, step: 10, start: 120, target: 10, figure: (v) => inscribed(100, v), compare: [{ latex: '\\angle ACB', value: () => 50 }] },
      },
      {
        kind: 'choice',
        title: L('Опора на диаметр', 'Standing on a diameter', 'Sprijin pe diametru'),
        text: L('Пусть $AB$ — диаметр. Чему равен угол $ACB$?', 'Let $AB$ be a diameter. What is the angle $ACB$?', 'Fie $AB$ diametru. Cu cât este egal unghiul $ACB$?'),
        options: [L('Зависит от точки $C$', 'It depends on the point $C$', 'Depinde de punctul $C$'), same('$90^\\circ$'), same('$180^\\circ$')],
        correct: 1,
        retry: L('Центральный угол, опирающийся на полуокружность, равен $180^\\circ$. А вписанный?', 'The central angle standing on a half circle is $180^\\circ$. And the inscribed one?', 'Unghiul la centru care se sprijină pe un semicerc este de $180^\\circ$. Dar cel înscris?'),
        done: L('Да: половина от $180^\\circ$. Поэтому угол, опирающийся на диаметр, прямой.', 'Yes: half of $180^\\circ$. That is why an angle standing on a diameter is right.', 'Da: jumătate din $180^\\circ$. De aceea unghiul care se sprijină pe diametru este drept.'),
      },
      {
        kind: 'answer',
        title: L('Теперь сами', 'Now on your own', 'Acum singuri'),
        text: L('Вписанный угол равен $35^\\circ$. Сколько градусов в центральном угле, который опирается на ту же дугу?', 'An inscribed angle is $35^\\circ$. How many degrees are there in the central angle standing on the same arc?', 'Un unghi înscris are $35^\\circ$. Câte grade are unghiul la centru care se sprijină pe același arc?'),
        answer: { kind: 'number', value: '70' },
        retry: L('Вписанный — это половина центрального. Идём в обратную сторону.', 'The inscribed angle is half of the central one. Now go the other way.', 'Unghiul înscris este jumătate din cel la centru. Mergem în sens invers.'),
        done: L('Верно: вдвое больше, $70^\\circ$.', 'Right: twice as much, $70^\\circ$.', 'Corect: de două ori mai mult, $70^\\circ$.'),
      },
    ],
  },
  {
    topicId: 'math10-m7-t1',
    page: 108,
    title: L('Модуль как расстояние', 'The modulus as a distance', 'Modulul ca distanță'),
    steps: [
      {
        kind: 'graph',
        title: L('Ищем первую точку', 'Find the first point', 'Căutăm primul punct'),
        text: L('$|x-2|$ — это расстояние от $x$ до числа $2$. Найдите справа от $2$ точку, до которой это расстояние равно $3$.', '$|x-2|$ is the distance from $x$ to the number $2$. To the right of $2$, find the point at which this distance is $3$.', '$|x-2|$ este distanța de la $x$ la numărul $2$. Găsiți la dreapta lui $2$ punctul pentru care această distanță este $3$.'),
        done: L('Да, $x=5$: от $5$ до $2$ ровно $3$.', 'Yes, $x=5$: from $5$ to $2$ it is exactly $3$.', 'Da, $x=5$: de la $5$ la $2$ sunt exact $3$.'),
        graph: { curves: [{ fn: (x) => Math.abs(x - 2), latex: 'y=|x-2|' }, { fn: () => 3, latex: 'y=3', dashed: true }], x: [-4, 8], y: [-2, 7], start: 2, target: 5, compare: [{ latex: '|x-2|', value: (x) => Math.abs(x - 2) }] },
      },
      {
        kind: 'graph',
        title: L('А есть ли ещё?', 'Is there another one?', 'Mai există unul?'),
        text: L('График — «уголок», прямая $y=3$ пересекает его дважды. Найдите вторую точку.', 'The graph is a corner, and the line $y=3$ crosses it twice. Find the second point.', 'Graficul este un „colț”, iar dreapta $y=3$ îl taie de două ori. Găsiți al doilea punct.'),
        done: L('$x=-1$. Расстояние $3$ можно отложить от числа $2$ в обе стороны, поэтому корней два.', '$x=-1$. The distance $3$ can be measured from the number $2$ in both directions, so there are two roots.', '$x=-1$. Distanța $3$ poate fi măsurată de la numărul $2$ în ambele părți, deci sunt două rădăcini.'),
        graph: { curves: [{ fn: (x) => Math.abs(x - 2), latex: 'y=|x-2|' }, { fn: () => 3, latex: 'y=3', dashed: true }], x: [-4, 8], y: [-2, 7], start: 5, target: -1, compare: [{ latex: '|x-2|', value: (x) => Math.abs(x - 2) }] },
      },
      {
        kind: 'choice',
        title: L('Меньше или больше', 'Less or greater', 'Mai mic sau mai mare'),
        text: L('Посмотрите на «уголок» ещё раз. Где выполняется $|x-2|<3$?', 'Look at the corner again. Where does $|x-2|<3$ hold?', 'Priviți încă o dată „colțul”. Unde are loc $|x-2|<3$?'),
        options: [same('$x<5$'), same('$-1<x<5$'), L('$x<-1$ или $x>5$', '$x<-1$ or $x>5$', '$x<-1$ sau $x>5$')],
        correct: 1,
        retry: L('Проверьте число $x=-4$: расстояние до $2$ равно $6$. Нужны точки ближе, чем на $3$.', 'Check $x=-4$: the distance to $2$ is $6$. We need the points closer than $3$.', 'Verificați $x=-4$: distanța până la $2$ este $6$. Avem nevoie de punctele aflate mai aproape de $3$.'),
        done: L('Верно: это все числа, которые ближе к $2$, чем на $3$. А для $|x-2|>3$ ответ — снаружи.', 'Right: all the numbers closer to $2$ than $3$. For $|x-2|>3$ the answer is outside.', 'Corect: toate numerele aflate față de $2$ la o distanță mai mică decât $3$. Pentru $|x-2|>3$ răspunsul este în afară.'),
      },
      {
        kind: 'answer',
        title: L('Теперь сами', 'Now on your own', 'Acum singuri'),
        text: L('Решите уравнение $|x+1|=4$. Запишите все корни.', 'Solve the equation $|x+1|=4$. Write all the roots.', 'Rezolvați ecuația $|x+1|=4$. Scrieți toate rădăcinile.'),
        answer: { kind: 'roots', values: ['-5', '3'] },
        retry: L('$|x+1|$ — расстояние от $x$ до $-1$. Отложите $4$ в обе стороны.', '$|x+1|$ is the distance from $x$ to $-1$. Measure $4$ in both directions.', '$|x+1|$ este distanța de la $x$ la $-1$. Măsurați $4$ în ambele părți.'),
        done: same('$-1+4=3$, $-1-4=-5$.'),
      },
    ],
  },
  {
    topicId: 'math10-m7-t2',
    page: 117,
    title: L('Квадратное неравенство по графику', 'A quadratic inequality from the graph', 'Inecuația de gradul II cu ajutorul graficului'),
    steps: [
      {
        kind: 'graph',
        title: L('Где парабола пересекает ось', 'Where the parabola crosses the axis', 'Unde parabola taie axa'),
        text: L('Решаем $x^2-2x-3<0$. Сначала найдите правую точку, где парабола $y=x^2-2x-3$ пересекает ось $Ox$.', 'We solve $x^2-2x-3<0$. First find the right-hand point where the parabola $y=x^2-2x-3$ crosses the axis $Ox$.', 'Rezolvăm $x^2-2x-3<0$. Mai întâi găsiți punctul din dreapta în care parabola $y=x^2-2x-3$ taie axa $Ox$.'),
        done: L('$x=3$. Слева второе пересечение: $x=-1$. Это корни уравнения $x^2-2x-3=0$.', '$x=3$. The second crossing is on the left: $x=-1$. These are the roots of $x^2-2x-3=0$.', '$x=3$. A doua intersecție este în stânga: $x=-1$. Acestea sunt rădăcinile ecuației $x^2-2x-3=0$.'),
        graph: { curves: [{ fn: (x) => x * x - 2 * x - 3, latex: 'y=x^2-2x-3' }, { fn: zero, latex: 'y=0', dashed: true }], x: [-4, 6], y: [-5, 6], start: 0, target: 3, compare: [{ latex: 'x^2-2x-3', value: (x) => x * x - 2 * x - 3 }] },
      },
      {
        kind: 'choice',
        title: L('Где график ниже оси', 'Where the graph is below the axis', 'Unde graficul este sub axă'),
        text: L('При $x=0$ значение равно $-3$. На каком промежутке все значения отрицательны?', 'At $x=0$ the value is $-3$. On which interval are all the values negative?', 'Pentru $x=0$ valoarea este $-3$. Pe ce interval toate valorile sunt negative?'),
        options: [same('$(-\\infty;-1)$'), same('$(3;+\\infty)$'), same('$(-1;3)$')],
        correct: 2,
        retry: L('Точка $x=0$ лежит в ответе. Какой промежуток её содержит?', 'The point $x=0$ belongs to the answer. Which interval contains it?', 'Punctul $x=0$ face parte din răspuns. Ce interval îl conține?'),
        done: L('Да. Ветви смотрят вверх, поэтому ниже оси только часть между корнями.', 'Yes. The branches go up, so only the part between the roots is below the axis.', 'Da. Ramurile sunt orientate în sus, deci sub axă este doar partea dintre rădăcini.'),
      },
      {
        kind: 'choice',
        title: L('Меняем знак', 'Change the sign', 'Schimbăm semnul'),
        text: L('А теперь $x^2-2x-3\\ge 0$. Какой ответ верный?', 'Now $x^2-2x-3\\ge 0$. Which answer is right?', 'Acum $x^2-2x-3\\ge 0$. Care răspuns este corect?'),
        options: [same('$(-\\infty;-1]\\cup[3;+\\infty)$'), same('$(-\\infty;-1)\\cup(3;+\\infty)$'), same('$[-1;3]$')],
        correct: 0,
        retry: L('Нужны точки, где график не ниже оси. Входят ли сами корни, если знак $\\ge$?', 'We need the points where the graph is not below the axis. Are the roots included when the sign is $\\ge$?', 'Avem nevoie de punctele în care graficul nu este sub axă. Sunt incluse rădăcinile, dacă semnul este $\\ge$?'),
        done: L('Верно: снаружи и вместе с корнями, потому что равенство разрешено.', 'Right: outside, together with the roots, because equality is allowed.', 'Corect: în afară, împreună cu rădăcinile, deoarece egalitatea este permisă.'),
      },
      {
        kind: 'answer',
        title: L('Теперь сами', 'Now on your own', 'Acum singuri'),
        text: L('Решите неравенство $x^2-4\\le 0$. Ответ запишите промежутком.', 'Solve the inequality $x^2-4\\le 0$. Write the answer as an interval.', 'Rezolvați inecuația $x^2-4\\le 0$. Scrieți răspunsul ca interval.'),
        answer: { kind: 'interval', value: '[-2;2]' },
        retry: L('Корни $-2$ и $2$. Нужна часть, где график не выше оси. Проверьте $x=0$.', 'The roots are $-2$ and $2$. We need the part where the graph is not above the axis. Check $x=0$.', 'Rădăcinile sunt $-2$ și $2$. Avem nevoie de partea în care graficul nu este deasupra axei. Verificați $x=0$.'),
        done: L('Да, $[-2;2]$: между корнями, и концы входят.', 'Yes, $[-2;2]$: between the roots, ends included.', 'Da, $[-2;2]$: între rădăcini, cu capetele incluse.'),
      },
    ],
  },
  {
    topicId: 'math10-m7-t4',
    page: 145,
    title: L('Когда знак неравенства переворачивается', 'When the inequality sign turns over', 'Când se inversează semnul inecuației'),
    steps: [
      {
        kind: 'graph',
        title: L('Меняем основание', 'Change the base', 'Schimbăm baza'),
        text: L('Перед вами $y=a^x$. Двигайте $a$ от $3$ до $0{,}5$ и смотрите, что станет с графиком.', 'This is $y=a^x$. Move $a$ from $3$ to $0{,}5$ and watch the graph.', 'Acesta este $y=a^x$. Mișcați $a$ de la $3$ la $0{,}5$ și urmăriți graficul.'),
        done: L('При $a>1$ график растёт, при $0<a<1$ убывает. Поэтому $0{,}5^2$ меньше, чем $0{,}5^1$.', 'For $a>1$ the graph rises, for $0<a<1$ it falls. So $0{,}5^2$ is less than $0{,}5^1$.', 'Pentru $a>1$ graficul crește, pentru $0<a<1$ descrește. De aceea $0{,}5^2$ este mai mic decât $0{,}5^1$.'),
        graph: { slider: { name: 'a', min: 0.5, max: 3 }, step: 0.25, start: 3, target: 0.5, curves: [{ fn: (x, a) => a ** x, latex: 'y=a^x' }], x: [-4, 4], y: [-1, 7], dots: (a) => [[1, a], [2, a * a]], compare: [{ latex: 'a^1', value: (a) => a }, { latex: 'a^2', value: (a) => a * a }] },
      },
      {
        kind: 'choice',
        title: L('Сравниваем показатели', 'Compare the exponents', 'Comparăm exponenții'),
        text: L('Известно, что $0{,}5^x<0{,}5^3$. Что можно сказать об $x$?', 'We know that $0{,}5^x<0{,}5^3$. What can be said about $x$?', 'Știm că $0{,}5^x<0{,}5^3$. Ce putem spune despre $x$?'),
        options: [same('$x<3$'), same('$x>3$'), L('Ничего', 'Nothing', 'Nimic')],
        correct: 1,
        retry: L('Проверьте $x=1$: $0{,}5$ больше, чем $0{,}125$. Не подходит.', 'Check $x=1$: $0{,}5$ is greater than $0{,}125$. It does not fit.', 'Verificați $x=1$: $0{,}5$ este mai mare decât $0{,}125$. Nu se potrivește.'),
        done: L('Верно. Функция убывает: чем меньше значение, тем больше показатель. Знак перевернулся.', 'Right. The function falls: the smaller the value, the greater the exponent. The sign has turned over.', 'Corect. Funcția descrește: cu cât valoarea este mai mică, cu atât exponentul este mai mare. Semnul s-a inversat.'),
      },
      {
        kind: 'graph',
        title: L('Проверяем на графике', 'Check it on the graph', 'Verificăm pe grafic'),
        text: L('Найдите, где $\\left(\\frac{1}{2}\\right)^x=4$.', 'Find where $\\left(\\frac{1}{2}\\right)^x=4$.', 'Găsiți unde $\\left(\\frac{1}{2}\\right)^x=4$.'),
        done: L('$x=-2$. Выше прямой график идёт слева, значит $\\left(\\frac{1}{2}\\right)^x>4$ при $x<-2$.', '$x=-2$. The graph is above the line on the left, so $\\left(\\frac{1}{2}\\right)^x>4$ for $x<-2$.', '$x=-2$. Graficul este deasupra dreptei în stânga, deci $\\left(\\frac{1}{2}\\right)^x>4$ pentru $x<-2$.'),
        graph: { curves: [{ fn: (x) => 0.5 ** x, latex: 'y=\\left(\\frac{1}{2}\\right)^x' }, { fn: () => 4, latex: 'y=4', dashed: true }], x: [-4, 4], y: [-1, 7], start: 1, target: -2, compare: [{ latex: '\\left(\\frac{1}{2}\\right)^x', value: (x) => 0.5 ** x }] },
      },
      {
        kind: 'answer',
        title: L('Теперь сами', 'Now on your own', 'Acum singuri'),
        text: L('Решите неравенство $0{,}2^x<0{,}04$. Ответ запишите промежутком.', 'Solve the inequality $0{,}2^x<0{,}04$. Write the answer as an interval.', 'Rezolvați inecuația $0{,}2^x<0{,}04$. Scrieți răspunsul ca interval.'),
        answer: { kind: 'interval', value: '(2;+\\infty)' },
        retry: L('$0{,}04=0{,}2^2$. Основание меньше $1$: куда смотрит знак?', '$0{,}04=0{,}2^2$. The base is less than $1$: which way does the sign point?', '$0{,}04=0{,}2^2$. Baza este mai mică decât $1$: în ce parte este orientat semnul?'),
        done: L('Да, $x>2$. Похожее задание было на БАК 2026.', 'Yes, $x>2$. A similar task was in the 2026 baccalaureate.', 'Da, $x>2$. Un item asemănător a fost la BAC 2026.'),
      },
    ],
  },
  {
    topicId: 'math10-m7-t5',
    page: 150,
    title: L('Зачем логарифму ОДЗ', 'Why a logarithm needs its domain', 'De ce logaritmul are nevoie de domeniu'),
    steps: [
      {
        kind: 'graph',
        title: L('Где график существует', 'Where the graph exists', 'Unde există graficul'),
        text: L('Найдите, где $\\log_2 x=1$. По дороге загляните левее нуля.', 'Find where $\\log_2 x=1$. On the way, look to the left of zero.', 'Găsiți unde $\\log_2 x=1$. Pe drum, priviți la stânga lui zero.'),
        done: L('$x=2$. Левее нуля графика нет: $2$ в любой степени положительно.', '$x=2$. There is no graph to the left of zero: $2$ to any power is positive.', '$x=2$. La stânga lui zero graficul nu există: $2$ la orice putere este pozitiv.'),
        graph: { curves: [{ fn: (x) => (x > 0 ? Math.log2(x) : NaN), latex: 'y=\\log_2 x' }, { fn: () => 1, latex: 'y=1', dashed: true }], x: [-3, 9], y: [-4, 4], start: 8, target: 2, compare: [{ latex: '\\log_2 x', value: (x) => (x > 0 ? Math.log2(x) : NaN) }] },
      },
      {
        kind: 'choice',
        title: L('Условие для выражения', 'The condition for an expression', 'Condiția pentru expresie'),
        text: L('При каких $x$ существует $\\log_2(x-3)$?', 'For which $x$ does $\\log_2(x-3)$ exist?', 'Pentru ce valori ale lui $x$ există $\\log_2(x-3)$?'),
        options: [same('$x\\ne 3$'), same('$x\\ge 3$'), same('$x>3$')],
        correct: 2,
        retry: L('Под логарифмом должно стоять положительное число. Проверьте $x=3$ и $x=0$.', 'The number under the logarithm must be positive. Check $x=3$ and $x=0$.', 'Sub logaritm trebuie să fie un număr pozitiv. Verificați $x=3$ și $x=0$.'),
        done: L('Да: $x-3>0$. Ноль тоже не подходит.', 'Yes: $x-3>0$. Zero does not fit either.', 'Da: $x-3>0$. Nici zero nu se potrivește.'),
      },
      {
        kind: 'choice',
        title: L('Лишний корень', 'An extra root', 'O rădăcină în plus'),
        text: L('Из $\\log_2 x+\\log_2(x-2)=3$ получаем $x(x-2)=8$, то есть $x=4$ или $x=-2$. Что пишем в ответ?', 'From $\\log_2 x+\\log_2(x-2)=3$ we get $x(x-2)=8$, that is $x=4$ or $x=-2$. What goes into the answer?', 'Din $\\log_2 x+\\log_2(x-2)=3$ obținem $x(x-2)=8$, adică $x=4$ sau $x=-2$. Ce scriem în răspuns?'),
        options: [same('$x=4$'), L('Оба числа', 'Both numbers', 'Ambele numere'), same('$x=-2$')],
        correct: 0,
        retry: L('Подставьте $x=-2$ в исходное уравнение: существует ли $\\log_2(-2)$?', 'Put $x=-2$ into the original equation: does $\\log_2(-2)$ exist?', 'Înlocuiți $x=-2$ în ecuația inițială: există $\\log_2(-2)$?'),
        done: L('Верно. У произведения $x(x-2)$ область шире, чем у двух логарифмов, вот число $-2$ и проскочило.', 'Right. The product $x(x-2)$ has a wider domain than the two logarithms, so the number $-2$ slipped in.', 'Corect. Produsul $x(x-2)$ are un domeniu mai larg decât cei doi logaritmi, de aceea s-a strecurat numărul $-2$.'),
      },
      {
        kind: 'answer',
        title: L('Теперь сами', 'Now on your own', 'Acum singuri'),
        text: L('Решите уравнение $\\log_3 x+\\log_3(x-2)=1$.', 'Solve the equation $\\log_3 x+\\log_3(x-2)=1$.', 'Rezolvați ecuația $\\log_3 x+\\log_3(x-2)=1$.'),
        answer: { kind: 'roots', values: ['3'] },
        retry: L('$x(x-2)=3$ даёт два числа. Какое из них больше $2$?', '$x(x-2)=3$ gives two numbers. Which of them is greater than $2$?', '$x(x-2)=3$ dă două numere. Care dintre ele este mai mare decât $2$?'),
        done: L('Да, $x=3$. Число $-1$ не входит в ОДЗ.', 'Yes, $x=3$. The number $-1$ is outside the domain.', 'Da, $x=3$. Numărul $-1$ nu face parte din domeniu.'),
      },
    ],
  },
]
