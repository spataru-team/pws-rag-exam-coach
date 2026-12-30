import type { GeoFigure, QuickItem, XY } from '@/types'
import { along, circleThrough, polar, triangle } from '@/learning/math/geometry'

/**
 * Mathematics grade 10, module 4 «Геометрические фигуры на плоскости»: a ready drawing and a typed
 * answer, as in the "write the answer in the box" tasks of the BAC. The statements follow the
 * theorems and exercise types of the textbook (ru, 2025), with our own numbers. Drawings are to
 * scale and are measured by geometry.test.ts. Pages are printed page numbers.
 */
const b = { subjectId: 'math', status: 'approved', lang: 'ru' } as const
const T = (n: number) => `math10-m4-t${n}`
const O: XY = [0, 0]
const num = (value: string) => ({ kind: 'number', value }) as const

/* ---- drawings that need a construction ---- */

const parallel = (deg: number): GeoFigure['points'] => {
  // a ∥ b cut by the secant through E (on a) and F (on b).
  const F: XY = [0, 0]
  const E = polar(3 / Math.sin((deg * Math.PI) / 180), deg)
  return { A: [E[0] - 3, 3], B: [E[0] + 3, 3], C: [-3, 0], D: [3, 0], E, F, M: polar(-1.4, deg), N: polar(1.4, deg, E) }
}

const inscribed = (arcFrom: number, arcTo: number, ...at: number[]) => ({
  B: polar(5, arcFrom), C: polar(5, arcTo), at: at.map((d) => polar(5, d)),
})

/** Tangents from B to the circle of radius r, with the angle `deg` between them. */
const tangents = (r: number, deg: number): GeoFigure['points'] => ({
  O, B: [-r / Math.sin((deg * Math.PI) / 360), 0], A: polar(r, 90 + deg / 2), C: polar(r, -(90 + deg / 2)),
})

const chords = (() => {
  const E: XY = O
  const A: XY = [-4, 0]
  const C: XY = [6, 0]
  const B = polar(3, 65)
  const D = polar(-8, 65)
  return { points: { A, B, C, D, E }, circle: circleThrough(A, B, C) }
})()

const right = (legA: number, legB: number) => ({ C: O, A: [0, legB] as XY, B: [legA, 0] as XY })
const altitude = (ad: number, bd: number) => ({ A: O, B: [ad + bd, 0] as XY, D: [ad, 0] as XY, C: [ad, Math.sqrt(ad * bd)] as XY })

const isoPerimeter = triangle(14, 18, 18)
const isoHeight = triangle(10, 13, 13)
const thales = triangle(8, 9, 6)
const nested = triangle(25, 20, 19)
const trapezoid = (() => {
  const t = triangle(12, 14, 15) // A, D, E
  return { A: t.A, D: t.B, E: t.C, B: along(t.C, t.A, 2 / 3), C: along(t.C, t.B, 2 / 3) }
})()
const square = { B: O, C: [12, 0] as XY, A: [4, 6] as XY, D: [4, 0] as XY, K: along([4, 6], O, 1 / 3), L: along([4, 6], [12, 0], 1 / 3), M: [8 / 3, 0] as XY, N: [20 / 3, 0] as XY }
const midline = triangle(14, 11, 10)
const centroid = { A: O, B: [12, 0] as XY, C: polar(12, 78, [6, 0]) } // median CM = 12
const medial = triangle(10, 7, 9)
const throughG = triangle(30, 24, 21)
const bisector = triangle(10, 6, 9) // A, C, B: AC = 10, BC = 6, AB = 9
const cut = triangle(10, 10, 9) // A, C, B: AC = 10, CB = 10, AB = 9
const cosTri = { A: O, B: [8, 0] as XY, C: polar(5, 60) }
const sinTri = (() => {
  // ∠A = 45°, ∠B = 60°, BC = 6 ⇒ AC = 6·sin60°/sin45° = 3√6
  const ac = (6 * Math.sin(Math.PI / 3)) / Math.sin(Math.PI / 4)
  const ab = (6 * Math.sin((75 * Math.PI) / 180)) / Math.sin(Math.PI / 4)
  return { A: O, B: [ab, 0] as XY, C: polar(ac, 45) }
})()
const eq = triangle(4 * Math.sqrt(3), 4 * Math.sqrt(3), 4 * Math.sqrt(3))

export const math10M4Items: QuickItem[] = [
  // t1 Элементы дедуктивной геометрии (p. 40–47)
  { ...b, id: 'm10m4-t1-1', topicId: T(1), difficulty: 'basic', type: 'math', source: { page: 46 },
    prompt: 'Углы $AOC$ и $COB$ смежные, $\\angle AOC=125°$. Найдите величину угла $COB$ в градусах.', answer: num('55'),
    figure: { points: { A: [-5, 0], O, B: [5, 0], C: polar(4.5, 55) }, segments: ['AB', 'OC'], angles: [{ at: 'AOC', label: '125°' }], asks: { angle: 'COB' } } },
  { ...b, id: 'm10m4-t1-2', topicId: T(1), difficulty: 'basic', type: 'math', source: { page: 45 },
    prompt: 'Прямые $AB$ и $CD$ пересекаются в точке $O$, $\\angle AOC=38°$. Найдите величину вертикального с ним угла $BOD$ в градусах.', answer: num('38'),
    figure: { points: { A: [-5, 0], B: [5, 0], O, C: polar(5, 142), D: polar(5, -38) }, segments: ['AB', 'CD'], angles: [{ at: 'AOC', label: '38°' }], asks: { angle: 'BOD' } } },
  { ...b, id: 'm10m4-t1-3', topicId: T(1), difficulty: 'basic', type: 'math', source: { page: 44 },
    prompt: 'Прямые $AB$ и $CD$ параллельны, секущая пересекает их в точках $E$ и $F$. $\\angle AEF=64°$. Найдите величину угла $EFD$ в градусах.', answer: num('64'),
    figure: { points: parallel(64), hidden: ['M', 'N'], segments: ['AB', 'CD', 'MN'], angles: [{ at: 'AEF', label: '64°' }], asks: { angle: 'EFD' } } },
  { ...b, id: 'm10m4-t1-4', topicId: T(1), difficulty: 'intermediate', type: 'math', source: { page: 44 },
    prompt: 'Прямые $AB$ и $CD$ параллельны, секущая пересекает их в точках $E$ и $F$. $\\angle BEF=108°$. Найдите величину угла $EFD$ в градусах.', answer: num('72'),
    figure: { points: parallel(72), hidden: ['M', 'N'], segments: ['AB', 'CD', 'MN'], angles: [{ at: 'BEF', label: '108°' }], asks: { angle: 'EFD' } } },
  { ...b, id: 'm10m4-t1-5', topicId: T(1), difficulty: 'intermediate', type: 'math', source: { page: 47 },
    prompt: 'В треугольнике $ABC$ $\\angle A=62°$, $\\angle B=48°$. Точка $D$ лежит на продолжении стороны $AC$ за точку $C$. Найдите величину внешнего угла $BCD$ в градусах.', answer: num('110'),
    figure: (() => {
      const A = O
      const C: XY = [6, 0]
      const B = polar((6 * Math.sin((70 * Math.PI) / 180)) / Math.sin((48 * Math.PI) / 180), 62)
      return { points: { A, B, C, D: [10, 0] as XY }, segments: ['AB', 'BC', 'AD'], angles: [{ at: 'BAC', label: '62°' }, { at: 'ABC', label: '48°' }], asks: { angle: 'BCD' } }
    })() },
  { ...b, id: 'm10m4-t1-6', topicId: T(1), difficulty: 'advanced', type: 'math', source: { page: 47 },
    prompt: 'Луч $OB$ — биссектриса угла $AOC$, луч $OD$ проходит внутри угла $AOB$. $\\angle AOD=30°$, $\\angle DOC=80°$. Найдите величину угла $BOD$ в градусах.', answer: num('25'),
    figure: { points: { O, A: [6, 0], D: polar(6, 30), B: polar(6, 55), C: polar(6, 110) }, segments: ['OA', 'OD', 'OB', 'OC'], angles: [{ at: 'AOD', label: '30°' }], asks: { angle: 'BOD' } } },

  // t2 Окружность и круг (p. 47–51)
  { ...b, id: 'm10m4-t2-1', topicId: T(2), difficulty: 'basic', type: 'math', source: { page: 48 },
    prompt: 'Вписанный угол $BAC$ равен $35°$. Найдите величину центрального угла $BOC$, опирающегося на ту же дугу, в градусах.', answer: num('70'),
    figure: (() => { const p = inscribed(-125, -55, 80); return { points: { O, A: p.at[0]!, B: p.B, C: p.C }, circles: [{ center: O, r: 5 }], segments: ['AB', 'AC', 'OB', 'OC'], angles: [{ at: 'BAC', label: '35°' }], asks: { angle: 'BOC' } } })() },
  { ...b, id: 'm10m4-t2-2', topicId: T(2), difficulty: 'basic', type: 'math', source: { page: 48 },
    prompt: 'Точки $A$, $B$, $C$ и $D$ лежат на окружности, $\\angle BAC=43°$. Найдите величину угла $BDC$ в градусах.', answer: num('43'),
    figure: (() => { const p = inscribed(-133, -47, 120, 55); return { points: { A: p.at[0]!, D: p.at[1]!, B: p.B, C: p.C }, circles: [{ center: O, r: 5 }], segments: ['AB', 'AC', 'DB', 'DC'], angles: [{ at: 'BAC', label: '43°' }], asks: { angle: 'BDC' } } })() },
  { ...b, id: 'm10m4-t2-3', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 50 },
    prompt: 'Точки $A$, $B$ и $C$ лежат на окружности, $AC$ — диаметр, $\\angle BAC=28°$. Найдите величину угла $ACB$ в градусах.', answer: num('62'),
    figure: { points: { A: [-5, 0], C: [5, 0], O, B: polar(5, 56) }, circles: [{ center: O, r: 5 }], segments: ['AC', 'AB', 'BC'], angles: [{ at: 'BAC', label: '28°' }], asks: { angle: 'ACB' } } },
  { ...b, id: 'm10m4-t2-4', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 50 },
    prompt: 'Прямые $BA$ и $BC$ касаются окружности с центром $O$ в точках $A$ и $C$, $\\angle AOC=130°$. Найдите величину угла $ABC$ в градусах.', answer: num('50'),
    figure: { points: tangents(4, 50), circles: [{ center: O, r: 4 }], segments: ['BA', 'BC', 'OA', 'OC'], angles: [{ at: 'AOC', label: '130°' }], asks: { angle: 'ABC' } } },
  { ...b, id: 'm10m4-t2-5', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 50 },
    prompt: 'Прямые $BA$ и $BC$ касаются окружности в точках $A$ и $C$, $\\angle ABC=60°$, $AB=9$ см. Найдите длину хорды $AC$ в сантиметрах.', answer: num('9'),
    figure: { points: tangents(9 / Math.sqrt(3), 60), circles: [{ center: O, r: 9 / Math.sqrt(3) }], segments: ['BA', 'BC', 'AC'], angles: [{ at: 'ABC', label: '60°' }], lengths: [{ seg: 'AB', label: '9' }], asks: { length: 'AC' } } },
  { ...b, id: 'm10m4-t2-6', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 49 },
    prompt: 'Хорды $AC$ и $BD$ пересекаются в точке $E$. $AE=4$ см, $EC=6$ см, $BE=3$ см. Найдите длину отрезка $ED$ в сантиметрах.', answer: num('8'),
    figure: { points: chords.points, circles: [chords.circle], segments: ['AC', 'BD'], lengths: [{ seg: 'AE', label: '4' }, { seg: 'EC', label: '6' }, { seg: 'BE', label: '3' }], asks: { length: 'ED' } } },
  { ...b, id: 'm10m4-t2-7', topicId: T(2), difficulty: 'basic', type: 'math', source: { page: 49 },
    prompt: 'Две окружности радиусов 12 см и 20 см касаются внешне. Найдите расстояние между их центрами $O$ и $P$ в сантиметрах.', answer: num('32'),
    figure: { points: { O, P: [32, 0], M: [12, 0] }, hidden: ['M'], circles: [{ center: O, r: 12 }, { center: [32, 0], r: 20 }], segments: ['OP'], lengths: [{ seg: 'OM', label: '12' }, { seg: 'MP', label: '20' }] } },

  // t3 Треугольники. Конгруэнтность (p. 51–55)
  { ...b, id: 'm10m4-t3-1', topicId: T(3), difficulty: 'basic', type: 'math', source: { page: 54 },
    prompt: 'Периметр равнобедренного треугольника $ABC$ равен 50 см, основание $AB=14$ см. Найдите длину боковой стороны $AC$ в сантиметрах.', answer: num('18'),
    figure: { points: isoPerimeter, segments: ['AB', 'BC', 'CA'], equal: [['BC', 'CA']], lengths: [{ seg: 'AB', label: '14' }], asks: { length: 'AC' } } },
  { ...b, id: 'm10m4-t3-2', topicId: T(3), difficulty: 'basic', type: 'math', source: { page: 52 },
    prompt: 'В равнобедренном треугольнике $ABC$ $AB=BC$, $\\angle B=40°$. Найдите величину угла $A$ в градусах.', answer: num('70'),
    figure: { points: { B: O, A: polar(6, -110), C: polar(6, -70) }, segments: ['AB', 'BC', 'CA'], equal: [['AB', 'BC']], angles: [{ at: 'ABC', label: '40°' }], asks: { angle: 'BAC' } } },
  { ...b, id: 'm10m4-t3-3', topicId: T(3), difficulty: 'basic', type: 'math', source: { page: 54 },
    prompt: 'Отрезки $AB$ и $CD$ точкой пересечения $O$ делятся пополам, $BD=9$ см. Найдите длину отрезка $AC$ в сантиметрах.', answer: num('9'),
    figure: (() => { const t = triangle(9, 7, 6); const m = t.C; const A = along(t.A, m, 2); const C = along(t.B, m, 2); return { points: { B: t.A, D: t.B, O: m, A, C }, segments: ['AB', 'CD', 'BD', 'AC'], equal: [['AO', 'OB'], ['CO', 'OD']], lengths: [{ seg: 'BD', label: '9' }], asks: { length: 'AC' } } })() },
  { ...b, id: 'm10m4-t3-4', topicId: T(3), difficulty: 'intermediate', type: 'math', source: { page: 55 },
    prompt: 'Периметр равнобедренного треугольника $ABC$ равен 36 см, основание $AB$ на 3 см короче боковой стороны. Найдите высоту $CD$, проведённую к основанию, в сантиметрах.', answer: num('12'),
    figure: { points: { ...isoHeight, D: [5, 0] }, segments: ['AB', 'BC', 'CA', 'CD'], equal: [['BC', 'CA']], angles: [{ at: 'CDB', right: true }], asks: { length: 'CD' } } },
  { ...b, id: 'm10m4-t3-5', topicId: T(3), difficulty: 'intermediate', type: 'math', source: { page: 55 },
    prompt: 'Длины сторон треугольника относятся как $3:4:5$, его периметр равен 48 см. Найдите длину наибольшей стороны $AB$ в сантиметрах.', answer: num('20'),
    figure: { points: { ...right(12, 16) }, segments: ['AB', 'BC', 'CA'], asks: { length: 'AB' } } },
  { ...b, id: 'm10m4-t3-6', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 52 },
    prompt: 'На чертеже $AB=AD$ и $\\angle BAC=\\angle CAD$. По какому признаку треугольники $ABC$ и $ADC$ конгруэнтны?',
    options: ['Сторона — угол — сторона', 'Угол — сторона — угол', 'Сторона — сторона — сторона', 'Они не обязательно конгруэнтны'], correct: 0,
    figure: { points: { A: O, C: [8, 0], B: polar(5, 35), D: polar(5, -35) }, segments: ['AB', 'AD', 'AC', 'BC', 'DC'], equal: [['AB', 'AD']], angles: [{ at: 'BAC' }, { at: 'CAD' }] } },

  // t4 Подобие. Теорема Фалеса (p. 56–59)
  { ...b, id: 'm10m4-t4-1', topicId: T(4), difficulty: 'basic', type: 'math', source: { page: 56 },
    prompt: 'В треугольнике $ABC$ точка $M$ лежит на $AB$, точка $N$ — на $BC$, $MN\\parallel AC$. $BM=6$ см, $MA=2$ см, $NC=2{,}25$ см. Найдите $BN$ в сантиметрах.', answer: num('\\frac{27}{4}'),
    figure: { points: { ...thales, M: along(thales.B, thales.A, 0.75), N: along(thales.B, thales.C, 0.75) }, segments: ['AB', 'BC', 'CA', 'MN'], lengths: [{ seg: 'BM', label: '6' }, { seg: 'MA', label: '2' }, { seg: 'NC', label: '2,25' }], asks: { length: 'BN' } } },
  { ...b, id: 'm10m4-t4-2', topicId: T(4), difficulty: 'intermediate', type: 'math', source: { page: 59 },
    prompt: 'В треугольнике $ABC$ $M\\in AB$, $N\\in BC$, $MN\\parallel AC$. $AB=20$ см, $AC=25$ см, $MN=15$ см. Найдите длину отрезка $AM$ в сантиметрах.', answer: num('8'),
    figure: { points: { A: nested.B, C: nested.A, B: nested.C, M: along(nested.C, nested.B, 0.6), N: along(nested.C, nested.A, 0.6) }, segments: ['AB', 'BC', 'CA', 'MN'], lengths: [{ seg: 'AC', label: '25' }, { seg: 'MN', label: '15' }], asks: { length: 'AM' } } },
  { ...b, id: 'm10m4-t4-3', topicId: T(4), difficulty: 'intermediate', type: 'math', source: { page: 58 },
    prompt: 'Продолжения боковых сторон $AB$ и $DC$ трапеции $ABCD$ ($BC\\parallel AD$) пересекаются в точке $E$. $AD=12$ см, $BC=8$ см, $AB=5$ см. Найдите длину отрезка $AE$ в сантиметрах.', answer: num('15'),
    figure: { points: trapezoid, segments: ['AD', 'AB', 'BC', 'CD', 'BE-', 'CE-'], lengths: [{ seg: 'AD', label: '12' }, { seg: 'BC', label: '8' }, { seg: 'AB', label: '5' }], asks: { length: 'AE' } } },
  { ...b, id: 'm10m4-t4-4', topicId: T(4), difficulty: 'advanced', type: 'math', source: { page: 58 },
    prompt: 'В треугольник $ABC$ с высотой $AD=6$ см и стороной $BC=12$ см вписан квадрат $KLNM$: вершины $M$ и $N$ лежат на $BC$, $K$ — на $AB$, $L$ — на $AC$. Найдите сторону квадрата в сантиметрах.', answer: num('4'),
    figure: { points: square, segments: ['AB', 'BC', 'CA', 'AD-', 'KL', 'KM', 'LN'], asks: { length: 'LN' } } },
  { ...b, id: 'm10m4-t4-5', topicId: T(4), difficulty: 'intermediate', type: 'math', source: { page: 59 },
    prompt: 'Стороны треугольника относятся как $2:4:5$. Периметр подобного ему треугольника равен 55 см. Найдите наименьшую сторону второго треугольника в сантиметрах.', answer: num('10') },
  { ...b, id: 'm10m4-t4-6', topicId: T(4), difficulty: 'basic', type: 'math', source: { page: 58 },
    prompt: 'В одно и то же время длины теней двух деревьев равны 9,6 м и 1,6 м. Высота второго дерева 1,2 м. Найдите высоту первого дерева в метрах.', answer: num('7{,}2') },

  // t5 Замечательные линии и точки треугольника (p. 59–61)
  { ...b, id: 'm10m4-t5-1', topicId: T(5), difficulty: 'basic', type: 'math', source: { page: 60 },
    prompt: 'В треугольнике $ABC$ $AC=14$ см, $AM$ и $CN$ — медианы. Найдите длину отрезка $MN$ в сантиметрах.', answer: num('7'),
    figure: { points: { A: midline.A, C: midline.B, B: midline.C, M: along(midline.B, midline.C, 0.5), N: along(midline.A, midline.C, 0.5) }, segments: ['AB', 'BC', 'CA', 'AM', 'CN', 'MN'], lengths: [{ seg: 'AC', label: '14' }], asks: { length: 'MN' } } },
  { ...b, id: 'm10m4-t5-2', topicId: T(5), difficulty: 'basic', type: 'math', source: { page: 59 },
    prompt: 'Медианы треугольника $ABC$ пересекаются в точке $G$, медиана $CM=12$ см. Найдите длину отрезка $CG$ в сантиметрах.', answer: num('8'),
    figure: { points: (() => { const t = centroid; const M = along(t.A, t.B, 0.5); return { ...t, M, N: along(t.B, t.C, 0.5), G: along(t.C, M, 2 / 3) } })(), segments: ['AB', 'BC', 'CA', 'CM', 'AN'], equal: [['AM', 'MB'], ['BN', 'NC']], asks: { length: 'CG' } } },
  { ...b, id: 'm10m4-t5-3', topicId: T(5), difficulty: 'intermediate', type: 'math', source: { page: 60 },
    prompt: 'Стороны треугольника $ABC$ равны 10 см, 7 см и 9 см. Точки $M$, $N$ и $P$ — середины его сторон. Найдите периметр треугольника $MNP$ в сантиметрах.', answer: num('13'),
    figure: { points: { ...medial, M: along(medial.A, medial.B, 0.5), N: along(medial.B, medial.C, 0.5), P: along(medial.C, medial.A, 0.5) }, segments: ['AB', 'BC', 'CA', 'MN', 'NP', 'PM'], asks: { perimeter: 'MNP' } } },
  { ...b, id: 'm10m4-t5-4', topicId: T(5), difficulty: 'intermediate', type: 'math', source: { page: 61 },
    prompt: 'Биссектриса $BK$ треугольника $ABC$ делит сторону $AC$ на отрезки $AK=6$ см и $KC=4$ см, $BC=6$ см. Найдите длину стороны $AB$ в сантиметрах.', answer: num('9'),
    figure: { points: { A: bisector.A, C: bisector.B, B: bisector.C, K: [6, 0] }, segments: ['AB', 'BC', 'CA', 'BK'], angles: [{ at: 'ABK' }, { at: 'KBC' }], lengths: [{ seg: 'AK', label: '6' }, { seg: 'KC', label: '4' }, { seg: 'BC', label: '6' }], asks: { length: 'AB' } } },
  { ...b, id: 'm10m4-t5-5', topicId: T(5), difficulty: 'intermediate', type: 'math', source: { page: 61 },
    prompt: 'В треугольнике $ABC$ $M\\in AB$, $N\\in BC$, $MN\\parallel AC$. $MN=6$ см, $NC=4$ см, $AC=10$ см. Найдите длину отрезка $BN$ в сантиметрах.', answer: num('6'),
    figure: { points: { A: cut.A, C: cut.B, B: cut.C, M: along(cut.C, cut.A, 0.6), N: along(cut.C, cut.B, 0.6) }, segments: ['AB', 'BC', 'CA', 'MN'], lengths: [{ seg: 'MN', label: '6' }, { seg: 'NC', label: '4' }, { seg: 'AC', label: '10' }], asks: { length: 'BN' } } },
  { ...b, id: 'm10m4-t5-6', topicId: T(5), difficulty: 'advanced', type: 'math', source: { page: 61 },
    prompt: 'Через точку $G$ пересечения медиан треугольника $ABC$ проведён отрезок $MN\\parallel AB$ с концами на сторонах $AC$ и $BC$, $AB=30$ см. Найдите длину $MN$ в сантиметрах.', answer: num('20'),
    figure: { points: { ...throughG, M: along(throughG.C, throughG.A, 2 / 3), N: along(throughG.C, throughG.B, 2 / 3), G: along(throughG.C, [15, 0], 2 / 3), K: [15, 0] }, hidden: ['K'], segments: ['AB', 'BC', 'CA', 'MN', 'CK-'], lengths: [{ seg: 'AB', label: '30' }], asks: { length: 'MN' } } },
  { ...b, id: 'm10m4-t5-7', topicId: T(5), difficulty: 'advanced', type: 'math', source: { page: 61 },
    prompt: 'В прямоугольном треугольнике $ABC$ ($\\angle C=90°$) медиана $CM$ и катет $AC$ равны 4 см. Найдите длину катета $BC$ в сантиметрах.', answer: num('4\\sqrt{3}'),
    figure: { points: (() => { const t = right(4 * Math.sqrt(3), 4); return { ...t, M: along(t.A, t.B, 0.5) } })(), segments: ['AB', 'BC', 'CA', 'CM'], angles: [{ at: 'ACB', right: true }], lengths: [{ seg: 'AC', label: '4' }, { seg: 'CM', label: '4' }], asks: { length: 'BC' } } },

  // t6 Метрические соотношения в треугольнике (p. 62–70)
  { ...b, id: 'm10m4-t6-1', topicId: T(6), difficulty: 'basic', type: 'math', source: { page: 62 },
    prompt: 'В прямоугольном треугольнике $ABC$ ($\\angle C=90°$) высота $CD$ делит гипотенузу на отрезки $AD=4$ см и $DB=9$ см. Найдите высоту $CD$ в сантиметрах.', answer: num('6'),
    figure: { points: altitude(4, 9), segments: ['AB', 'BC', 'CA', 'CD'], angles: [{ at: 'ACB', right: true }, { at: 'CDB', right: true }], lengths: [{ seg: 'AD', label: '4' }, { seg: 'DB', label: '9' }], asks: { length: 'CD' } } },
  { ...b, id: 'm10m4-t6-2', topicId: T(6), difficulty: 'intermediate', type: 'math', source: { page: 62 },
    prompt: 'В прямоугольном треугольнике $ABC$ ($\\angle C=90°$) $CD$ — высота, $AD=9$ см, $DB=16$ см. Найдите длину катета $AC$ в сантиметрах.', answer: num('15'),
    figure: { points: altitude(9, 16), segments: ['AB', 'BC', 'CA', 'CD'], angles: [{ at: 'ACB', right: true }, { at: 'CDB', right: true }], lengths: [{ seg: 'AD', label: '9' }, { seg: 'DB', label: '16' }], asks: { length: 'AC' } } },
  { ...b, id: 'm10m4-t6-3', topicId: T(6), difficulty: 'intermediate', type: 'math', source: { page: 63 },
    prompt: 'Катеты прямоугольного треугольника равны 5 см и 12 см. Найдите радиус вписанной в него окружности в сантиметрах.', answer: num('2'),
    figure: { points: right(12, 5), circles: [{ center: [2, 2], r: 2 }], segments: ['AB', 'BC', 'CA'], angles: [{ at: 'ACB', right: true }], lengths: [{ seg: 'AC', label: '5' }, { seg: 'BC', label: '12' }], asks: { radius: 0 } } },
  { ...b, id: 'm10m4-t6-4', topicId: T(6), difficulty: 'intermediate', type: 'math', source: { page: 63 },
    prompt: 'Катеты прямоугольного треугольника равны 10 см и 24 см. Найдите радиус описанной около него окружности в сантиметрах.', answer: num('13'),
    figure: { points: right(24, 10), circles: [{ center: [12, 5], r: 13 }], segments: ['AB', 'BC', 'CA'], angles: [{ at: 'ACB', right: true }], lengths: [{ seg: 'AC', label: '10' }, { seg: 'BC', label: '24' }], asks: { radius: 0 } } },
  { ...b, id: 'm10m4-t6-5', topicId: T(6), difficulty: 'intermediate', type: 'math', source: { page: 65 },
    prompt: 'В треугольнике $ABC$ $AB=8$ см, $AC=5$ см, $\\angle A=60°$. Найдите длину стороны $BC$ в сантиметрах.', answer: num('7'),
    figure: { points: cosTri, segments: ['AB', 'BC', 'CA'], angles: [{ at: 'BAC', label: '60°' }], lengths: [{ seg: 'AB', label: '8' }, { seg: 'AC', label: '5' }], asks: { length: 'BC' } } },
  { ...b, id: 'm10m4-t6-6', topicId: T(6), difficulty: 'advanced', type: 'math', source: { page: 64 },
    prompt: 'В треугольнике $ABC$ $\\angle A=45°$, $\\angle B=60°$, $BC=6$ см. Найдите длину стороны $AC$ в сантиметрах.', answer: num('3\\sqrt{6}'),
    figure: { points: sinTri, segments: ['AB', 'BC', 'CA'], angles: [{ at: 'BAC', label: '45°' }, { at: 'ABC', label: '60°' }], lengths: [{ seg: 'BC', label: '6' }], asks: { length: 'AC' } } },
  { ...b, id: 'm10m4-t6-7', topicId: T(6), difficulty: 'advanced', type: 'math', source: { page: 63 },
    prompt: 'Радиус окружности, вписанной в равносторонний треугольник $ABC$, равен 2 см. Найдите периметр треугольника в сантиметрах.', answer: num('12\\sqrt{3}'),
    figure: { points: { ...eq, O: [2 * Math.sqrt(3), 2], M: [2 * Math.sqrt(3), 0] }, circles: [{ center: [2 * Math.sqrt(3), 2], r: 2 }], segments: ['AB', 'BC', 'CA', 'OM'], lengths: [{ seg: 'OM', label: '2' }], asks: { perimeter: 'ABC' } } },
]
