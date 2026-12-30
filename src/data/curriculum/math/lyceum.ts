import type { CurriculumModule, Topic } from '@/types'

/**
 * Mathematics, grades 9–12 (Russian-medium schools).
 *
 * SOURCE: the structure of the approved textbooks, all written to the 2019 lyceum curriculum:
 *   - grade 9: «Математика», 9 кл., 2024, рус. (ctice id 654): modules = the chapters of its Algebra and Geometry parts;
 *   - grade 10: «Математика», 10 кл., 2025, рус. (ctice id 675);
 *   - grade 11: «Математика», 11 кл., 2020, рус. (ctice id 409);
 *   - grade 12: «Математика», 12 кл., 2023, рус. (ctice id 540).
 * Modules = the textbook's «Модуль 1…», topics = its numbered sections (§). The end-of-module
 * review exercises and «Итоговый тест» pages belong to the last section's page range.
 * `metadata.page` = first PRINTED page of the section, from the PDF outline (printed = PDF − 1 in
 * all four books, checked against the page headers).
 * The books serve every track: real-profile material is marked inside the lessons, so no
 * `profiles` are set on modules or topics.
 */
const SRC9 = 'Учебник «Математика», 9 кл., 2024, рус. (ctice id 654)'
const SRC10 = 'Учебник «Математика», 10 кл., 2025, рус. (ctice id 675)'
const SRC11 = 'Учебник «Математика», 11 кл., 2020, рус. (ctice id 409)'
const SRC12 = 'Учебник «Математика», 12 кл., 2023, рус. (ctice id 540)'

type L = [ru: string, en: string, page: number]
interface Unit { ru: string; en: string; lessons: L[] }

const GRADE9: Unit[] = [
  {
    ru: 'Алгебра: действительные числа',
    en: 'Algebra: real numbers',
    lessons: [
      ['Множество действительных чисел', 'The set of real numbers', 4],
      ['Действия над действительными числами', 'Operations on real numbers', 9],
      ['Степени и корни', 'Powers and roots', 13],
    ],
  },
  {
    ru: 'Алгебра: алгебраические отношения',
    en: 'Algebra: algebraic fractions',
    lessons: [
      ['Понятие алгебраического отношения', 'The notion of an algebraic fraction', 20],
      ['Основное свойство алгебраического отношения. Сокращение', 'The basic property; cancelling', 23],
      ['Арифметические действия над алгебраическими отношениями', 'Operations on algebraic fractions', 25],
      ['Тождественные преобразования алгебраических выражений', 'Identical transformations of expressions', 28],
    ],
  },
  {
    ru: 'Алгебра: функции',
    en: 'Algebra: functions',
    lessons: [
      ['Понятие функции', 'The notion of a function', 32],
      ['Числовые функции', 'Numerical functions', 36],
      ['Функция II степени', 'The quadratic function', 42],
      ['Функция f(x)=x³', 'The function f(x)=x³', 58],
    ],
  },
  {
    ru: 'Алгебра: уравнения и системы уравнений',
    en: 'Algebra: equations and systems',
    lessons: [
      ['Уравнения I степени', 'Linear equations', 63],
      ['Уравнения II степени с одним неизвестным', 'Quadratic equations', 67],
      ['Дробно-рациональные уравнения', 'Rational equations', 72],
      ['Системы уравнений', 'Systems of equations', 74],
      ['Решение задач с помощью уравнений и систем', 'Word problems with equations and systems', 78],
    ],
  },
  {
    ru: 'Алгебра: неравенства и системы неравенств',
    en: 'Algebra: inequalities and systems',
    lessons: [
      ['Неравенства и системы неравенств I степени', 'Linear inequalities and systems', 84],
      ['Неравенства II степени. Метод интервалов', 'Quadratic inequalities; the interval method', 90],
    ],
  },
  {
    ru: 'Алгебра: вероятность, статистика, финансы',
    en: 'Algebra: probability, statistics, finance',
    lessons: [
      ['Понятие события', 'The notion of an event', 97],
      ['Понятие вероятности', 'The notion of probability', 101],
      ['Элементы математической статистики', 'Elements of statistics', 105],
      ['Проценты. Прибыль. НДС. Бюджет и кредиты', 'Percentages, profit, VAT, budget and loans', 107],
    ],
  },
  {
    ru: 'Геометрия: окружность',
    en: 'Geometry: the circle',
    lessons: [
      ['Окружность: элементы, касательная, взаимное расположение', 'The circle: elements, tangent, mutual position', 118],
      ['Углы, вписанные в окружность', 'Angles inscribed in a circle', 124],
    ],
  },
  {
    ru: 'Геометрия: площади',
    en: 'Geometry: areas',
    lessons: [
      ['Понятие площади. Площадь параллелограмма', 'Area; the area of a parallelogram', 131],
      ['Площадь треугольника', 'The area of a triangle', 133],
      ['Площадь трапеции', 'The area of a trapezium', 134],
      ['Площадь правильного многоугольника. Длина окружности и площадь круга', 'Regular polygons; circumference and area of a disc', 135],
    ],
  },
  {
    ru: 'Геометрия: многогранники',
    en: 'Geometry: polyhedra',
    lessons: [
      ['Многогранники', 'Polyhedra', 140],
      ['Призма', 'The prism', 142],
      ['Пирамида. Усеченная пирамида', 'The pyramid; the truncated pyramid', 148],
    ],
  },
  {
    ru: 'Геометрия: круглые тела',
    en: 'Geometry: round solids',
    lessons: [
      ['Цилиндр', 'The cylinder', 156],
      ['Конус. Усеченный конус', 'The cone; the truncated cone', 161],
      ['Сфера и шар', 'The sphere and the ball', 166],
    ],
  },
]

const GRADE10: Unit[] = [
  {
    ru: 'Действительные числа. Повторение и дополнения',
    en: 'Real numbers: review and extension',
    lessons: [
      ['Рациональные, иррациональные, действительные числа', 'Rational, irrational and real numbers', 4],
      ['Изображение действительных чисел на числовой оси. Сравнение', 'Real numbers on the number line; comparison', 6],
      ['Арифметические операции над действительными числами', 'Arithmetic operations on real numbers', 7],
      ['Пропорции. Проценты', 'Proportions; percentages', 8],
    ],
  },
  {
    ru: 'Элементы математической логики и теории множеств',
    en: 'Elements of mathematical logic and set theory',
    lessons: [
      ['Множества', 'Sets', 13],
      ['Элементы математической логики', 'Elements of mathematical logic', 18],
    ],
  },
  {
    ru: 'Корни. Степени. Логарифмы',
    en: 'Roots, powers, logarithms',
    lessons: [
      ['Корни', 'Roots', 25],
      ['Степень с действительным показателем', 'Powers with a real exponent', 29],
      ['Логарифмы', 'Logarithms', 33],
    ],
  },
  {
    ru: 'Геометрические фигуры на плоскости. Треугольники. Окружность и круг',
    en: 'Plane figures: triangles, circle and disc',
    lessons: [
      ['Элементы дедуктивной геометрии', 'Elements of deductive geometry', 40],
      ['Окружность и круг', 'Circle and disc', 47],
      ['Треугольники. Конгруэнтность треугольников. Классификации', 'Triangles: congruence and classification', 51],
      ['Подобие фигур. Подобие треугольников. Теорема Фалеса', 'Similarity of figures and triangles; Thales’ theorem', 56],
      ['Замечательные линии и точки треугольника', 'Notable lines and points of a triangle', 59],
      ['Метрические соотношения в треугольнике', 'Metric relations in a triangle', 62],
    ],
  },
  {
    ru: 'Одночлены. Многочлены. Алгебраические дроби',
    en: 'Monomials, polynomials, algebraic fractions',
    lessons: [
      ['Одночлены. Операции над одночленами', 'Monomials and operations on them', 71],
      ['Многочлены', 'Polynomials', 73],
      ['Многочлены от одной переменной', 'Polynomials in one variable', 76],
      ['Корни многочленов', 'Roots of polynomials', 81],
      ['Алгебраические дроби', 'Algebraic fractions', 84],
    ],
  },
  {
    ru: 'Числовые функции. Основные свойства',
    en: 'Numerical functions: basic properties',
    lessons: [
      ['Понятие функции. Повторение и дополнения', 'The notion of a function: review and extension', 88],
      ['Основные свойства числовых функций', 'Basic properties of numerical functions', 92],
    ],
  },
  {
    ru: 'Элементарные функции. Уравнения. Неравенства. Системы. Совокупности',
    en: 'Elementary functions; equations, inequalities, systems',
    lessons: [
      ['Функция, уравнения и неравенства I степени', 'Linear functions, equations and inequalities', 102],
      ['Функция, уравнения и неравенства II степени. Системы. Совокупности', 'Quadratic functions, equations and inequalities; systems', 113],
      ['Функция радикал. Степенная функция. Иррациональные уравнения и неравенства', 'Radical and power functions; irrational equations and inequalities', 128],
      ['Показательная функция. Показательные уравнения и неравенства', 'Exponential functions, equations and inequalities', 139],
      ['Логарифмическая функция. Логарифмические уравнения и неравенства', 'Logarithmic functions, equations and inequalities', 147],
    ],
  },
  {
    ru: 'Элементы тригонометрии',
    en: 'Elements of trigonometry',
    lessons: [
      ['Тригонометрические функции', 'Trigonometric functions', 159],
      ['Преобразования тригонометрических выражений', 'Transforming trigonometric expressions', 169],
      ['Тригонометрические уравнения', 'Trigonometric equations', 174],
      ['Тригонометрические неравенства', 'Trigonometric inequalities', 185],
    ],
  },
  {
    ru: 'Четырехугольники. Многоугольники. Повторение и дополнения',
    en: 'Quadrilaterals and polygons: review and extension',
    lessons: [
      ['Параллелограмм и его свойства. Трапеция', 'The parallelogram and its properties; the trapezium', 195],
      ['Многоугольники. Правильные многоугольники', 'Polygons; regular polygons', 201],
      ['Площади плоских фигур', 'Areas of plane figures', 206],
    ],
  },
]

const GRADE11: Unit[] = [
  {
    ru: 'Последовательности действительных чисел',
    en: 'Sequences of real numbers',
    lessons: [
      ['Последовательности действительных чисел. Повторение и дополнения', 'Sequences of real numbers: review and extension', 5],
      ['Арифметические прогрессии. Геометрические прогрессии', 'Arithmetic and geometric progressions', 13],
      ['Предел последовательности. Сходящиеся последовательности, расходящиеся последовательности', 'The limit of a sequence; convergent and divergent sequences', 22],
    ],
  },
  {
    ru: 'Предел функции',
    en: 'The limit of a function',
    lessons: [
      ['Предел функции в точке', 'The limit of a function at a point', 34],
      ['Операции над пределами функций. Пределы элементарных функций', 'Operations on limits; limits of elementary functions', 44],
      ['Вычисление пределов функций', 'Computing limits of functions', 54],
      ['Неопределенности в операциях над пределами функций', 'Indeterminate forms', 60],
    ],
  },
  {
    ru: 'Непрерывные функции',
    en: 'Continuous functions',
    lessons: [
      ['Функции, непрерывные в точке. Функции, непрерывные на множестве', 'Continuity at a point and on a set', 68],
      ['Свойства непрерывных функций', 'Properties of continuous functions', 77],
      ['Асимптоты функций', 'Asymptotes', 84],
    ],
  },
  {
    ru: 'Дифференцируемые функции',
    en: 'Differentiable functions',
    lessons: [
      ['Производная функции', 'The derivative of a function', 93],
      ['Геометрический смысл производной', 'The geometric meaning of the derivative', 100],
      ['Производные некоторых элементарных функций', 'Derivatives of some elementary functions', 103],
      ['Техника дифференцирования', 'Techniques of differentiation', 108],
      ['Дифференциал функции', 'The differential of a function', 117],
      ['Основные свойства дифференцируемых функций', 'Main properties of differentiable functions', 120],
    ],
  },
  {
    ru: 'Приложения производной',
    en: 'Applications of the derivative',
    lessons: [
      ['Роль первой производной в исследовании функций', 'The first derivative in the study of functions', 134],
      ['Роль второй производной в исследовании функций', 'The second derivative in the study of functions', 143],
      ['Построение графиков функций', 'Sketching graphs of functions', 148],
      ['Применение производных в физике, геометрии, экономике. Задачи на максимум и минимум', 'Derivatives in physics, geometry and economics; maximum and minimum problems', 154],
    ],
  },
  {
    ru: 'Комплексные числа',
    en: 'Complex numbers',
    lessons: [
      ['Операции над комплексными числами, заданными в алгебраической форме', 'Operations on complex numbers in algebraic form', 164],
      ['Геометрическое изображение комплексных чисел. Тригонометрическая форма комплексных чисел', 'The complex plane; the trigonometric form of a complex number', 170],
      ['Приложения комплексных чисел', 'Applications of complex numbers', 178],
    ],
  },
  {
    ru: 'Матрицы. Определители. Системы линейных уравнений',
    en: 'Matrices, determinants, systems of linear equations',
    lessons: [
      ['Матрицы', 'Matrices', 185],
      ['Определители', 'Determinants', 196],
      ['Системы линейных уравнений', 'Systems of linear equations', 213],
    ],
  },
  {
    ru: 'Параллельность прямых и плоскостей',
    en: 'Parallel lines and planes',
    lessons: [
      ['Аксиомы геометрии в пространстве', 'Axioms of solid geometry', 231],
      ['Взаимное расположение двух прямых в пространстве', 'Two lines in space', 234],
      ['Прямые и плоскости', 'Lines and planes', 237],
      ['Параллельные плоскости', 'Parallel planes', 240],
    ],
  },
  {
    ru: 'Перпендикулярность в пространстве',
    en: 'Perpendicularity in space',
    lessons: [
      ['Перпендикулярные прямые и плоскости', 'Perpendicular lines and planes', 249],
      ['Ортогональные проекции. Угол между прямой и плоскостью', 'Orthogonal projections; the angle between a line and a plane', 253],
      ['Угол между двумя плоскостями', 'The angle between two planes', 258],
    ],
  },
  {
    ru: 'Геометрические преобразования',
    en: 'Geometric transformations',
    lessons: [
      ['Понятие геометрического преобразования. Изометрические преобразования', 'Geometric transformations; isometries', 267],
      ['Центральная симметрия', 'Central symmetry', 270],
      ['Осевая симметрия', 'Axial symmetry', 272],
      ['Симметрия относительно плоскости', 'Symmetry about a plane', 274],
      ['Параллельный перенос', 'Translation', 275],
      ['Преобразование подобия. Гомотетия', 'Similarity; homothety', 277],
      ['Поворот вокруг прямой', 'Rotation about a line', 279],
    ],
  },
]

const GRADE12: Unit[] = [
  {
    ru: 'Первообразная и неопределенный интеграл',
    en: 'Antiderivatives and the indefinite integral',
    lessons: [
      ['Понятие первообразной функции. Неопределенный интеграл', 'Antiderivatives; the indefinite integral', 6],
      ['Интегрирование методом замены переменной', 'Integration by substitution', 14],
      ['Интегрирование по частям', 'Integration by parts', 17],
    ],
  },
  {
    ru: 'Определенный интеграл',
    en: 'The definite integral',
    lessons: [
      ['Понятие определенного интеграла. Интегрируемые функции', 'The definite integral; integrable functions', 24],
      ['Основные свойства определенного интеграла', 'Basic properties of the definite integral', 38],
      ['Методы вычисления определенного интеграла', 'Methods of computing definite integrals', 45],
    ],
  },
  {
    ru: 'Приложения определенного интеграла',
    en: 'Applications of the definite integral',
    lessons: [
      ['Площадь подграфика функции', 'The area under the graph of a function', 56],
      ['Объем тела вращения', 'The volume of a solid of revolution', 62],
    ],
  },
  {
    ru: 'Элементы комбинаторики. Бином Ньютона',
    en: 'Elements of combinatorics; the binomial theorem',
    lessons: [
      ['Элементы комбинаторики', 'Elements of combinatorics', 70],
      ['Бином Ньютона', 'The binomial theorem', 80],
    ],
  },
  {
    ru: 'Элементы теории вероятностей',
    en: 'Elements of probability theory',
    lessons: [
      ['Классическое определение вероятности', 'The classical definition of probability', 92],
      ['Случайные события. Формулы для вычисления вероятностей', 'Random events; probability formulas', 98],
      ['Независимые случайные события', 'Independent random events', 104],
      ['Дискретные случайные величины', 'Discrete random variables', 106],
    ],
  },
  {
    ru: 'Элементы математической статистики и финансовой математики',
    en: 'Elements of statistics and financial mathematics',
    lessons: [
      ['Основные понятия статистики', 'Basic notions of statistics', 114],
      ['Учет и группировка данных', 'Recording and grouping data', 115],
      ['Графическое изображение статистических данных', 'Graphs of statistical data', 120],
      ['Средние величины статистических рядов', 'Averages of statistical series', 127],
      ['Элементы финансовой математики', 'Elements of financial mathematics', 133],
    ],
  },
  {
    ru: 'Многогранники',
    en: 'Polyhedra',
    lessons: [
      ['Понятие многогранника', 'The notion of a polyhedron', 146],
      ['Призма', 'The prism', 148],
      ['Пирамида', 'The pyramid', 154],
      ['Усеченная пирамида', 'The truncated pyramid', 158],
      ['Объемы многогранников', 'Volumes of polyhedra', 160],
    ],
  },
  {
    ru: 'Тела вращения',
    en: 'Solids of revolution',
    lessons: [
      ['Цилиндр', 'The cylinder', 170],
      ['Конус', 'The cone', 174],
      ['Усеченный конус', 'The truncated cone', 178],
      ['Сфера и шар', 'The sphere and the ball', 183],
    ],
  },
  {
    ru: 'Итоговое повторение',
    en: 'Final review',
    lessons: [
      ['Комплексные числа', 'Complex numbers', 198],
      ['Многочлены', 'Polynomials', 200],
      ['Уравнения. Неравенства. Системы. Совокупности', 'Equations, inequalities, systems', 204],
      ['Последовательности. Предел последовательности', 'Sequences; the limit of a sequence', 208],
      ['Предел функции. Непрерывные функции', 'Limits of functions; continuity', 211],
      ['Дифференцируемые функции', 'Differentiable functions', 216],
      ['Свойства и приложения дифференцируемых функций', 'Properties and applications of differentiable functions', 220],
      ['Геометрия на плоскости и в пространстве', 'Plane and solid geometry', 225],
      ['Элементы тригонометрии', 'Elements of trigonometry', 231],
      ['Элементы высшей алгебры', 'Elements of higher algebra', 236],
    ],
  },
]

/** Modules whose topics are central to the BAC math paper get examRelevance 'high'. */
const HIGH_RELEVANCE: Record<number, number[]> = { 9: [1, 2, 3, 4, 5, 6, 8, 9, 10], 10: [3, 7, 8], 11: [1, 2, 4, 5, 6, 7], 12: [1, 2, 3, 4, 5] }

function build(grade: 9 | 10 | 11 | 12, units: Unit[], src: string): { modules: CurriculumModule[]; topics: Topic[] } {
  const modules = units.map((u, i): CurriculumModule => ({
    id: `math${grade}-m${i + 1}`,
    subjectId: 'math',
    gradeLevel: grade,
    order: i + 1,
    title: { ru: u.ru, en: u.en },
    source: `${src}, модуль ${i + 1}`,
  }))
  const topics = units.flatMap((u, i) =>
    u.lessons.map(([ru, en, page], k): Topic => ({
      id: `math${grade}-m${i + 1}-t${k + 1}`,
      subjectId: 'math',
      moduleId: `math${grade}-m${i + 1}`,
      title: { ru, en },
      skillArea: `math-${grade}`,
      prerequisites: [],
      difficulty: 'intermediate',
      gradeLevel: grade,
      examRelevance: HIGH_RELEVANCE[grade]!.includes(i + 1) ? 'high' : 'medium',
      metadata: { page, source: src },
    })),
  )
  return { modules, topics }
}

const g9 = build(9, GRADE9, SRC9)
const g10 = build(10, GRADE10, SRC10)
const g11 = build(11, GRADE11, SRC11)
const g12 = build(12, GRADE12, SRC12)

export const math9Modules = g9.modules
export const math9Topics = g9.topics
export const math10Modules = g10.modules
export const math10Topics = g10.topics
export const math11Modules = g11.modules
export const math11Topics = g11.topics
export const math12Modules = g12.modules
export const math12Topics = g12.topics
