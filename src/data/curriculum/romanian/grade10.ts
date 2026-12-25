import type { CurriculumModule, Topic } from '@/types'

/**
 * Romanian language & literature for Russian-medium schools ("alolingvi"), grade 10.
 *
 * SOURCE: the table of contents (pp. 4–6) of the approved textbook ctice id 711:
 * S. Stanțieru, A. Codreanu, V. Popa, E. Lacusta, "Limba și literatura română, clasa a X-a.
 * Manual pentru instituțiile de învățământ cu predare în limbile minorităților naționale",
 * Știința, 2026. Modules = "Unitatea de conținut 1–4", topics = "Tema 1–4" of each unit.
 * `metadata.page` is the PRINTED page number (the PDF page is printed + 1).
 * `metadata.texts` / `metadata.language` list the readings and the grammar of each topic,
 * as printed in the contents; they drive item writing for the topic.
 *
 * Every unit ends with "Recapitulare" and "Evaluare sumativă"; units 1–4 also contain an
 * "Evaluare formativă" after Tema 2. The book opens with a grade-9 review (p. 6) and an
 * "Evaluare inițială" (p. 10). Those are assessment points, not topics, so they are not
 * listed here. NOT YET cross-checked against the Curriculum național text. The textbook is
 * the same for both tracks, so no `profiles` are set.
 */
const SRC = 'Manual «Limba și literatura română», cl. X, alolingvi, Știința 2026 (ctice id 711)'

interface T {
  ro: string
  ru: string
  en: string
  page: number
  texts: string[]
  language: string[]
}

const UNITS: { ro: string; ru: string; en: string; page: number; summative: number; topics: T[] }[] = [
  {
    ro: 'Mediul personal', ru: 'Личная среда', en: 'Personal life', page: 11, summative: 59,
    topics: [
      { ro: 'Autoportret', ru: 'Автопортрет', en: 'Self-portrait', page: 12,
        texts: ['Lucian Blaga, „Autoportret”'],
        language: ['Adjectivul. Formele adjectivului'] },
      { ro: 'Oamenii de lângă noi', ru: 'Люди рядом с нами', en: 'The people around us', page: 16,
        texts: ['Lucian Blaga, „Hronicul și cântecul vârstelor”'],
        language: ['Formarea adjectivelor', 'Declinarea adjectivelor', 'Utilizarea adjectivelor în propoziție'] },
      { ro: 'Generații și interese', ru: 'Поколения и интересы', en: 'Generations and interests', page: 28,
        texts: ['Elena Bonchiș, „Generația Alpha. O mare provocare pentru părinți și cadre didactice”', 'Lucian Blaga, „Hronicul și cântecul vârstelor” (continuare)'],
        language: ['Pronumele personale', 'Pronumele personal de politețe', 'Formele accentuate și neaccentuate în Dativ și Acuzativ', 'Pronumele și adjectivul pronominal de întărire'] },
      { ro: 'Dragostea, sentiment complex', ru: 'Любовь — сложное чувство', en: 'Love, a complex feeling', page: 39,
        texts: ['Vasile Romanciuc, „Tu ești stăpâna lumii”', 'Mihai Eminescu, „De ce nu-mi vii”', 'Nicolae Rusu, romanul „Lia” (atelier de lectură)'],
        language: ['Ortografia pronumelor personale'] },
    ],
  },
  {
    ro: 'Mediul educațional', ru: 'Образовательная среда', en: 'Education', page: 61, summative: 125,
    topics: [
      { ro: 'Lectura între necesitate și plăcere', ru: 'Чтение: необходимость и удовольствие', en: 'Reading: need and pleasure', page: 62,
        texts: ['Nicolae Dabija, „Biblioteca”', 'George Călinescu, „Tot mai înveți, maică?”'],
        language: ['Modul indicativ, timpul prezent', 'Verbe cu terminații specifice', 'Perfectul compus și imperfectul'] },
      { ro: 'Biblioteci valoroase din lume', ru: 'Ценные библиотеки мира', en: 'Great libraries of the world', page: 77,
        texts: ['Valer Simion Cosma, „Biblioteca poate fi una dintre cele mai bune lumi posibile”', 'Ana Maria Sandu, „Cărțile au tot timpul din lume”', 'Ion Stoica, „Biblioteca personală”'],
        language: ['Verbe reflexive'] },
      { ro: 'Motivația și succesul școlar', ru: 'Мотивация и успех в учёбе', en: 'Motivation and success at school', page: 88,
        texts: ['Mircea Sântimbreanu, „Principala temă: lecția”', 'Marin Sorescu, „La lecție”', 'Ion Luca Caragiale, „Bacalaureat”', 'Aureliu Busuioc, romanul „Singur în fața dragostei” (atelier de lectură)'],
        language: ['Modurile nepersonale: participiul și supinul'] },
      { ro: 'Cultura sănătății', ru: 'Культура здоровья', en: 'A culture of health', page: 110,
        texts: ['Ștefan Teișanu, „Cultura ca sănătate”'],
        language: ['Interjecția. Tipuri de interjecții', 'Locuțiuni interjecționale'] },
    ],
  },
  {
    ro: 'Mediul social', ru: 'Социальная среда', en: 'Society', page: 127, summative: 190,
    topics: [
      { ro: 'Comunicarea reală și virtuală', ru: 'Реальное и виртуальное общение', en: 'Real and virtual communication', page: 128,
        texts: ['Elena Ungureanu, „Virtual și virtualitate”', 'Laura Grünberg, „«Like-ologie» dilematică”'],
        language: ['Organizarea structurală a enunțului', 'Propoziția dezvoltată. Fraza', 'Conjuncțiile coordonatoare și subordonatoare'] },
      { ro: 'Mesaje scrise. Textul publicitar', ru: 'Письменные сообщения. Рекламный текст', en: 'Written messages: advertising texts', page: 138,
        texts: ['Textul publicitar'],
        language: ['Coeziunea sintactică și semantică', 'Scopul comunicativ', 'Semnele de punctuație'] },
      { ro: 'Voluntariatul schimbă vieți', ru: 'Волонтёрство меняет жизни', en: 'Volunteering changes lives', page: 155,
        texts: ['Legea cu privire la activitatea de voluntariat'],
        language: ['Articularea cuvintelor conform normelor limbii literare', 'Modelarea intonației conform contextului'] },
      { ro: 'Comunicarea în situații de conflict', ru: 'Общение в конфликтных ситуациях', en: 'Communication in conflict', page: 164,
        texts: ['Roxana Melnicu, „Cum ajungem la conflicte, cum ieșim din ele?”', 'Ioan Slavici, „Moara cu noroc”', 'Spiridon Vangheli, „Copii în cătușele Siberiei” (atelier de lectură)'],
        language: ['Cuvintele monosemantice și polisemantice'] },
    ],
  },
  {
    ro: 'Mediul cultural', ru: 'Культурная среда', en: 'Culture', page: 191, summative: 256,
    topics: [
      { ro: 'Patrie și patriotism', ru: 'Родина и патриотизм', en: 'Homeland and patriotism', page: 192,
        texts: ['Vasile Alecsandri, „Dan, căpitan de plai”', 'George Coșbuc, „Trei, Doamne, și toți trei!”'],
        language: ['Substantivele simple și compuse. Formarea substantivelor', 'Articularea substantivelor', 'Articolul posesiv-genitival. Articolul demonstrativ'] },
      { ro: 'Locuri memorabile', ru: 'Памятные места', en: 'Memorable places', page: 212,
        texts: ['Anatolie David, „Suta de Movile”', '„Monastirea Argeșului” (atelier intercultural)'],
        language: ['Prepoziția. Tipuri de prepoziții', 'Prepoziția „de”: contexte de realizare', 'Locuțiuni prepoziționale'] },
      { ro: 'Parcuri și monumente', ru: 'Парки и памятники', en: 'Parks and monuments', page: 223,
        texts: ['Iurie Colesnic, „Porțile Sfinte”'],
        language: ['Adverbul. Tipuri de adverbe', 'Locuțiunea adverbială', 'Gradele de comparație ale adverbului'] },
      { ro: 'Nume care au creat valori', ru: 'Имена, создавшие ценности', en: 'People who created values', page: 234,
        texts: ['Eugen Doga, „Alt fel de CV”', 'Luminița Dumbrăveanu, „Interviu cu Eugen Doga”', 'Viorel Cozma, „Maria Cebotari, de la vedetă la legendă”', '„Mihai Volontir prin el însuși” (interviuri)'],
        language: ['Numeralul multiplicativ: valori și formare', 'Afișul (atelier de scriere)'] },
    ],
  },
]

export const romanian10Modules: CurriculumModule[] = UNITS.map((u, i) => ({
  id: `ro10-m${i + 1}`,
  subjectId: 'romanian',
  gradeLevel: 10,
  order: i + 1,
  title: { ro: u.ro, ru: u.ru, en: u.en },
  source: `${SRC}, Unitatea de conținut ${i + 1}, p. ${u.page}; evaluare sumativă p. ${u.summative}`,
}))

export const romanian10Topics: Topic[] = UNITS.flatMap((u, i) =>
  u.topics.map((tp, k): Topic => ({
    id: `ro10-m${i + 1}-t${k + 1}`,
    subjectId: 'romanian',
    moduleId: `ro10-m${i + 1}`,
    title: { ro: tp.ro, ru: tp.ru, en: tp.en },
    skillArea: 'ro-10',
    prerequisites: [],
    difficulty: 'basic',
    gradeLevel: 10,
    // Unknown until mapped against the BAC specification; "medium" avoids overstating.
    examRelevance: 'medium',
    metadata: { page: tp.page, source: SRC, texts: tp.texts, language: tp.language },
  })),
)
