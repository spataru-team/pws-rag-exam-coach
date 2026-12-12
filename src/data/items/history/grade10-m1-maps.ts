import type { QuickItem } from '@/types'

/**
 * History grade 10, module 1 — "show it on the map" items on the self-made maps of
 * src/data/maps (Natural Earth base, no textbook map copied). Each item cites the textbook
 * page (ctice 653) where the place is named. Regions are labelled A, B, C… in list order;
 * the correct position varies on purpose.
 */
const b = { subjectId: 'history', status: 'approved', lang: 'ru', type: 'hotspot' } as const
const T = (n: number) => `hist10-m1-t${n}`
const EAST = 'ancient-east'
const SEA = 'black-sea'

export const history10M1MapItems: QuickItem[] = [
  { ...b, id: 'h10m1-map-1', topicId: T(4), difficulty: 'basic', source: { page: 19 }, mapId: EAST,
    prompt: 'Покажи на карте долину Нила, где сложилась древнеегипетская цивилизация.',
    regions: ['mesopotamia', 'indus', 'egypt', 'greece'], correct: 2 },
  { ...b, id: 'h10m1-map-2', topicId: T(4), difficulty: 'basic', source: { page: 20 }, mapId: EAST,
    prompt: 'Покажи на карте Месопотамию — равнины междуречья Тигра и Евфрата.',
    regions: ['egypt', 'mesopotamia', 'china', 'indus'], correct: 1 },
  { ...b, id: 'h10m1-map-3', topicId: T(4), difficulty: 'intermediate', source: { page: 19 }, mapId: EAST,
    prompt: 'Где находился Мемфис — столица Египта в период Древней империи?',
    regions: ['memphis', 'babylon', 'crete'], correct: 0 },
  { ...b, id: 'h10m1-map-4', topicId: T(2), difficulty: 'basic', source: { page: 15 }, mapId: EAST,
    prompt: 'Покажи долину реки Инд, от которой произошло название Индии.',
    regions: ['indus', 'china', 'mesopotamia', 'egypt'], correct: 0 },
  { ...b, id: 'h10m1-map-5', topicId: T(3), difficulty: 'intermediate', source: { page: 18 }, mapId: EAST,
    prompt: 'Где на карте долины Хуанхэ и Янцзы, на которых сложилась древнекитайская цивилизация, выращивавшая рис?',
    regions: ['greece', 'egypt', 'indus', 'china'], correct: 3 },
  { ...b, id: 'h10m1-map-6', topicId: T(5), difficulty: 'intermediate', source: { page: 23 }, mapId: EAST,
    prompt: 'Отметь на карте Вавилон, стоявший на берегу Евфрата.',
    regions: ['memphis', 'babylon', 'rome', 'carthage'], correct: 1 },
  { ...b, id: 'h10m1-map-7', topicId: T(6), difficulty: 'basic', source: { page: 24 }, mapId: EAST,
    prompt: 'Покажи Элладу — южную часть Балканского полуострова.',
    regions: ['egypt', 'greece', 'mesopotamia'], correct: 1 },
  { ...b, id: 'h10m1-map-8', topicId: T(6), difficulty: 'intermediate', source: { page: 25 }, mapId: EAST,
    prompt: 'Где находился Кносс — столица критских царей?',
    regions: ['rome', 'memphis', 'crete', 'carthage'], correct: 2 },
  { ...b, id: 'h10m1-map-9', topicId: T(8), difficulty: 'basic', source: { page: 30 }, mapId: EAST,
    prompt: 'Покажи, где на равнине Лациум был основан Рим.',
    regions: ['carthage', 'crete', 'rome', 'babylon'], correct: 2 },
  { ...b, id: 'h10m1-map-10', topicId: T(10), difficulty: 'intermediate', source: { page: 34 }, mapId: SEA,
    prompt: 'Покажи ареал культуры Кукутень-Триполье.',
    regions: ['south-thracians', 'cucuteni', 'steppe'], correct: 1 },
  { ...b, id: 'h10m1-map-11', topicId: T(2), difficulty: 'intermediate', source: { page: 15 }, mapId: SEA,
    prompt: 'Где жили южные фракийцы (одрисы, трибаллы, бессы)?',
    regions: ['cucuteni', 'steppe', 'south-thracians'], correct: 2 },
  { ...b, id: 'h10m1-map-12', topicId: T(12), difficulty: 'intermediate', source: { page: 38 }, mapId: SEA,
    prompt: 'Покажи греческую колонию Тирас в устье Днестра.',
    regions: ['olbia', 'tiras', 'istria', 'chersonesos'], correct: 1 },
  { ...b, id: 'h10m1-map-13', topicId: T(12), difficulty: 'intermediate', source: { page: 38 }, mapId: SEA,
    prompt: 'Где находилась колония Истрия?',
    regions: ['istria', 'olbia', 'sinope', 'pantikapaion'], correct: 0 },
  { ...b, id: 'h10m1-map-14', topicId: T(12), difficulty: 'advanced', source: { page: 38 }, mapId: SEA,
    prompt: 'Где находится Левка (остров Змеиный)?',
    regions: ['apollonia', 'trapezus', 'leuke', 'tiras'], correct: 2 },
  { ...b, id: 'h10m1-map-15', topicId: T(7), difficulty: 'advanced', source: { page: 27 }, mapId: SEA,
    prompt: 'Какая из отмеченных греческих колоний — Херсонес?',
    regions: ['sinope', 'chersonesos', 'trapezus', 'apollonia'], correct: 1 },
]
