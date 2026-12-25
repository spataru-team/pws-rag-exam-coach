import type { QuickItem } from '@/types'

/**
 * Romanian (alolingvi) grade 10, unit 1 "Mediul personal" — quick items.
 * Written from the textbook ctice 711 (Știința, 2026); `source.page` = printed page.
 * Grammar items follow the textbook's own tables (adjective forms p. 15, formation and
 * comparison p. 20–21, personal / polite / emphatic pronouns p. 35–37, pronoun spelling
 * p. 47). Spelling items use strictDiacritics, so a missing hyphen or diacritic is an error.
 */
const b = { subjectId: 'romanian', status: 'approved', lang: 'ro' } as const
const T = (n: number) => `ro10-m1-t${n}`

export const romanian10M1Items: QuickItem[] = [
  // t1 Autoportret (p. 12–15)
  { ...b, id: 'r10m1-t1-1', topicId: T(1), difficulty: 'basic', type: 'mcq', source: { page: 15 },
    prompt: 'Câte forme are adjectivul „greu” (greu, grea, grei, grele)?',
    options: ['o formă', 'două forme', 'trei forme', 'patru forme'], correct: 3 },
  { ...b, id: 'r10m1-t1-2', topicId: T(1), difficulty: 'intermediate', type: 'match', source: { page: 15 },
    prompt: 'Stabilește câte forme are fiecare adjectiv.',
    left: ['deștept', 'mic', 'cuminte', 'cumsecade'],
    right: ['patru forme', 'trei forme', 'două forme', 'o formă'],
    pairs: [0, 1, 2, 3] },
  { ...b, id: 'r10m1-t1-3', topicId: T(1), difficulty: 'intermediate', type: 'cloze', source: { page: 15 }, strictDiacritics: true,
    prompt: 'Scrie forma corectă a adjectivului.',
    text: 'umed (fem. sg.) – ___; bătrân (masc. pl.) – ___; tânăr (fem. pl.) – ___',
    blanks: [{ accepted: ['umedă'] }, { accepted: ['bătrâni'] }, { accepted: ['tinere'] }] },
  { ...b, id: 'r10m1-t1-4', topicId: T(1), difficulty: 'basic', type: 'mcq', source: { page: 13 },
    prompt: 'În ce localitate s-a născut Lucian Blaga?',
    options: ['Lancrăm', 'Botoșani', 'Bădragii Noi', 'Sebeș'], correct: 0 },
  { ...b, id: 'r10m1-t1-5', topicId: T(1), difficulty: 'intermediate', type: 'mcq', source: { page: 13 },
    prompt: 'Cu ce volum a debutat Lucian Blaga în 1919?',
    options: ['„Poemele luminii”', '„Pașii profetului”', '„Laudă somnului”', '„Zamolxe”'], correct: 0 },

  // t2 Oamenii de lângă noi (p. 16–27)
  { ...b, id: 'r10m1-t2-1', topicId: T(2), difficulty: 'basic', type: 'match', source: { page: 20 },
    prompt: 'Cum este format fiecare adjectiv?',
    left: ['străbun', 'codaș', 'încătușat', 'alb-negru'],
    right: ['cu prefix', 'cu sufix', 'cu prefix și sufix', 'prin compunere'],
    pairs: [0, 1, 2, 3] },
  { ...b, id: 'r10m1-t2-2', topicId: T(2), difficulty: 'basic', type: 'match', source: { page: 21 },
    prompt: 'Stabilește gradul de comparație.',
    left: ['mai bun', 'la fel de bun', 'cel mai bun', 'foarte bun'],
    right: ['comparativ de superioritate', 'comparativ de egalitate', 'superlativ relativ', 'superlativ absolut'],
    pairs: [0, 1, 2, 3] },
  { ...b, id: 'r10m1-t2-3', topicId: T(2), difficulty: 'intermediate', type: 'mcq', source: { page: 21 },
    prompt: 'Care este forma de genitiv singular a îmbinării „fiica bună”?',
    options: ['fiicei bune', 'fiicii bune', 'fiicei bună', 'fiica bunei'], correct: 0 },
  { ...b, id: 'r10m1-t2-4', topicId: T(2), difficulty: 'intermediate', type: 'multi', source: { page: 21 },
    prompt: 'Care adjective sunt formate cu prefixe negative? Alege toate variantele corecte.',
    options: ['ireal', 'nepoliticos', 'anormal', 'ultramodern', 'bunicel'], correct: [0, 1, 2] },
  { ...b, id: 'r10m1-t2-5', topicId: T(2), difficulty: 'advanced', type: 'cloze', source: { page: 23 }, strictDiacritics: true,
    prompt: 'Formează adjective de la numele scriitorilor (după modelul: Blaga – blagiană).',
    text: 'Eminescu – ___; Creangă – ___; Sadoveanu – ___',
    blanks: [{ accepted: ['eminesciană'] }, { accepted: ['crengiană'] }, { accepted: ['sadoveniană'] }] },

  // t3 Generații și interese (p. 28–38)
  { ...b, id: 'r10m1-t3-1', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 35 },
    prompt: 'Care este forma accentuată de dativ a pronumelui „eu”?',
    options: ['mie', 'mine', 'îmi', 'mă'], correct: 0 },
  { ...b, id: 'r10m1-t3-2', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 36 },
    prompt: 'Completează: „Ei ... acuză (pe mine).”',
    options: ['mă', 'îmi', 'mie', 'mine'], correct: 0 },
  { ...b, id: 'r10m1-t3-3', topicId: T(3), difficulty: 'intermediate', type: 'mcq', source: { page: 36 },
    prompt: 'Care este forma de dativ singular a pronumelui de politețe „dumneata”?',
    options: ['dumitale', 'dumneavoastră', 'dumnealui', 'dumneata'], correct: 0 },
  { ...b, id: 'r10m1-t3-4', topicId: T(3), difficulty: 'intermediate', type: 'match', source: { page: 37 },
    prompt: 'Asociază persoana cu forma adjectivului pronominal de întărire (masculin).',
    left: ['eu (sg.)', 'tu (sg.)', 'el (sg.)', 'ei (pl.)'],
    right: ['însumi', 'însuți', 'însuși', 'înșiși'],
    pairs: [0, 1, 2, 3] },
  { ...b, id: 'r10m1-t3-5', topicId: T(3), difficulty: 'advanced', type: 'cloze', source: { page: 37 }, strictDiacritics: true,
    prompt: 'Completează cu adjectivul pronominal de întărire.',
    text: 'Ea ___ se simțea vibrând. Noi ___ eram uimiți de mama.',
    blanks: [{ accepted: ['însăși'] }, { accepted: ['înșine'] }] },
  { ...b, id: 'r10m1-t3-6', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 37 },
    prompt: 'În ce an a fost publicată prima ediție a cărții „Hronicul și cântecul vârstelor”?',
    options: ['1965', '1946', '1919', '1895'], correct: 0 },

  // t4 Dragostea, sentiment complex (p. 39–58)
  { ...b, id: 'r10m1-t4-1', topicId: T(4), difficulty: 'basic', type: 'mcq', source: { page: 47 },
    prompt: 'Care formă este scrisă corect?',
    options: ['nu-l scriu', 'nu l scriu', 'nul scriu', 'nu-l-scriu'], correct: 0 },
  { ...b, id: 'r10m1-t4-2', topicId: T(4), difficulty: 'intermediate', type: 'short', source: { page: 47 }, strictDiacritics: true,
    prompt: 'Înlocuiește complementul cu un pronume: „Am venerat poeții.”',
    accepted: ['I-am venerat', 'I-am venerat.'] },
  { ...b, id: 'r10m1-t4-3', topicId: T(4), difficulty: 'intermediate', type: 'short', source: { page: 47 }, strictDiacritics: true,
    prompt: 'Înlocuiește complementul cu un pronume: „Nu expedia scrisorile!”',
    accepted: ['Nu le expedia', 'Nu le expedia!'] },
  { ...b, id: 'r10m1-t4-4', topicId: T(4), difficulty: 'basic', type: 'match', source: { page: 41 },
    prompt: 'Cine este autorul poeziei?',
    left: ['„Tu ești stăpâna lumii”', '„De ce nu-mi vii”'],
    right: ['Vasile Romanciuc', 'Mihai Eminescu', 'Lucian Blaga', 'Ion Creangă'],
    pairs: [0, 1] },
  { ...b, id: 'r10m1-t4-5', topicId: T(4), difficulty: 'intermediate', type: 'mcq', source: { page: 43 },
    prompt: 'Cine i-a schimbat poetului numele din Eminovici în Eminescu?',
    options: ['Iosif Vulcan, redactorul revistei „Familia”', 'Titu Maiorescu', 'Ion Creangă', 'Constantin Noica'], correct: 0 },
  { ...b, id: 'r10m1-t4-6', topicId: T(4), difficulty: 'basic', type: 'mcq', source: { page: 50 },
    prompt: 'Unde se indică data și locul într-o scrisoare?',
    options: ['În colțul din dreapta al paginii', 'La mijlocul rândului', 'După semnătură', 'În partea stângă, jos'], correct: 0 },
]
