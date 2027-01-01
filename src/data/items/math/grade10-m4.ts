import type { QuickItem, XY } from '@/types'
import { polar } from '@/learning/math/geometry'
import * as draw from './grade10-m4-drawings'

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

export const math10M4Items: QuickItem[] = [
  // t1 Элементы дедуктивной геометрии (p. 40–47)
  { ...b, id: 'm10m4-t1-1', topicId: T(1), difficulty: 'basic', type: 'math', source: { page: 46 },
    prompt: 'Углы $AOC$ и $COB$ смежные, $\\angle AOC=125°$. Найдите величину угла $COB$ в градусах.', answer: num('55'),
    figure: draw.adjacent(125) },
  { ...b, id: 'm10m4-t1-2', topicId: T(1), difficulty: 'basic', type: 'math', source: { page: 45 },
    prompt: 'Прямые $AB$ и $CD$ пересекаются в точке $O$, $\\angle AOC=38°$. Найдите величину вертикального с ним угла $BOD$ в градусах.', answer: num('38'),
    figure: draw.vertical(38) },
  { ...b, id: 'm10m4-t1-3', topicId: T(1), difficulty: 'basic', type: 'math', source: { page: 44 },
    prompt: 'Прямые $AB$ и $CD$ параллельны, секущая пересекает их в точках $E$ и $F$. $\\angle AEF=64°$. Найдите величину угла $EFD$ в градусах.', answer: num('64'),
    figure: draw.secant(64, 'AEF') },
  { ...b, id: 'm10m4-t1-4', topicId: T(1), difficulty: 'intermediate', type: 'math', source: { page: 44 },
    prompt: 'Прямые $AB$ и $CD$ параллельны, секущая пересекает их в точках $E$ и $F$. $\\angle BEF=108°$. Найдите величину угла $EFD$ в градусах.', answer: num('72'),
    figure: draw.secant(72, 'BEF') },
  { ...b, id: 'm10m4-t1-5', topicId: T(1), difficulty: 'intermediate', type: 'math', source: { page: 47 },
    prompt: 'В треугольнике $ABC$ $\\angle A=62°$, $\\angle B=48°$. Точка $D$ лежит на продолжении стороны $AC$ за точку $C$. Найдите величину внешнего угла $BCD$ в градусах.', answer: num('110'),
    figure: draw.exterior(62, 48) },
  { ...b, id: 'm10m4-t1-6', topicId: T(1), difficulty: 'advanced', type: 'math', source: { page: 47 },
    prompt: 'Луч $OB$ — биссектриса угла $AOC$, луч $OD$ проходит внутри угла $AOB$. $\\angle AOD=30°$, $\\angle DOC=80°$. Найдите величину угла $BOD$ в градусах.', answer: num('25'),
    figure: draw.bisectedAngle(30, 80) },

  // t2 Окружность и круг (p. 47–51)
  { ...b, id: 'm10m4-t2-1', topicId: T(2), difficulty: 'basic', type: 'math', source: { page: 48 },
    prompt: 'Вписанный угол $BAC$ равен $35°$. Найдите величину центрального угла $BOC$, опирающегося на ту же дугу, в градусах.', answer: num('70'),
    figure: draw.centralAngle(35) },
  { ...b, id: 'm10m4-t2-2', topicId: T(2), difficulty: 'basic', type: 'math', source: { page: 48 },
    prompt: 'Точки $A$, $B$, $C$ и $D$ лежат на окружности, $\\angle BAC=43°$. Найдите величину угла $BDC$ в градусах.', answer: num('43'),
    figure: draw.sameArc(43) },
  { ...b, id: 'm10m4-t2-3', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 50 },
    prompt: 'Точки $A$, $B$ и $C$ лежат на окружности, $AC$ — диаметр, $\\angle BAC=28°$. Найдите величину угла $ACB$ в градусах.', answer: num('62'),
    figure: draw.onDiameter(28) },
  { ...b, id: 'm10m4-t2-4', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 50 },
    prompt: 'Прямые $BA$ и $BC$ касаются окружности с центром $O$ в точках $A$ и $C$, $\\angle AOC=130°$. Найдите величину угла $ABC$ в градусах.', answer: num('50'),
    figure: draw.tangentAngle(130) },
  { ...b, id: 'm10m4-t2-5', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 50 },
    prompt: 'Прямые $BA$ и $BC$ касаются окружности в точках $A$ и $C$, $\\angle ABC=60°$, $AB=9$ см. Найдите длину хорды $AC$ в сантиметрах.', answer: num('9'),
    figure: draw.tangentChord(9) },
  { ...b, id: 'm10m4-t2-6', topicId: T(2), difficulty: 'intermediate', type: 'math', source: { page: 49 },
    prompt: 'Хорды $AC$ и $BD$ пересекаются в точке $E$. $AE=4$ см, $EC=6$ см, $BE=3$ см. Найдите длину отрезка $ED$ в сантиметрах.', answer: num('8'),
    figure: draw.chords(4, 6, 3) },
  { ...b, id: 'm10m4-t2-7', topicId: T(2), difficulty: 'basic', type: 'math', source: { page: 49 },
    prompt: 'Две окружности радиусов 12 см и 20 см касаются внешне. Найдите расстояние между их центрами $O$ и $P$ в сантиметрах.', answer: num('32'),
    figure: draw.touching(12, 20) },

  // t3 Треугольники. Конгруэнтность (p. 51–55)
  { ...b, id: 'm10m4-t3-1', topicId: T(3), difficulty: 'basic', type: 'math', source: { page: 54 },
    prompt: 'Периметр равнобедренного треугольника $ABC$ равен 50 см, основание $AB=14$ см. Найдите длину боковой стороны $AC$ в сантиметрах.', answer: num('18'),
    figure: draw.isosceles(14, 18) },
  { ...b, id: 'm10m4-t3-2', topicId: T(3), difficulty: 'basic', type: 'math', source: { page: 52 },
    prompt: 'В равнобедренном треугольнике $ABC$ $AB=BC$, $\\angle B=40°$. Найдите величину угла $A$ в градусах.', answer: num('70'),
    figure: draw.isoscelesAngle(40) },
  { ...b, id: 'm10m4-t3-3', topicId: T(3), difficulty: 'basic', type: 'math', source: { page: 54 },
    prompt: 'Отрезки $AB$ и $CD$ точкой пересечения $O$ делятся пополам, $BD=9$ см. Найдите длину отрезка $AC$ в сантиметрах.', answer: num('9'),
    figure: draw.halved(9) },
  { ...b, id: 'm10m4-t3-4', topicId: T(3), difficulty: 'intermediate', type: 'math', source: { page: 55 },
    prompt: 'Периметр равнобедренного треугольника $ABC$ равен 36 см, основание $AB$ на 3 см короче боковой стороны. Найдите высоту $CD$, проведённую к основанию, в сантиметрах.', answer: num('12'),
    figure: draw.isoscelesHeight(10, 13) },
  { ...b, id: 'm10m4-t3-5', topicId: T(3), difficulty: 'intermediate', type: 'math', source: { page: 55 },
    prompt: 'Длины сторон треугольника относятся как $3:4:5$, его периметр равен 48 см. Найдите длину наибольшей стороны $AB$ в сантиметрах.', answer: num('20'),
    figure: draw.longestSide(12, 16) },
  { ...b, id: 'm10m4-t3-6', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 52 },
    prompt: 'На чертеже $AB=AD$ и $\\angle BAC=\\angle CAD$. По какому признаку треугольники $ABC$ и $ADC$ конгруэнтны?',
    options: ['Сторона — угол — сторона', 'Угол — сторона — угол', 'Сторона — сторона — сторона', 'Они не обязательно конгруэнтны'], correct: 0,
    figure: { points: { A: O, C: [8, 0], B: polar(5, 35), D: polar(5, -35) }, segments: ['AB', 'AD', 'AC', 'BC', 'DC'], equal: [['AB', 'AD']], angles: [{ at: 'BAC' }, { at: 'CAD' }] } },

  // t4 Подобие. Теорема Фалеса (p. 56–59)
  { ...b, id: 'm10m4-t4-1', topicId: T(4), difficulty: 'basic', type: 'math', source: { page: 56 },
    prompt: 'В треугольнике $ABC$ точка $M$ лежит на $AB$, точка $N$ — на $BC$, $MN\\parallel AC$. $BM=6$ см, $MA=2$ см, $NC=2{,}25$ см. Найдите $BN$ в сантиметрах.', answer: num('\\frac{27}{4}'),
    figure: draw.thales(6, 2, 2.25) },
  { ...b, id: 'm10m4-t4-2', topicId: T(4), difficulty: 'intermediate', type: 'math', source: { page: 59 },
    prompt: 'В треугольнике $ABC$ $M\\in AB$, $N\\in BC$, $MN\\parallel AC$. $AB=20$ см, $AC=25$ см, $MN=15$ см. Найдите длину отрезка $AM$ в сантиметрах.', answer: num('8'),
    figure: draw.nested(20, 25, 15) },
  { ...b, id: 'm10m4-t4-3', topicId: T(4), difficulty: 'intermediate', type: 'math', source: { page: 58 },
    prompt: 'Продолжения боковых сторон $AB$ и $DC$ трапеции $ABCD$ ($BC\\parallel AD$) пересекаются в точке $E$. $AD=12$ см, $BC=8$ см, $AB=5$ см. Найдите длину отрезка $AE$ в сантиметрах.', answer: num('15'),
    figure: draw.trapezium(12, 8, 5) },
  { ...b, id: 'm10m4-t4-4', topicId: T(4), difficulty: 'advanced', type: 'math', source: { page: 58 },
    prompt: 'В треугольник $ABC$ с высотой $AD=6$ см и стороной $BC=12$ см вписан квадрат $KLNM$: вершины $M$ и $N$ лежат на $BC$, $K$ — на $AB$, $L$ — на $AC$. Найдите сторону квадрата в сантиметрах.', answer: num('4'),
    figure: draw.inscribedSquare(6, 12) },
  { ...b, id: 'm10m4-t4-5', topicId: T(4), difficulty: 'intermediate', type: 'math', source: { page: 59 },
    prompt: 'Стороны треугольника относятся как $2:4:5$. Периметр подобного ему треугольника равен 55 см. Найдите наименьшую сторону второго треугольника в сантиметрах.', answer: num('10') },
  { ...b, id: 'm10m4-t4-6', topicId: T(4), difficulty: 'basic', type: 'math', source: { page: 58 },
    prompt: 'В одно и то же время длины теней двух деревьев равны 9,6 м и 1,6 м. Высота второго дерева 1,2 м. Найдите высоту первого дерева в метрах.', answer: num('7{,}2') },

  // t5 Замечательные линии и точки треугольника (p. 59–61)
  { ...b, id: 'm10m4-t5-1', topicId: T(5), difficulty: 'basic', type: 'math', source: { page: 60 },
    prompt: 'В треугольнике $ABC$ $AC=14$ см, $AM$ и $CN$ — медианы. Найдите длину отрезка $MN$ в сантиметрах.', answer: num('7'),
    figure: draw.midline(14) },
  { ...b, id: 'm10m4-t5-2', topicId: T(5), difficulty: 'basic', type: 'math', source: { page: 59 },
    prompt: 'Медианы треугольника $ABC$ пересекаются в точке $G$, медиана $CM=12$ см. Найдите длину отрезка $CG$ в сантиметрах.', answer: num('8'),
    figure: draw.centroid(12) },
  { ...b, id: 'm10m4-t5-3', topicId: T(5), difficulty: 'intermediate', type: 'math', source: { page: 60 },
    prompt: 'Стороны треугольника $ABC$ равны 10 см, 7 см и 9 см. Точки $M$, $N$ и $P$ — середины его сторон. Найдите периметр треугольника $MNP$ в сантиметрах.', answer: num('13'),
    figure: draw.medial(10, 7, 9) },
  { ...b, id: 'm10m4-t5-4', topicId: T(5), difficulty: 'intermediate', type: 'math', source: { page: 61 },
    prompt: 'Биссектриса $BK$ треугольника $ABC$ делит сторону $AC$ на отрезки $AK=6$ см и $KC=4$ см, $BC=6$ см. Найдите длину стороны $AB$ в сантиметрах.', answer: num('9'),
    figure: draw.bisector(6, 4, 6) },
  { ...b, id: 'm10m4-t5-5', topicId: T(5), difficulty: 'intermediate', type: 'math', source: { page: 61 },
    prompt: 'В треугольнике $ABC$ $M\\in AB$, $N\\in BC$, $MN\\parallel AC$. $MN=6$ см, $NC=4$ см, $AC=10$ см. Найдите длину отрезка $BN$ в сантиметрах.', answer: num('6'),
    figure: draw.cutOff(6, 4, 10) },
  { ...b, id: 'm10m4-t5-6', topicId: T(5), difficulty: 'advanced', type: 'math', source: { page: 61 },
    prompt: 'Через точку $G$ пересечения медиан треугольника $ABC$ проведён отрезок $MN\\parallel AB$ с концами на сторонах $AC$ и $BC$, $AB=30$ см. Найдите длину $MN$ в сантиметрах.', answer: num('20'),
    figure: draw.throughCentroid(30) },
  { ...b, id: 'm10m4-t5-7', topicId: T(5), difficulty: 'advanced', type: 'math', source: { page: 61 },
    prompt: 'В прямоугольном треугольнике $ABC$ ($\\angle C=90°$) медиана $CM$ и катет $AC$ равны 4 см. Найдите длину катета $BC$ в сантиметрах.', answer: num('4\\sqrt{3}'),
    figure: draw.medianLeg(4) },

  // t6 Метрические соотношения в треугольнике (p. 62–70)
  { ...b, id: 'm10m4-t6-1', topicId: T(6), difficulty: 'basic', type: 'math', source: { page: 62 },
    prompt: 'В прямоугольном треугольнике $ABC$ ($\\angle C=90°$) высота $CD$ делит гипотенузу на отрезки $AD=4$ см и $DB=9$ см. Найдите высоту $CD$ в сантиметрах.', answer: num('6'),
    figure: draw.altitude(4, 9, 'CD') },
  { ...b, id: 'm10m4-t6-2', topicId: T(6), difficulty: 'intermediate', type: 'math', source: { page: 62 },
    prompt: 'В прямоугольном треугольнике $ABC$ ($\\angle C=90°$) $CD$ — высота, $AD=9$ см, $DB=16$ см. Найдите длину катета $AC$ в сантиметрах.', answer: num('15'),
    figure: draw.altitude(9, 16, 'AC') },
  { ...b, id: 'm10m4-t6-3', topicId: T(6), difficulty: 'intermediate', type: 'math', source: { page: 63 },
    prompt: 'Катеты прямоугольного треугольника равны 5 см и 12 см. Найдите радиус вписанной в него окружности в сантиметрах.', answer: num('2'),
    figure: draw.legsAndCircle(5, 12, 'in') },
  { ...b, id: 'm10m4-t6-4', topicId: T(6), difficulty: 'intermediate', type: 'math', source: { page: 63 },
    prompt: 'Катеты прямоугольного треугольника равны 10 см и 24 см. Найдите радиус описанной около него окружности в сантиметрах.', answer: num('13'),
    figure: draw.legsAndCircle(10, 24, 'out') },
  { ...b, id: 'm10m4-t6-5', topicId: T(6), difficulty: 'intermediate', type: 'math', source: { page: 65 },
    prompt: 'В треугольнике $ABC$ $AB=8$ см, $AC=5$ см, $\\angle A=60°$. Найдите длину стороны $BC$ в сантиметрах.', answer: num('7'),
    figure: draw.cosines(8, 5, 60) },
  { ...b, id: 'm10m4-t6-6', topicId: T(6), difficulty: 'advanced', type: 'math', source: { page: 64 },
    prompt: 'В треугольнике $ABC$ $\\angle A=45°$, $\\angle B=60°$, $BC=6$ см. Найдите длину стороны $AC$ в сантиметрах.', answer: num('3\\sqrt{6}'),
    figure: draw.sines(45, 60, 6) },
  { ...b, id: 'm10m4-t6-7', topicId: T(6), difficulty: 'advanced', type: 'math', source: { page: 63 },
    prompt: 'Радиус окружности, вписанной в равносторонний треугольник $ABC$, равен 2 см. Найдите периметр треугольника в сантиметрах.', answer: num('12\\sqrt{3}'),
    figure: draw.equilateral(2) },
]
