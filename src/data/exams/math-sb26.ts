import type { ExamPaper } from '@/types'

/**
 * ANCE (Republica Moldova) — Matematică, profil real, Bacalaureat,
 * Sesiunea de bază, 2026. Source PDFs: 12_mat_test_r_ru_sb26 / 12_mat_barem_r_ru_sb26
 * (https://ance.gov.md/sites/default/files/, fetched via scripts/fetch-exam-papers.ts).
 * The whole paper: 12 tasks (task 10 has three parts, so 14 items), 100 points, 180 minutes.
 * Task texts and the points of every step were checked against the two PDFs on 2026-12-30.
 * `$…$` in a prompt is LaTeX, drawn by the exam screen for math papers. The drawings of tasks 6-8 come from scripts/extract-figures.ts;
 * see public/assets/exams/math-sb26/figures.json.
 *
 * Every item mirrors the real barem's own split (see `baremRule`): "method"
 * sub-criteria the LLM grades against a prose rule, plus one "final answer"
 * sub-criterion (`gradeMode: 'deterministic'`) checked outright against
 * `acceptedAnswers` via `src/learning/expressionMatch.ts` — a notation-aware
 * numeric comparator, so `acceptedAnswers` needs only ONE canonical form per
 * item ("9√2π" alone is enough; "9π√2"/"9*sqrt(2)*pi"/a trailing "см²" unit
 * all evaluate to the same value and match it). `gradeItem`
 * (src/services/examGraderService.ts) grades the two kinds of criteria
 * separately and merges them, reporting `mode: 'hybrid'`.
 */
/** The barem's first general rule. */
const ANY_METHOD =
  'Если в условии не указан метод решения, любой верный метод, приводящий к правильному ответу, оценивается максимальным числом баллов.'

/** A step graded by the model: it must know that another correct method earns the points too. */
const method = (rule: string) => `${rule} ${ANY_METHOD}`

export const mathSb26: ExamPaper = {
  id: 'math-sb26',
  subjectId: 'math',
  year: 2026,
  grade: 12,
  profile: 'real', // source: 12_mat_test_r_ru_sb26.pdf ("r" = profil real)
  lang: 'ru',
  title: 'Основная сессия — Математика, реальный профиль',
  titleI18n: { en: 'Main session — Mathematics, science track' },
  timeLimitMin: 180,
  totalPoints: 100,
  items: [
    {
      id: 'math-sb26-1',
      order: 1,
      type: 'open',
      maxPoints: 5,
      prompt:
        'Вычислите значение выражения $0{,}2+\\sqrt[3]{\\frac{34}{125}-2}$.',
      baremRule: ANY_METHOD,
      acceptedAnswers: ['-1'],
      subCriteria: [
        { id: 'radicand', title: { ru: 'Выражение под корнем' }, maxPoints: 1, rule: method('Вычисляет выражение под корнем: 34/125 − 2 = −216/125.') },
        { id: 'cuberoot', title: { ru: 'Кубический корень' }, maxPoints: 2, rule: method('Извлекает корень: ³√(−216/125) = −6/5.') },
        { id: 'frac', title: { ru: 'Перевод в дробь' }, maxPoints: 1, rule: method('Переводит 0,2 в дробь 1/5 (или приводит слагаемые к одному виду).') },
        { id: 'final', title: { ru: 'Значение выражения' }, maxPoints: 1, rule: 'Получает значение выражения, равное −1.', gradeMode: 'deterministic' },
      ],
    },
    {
      id: 'math-sb26-2',
      order: 2,
      type: 'open',
      maxPoints: 5,
      prompt:
        'Решите на множестве $\\mathbb{R}$ неравенство $64\\cdot 0{,}25^{t}<1$.',
      baremRule: ANY_METHOD,
      acceptedAnswers: ['S = (3; +∞)', 't > 3'],
      subCriteria: [
        { id: 'isolate', title: { ru: 'Степень отделена' }, maxPoints: 1, rule: method('Получает неравенство 0,25^t < 1/64 (или 4³·4^(−t) < 1).') },
        { id: 'samebase', title: { ru: 'Общее основание' }, maxPoints: 2, rule: method('Приводит к одному основанию: (1/4)^t < (1/4)³ (или 4^(3−t) < 1).') },
        { id: 'solve', title: { ru: 'Решение неравенства' }, maxPoints: 2, rule: method('Верно решает неравенство, учитывая, что основание 1/4 меньше 1, и получает t > 3, S = (3; +∞).') },
      ],
    },
    {
      id: 'math-sb26-3',
      order: 3,
      type: 'open',
      maxPoints: 8,
      prompt:
        'Найдите действительные значения $x$, при которых матрица $A=\\begin{pmatrix}\\frac{1}{x}&4+x\\\\2&x^3\\end{pmatrix}$ обратима.',
      baremRule: ANY_METHOD,
      acceptedAnswers: ['x ∈ ℝ \\ {−2; 0; 4}'],
      subCriteria: [
        { id: 'domain', title: { ru: 'Условие x ≠ 0' }, maxPoints: 1, rule: method('Указывает, что x ≠ 0.') },
        { id: 'criterion', title: { ru: 'Условие обратимости' }, maxPoints: 2, rule: method('Указывает, что матрица обратима тогда и только тогда, когда det A ≠ 0.') },
        { id: 'det', title: { ru: 'Определитель' }, maxPoints: 2, rule: method('Получает det A = x² − 2x − 8.') },
        { id: 'roots', title: { ru: 'Корни уравнения' }, maxPoints: 2, rule: method('Решает уравнение x² − 2x − 8 = 0: x = −2, x = 4.') },
        { id: 'answer', title: { ru: 'Ответ' }, maxPoints: 1, rule: method('Записывает ответ: x ∈ ℝ \\ {−2; 0; 4}.') },
      ],
    },
    {
      id: 'math-sb26-4',
      order: 4,
      type: 'open',
      maxPoints: 8,
      prompt:
        'Найдите действительные значения $p$ и $q$, при которых комплексное число $z=3-i$ является решением уравнения $z^2+pz+q+8i=0$, где $i^2=-1$.',
      baremRule: ANY_METHOD,
      acceptedAnswers: ['p = 2, q = −14'],
      subCriteria: [
        { id: 'substitute', title: { ru: 'Подстановка' }, maxPoints: 1, rule: method('Подставляет z: (3 − i)² + p(3 − i) + q + 8i = 0.') },
        { id: 'expand', title: { ru: 'Раскрытие скобок' }, maxPoints: 2, rule: method('Получает 8 − 6i + 3p − pi + q + 8i = 0.') },
        { id: 'group', title: { ru: 'Действительная и мнимая части' }, maxPoints: 1, rule: method('Получает (8 + 3p + q) + i(2 − p) = 0.') },
        { id: 'system', title: { ru: 'Система' }, maxPoints: 2, rule: method('Получает систему 8 + 3p + q = 0, 2 − p = 0.') },
        { id: 'solve', title: { ru: 'Решение системы' }, maxPoints: 2, rule: method('Решает систему: p = 2, q = −14.') },
      ],
    },
    {
      id: 'math-sb26-5',
      order: 5,
      type: 'open',
      maxPoints: 8,
      prompt:
        'Пусть $\\alpha\\in\\left(\\frac{\\pi}{2};\\pi\\right)$ и $\\beta\\in\\left(0;\\frac{\\pi}{2}\\right)$ удовлетворяют условиям: $\\frac{\\alpha}{2}+\\beta=\\frac{\\pi}{2}$ и $27\\sin^2\\alpha+6\\cos\\alpha-26=0$. Определите значение $\\sin\\beta$.',
      baremRule: ANY_METHOD,
      acceptedAnswers: ['2/3'],
      subCriteria: [
        { id: 'quadratic', title: { ru: 'Уравнение для cos α' }, maxPoints: 2, rule: method('Получает 27 cos²α − 6 cos α − 1 = 0.') },
        { id: 'roots', title: { ru: 'Корни' }, maxPoints: 2, rule: method('Получает cos α = 1/3 или cos α = −1/9.') },
        { id: 'select', title: { ru: 'Выбор корня' }, maxPoints: 1, rule: method('Выбирает cos α = −1/9, так как α во второй четверти.') },
        { id: 'link', title: { ru: 'Связь с β' }, maxPoints: 2, rule: method('Показывает, что sin β = cos(α/2).') },
        { id: 'final', title: { ru: 'Значение sin β' }, maxPoints: 1, rule: 'Получает cos(α/2) = 2/3 = sin β.', gradeMode: 'deterministic' },
      ],
    },
    {
      id: 'math-sb26-6',
      order: 6,
      type: 'open',
      maxPoints: 5,
      prompt:
        'Осевое сечение прямого кругового конуса есть прямоугольный треугольник. Определите площадь боковой поверхности конуса, если его высота имеет длину 3 см.',
      baremRule: ANY_METHOD,
      acceptedAnswers: ['9√2π'],
      subCriteria: [
        { id: 'radius', title: { ru: 'Радиус основания' }, maxPoints: 2, rule: method('Верно находит длину радиуса основания конуса.') },
        { id: 'slant', title: { ru: 'Образующая' }, maxPoints: 2, rule: method('Верно находит длину образующей конуса.') },
        { id: 'final', title: { ru: 'Площадь поверхности' }, maxPoints: 1, rule: 'Вычисляет площадь боковой поверхности конуса.', gradeMode: 'deterministic' },
      ],
      assets: [
        {
          id: 'math-sb26-p3-2',
          kind: 'figure',
          src: '/assets/exams/math-sb26/math-sb26-p3-2.png',
          width: 455,
          height: 293,
          alt: {
            ru: 'Прямой круговой конус с показанной высотой (пунктиром) и осевым сечением.',
            ro: 'Con circular drept cu înălțimea (punctat) și secțiunea axială marcate.',
            en: 'A right circular cone with its height (dashed) and axial cross-section marked.',
          },
        },
      ],
    },
    {
      id: 'math-sb26-7',
      order: 7,
      type: 'open',
      maxPoints: 8,
      prompt:
        'В равнобедренной трапеции диагональ перпендикулярна боковой стороне и имеет длину 100 см. Определите периметр трапеции, если ее высота имеет длину 60 см.',
      baremRule: ANY_METHOD,
      acceptedAnswers: ['310'],
      subCriteria: [
        { id: 'proj1', title: { ru: 'Проекция диагонали' }, maxPoints: 2, rule: method('Находит проекцию диагонали на большее основание.') },
        { id: 'proj2', title: { ru: 'Проекция боковой стороны' }, maxPoints: 2, rule: method('Находит проекцию боковой стороны на большее основание.') },
        { id: 'side', title: { ru: 'Боковая сторона' }, maxPoints: 2, rule: method('Находит длину боковой стороны.') },
        { id: 'bases', title: { ru: 'Основания трапеции' }, maxPoints: 1, rule: method('Находит длины оснований трапеции.') },
        { id: 'final', title: { ru: 'Периметр' }, maxPoints: 1, rule: 'Вычисляет периметр трапеции.', gradeMode: 'deterministic' },
      ],
      assets: [
        {
          id: 'math-sb26-p3-1',
          kind: 'figure',
          src: '/assets/exams/math-sb26/math-sb26-p3-1.png',
          width: 455,
          height: 260,
          alt: {
            ru: 'Равнобедренная трапеция с проведённой диагональю.',
            ro: 'Trapez isoscel cu diagonala trasată.',
            en: 'An isosceles trapezoid with one diagonal drawn in.',
          },
        },
      ],
    },
    {
      id: 'math-sb26-8',
      order: 8,
      type: 'open',
      maxPoints: 8,
      prompt:
        'Площадь боковой поверхности правильной четырехугольной пирамиды равна 200 см², а двугранные углы при основании пирамиды равны 60°. Определите объем пирамиды.',
      baremRule: ANY_METHOD,
      acceptedAnswers: ['500√3/3'],
      subCriteria: [
        { id: 'angle', title: { ru: 'Двугранный угол' }, maxPoints: 1, rule: method('Строит двугранный угол при основании пирамиды.') },
        { id: 'sideExpr', title: { ru: 'Сторона основания' }, maxPoints: 1, rule: method('Выражает сторону основания через x — длину проекции апофемы.') },
        { id: 'apothemExpr', title: { ru: 'Апофема' }, maxPoints: 1, rule: method('Выражает апофему через x.') },
        { id: 'equation', title: { ru: 'Уравнение' }, maxPoints: 1, rule: method('Получает уравнение 8x² = 200.') },
        { id: 'xValue', title: { ru: 'Значение x' }, maxPoints: 1, rule: method('Находит значение x.') },
        { id: 'height', title: { ru: 'Высота пирамиды' }, maxPoints: 1, rule: method('Находит высоту пирамиды.') },
        { id: 'final', title: { ru: 'Объём' }, maxPoints: 2, rule: 'Вычисляет объём пирамиды.', gradeMode: 'deterministic' },
      ],
      assets: [
        {
          id: 'math-sb26-p4-2',
          kind: 'figure',
          src: '/assets/exams/math-sb26/math-sb26-p4-2.png',
          width: 455,
          height: 459,
          alt: {
            ru: 'Правильная четырехугольная пирамида; невидимые рёбра проведены пунктиром.',
            ro: 'Piramidă patrulateră regulată; muchiile invizibile sunt punctate.',
            en: 'A regular quadrilateral pyramid; hidden edges are dashed.',
          },
        },
      ],
    },
    {
      id: 'math-sb26-9',
      order: 9,
      type: 'open',
      maxPoints: 5,
      prompt:
        'Числа $30$, $k$, $-2$ являются последовательными членами арифметической прогрессии. Найдите значение $k$.',
      baremRule: ANY_METHOD,
      acceptedAnswers: ['14'],
      subCriteria: [
        { id: 'setup', title: { ru: 'Формула/разность прогрессии' }, maxPoints: 3, rule: method('Записывает формулу k = (30 + (−2))/2 или находит разность прогрессии.') },
        { id: 'final', title: { ru: 'Значение k' }, maxPoints: 2, rule: 'Вычисляет значение k.', gradeMode: 'deterministic' },
      ],
    },
    {
      id: 'math-sb26-10a',
      order: 10,
      type: 'open',
      maxPoints: 8,
      prompt:
        'a) Дана функция $f:\\mathbb{R}\\to\\mathbb{R}$, $f(x)=\\frac{x}{x^2+4}$. Найдите точки локального экстремума функции $f$.',
      baremRule: ANY_METHOD,
      acceptedAnswers: ['x = −2 — точка локального минимума; x = 2 — точка локального максимума'],
      subCriteria: [
        { id: 'derivative', title: { ru: 'Производная' }, maxPoints: 3, rule: method('Находит производную: f\'(x) = (4 − x²)/(x² + 4)².') },
        { id: 'zeros', title: { ru: 'Нули производной' }, maxPoints: 1, rule: method('Решает уравнение f\'(x) = 0: x = −2, x = 2.') },
        { id: 'sign', title: { ru: 'Знак производной' }, maxPoints: 2, rule: method('Определяет знак производной на промежутках.') },
        { id: 'answer', title: { ru: 'Ответ' }, maxPoints: 2, rule: method('Записывает: x = −2 — точка локального минимума, x = 2 — точка локального максимума.') },
      ],
    },
    {
      id: 'math-sb26-10b',
      order: 10,
      type: 'open',
      maxPoints: 8,
      prompt:
        'b) Для функции $f(x)=\\frac{x}{x^2+4}$ вычислите $\\lim\\limits_{x\\to 0}\\frac{\\sqrt{x^2+x+1}-1}{f(x)}$.',
      baremRule: ANY_METHOD,
      acceptedAnswers: ['2'],
      subCriteria: [
        { id: 'conjugate', title: { ru: 'Умножение на сопряжённое' }, maxPoints: 2, rule: method('Подставляет f(x) и умножает на сопряжённое выражение √(x² + x + 1) + 1.') },
        { id: 'simplify', title: { ru: 'Числитель' }, maxPoints: 2, rule: method('Получает (x² + 4)/x · (x² + x)/(√(x² + x + 1) + 1).') },
        { id: 'factor', title: { ru: 'Общий множитель' }, maxPoints: 2, rule: method('Выносит x в числителе: x(x + 1), и сокращает на x.') },
        { id: 'final', title: { ru: 'Значение предела' }, maxPoints: 2, rule: 'Получает значение предела, равное 2.', gradeMode: 'deterministic' },
      ],
    },
    {
      id: 'math-sb26-10c',
      order: 10,
      type: 'open',
      maxPoints: 8,
      prompt:
        'c) Для функции $f(x)=\\frac{x}{x^2+4}$ найдите действительное значение $m>0$, при котором прямая $x=m$ делит фигуру, ограниченную графиком функции $f$, осями координат и прямой $x=2\\sqrt{3}$, на две фигуры равных площадей.',
      baremRule: ANY_METHOD,
      acceptedAnswers: ['2'],
      subCriteria: [
        { id: 'areas', title: { ru: 'Равенство площадей' }, maxPoints: 2, rule: method('Записывает равенство интегралов от f(x) на [0; m] и на [m; 2√3].') },
        { id: 'antiderivative', title: { ru: 'Первообразная' }, maxPoints: 2, rule: method('Находит одну первообразную функции f, например (1/2)·ln(x² + 4).') },
        { id: 'newton', title: { ru: 'Формула Ньютона — Лейбница' }, maxPoints: 2, rule: method('Получает уравнение ln(m² + 4) − ln 4 = ln 16 − ln(m² + 4).') },
        { id: 'final', title: { ru: 'Значение m' }, maxPoints: 2, rule: 'Решает уравнение и получает m = 2.', gradeMode: 'deterministic' },
      ],
    },
    {
      id: 'math-sb26-11',
      order: 11,
      type: 'open',
      maxPoints: 8,
      prompt:
        'С цифрами 1, 2, 3, 4, 5, 6 образуют произвольным образом число из 4-ёх неповторяющихся цифр. Найдите вероятность того, что образованное число содержит цифру 5.',
      baremRule: ANY_METHOD,
      acceptedAnswers: ['2/3'],
      subCriteria: [
        { id: 'total', title: { ru: 'Все случаи' }, maxPoints: 3, rule: method('Находит число всех случаев: n = A₆⁴ = 360.') },
        { id: 'favourable', title: { ru: 'Благоприятные случаи' }, maxPoints: 3, rule: method('Находит число благоприятных случаев: m = 4·A₅³ = 240.') },
        { id: 'final', title: { ru: 'Вероятность' }, maxPoints: 2, rule: 'Вычисляет p = m/n = 2/3.', gradeMode: 'deterministic' },
      ],
    },
    {
      id: 'math-sb26-12',
      order: 12,
      type: 'open',
      maxPoints: 8,
      prompt:
        'Сумма коэффициентов первых трёх членов и последних трёх членов в разложении степени бинома $\\left(\\sqrt{x}+\\frac{1}{\\sqrt[3]{x}}\\right)^{n}$ равна $112$. Найдите средний член в разложении.',
      baremRule: ANY_METHOD,
      acceptedAnswers: ['252·x^(5/6)'],
      subCriteria: [
        { id: 'sum', title: { ru: 'Сумма коэффициентов' }, maxPoints: 2, rule: method('Записывает C(n,0) + C(n,1) + C(n,2) + C(n,n−2) + C(n,n−1) + C(n,n) = 112.') },
        { id: 'equation', title: { ru: 'Уравнение' }, maxPoints: 2, rule: method('Получает уравнение n² + n − 110 = 0.') },
        { id: 'n', title: { ru: 'Значение n' }, maxPoints: 1, rule: method('Находит n = 10.') },
        { id: 'term', title: { ru: 'Средний член' }, maxPoints: 1, rule: method('Записывает T₆ = C(10,5)·(√x)⁵·(1/³√x)⁵.') },
        { id: 'answer', title: { ru: 'Ответ' }, maxPoints: 2, rule: method('Получает 252·x^(5/6).') },
      ],
    },
  ],
}
