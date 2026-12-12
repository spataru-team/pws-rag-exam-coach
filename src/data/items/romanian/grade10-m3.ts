import type { QuickItem } from '@/types'

/**
 * Romanian (alolingvi) grade 10, unit 3 "Mediul social" — quick items.
 * Written from the textbook ctice 711 (Știința, 2026); `source.page` = printed page.
 * Grammar follows the textbook's tables: conjunctions p. 134–135, cohesion p. 144,
 * punctuation p. 146–147, intonation p. 163, monosemantic / polysemantic words p. 178–179.
 */
const b = { subjectId: 'romanian', status: 'approved', lang: 'ro' } as const
const T = (n: number) => `ro10-m3-t${n}`

export const romanian10M3Items: QuickItem[] = [
  // t1 Comunicarea reală și virtuală (p. 128–137)
  { ...b, id: 'r10m3-t1-1', topicId: T(1), difficulty: 'basic', type: 'mcq', source: { page: 135 },
    prompt: 'Ce fel de conjuncții leagă părți de propoziție sau propoziții de același fel?',
    options: ['coordonatoare', 'subordonatoare', 'locuțiuni prepoziționale', 'interjecții'], correct: 0 },
  { ...b, id: 'r10m3-t1-2', topicId: T(1), difficulty: 'intermediate', type: 'match', source: { page: 135 },
    prompt: 'Stabilește tipul conjuncției coordonatoare.',
    left: ['dar', 'și', 'sau', 'deci'],
    right: ['adversativă', 'copulativă', 'disjunctivă', 'concluzivă'],
    pairs: [0, 1, 2, 3] },
  { ...b, id: 'r10m3-t1-3', topicId: T(1), difficulty: 'intermediate', type: 'match', source: { page: 135 },
    prompt: 'Ce raport exprimă conjuncția subordonatoare?',
    left: ['deoarece', 'deși', 'până', 'încât'],
    right: ['de cauză', 'de concesie', 'de timp', 'de consecință'],
    pairs: [0, 1, 2, 3] },
  { ...b, id: 'r10m3-t1-4', topicId: T(1), difficulty: 'advanced', type: 'mcq', source: { page: 135 },
    prompt: 'Care enunț este scris corect conform regulii despre virgulă?',
    options: ['Discutăm despre filme și cărți.', 'Discutăm despre filme, și cărți.', 'Ne înțelegem bine însă uneori avem opinii diferite.', 'Ea vorbește calm iar el ascultă.'], correct: 0 },
  { ...b, id: 'r10m3-t1-5', topicId: T(1), difficulty: 'basic', type: 'mcq', source: { page: 130 },
    prompt: 'Ce înseamnă „virtual” în textul „Virtual și virtualitate”?',
    options: ['posibil, ceva ce ar putea fi, dar nu este', 'real, concret', 'foarte rapid', 'digital și gratuit'], correct: 0 },
  { ...b, id: 'r10m3-t1-6', topicId: T(1), difficulty: 'intermediate', type: 'mcq', source: { page: 132 },
    prompt: 'Ce înseamnă verbul „a scrola”?',
    options: ['a rula un conținut pe un ecran cu degetul sau mouse-ul', 'a eticheta', 'a schimba des canalele TV', 'a șterge o postare'], correct: 0 },

  // t2 Mesaje scrise. Textul publicitar (p. 138–154)
  { ...b, id: 'r10m3-t2-1', topicId: T(2), difficulty: 'basic', type: 'mcq', source: { page: 139 },
    prompt: 'Cum se numește esența unui mesaj publicitar, exprimată în câteva cuvinte sau o propoziție concisă?',
    options: ['slogan', 'logo', 'afiș', 'brand'], correct: 0 },
  { ...b, id: 'r10m3-t2-2', topicId: T(2), difficulty: 'intermediate', type: 'multi', source: { page: 139 },
    prompt: 'Ce criterii trebuie să îndeplinească un slogan bun? Alege toate variantele corecte.',
    options: ['memorabilitate', 'concizie', 'claritate', 'lungime mare', 'cuvinte rare și lungi'], correct: [0, 1, 2] },
  { ...b, id: 'r10m3-t2-3', topicId: T(2), difficulty: 'intermediate', type: 'mcq', source: { page: 147 },
    prompt: 'Unde NU se pune virgula?',
    options: ['între subiect și predicat', 'între termenii unei enumerări', 'pentru a izola o adresare', 'pentru a izola construcțiile incidente'], correct: 0 },
  { ...b, id: 'r10m3-t2-4', topicId: T(2), difficulty: 'intermediate', type: 'mcq', source: { page: 144 },
    prompt: 'Cum se mai numește coeziunea semantică a unui text?',
    options: ['coerență', 'cuplu corelativ', 'paralelism sintactic', 'punctuație'], correct: 0 },
  { ...b, id: 'r10m3-t2-5', topicId: T(2), difficulty: 'advanced', type: 'multi', source: { page: 146 },
    prompt: 'În care enunțuri virgula este pusă corect? Alege toate variantele corecte.',
    options: ['Elevi, consumați în fiecare zi 5 fructe și legume!', 'Evident, textele publicitare sunt realizate cu inspirație.', 'Pe cât de atent ești, pe atât de apreciat vei ajunge.', 'Textul publicitar, este un mesaj scris.'], correct: [0, 1, 2] },

  // t3 Voluntariatul schimbă vieți (p. 155–163)
  { ...b, id: 'r10m3-t3-1', topicId: T(3), difficulty: 'basic', type: 'multi', source: { page: 157 },
    prompt: 'Care sunt domenii ale voluntariatului, conform temei? Alege toate variantele corecte.',
    options: ['educațional', 'ecologic', 'cultural-artistic', 'bancar', 'militar'], correct: [0, 1, 2] },
  { ...b, id: 'r10m3-t3-2', topicId: T(3), difficulty: 'intermediate', type: 'mcq', source: { page: 163 },
    prompt: 'În propozițiile interogative care cer răspunsul „da” sau „nu”, ce cuvânt se accentuează de regulă?',
    options: ['ultimul cuvânt', 'primul cuvânt', 'verbul', 'subiectul'], correct: 0 },
  { ...b, id: 'r10m3-t3-3', topicId: T(3), difficulty: 'intermediate', type: 'mcq', source: { page: 163 },
    prompt: 'În propozițiile enunțiative și exclamative, ce cuvânt se citește de regulă cu ton înalt?',
    options: ['primul cuvânt', 'ultimul cuvânt', 'cuvântul cel mai lung', 'niciun cuvânt'], correct: 0 },
  { ...b, id: 'r10m3-t3-4', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 157 },
    prompt: 'Cine este autorul aforismului „Fii tu schimbarea pe care vrei să o vezi în lume”?',
    options: ['Mahatma Gandhi', 'Oscar Wilde', 'Mohammed Ali', 'Sherry Anderson'], correct: 0 },
  { ...b, id: 'r10m3-t3-5', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 157 },
    prompt: 'Ce act normativ se citește în tema „Voluntariatul schimbă vieți”?',
    options: ['Legea cu privire la activitatea de voluntariat', 'Codul educației', 'Constituția', 'Codul muncii'], correct: 0 },

  // t4 Comunicarea în situații de conflict (p. 164–190)
  { ...b, id: 'r10m3-t4-1', topicId: T(4), difficulty: 'basic', type: 'mcq', source: { page: 178 },
    prompt: 'Cum se numesc cuvintele care au o singură semnificație în orice context?',
    options: ['monosemantice', 'polisemantice', 'omonime', 'antonime'], correct: 0 },
  { ...b, id: 'r10m3-t4-2', topicId: T(4), difficulty: 'intermediate', type: 'multi', source: { page: 178 },
    prompt: 'Care cuvinte sunt date în manual ca monosemantice? Alege toate variantele corecte.',
    options: ['retină', 'volt', 'hashtag', 'moară', 'cap'], correct: [0, 1, 2] },
  { ...b, id: 'r10m3-t4-3', topicId: T(4), difficulty: 'basic', type: 'mcq', source: { page: 170 },
    prompt: 'Cine este autorul nuvelei „Moara cu noroc”?',
    options: ['Ioan Slavici', 'Ion Luca Caragiale', 'Spiridon Vangheli', 'Mihai Eminescu'], correct: 0 },
  { ...b, id: 'r10m3-t4-4', topicId: T(4), difficulty: 'intermediate', type: 'match', source: { page: 176 },
    prompt: 'Stabilește personajul din „Moara cu noroc”.',
    left: ['Ghiță', 'Lică', 'Ana'],
    right: ['cârciumarul care cade în patima banului', '„geniu al răului”, autoritar', 'soția lui Ghiță, frumoasă și blândă'],
    pairs: [0, 1, 2] },
  { ...b, id: 'r10m3-t4-5', topicId: T(4), difficulty: 'intermediate', type: 'mcq', source: { page: 170 },
    prompt: 'Cine rostește la începutul nuvelei: „Omul să fie mulțumit cu sărăcia sa...”?',
    options: ['bătrâna, soacra lui Ghiță', 'Ana', 'Lică', 'Ghiță'], correct: 0 },
  { ...b, id: 'r10m3-t4-6', topicId: T(4), difficulty: 'basic', type: 'mcq', source: { page: 183 },
    prompt: 'Ce fenomen istoric este evocat în „Copii în cătușele Siberiei” de Spiridon Vangheli?',
    options: ['deportările din Basarabia', 'războiul ruso-turc', 'Unirea Principatelor', 'Revoluția de la 1848'], correct: 0 },
]
