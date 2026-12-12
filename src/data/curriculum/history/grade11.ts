import type { CurriculumModule, Topic } from '@/types'

/**
 * History, grade 11 ("История румын и всеобщая", Russian-medium lyceum).
 *
 * SOURCE: the structure of the approved textbook ctice id 440 (Cartdidact, 2020, Russian edition;
 * N. Cikuș et al.), written to the 2019 curriculum (order no. 906 of 17.07.2019):
 * 8 chapters (Глава I–VIII), each closed by "Синтез и проверка знаний" (chapter III has none).
 * Modules = chapters, topics = the numbered lessons (§1–53), `metadata.page` = first printed page
 * of the lesson, taken from the table of contents (pp. 4–5) and checked against the page headers.
 * Printed page = PDF page − 1. Lesson 53 is the textbook's "model topic of the extended programme"
 * and is kept in chapter VIII. The textbook is common to both tracks, so no `profiles` are set.
 */
const SRC = 'Учебник «История румын и всеобщая», 11 кл., Cartdidact, 2020, рус. (ctice id 440)'

type L = [ru: string, en: string, page: number]

const UNITS: { ru: string; en: string; lessons: L[] }[] = [
  {
    ru: 'Экономика и общество (XVII – середина XIX в.)',
    en: 'Economy and society (17th – mid-19th century)',
    lessons: [
      ['Западноевропейская экономика в доиндустриальную эпоху. Меркантилизм', 'The Western European economy in the pre-industrial age; mercantilism', 6],
      ['Аграрная революция и её последствия', 'The agricultural revolution and its consequences', 10],
      ['Промышленная революция и её последствия', 'The industrial revolution and its consequences', 12],
      ['Экономическое развитие Румынских государств в XVII–XVIII вв.', 'Economic development of the Romanian states in the 17th–18th centuries', 16],
      ['Эволюция социальных отношений в Западной Европе', 'The evolution of social relations in Western Europe', 20],
      ['Демографические процессы. Урбанизация: столица и провинция', 'Demographic processes; urbanisation: capital and province', 24],
      ['Социальная эволюция Румынских государств в XVII–XVIII вв.', 'Social evolution of the Romanian states in the 17th–18th centuries', 28],
      ['Образ жизни и мышления в Западной Европе и Румынских государствах в XVII–XVIII вв.', 'Ways of life and thought in Western Europe and the Romanian states, 17th–18th centuries', 32],
    ],
  },
  {
    ru: 'Революции и политические структуры в Новое время',
    en: 'Revolutions and political structures in the modern age',
    lessons: [
      ['Англия. От абсолютной к парламентской монархии', 'England: from absolute to parliamentary monarchy', 36],
      ['Просвещение – революция идей', 'The Enlightenment: a revolution of ideas', 40],
      ['Война за независимость английских колоний. Образование США', 'The War of Independence of the English colonies; the formation of the USA', 44],
      ['Французская революция конца XVIII века', 'The French Revolution of the late 18th century', 48],
      ['Наполеоновская эпоха и её влияние на европейское общество', 'The Napoleonic era and its influence on European society', 54],
      ['Просвещённый абсолютизм', 'Enlightened absolutism', 60],
      ['Политическая эволюция Румынских государств в XVII–XVIII вв.', 'Political evolution of the Romanian states in the 17th–18th centuries', 64],
      ['Восстание 1821 г. под руководством Тудора Владимиреску', 'The 1821 uprising led by Tudor Vladimirescu', 68],
      ['Румынские княжества в 1822–1847 гг. Османский сюзеренитет и российский протекторат', 'The Romanian principalities in 1822–1847: Ottoman suzerainty and Russian protectorate', 72],
      ['Европа периода «Священного союза». Революционные движения 1815–1847 гг.', 'Europe of the Holy Alliance; revolutionary movements of 1815–1847', 76],
      ['«Весна народов». Революции 1848–1849 гг. в Европе', 'The Spring of Nations: the revolutions of 1848–1849 in Europe', 80],
      ['Революция 1848–1849 гг. в Румынских княжествах', 'The 1848–1849 revolution in the Romanian principalities', 84],
      ['Естественные права человека в актах революций Нового времени', 'Natural human rights in the acts of modern revolutions', 88],
    ],
  },
  {
    ru: 'Международные отношения (середина XVII – середина XIX вв.)',
    en: 'International relations (mid-17th – mid-19th century)',
    lessons: [
      ['Европейская дипломатия: от государственного интереса к европейскому равновесию', 'European diplomacy: from raison d’état to the European balance of power', 92],
      ['Румынские государства и «восточный вопрос»', 'The Romanian states and the Eastern Question', 96],
      ['1812 год в истории румын. Аннексия Бессарабии Российской империей', '1812 in Romanian history: the annexation of Bessarabia by the Russian Empire', 102],
    ],
  },
  {
    ru: 'Бессарабия под царским владычеством: от автономии к губернии',
    en: 'Bessarabia under tsarist rule: from autonomy to governorate',
    lessons: [
      ['Ликвидация автономии Бессарабии: этапы, события, последствия', 'The abolition of Bessarabia’s autonomy: stages, events, consequences', 106],
      ['Экономика Бессарабии (1812–1914 гг.)', 'The economy of Bessarabia (1812–1914)', 110],
      ['Социальная политика царизма и колонизация Бессарабии', 'Tsarist social policy and the colonisation of Bessarabia', 114],
      ['Реформы 60–70-х годов XIX в. в Бессарабии и их последствия', 'The reforms of the 1860s–1870s in Bessarabia and their consequences', 118],
    ],
  },
  {
    ru: 'Национальные и многонациональные государства во второй половине XIX века',
    en: 'National and multinational states in the second half of the 19th century',
    lessons: [
      ['Исторические условия формирования наций', 'Historical conditions of nation-building', 124],
      ['Социально-политические доктрины', 'Social and political doctrines', 128],
      ['Политические режимы в Европе', 'Political regimes in Europe', 132],
      ['Объединение Румынских Княжеств', 'The union of the Romanian Principalities', 136],
      ['Реформы Александра Иоанна Кузы и модернизация румынского общества', 'The reforms of Alexandru Ioan Cuza and the modernisation of Romanian society', 140],
      ['Установление конституционной монархии в Румынии. Конституция 1866 г.', 'The constitutional monarchy in Romania; the 1866 Constitution', 144],
      ['Объединение Италии', 'The unification of Italy', 146],
      ['Объединение Германии', 'The unification of Germany', 150],
      ['Российская и Австро-Венгерская империи во второй половине XIX – начале XX века', 'The Russian and Austro-Hungarian empires, late 19th – early 20th century', 154],
      ['Гражданская война в США. Период Реконструкции', 'The American Civil War and Reconstruction', 158],
      ['Эпоха Мэйдзи в Японии', 'The Meiji era in Japan', 162],
    ],
  },
  {
    ru: 'Экономика и общество (1850–1914)',
    en: 'Economy and society (1850–1914)',
    lessons: [
      ['Индустриальная цивилизация. Индустриализация и её последствия', 'Industrial civilisation: industrialisation and its consequences', 168],
      ['Становление монополистического капитализма', 'The rise of monopoly capitalism', 172],
      ['Экономическая модернизация Румынии (1859–1914 гг.)', 'The economic modernisation of Romania (1859–1914)', 174],
    ],
  },
  {
    ru: 'Международные отношения (середина XIX – начало XX вв.)',
    en: 'International relations (mid-19th – early 20th century)',
    lessons: [
      ['Европа от утверждения наций к соперничеству великих держав', 'Europe from the rise of nations to great-power rivalry', 178],
      ['Достижение независимости Румынии', 'Romania wins its independence', 182],
      ['Внешняя политика Румынии (1878–1914 гг.)', 'Romanian foreign policy (1878–1914)', 186],
      ['Эволюция колониальной системы в XIX – начале XX вв.', 'The evolution of the colonial system, 19th – early 20th century', 190],
    ],
  },
  {
    ru: 'Цивилизация и культура в Новое время',
    en: 'Civilisation and culture in the modern age',
    lessons: [
      ['Эволюция культуры в Новое время', 'The evolution of culture in the modern age', 196],
      ['Образование и критическое мышление', 'Education and critical thinking', 200],
      ['Художественные стили: барокко и классицизм', 'Artistic styles: Baroque and Classicism', 204],
      ['Эволюция румынской культуры в XVII–XVIII вв.', 'The evolution of Romanian culture in the 17th–18th centuries', 208],
      ['Румынская цивилизация и культура (XIX – начало XX вв.)', 'Romanian civilisation and culture (19th – early 20th century)', 212],
      ['Культура Бессарабии (1812–1918 гг.)', 'The culture of Bessarabia (1812–1918)', 216],
      ['Европа Нового времени – континент контрастов', 'Modern Europe: a continent of contrasts', 222],
    ],
  },
]

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

export const history11Modules: CurriculumModule[] = UNITS.map((u, i) => ({
  id: `hist11-m${i + 1}`,
  subjectId: 'history',
  gradeLevel: 11,
  order: i + 1,
  title: { ru: u.ru, en: u.en },
  source: `${SRC}, глава ${ROMAN[i]}`,
}))

export const history11Topics: Topic[] = UNITS.flatMap((u, i) =>
  u.lessons.map(([ru, en, page], k): Topic => ({
    id: `hist11-m${i + 1}-t${k + 1}`,
    subjectId: 'history',
    moduleId: `hist11-m${i + 1}`,
    title: { ru, en },
    skillArea: 'history-11',
    prerequisites: [],
    difficulty: 'basic',
    gradeLevel: 11,
    // Unknown until mapped against the BAC specification; "medium" avoids overstating.
    examRelevance: 'medium',
    metadata: { page, source: SRC },
  })),
)
