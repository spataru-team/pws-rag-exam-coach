import type { CurriculumModule, ExamRelevance, Topic } from '@/types'

/**
 * History, grade 12 ("История румын и всеобщая история", Russian-medium lyceum).
 *
 * SOURCE: the structure of the approved textbook ctice id 637 (Știința, 2024, Russian edition;
 * A. Dolghi, A. Felea, N. Enciu, A. Revenco-Bîrladeanu), written to the 2019 curriculum
 * (order no. 906 of 17.07.2019): 9 sections, each closed by "Оценивание".
 * Modules = sections, topics = the numbered lessons (1–60), `metadata.page` = first printed page,
 * from the table of contents (pp. 4–5), checked against the page headers. Printed = PDF − 1.
 * The "Дополнение к учебной программе" pages are not separate topics: they fall into the
 * preceding lesson's page span.
 *
 * BAC relevance comes from the textbook itself: «звездочкой (*) отмечены темы, которые не будут
 * оцениваться на выпускных экзаменах лицейского цикла, но являются обязательными для изучения»
 * (p. 5). Starred lessons → 'low', unstarred → 'high'. Lesson 45 carries "**", which the note
 * does not explain → 'medium'. The textbook is common to both tracks, so no `profiles` are set.
 */
const SRC = 'Учебник «История румын и всеобщая история», 12 кл., Știința, 2024, рус. (ctice id 637)'

/** [ru, en, first printed page, star mark from the table of contents] */
type L = [ru: string, en: string, page: number, mark: '' | '*' | '**']

const UNITS: { ru: string; en: string; lessons: L[] }[] = [
  {
    ru: 'Мир в начале XX века',
    en: 'The world at the start of the 20th century',
    lessons: [
      ['Введение в изучение истории румын и всеобщей истории (Новейшее время)', 'Introduction to contemporary Romanian and world history', 6, ''],
      ['Мир в начале Новейшего времени', 'The world at the dawn of the contemporary age', 9, '*'],
      ['Соперничество великих держав и угроза миру', 'Great-power rivalry and the threat to peace', 14, '*'],
      ['Первая мировая война – противостояние за передел мира', 'The First World War: a struggle to redivide the world', 18, '*'],
      ['Румыния в Первой мировой войне', 'Romania in the First World War', 23, ''],
      ['Последствия Первой мировой войны', 'Consequences of the First World War', 27, ''],
      ['Бессарабия в 1917–1918 годах', 'Bessarabia in 1917–1918', 31, ''],
      ['Великое объединение 1918 года', 'The Great Union of 1918', 34, ''],
    ],
  },
  {
    ru: 'Дипломатия и конфликт в межвоенный период',
    en: 'Diplomacy and conflict in the interwar period',
    lessons: [
      ['Версальско-Вашингтонская система и новый международный порядок', 'The Versailles–Washington system and the new international order', 42, ''],
      ['Лига Наций: между замыслом и реальностью', 'The League of Nations: between design and reality', 46, '*'],
      ['Румыния и Версальская система', 'Romania and the Versailles system', 50, '*'],
      ['Межвоенная договорная система. Политика умиротворения великих держав', 'The interwar treaty system; the great powers’ appeasement policy', 55, '*'],
      ['Внешняя политика Румынии в межвоенный период. Николае Титулеску – дипломат мира', 'Romanian interwar foreign policy; Nicolae Titulescu, diplomat of peace', 59, ''],
      ['Румыно-советские отношения в межвоенный период', 'Romanian–Soviet relations in the interwar period', 64, ''],
      ['Пакт Молотова–Риббентропа и его влияние на судьбы народов Европы', 'The Molotov–Ribbentrop Pact and its impact on the peoples of Europe', 67, ''],
    ],
  },
  {
    ru: 'Политика, экономика и общество в межвоенный период',
    en: 'Politics, economy and society in the interwar period',
    lessons: [
      ['Общие и специфические черты политических режимов межвоенного периода', 'Common and specific features of interwar political regimes', 73, ''],
      ['Румыния от демократии к авторитаризму', 'Romania from democracy to authoritarianism', 79, '*'],
      ['Создание МАССР: политические меры и последствия', 'The creation of the Moldavian ASSR: political measures and consequences', 84, ''],
      ['Различия и сходства экономического развития стран мира между 1918 и 1939 годами', 'Differences and similarities in world economic development, 1918–1939', 89, '*'],
      ['Великая депрессия. «New Deal» – модель преодоления экономического кризиса', 'The Great Depression; the New Deal as a way out of crisis', 93, ''],
      ['Политика консолидации румынского национального государства. Новая структура экономического развития Румынии в межвоенный период', 'Consolidating the Romanian nation state; Romania’s interwar economic structure', 98, '*'],
      ['Бессарабия в составе Великой Румынии', 'Bessarabia within Greater Romania', 103, '*'],
    ],
  },
  {
    ru: 'Вторая мировая война – последствия для современности',
    en: 'The Second World War and its consequences for today',
    lessons: [
      ['Вторая мировая война. Стратегии и военные действия во время войны (1939–1945)', 'The Second World War: strategies and military operations (1939–1945)', 111, '*'],
      ['1940 год в истории румын. Образование МССР и установление коммунистического режима', '1940 in Romanian history: the creation of the Moldavian SSR and the communist regime', 117, ''],
      ['Участие Румынии во Второй мировой войне: причины, события и последствия', 'Romania in the Second World War: causes, events and consequences', 123, ''],
      ['Бессарабия и Транснистрия во время Второй мировой войны', 'Bessarabia and Transnistria during the Second World War', 127, ''],
      ['Дипломатия и коалиции во время Второй мировой войны', 'Diplomacy and coalitions during the Second World War', 132, '*'],
      ['Преступления против человечества: ГУЛАГ, Холокост, Катынь', 'Crimes against humanity: the Gulag, the Holocaust, Katyn', 138, ''],
      ['Последствия Второй мировой войны', 'Consequences of the Second World War', 145, ''],
    ],
  },
  {
    ru: 'Политика, экономика и общество в послевоенный период',
    en: 'Politics, economy and society after the war',
    lessons: [
      ['Демократические государства в послевоенный период', 'Democratic states after the war', 151, '*'],
      ['Феномен экономического чуда: Германия и Япония', 'The economic miracle: Germany and Japan', 157, '*'],
      ['Тоталитарные и авторитарные режимы в послевоенный период', 'Totalitarian and authoritarian regimes after the war', 161, '*'],
      ['СССР в послевоенный период', 'The USSR after the war', 168, ''],
      ['Установление коммунистических режимов в Центральной и Восточной Европе', 'The establishment of communist regimes in Central and Eastern Europe', 173, '*'],
      ['Восстановление коммунистического режима в МССР. Насильственная коллективизация, голод и депортации', 'The communist regime restored in the Moldavian SSR: forced collectivisation, famine and deportations', 178, ''],
      ['Политика «Центра» в МССР: экономика, общество и образ жизни', 'Moscow’s policy in the Moldavian SSR: economy, society and way of life', 183, '*'],
      ['Политика советского руководства МССР в области культуры и науки', 'Soviet policy in the Moldavian SSR in culture and science', 188, '*'],
      ['Формирование биполярного мира. Холодная война', 'The bipolar world; the Cold War', 192, ''],
      ['Международные организации и их роль в мире', 'International organisations and their role in the world', 197, '*'],
      ['Европейская экономическая интеграция. Создание и эволюция Европейского союза', 'European economic integration; the creation and evolution of the European Union', 202, '*'],
      ['Очаги войны во второй половине XX – начале XXI веков', 'Hotbeds of war, late 20th – early 21st century', 206, '*'],
    ],
  },
  {
    ru: 'Движения за социально-политическую эмансипацию в XX веке',
    en: 'Movements for social and political emancipation in the 20th century',
    lessons: [
      ['Антикоммунистические движения в послевоенной Европе', 'Anti-communist movements in post-war Europe', 215, ''],
      ['Антикоммунистическое сопротивление в МССР', 'Anti-communist resistance in the Moldavian SSR', 219, '*'],
      ['Эмансипация в Азии и Африке. Проблемы деколонизированных стран', 'Emancipation in Asia and Africa; problems of decolonised countries', 222, '*'],
      ['Падение коммунистических режимов в Европе', 'The fall of communist regimes in Europe', 226, '**'],
      ['Провозглашение суверенитета и независимости Республики Молдова. Государственные символы', 'The proclamation of sovereignty and independence of the Republic of Moldova; state symbols', 231, ''],
    ],
  },
  {
    ru: 'Республика Молдова на современном этапе',
    en: 'The Republic of Moldova today',
    lessons: [
      ['Демократизация политической жизни. Конституция Республики Молдова', 'The democratisation of political life; the Constitution of the Republic of Moldova', 236, '*'],
      ['Социально-экономическая жизнь в Республике Молдова', 'Social and economic life in the Republic of Moldova', 240, '*'],
      ['Война за сохранение независимости и территориальной целостности Республики Молдова', 'The war to preserve the independence and territorial integrity of the Republic of Moldova', 244, ''],
      ['Этнические меньшинства в Республике Молдова', 'Ethnic minorities in the Republic of Moldova', 248, '*'],
      ['Автономное территориальное образование с особым статусом Гагаузия (Гагауз Ери)', 'The autonomous territorial unit of Gagauzia (Gagauz Yeri)', 252, '*'],
      ['Внешняя политика Республики Молдова. Перспективы европейской интеграции', 'The foreign policy of the Republic of Moldova; prospects of European integration', 255, '*'],
    ],
  },
  {
    ru: 'Культура и цивилизация в XX – начале XXI веков',
    en: 'Culture and civilisation in the 20th – early 21st century',
    lessons: [
      ['Научно-технические достижения новейшего времени', 'Scientific and technological achievements of the contemporary age', 263, '*'],
      ['Вклад румынского народа в развитие мирового наследия', 'The Romanian contribution to world heritage', 267, '*'],
      ['Культура и наука в Республике Молдова', 'Culture and science in the Republic of Moldova', 271, ''],
      ['Влияние технологий на повседневную жизнь и окружающую среду', 'The impact of technology on everyday life and the environment', 276, ''],
    ],
  },
  {
    ru: 'Глобальные проблемы XX – начала XXI веков',
    en: 'Global problems of the 20th – early 21st century',
    lessons: [
      ['Глобальные проблемы: риски для человечества', 'Global problems: risks for humanity', 283, '*'],
      ['Последствия глобальных проблем и пути выживания человечества', 'Consequences of global problems and the ways for humanity to survive', 287, ''],
      ['Миграция в современном мире', 'Migration in the modern world', 290, '*'],
      ['Современные добродетели и ценности. Эффективные системы образования', 'Modern virtues and values; effective education systems', 293, '*'],
    ],
  },
]

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']

const RELEVANCE: Record<L[3], ExamRelevance> = { '': 'high', '*': 'low', '**': 'medium' }

export const history12Modules: CurriculumModule[] = UNITS.map((u, i) => ({
  id: `hist12-m${i + 1}`,
  subjectId: 'history',
  gradeLevel: 12,
  order: i + 1,
  title: { ru: u.ru, en: u.en },
  source: `${SRC}, раздел ${ROMAN[i]}`,
}))

export const history12Topics: Topic[] = UNITS.flatMap((u, i) =>
  u.lessons.map(([ru, en, page, mark], k): Topic => ({
    id: `hist12-m${i + 1}-t${k + 1}`,
    subjectId: 'history',
    moduleId: `hist12-m${i + 1}`,
    title: { ru, en },
    skillArea: 'history-12',
    prerequisites: [],
    difficulty: 'basic',
    gradeLevel: 12,
    examRelevance: RELEVANCE[mark],
    metadata: { page, source: SRC, ...(mark ? { tocMark: mark } : {}) },
  })),
)
