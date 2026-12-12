import type { CurriculumModule, Topic } from '@/types'

/**
 * History, grade 10 ("Istoria românilor și universală", Russian-medium lyceum).
 *
 * SOURCE: the structure of the approved textbook ctice id 653 (2024, Russian edition):
 * 10 sections (РАЗДЕЛ I–X), each closed by "Самооценивание", plus a final assessment.
 * Modules = sections, topics = the textbook's lessons, `metadata.page` = first page of the
 * lesson. Extracted from the PDF bookmarks and table of contents (pp. 6–7).
 *
 * NOT YET cross-checked against the Curriculum național text (unități de învățare,
 * competențe specifice). Until it is, these modules are "as in the textbook", which
 * follows the curriculum. The textbook is common to both tracks, so no `profiles` are set.
 * Source-analysis lessons (case studies, portraits) are kept: they carry exam-type tasks.
 */
const SRC = 'Учебник «Istoria românilor și universală», 10 кл., 2024, рус. (ctice id 653)'

type L = [ru: string, en: string, page: number]

const UNITS: { ru: string; en: string; lessons: L[] }[] = [
  {
    ru: 'Древние цивилизации',
    en: 'Ancient civilisations',
    lessons: [
      ['Индоевропеизация. Индоевропейские народы и языки', 'Indo-Europeanisation: Indo-European peoples and languages', 12],
      ['Формирование древних народов', 'The formation of ancient peoples', 15],
      ['Географическое пространство и развитие древних цивилизаций', 'Geography and the development of ancient civilisations', 18],
      ['Цивилизации Древнего Востока', 'Civilisations of the Ancient East', 19],
      ['Вавилонское царство во время правления царя Хаммурапи', 'Babylon under King Hammurabi', 23],
      ['Эллинистическая цивилизация', 'Hellenic civilisation', 24],
      ['Греческая колонизация', 'Greek colonisation', 27],
      ['Римская цивилизация', 'Roman civilisation', 30],
      ['Римская республика', 'The Roman Republic', 33],
      ['Культура Кукутень-Триполье', 'The Cucuteni–Trypillia culture', 34],
      ['Древние цивилизации румынского пространства и формирование фрако-гето-даков', 'Ancient civilisations of the Romanian space and the formation of the Thraco-Geto-Dacians', 35],
      ['Гето-даки и греческий мир', 'The Geto-Dacians and the Greek world', 38],
    ],
  },
  {
    ru: 'Формы политико-государственной организации Античности',
    en: 'Forms of political and state organisation in Antiquity',
    lessons: [
      ['Формы государственной организации в Древнем мире: от городов-государств до империй', 'Forms of state organisation in the ancient world: from city-states to empires', 44],
      ['Формы государственной организации в Древней Греции', 'Forms of state organisation in Ancient Greece', 47],
      ['Солон, Клисфен, Перикл и афинская демократия', 'Solon, Cleisthenes, Pericles and Athenian democracy', 50],
      ['Афины и Спарта – полисы с особенными политическими системами', 'Athens and Sparta: city-states with distinct political systems', 51],
      ['Империя Александра Македонского', 'The empire of Alexander the Great', 52],
      ['Эллинизм', 'Hellenism', 54],
      ['Формы политико-государственного устройства в Древнем Риме', 'Political and state organisation in Ancient Rome', 55],
      ['Великие империи и их влияние на античные цивилизации', 'Great empires and their influence on ancient civilisations', 58],
      ['Клеопатра VII – царица Египта', 'Cleopatra VII, Queen of Egypt', 59],
      ['Возникновение государства гето-даков. Дакия во времена Буребисты', 'The rise of the Geto-Dacian state: Dacia under Burebista', 60],
      ['Греческие и римские письменные источники о цивилизации фрако-гето-даков и их политических лидерах', 'Greek and Roman written sources on the Thraco-Geto-Dacians and their leaders', 63],
      ['Распад государства даков и восстановление единства во времена Децебала', 'The break-up of the Dacian state and its reunification under Decebalus', 65],
      ['Дакия и Римская империя: дако-римские войны', 'Dacia and the Roman Empire: the Dacian–Roman wars', 67],
      ['Памятники римской славы', 'Monuments of Roman glory', 69],
      ['Имперская политика романизации гето-даков', 'The imperial policy of Romanising the Geto-Dacians', 70],
    ],
  },
  {
    ru: 'Экономика и общество в Древнем мире',
    en: 'Economy and society in the ancient world',
    lessons: [
      ['Экономика античного мира. Формы собственности. Экономика гето-даков', 'The ancient economy, forms of property, the Geto-Dacian economy', 76],
      ['Социальная структура государств античного мира', 'Social structure of ancient states', 79],
      ['Восстание Спартака', 'The Spartacus revolt', 82],
      ['Социальная организация гето-даков', 'Geto-Dacian social organisation', 83],
      ['Образ жизни в эпоху Античности', 'Ways of life in Antiquity', 85],
      ['Семья в эпоху Античности', 'The family in Antiquity', 88],
      ['Образ жизни гето-даков', 'The Geto-Dacian way of life', 90],
      ['Фрако-гето-дакийская цивилизация – часть европейской цивилизации', 'Thraco-Geto-Dacian civilisation as part of European civilisation', 92],
    ],
  },
  {
    ru: 'Культура древних народов',
    en: 'Culture of ancient peoples',
    lessons: [
      ['Древняя культура – письменность, литература, мифология, философия, наука, искусство', 'Ancient culture: writing, literature, mythology, philosophy, science, art', 98],
      ['Древняя наука в современности', 'Ancient science today', 101],
      ['Соломон – один из «семи мудрецов» древности', 'Solomon, one of the "seven sages" of antiquity', 102],
      ['Великие религиозные системы Востока: египетская, месопотамская, индуизм, буддизм, даосизм, конфуцианство', 'Great religious systems of the East: Egyptian, Mesopotamian, Hinduism, Buddhism, Taoism, Confucianism', 103],
      ['Религиозная реформа Эхнатона IV', 'The religious reform of Akhenaten', 105],
      ['Культура и религия гето-даков', 'Geto-Dacian culture and religion', 106],
      ['Памятники древней и средневековой архитектуры в населённом пункте/районе/регионе. Пример: гето-дакийская крепость, Бутучень, Орхей', 'Ancient and medieval monuments in your region (example: Butuceni fortress, Orhei)', 108],
      ['Христианство – духовный фундамент европейской культуры. Крещение дако-римлян', 'Christianity as the spiritual foundation of European culture; the Christianisation of the Daco-Romans', 110],
    ],
  },
  {
    ru: 'Великое переселение народов и закат античного мира',
    en: 'The Migration Period and the end of the ancient world',
    lessons: [
      ['Кризис античного общества и формы его проявления', 'The crisis of ancient society and its forms', 116],
      ['Великое переселение народов и закат античного мира', 'The Migration Period and the decline of the ancient world', 118],
      ['Падение Западной Римской империи', 'The fall of the Western Roman Empire', 120],
      ['Константин Великий', 'Constantine the Great', 121],
      ['Вклад античной цивилизации в сокровищницу мировой цивилизации', 'The legacy of ancient civilisation to world civilisation', 122],
    ],
  },
  {
    ru: 'Формирование народов и средневековых государств',
    en: 'The formation of peoples and medieval states',
    lessons: [
      ['Генезис средневекового общества', 'The genesis of medieval society', 128],
      ['Этногенез румынского народа как часть континентальных процессов', 'The ethnogenesis of the Romanian people within continental processes', 131],
      ['Теории о румынском этногенезе', 'Theories of Romanian ethnogenesis', 133],
      ['Формирование и особенности средневековых государств в Европе (V–XI века)', 'The formation and features of medieval European states (5th–11th centuries)', 135],
      ['Феодальная раздробленность. Централизация средневековых государств', 'Feudal fragmentation and the centralisation of medieval states', 138],
      ['Карл Великий', 'Charlemagne', 141],
      ['Восточная Римская империя (IV–VII века)', 'The Eastern Roman Empire (4th–7th centuries)', 142],
      ['Абсолютистские монархии и их характеристики', 'Absolute monarchies and their features', 144],
      ['Крестьянская община у румын – фактор непрерывности и единства румынского народа', 'The Romanian village community: a factor of continuity and unity', 146],
      ['Румынские догосударственные образования в Трансильвании, к югу и востоку от Карпат. Образование Трансильвании. Формирование Цара Ромыняскэ', 'Romanian pre-state formations; the formation of Transylvania and Wallachia', 149],
      ['Образование Цара Молдовей', 'The formation of Moldavia', 152],
      ['Сходства и особенности процесса образования государств у румын', 'Similarities and differences in Romanian state formation', 155],
      ['Генезис государственности: между легендой и исторической правдой', 'The genesis of statehood: between legend and historical truth', 156],
    ],
  },
  {
    ru: 'Экономика, общество и политическая организация в Средние века',
    en: 'Economy, society and political organisation in the Middle Ages',
    lessons: [
      ['Экономическая жизнь в средневековом обществе. Возникновение и развитие средневековых городов', 'Economic life in medieval society; the rise of medieval towns', 162],
      ['Город Львов', 'The city of Lviv', 164],
      ['Экономика Румынских государств (конец XIV – середина XVII века)', 'The economy of the Romanian states (late 14th – mid-17th century)', 165],
      ['Социальная жизнь в Средние века. Феодальная иерархия', 'Social life in the Middle Ages; the feudal hierarchy', 167],
      ['Социальные структуры и отношения в Румынских государствах (конец XIV – середина XVII века)', 'Social structures in the Romanian states (late 14th – mid-17th century)', 169],
      ['Институты власти в средневековом западном государстве', 'Institutions of power in the medieval Western state', 171],
      ['Роль христианской церкви в Средние века и её отношения с политической властью', 'The Church in the Middle Ages and its relations with political power', 174],
      ['Внутренняя политическая организация Румынских государств в XIV – середине XVII века', 'Internal political organisation of the Romanian states (14th – mid-17th century)', 176],
      ['Войны и их характер в Средние века. Столетняя война', 'Medieval warfare; the Hundred Years\' War', 178],
      ['Арабская экспансия. Крестовые походы', 'Arab expansion; the Crusades', 180],
    ],
  },
  {
    ru: 'Эволюция средневековых румынских государств',
    en: 'The evolution of the medieval Romanian states',
    lessons: [
      ['Укрепление позиций Молдовы и Цара Ромыняскэ во время правлений Мирчи чел Бэтрын и Александру чел Бун', 'Moldavia and Wallachia strengthened under Mircea the Elder and Alexander the Good', 186],
      ['Румынские государства в антиосманской борьбе середины XV века', 'The Romanian states in the anti-Ottoman struggle of the mid-15th century', 188],
      ['Янку де Хунедоара и Влад Цепеш', 'John Hunyadi and Vlad the Impaler', 190],
      ['Эпоха Штефана чел Маре', 'The age of Stephen the Great', 191],
      ['Прошлые жизни княгинь и княжон. Елена Волошанка', 'Elena of Moldavia (Voloshanka)', 194],
      ['Политическое положение Цара Ромыняскэ и Молдовы в первой половине XVI века. Режим османского сюзеренитета и формы его проявления', 'Wallachia and Moldavia in the early 16th century; Ottoman suzerainty', 195],
      ['Антиосманская война под руководством Михая Витязул', 'The anti-Ottoman war of Michael the Brave', 198],
      ['Политическое объединение Румынских государств', 'The political union of the Romanian states', 200],
      ['Политическое положение Румынских государств в первые десятилетия XVII века', 'The Romanian states in the early 17th century', 202],
    ],
  },
  {
    ru: 'Культура и религия в Средние века',
    en: 'Culture and religion in the Middle Ages',
    lessons: [
      ['Культура и религия в Средние века: литература, искусство, образование, наука, философия', 'Medieval culture and religion: literature, art, education, science, philosophy', 208],
      ['Средневековые университеты', 'Medieval universities', 211],
      ['Румынская культура и духовность в Средние века', 'Romanian culture and spirituality in the Middle Ages', 212],
      ['Средневековые румынские памятники светской и церковной архитектуры', 'Medieval Romanian secular and church architecture', 214],
      ['Монастырь Кэприана', 'Căpriana Monastery', 216],
      ['Культурное единство румын в Средние века', 'The cultural unity of Romanians in the Middle Ages', 217],
      ['Проект по сохранению культурного наследия. Культурное наследие прошлого – вклад в развитие устойчивого общества будущего', 'Heritage project: the cultural legacy of the past as a contribution to a sustainable future', 218],
    ],
  },
  {
    ru: 'Европейская цивилизация в переходный период от Средневековья к Новому времени',
    en: 'European civilisation in the transition from the Middle Ages to the modern era',
    lessons: [
      ['Возникновение атмосферы и элементов Нового времени в Западной Европе', 'The emergence of the modern era in Western Europe', 224],
      ['Великие географические открытия', 'The Age of Discovery', 226],
      ['Возрождение и Гуманизм', 'The Renaissance and Humanism', 229],
      ['Молдавские просветители – духовные наставники румынского народа (Г. Уреке, М. Костин, И. Некулче, Н. Милеску-Спэтару, Д. Кантемир)', 'Moldavian scholars (G. Ureche, M. Costin, I. Neculce, N. Milescu-Spătaru, D. Cantemir)', 231],
      ['Реформация и Контрреформация', 'The Reformation and Counter-Reformation', 232],
      ['Тридцатилетняя война', 'The Thirty Years\' War', 234],
      ['Румынская цивилизация – неотъемлемая часть процессов европейской эволюции', 'Romanian civilisation as an integral part of European development', 237],
    ],
  },
]

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

export const history10Modules: CurriculumModule[] = UNITS.map((u, i) => ({
  id: `hist10-m${i + 1}`,
  subjectId: 'history',
  gradeLevel: 10,
  order: i + 1,
  title: { ru: u.ru, en: u.en },
  source: `${SRC}, раздел ${ROMAN[i]}`,
}))

export const history10Topics: Topic[] = UNITS.flatMap((u, i) =>
  u.lessons.map(([ru, en, page], k): Topic => ({
    id: `hist10-m${i + 1}-t${k + 1}`,
    subjectId: 'history',
    moduleId: `hist10-m${i + 1}`,
    title: { ru, en },
    skillArea: 'history-10',
    prerequisites: [],
    difficulty: 'basic',
    gradeLevel: 10,
    // Unknown until mapped against the BAC specification; "medium" avoids overstating.
    examRelevance: 'medium',
    metadata: { page, source: SRC },
  })),
)
