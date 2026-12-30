import type { ExamPaper, VisualAsset } from '@/types'

/**
 * ANCE (Republica Moldova) — Matematică, examen național de absolvire a gimnaziului, sesiunea de
 * bază, 08.06.2026. The whole paper: 12 tasks, 50 points, 120 minutes. Source PDFs:
 * 09_mat_test_ru_sb26 / 09_mat_barem_ru_sb26; texts, keys and the points of every step were checked
 * against both on 2026-12-30, and every key was worked out again. `$…$` is LaTeX.
 * Tasks 1, 2 and 5 are printed as boxes to fill in: here the answers are typed in the same order.
 */
const ANY_METHOD =
  'Если в условии не указан метод решения, любой верный метод, приводящий к правильному ответу, оценивается максимальным числом баллов.'
const method = (rule: string) => `${rule} ${ANY_METHOD}`

const BBOX: Record<number, [number, number, number, number]> = {
  2: [418, 370.5, 556, 496],
  5: [418, 315.5, 521, 416],
  8: [327, 357, 512, 452],
  10: [370, 362, 508, 508],
}

const figure = (n: number, page: number, width: number, height: number, ru: string, ro: string, en: string): VisualAsset => ({
  id: `math9-sb26-${n}`, kind: 'figure', src: `/assets/exams/math9-sb26/math9-sb26-${n}.png`, width, height,
  alt: { ru, ro, en }, origin: { pdf: '09_mat_test_ru_sb26.pdf', page, bbox: BBOX[n]! },
})

export const math9Sb26: ExamPaper = {
  id: 'math9-sb26',
  subjectId: 'math',
  year: 2026,
  grade: 9,
  lang: 'ru',
  title: 'Основная сессия — Математика, 9 класс',
  titleI18n: { en: 'Main session — Mathematics, grade 9', ro: 'Sesiunea de bază — Matematică, clasa a IX-a' },
  timeLimitMin: 120,
  totalPoints: 50,
  items: [
    { id: 'math9-sb26-1', order: 1, type: 'short', maxPoints: 3,
      prompt: 'Пусть $a=2-6$ и $b=(-15):(-3)$. Запишите через точку с запятой целые числа: $a$; $b$; $a\\cdot b$.',
      baremRule: 'По 1 баллу за каждое верное число.', answerSlots: [['-4'], ['5'], ['-20']] },
    { id: 'math9-sb26-2', order: 2, type: 'short', maxPoints: 2,
      prompt: 'На рисунке изображён равносторонний треугольник $ABC$ со стороной 10 см, в котором $BK$ — высота. Запишите через точку с запятой: длину отрезка $CK$ (в см) и градусную величину угла $ABK$.',
      baremRule: 'По 1 баллу за каждое верное число.', answerSlots: [['5'], ['30']],
      assets: [figure(2, 2, 430, 396, 'Равносторонний треугольник ABC, из вершины B проведена высота BK к стороне AC.', 'Triunghi echilateral ABC cu înălțimea BK dusă din vârful B pe latura AC.', 'Equilateral triangle ABC with the height BK drawn from B to the side AC.')] },
    { id: 'math9-sb26-3', order: 3, type: 'open', maxPoints: 3,
      prompt: 'Решите на множестве $\\mathbb{R}$ уравнение $3x^2+x-4=0$.',
      baremRule: ANY_METHOD, acceptedAnswers: ['S = {−4/3; 1}'],
      subCriteria: [
        { id: 'disc', title: { ru: 'Дискриминант' }, maxPoints: 1, rule: method('Получает Δ = 49.') },
        { id: 'roots', title: { ru: 'Корни и ответ' }, maxPoints: 2, rule: method('Получает x₁ = −4/3, x₂ = 1 и записывает верный ответ S = {−4/3; 1}.') },
      ] },
    { id: 'math9-sb26-4', order: 4, type: 'open', maxPoints: 5,
      prompt: 'На благотворительной ярмарке было предложено к продаже 350 пирожных, но продано было только 315. Определите процент непроданных пирожных.',
      baremRule: ANY_METHOD, acceptedAnswers: ['10'],
      subCriteria: [
        { id: 'whole', title: { ru: 'Целое — 100 %' }, maxPoints: 1, rule: method('Записывает, что 100 % — это 350 пирожных.') },
        { id: 'part', title: { ru: 'Непроданные пирожные' }, maxPoints: 2, rule: method('Находит 35 непроданных пирожных и записывает, что x % — это 35 пирожных.') },
        { id: 'proportion', title: { ru: 'Пропорция' }, maxPoints: 1, rule: method('Получает x = 100 · 35 / 350.') },
        { id: 'final', title: { ru: 'Ответ' }, maxPoints: 1, rule: 'Получает 10 %.', gradeMode: 'deterministic' },
      ] },
    { id: 'math9-sb26-5', order: 5, type: 'short', maxPoints: 2,
      prompt: 'На рисунке изображён график функции $f:\\mathbb{R}\\to\\mathbb{R}$, $f(x)=ax+b$, $a\\ne 0$. Запишите целое число — абсциссу точки графика, ордината которой равна $4$.',
      baremRule: '2 балла только за верное число.', answerSlots: [['2']],
      assets: [figure(5, 3, 330, 322, 'График линейной функции на клетчатой плоскости: прямая проходит через начало координат, при увеличении x на 1 значение y растёт на 2.', 'Graficul unei funcții liniare: dreapta trece prin originea coordonatelor; când x crește cu 1, y crește cu 2.', 'Graph of a linear function on a grid: the line passes through the origin; when x grows by 1, y grows by 2.')] },
    { id: 'math9-sb26-6', order: 6, type: 'open', maxPoints: 4,
      prompt: 'Найдите наименьшее натуральное число, которое является решением неравенства $x(3x-1)<3x^2+4x-10$.',
      baremRule: ANY_METHOD, acceptedAnswers: ['3'],
      subCriteria: [
        { id: 'expand', title: { ru: 'Раскрытие скобок' }, maxPoints: 1, rule: method('Получает неравенство 3x² − x < 3x² + 4x − 10.') },
        { id: 'solve', title: { ru: 'Решение неравенства' }, maxPoints: 2, rule: method('Решает неравенство: x > 2.') },
        { id: 'final', title: { ru: 'Ответ' }, maxPoints: 1, rule: 'Определяет наименьшее натуральное решение: 3.', gradeMode: 'deterministic' },
      ] },
    { id: 'math9-sb26-7', order: 7, type: 'open', maxPoints: 6,
      prompt: 'Вычислите значение выражения $\\left(\\frac{6}{\\sqrt{3}}-6\\sqrt{3}\\right):\\sqrt{75}+\\left(\\frac{5}{9}\\right)^{-1}$.',
      baremRule: ANY_METHOD, acceptedAnswers: ['1'],
      subCriteria: [
        { id: 'rationalise', title: { ru: 'Дробь с корнем' }, maxPoints: 2, rule: method('Получает 6/√3 = 2√3.') },
        { id: 'root75', title: { ru: 'Корень из 75' }, maxPoints: 1, rule: method('Получает √75 = 5√3.') },
        { id: 'quotient', title: { ru: 'Частное' }, maxPoints: 1, rule: method('Получает (6/√3 − 6√3) : √75 = −4/5.') },
        { id: 'power', title: { ru: 'Отрицательная степень' }, maxPoints: 1, rule: method('Получает (5/9)⁻¹ = 9/5.') },
        { id: 'final', title: { ru: 'Ответ' }, maxPoints: 1, rule: 'Получает 1.', gradeMode: 'deterministic' },
      ] },
    { id: 'math9-sb26-8', order: 8, type: 'open', maxPoints: 5,
      prompt: 'В прямоугольном треугольнике $ABC$ $m(\\angle A)=90^\\circ$, $m(\\angle C)=30^\\circ$, $BC=12$ см, а $BM$ — медиана. Найдите площадь треугольника $ABM$.',
      baremRule: ANY_METHOD, acceptedAnswers: ['9√3'],
      subCriteria: [
        { id: 'ab', title: { ru: 'Катет AB' }, maxPoints: 1, rule: method('Получает AB = 6 см.') },
        { id: 'ac', title: { ru: 'Катет AC' }, maxPoints: 2, rule: method('Получает AC = 6√3 см.') },
        { id: 'am', title: { ru: 'Отрезок AM' }, maxPoints: 1, rule: method('Получает AM = 3√3 см.') },
        { id: 'final', title: { ru: 'Площадь' }, maxPoints: 1, rule: 'Вычисляет площадь треугольника ABM: 9√3 см².', gradeMode: 'deterministic' },
      ],
      assets: [figure(8, 4, 580, 301, 'Прямоугольный треугольник ABC с прямым углом A; точка M — середина катета AC, проведён отрезок BM.', 'Triunghi dreptunghic ABC cu unghiul drept A; M este mijlocul catetei AC, este dus segmentul BM.', 'Right triangle ABC with the right angle at A; M is the midpoint of the leg AC, and the segment BM is drawn.')] },
    { id: 'math9-sb26-9', order: 9, type: 'open', maxPoints: 5,
      prompt: 'Один килограмм пшеницы стоит 4 лея, а один килограмм овса — 6 леев. 20 кг смеси пшеницы и овса стоят 104 лея. Определите, сколько килограммов пшеницы и сколько килограммов овса содержится в смеси.',
      baremRule: ANY_METHOD, acceptedAnswers: ['8 кг пшеницы и 12 кг овса'],
      subCriteria: [
        { id: 'system', title: { ru: 'Система уравнений' }, maxPoints: 2, rule: method('Составляет систему двух уравнений с двумя неизвестными, по баллу за уравнение: x + y = 20; 4x + 6y = 104.') },
        { id: 'solve', title: { ru: 'Решение системы' }, maxPoints: 2, rule: method('Решает систему, по баллу за значение каждого неизвестного: x = 8, y = 12.') },
        { id: 'answer', title: { ru: 'Ответ' }, maxPoints: 1, rule: 'Записывает ответ: 8 кг пшеницы и 12 кг овса.' },
      ] },
    { id: 'math9-sb26-10', order: 10, type: 'open', maxPoints: 5,
      prompt: 'В сосуд в форме прямого кругового цилиндра, с радиусом основания 6 см и высотой 11 см, помещён металлический шар радиусом 3 см. В сосуд наливают один литр воды. Определите, поместится ли вода в сосуд.',
      baremRule: ANY_METHOD, acceptedAnswers: ['Да, поместится: 360π см³ > 1000 см³'],
      subCriteria: [
        { id: 'cylinder', title: { ru: 'Объём цилиндра' }, maxPoints: 1, rule: method('Находит объём цилиндра: 396π см³.') },
        { id: 'ball', title: { ru: 'Объём шара' }, maxPoints: 1, rule: method('Находит объём шара: 36π см³.') },
        { id: 'free', title: { ru: 'Свободный объём' }, maxPoints: 1, rule: method('Находит объём незаполненной части цилиндра: 360π см³.') },
        { id: 'units', title: { ru: 'Единицы измерения' }, maxPoints: 1, rule: method('Переводит единицы: 1 л = 1000 см³.') },
        { id: 'compare', title: { ru: 'Сравнение и ответ' }, maxPoints: 1, rule: method('Сравнивает объём воды с объёмом незаполненной части и отвечает: да, поместится.') },
      ],
      assets: [figure(10, 5, 432, 447, 'Цилиндр, на дне которого лежит шар.', 'Un cilindru pe fundul căruia se află o bilă.', 'A cylinder with a ball lying on its bottom.')] },
    { id: 'math9-sb26-11', order: 11, type: 'open', maxPoints: 6,
      prompt: 'Найдите натуральные значения $x$, при которых значение выражения $E(x)=\\frac{5x^2-5x}{x^3-x}$ есть натуральное число.',
      baremRule: ANY_METHOD, acceptedAnswers: ['4'],
      subCriteria: [
        { id: 'numerator', title: { ru: 'Числитель' }, maxPoints: 1, rule: method('Раскладывает числитель: 5x² − 5x = 5x(x − 1).') },
        { id: 'denominator1', title: { ru: 'Знаменатель: общий множитель' }, maxPoints: 1, rule: method('Выносит множитель: x³ − x = x(x² − 1).') },
        { id: 'denominator2', title: { ru: 'Знаменатель: разность квадратов' }, maxPoints: 1, rule: method('Получает x(x − 1)(x + 1).') },
        { id: 'domain', title: { ru: 'ОДЗ' }, maxPoints: 1, rule: method('Записывает ОДЗ: x ≠ 0, x ≠ 1, x ≠ −1.') },
        { id: 'reduce', title: { ru: 'Сокращение' }, maxPoints: 1, rule: method('Сокращает дробь и получает E(x) = 5/(x + 1).') },
        { id: 'final', title: { ru: 'Ответ' }, maxPoints: 1, rule: 'Выбирает подходящее значение: x = 4.', gradeMode: 'deterministic' },
      ] },
    { id: 'math9-sb26-12', order: 12, type: 'open', maxPoints: 4,
      prompt: 'Дана функция $f:\\mathbb{R}\\to\\mathbb{R}$, $f(x)=x^2+2mx+m^2-m+1$, $m\\in\\mathbb{R}$. График функции $f$ есть парабола с вершиной на оси $Ox$. Найдите абсциссу вершины параболы.',
      baremRule: ANY_METHOD, acceptedAnswers: ['-1'],
      subCriteria: [
        { id: 'condition', title: { ru: 'Условие' }, maxPoints: 1, rule: method('Записывает условие Δ = 0.') },
        { id: 'equation', title: { ru: 'Уравнение' }, maxPoints: 1, rule: method('Получает уравнение 4m − 4 = 0.') },
        { id: 'solve', title: { ru: 'Значение m' }, maxPoints: 1, rule: method('Решает уравнение: m = 1.') },
        { id: 'final', title: { ru: 'Ответ' }, maxPoints: 1, rule: 'Определяет абсциссу вершины: −1.', gradeMode: 'deterministic' },
      ] },
  ],
}
