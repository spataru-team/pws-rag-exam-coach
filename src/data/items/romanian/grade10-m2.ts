import type { QuickItem } from '@/types'

/**
 * Romanian (alolingvi) grade 10, unit 2 "Mediul educațional" — quick items.
 * Written from the textbook ctice 711 (Știința, 2026); `source.page` = printed page.
 * Grammar follows the textbook's tables: present indicative p. 71–72, perfect compus /
 * imperfect p. 74–75, reflexive verbs p. 82, participle and supine p. 101–102,
 * interjections p. 119–120.
 */
const b = { subjectId: 'romanian', status: 'approved', lang: 'ro' } as const
const T = (n: number) => `ro10-m2-t${n}`

export const romanian10M2Items: QuickItem[] = [
  // t1 Lectura între necesitate și plăcere (p. 62–76)
  { ...b, id: 'r10m2-t1-1', topicId: T(1), difficulty: 'basic', type: 'cloze', source: { page: 71 }, strictDiacritics: true,
    prompt: 'Conjugă verbul la indicativ prezent.',
    text: 'a asculta: tu ___; a nara: el ___; a vedea: eu ___',
    blanks: [{ accepted: ['asculți'] }, { accepted: ['narează'] }, { accepted: ['văd'] }] },
  { ...b, id: 'r10m2-t1-2', topicId: T(1), difficulty: 'intermediate', type: 'mcq', source: { page: 72 },
    prompt: 'Care este forma corectă a verbului „a iubi” la persoana a III-a singular, indicativ prezent?',
    options: ['iubește', 'iube', 'iubă', 'iubesc'], correct: 0 },
  { ...b, id: 'r10m2-t1-3', topicId: T(1), difficulty: 'intermediate', type: 'match', source: { page: 74 },
    prompt: 'Stabilește timpul verbului subliniat.',
    left: ['Cărțile erau prietenii cei mai tăcuți.', 'Am citit doar jumătate din cărți.', 'Citesc o carte nouă.'],
    right: ['imperfect', 'perfect compus', 'prezent'],
    pairs: [0, 1, 2] },
  { ...b, id: 'r10m2-t1-4', topicId: T(1), difficulty: 'basic', type: 'mcq', source: { page: 62 },
    prompt: 'Cine este autorul poeziei „Biblioteca”?',
    options: ['Nicolae Dabija', 'George Călinescu', 'Marin Sorescu', 'Lucian Blaga'], correct: 0 },
  { ...b, id: 'r10m2-t1-5', topicId: T(1), difficulty: 'intermediate', type: 'mcq', source: { page: 66 },
    prompt: 'Care dintre aceste opere este un roman de George Călinescu?',
    options: ['„Enigma Otiliei”', '„Ochiul al treilea”', '„Moara cu noroc”', '„Poemele luminii”'], correct: 0 },
  { ...b, id: 'r10m2-t1-6', topicId: T(1), difficulty: 'basic', type: 'mcq', source: { page: 63 },
    prompt: 'Ce înseamnă cuvântul „doldora” din poezia „Biblioteca”?',
    options: ['încărcat, plin, ticsit', 'clar, explicit', 'acoperit de mucegai', 'sclipire, scânteiere'], correct: 0 },

  // t2 Biblioteci valoroase din lume (p. 77–87)
  { ...b, id: 'r10m2-t2-1', topicId: T(2), difficulty: 'intermediate', type: 'match', source: { page: 82 },
    prompt: 'Ce sens are pronumele reflexiv „se” în fiecare verb?',
    left: ['a se spăla', 'a se saluta', 'a se întuneca'],
    right: ['pe sine', 'unul pe altul (reciproc)', 'impersonal'],
    pairs: [0, 1, 2] },
  { ...b, id: 'r10m2-t2-2', topicId: T(2), difficulty: 'basic', type: 'multi', source: { page: 82 },
    prompt: 'Care verbe sunt reflexive cu pronumele „își” (în dativ)? Alege toate variantele corecte.',
    options: ['a-și face temele', 'a-și da silința', 'a-și iubi părinții', 'a se spăla', 'a citi'], correct: [0, 1, 2] },
  { ...b, id: 'r10m2-t2-3', topicId: T(2), difficulty: 'intermediate', type: 'cloze', source: { page: 82 }, strictDiacritics: true,
    prompt: 'Completează cu pronumele reflexiv potrivit.',
    text: 'Eu ___ bucur de o nouă carte. Tu ___ joci cu expresiile. Noi ___ întâlnim la Cercul de lectură.',
    blanks: [{ accepted: ['mă'] }, { accepted: ['te'] }, { accepted: ['ne'] }] },
  { ...b, id: 'r10m2-t2-4', topicId: T(2), difficulty: 'basic', type: 'mcq', source: { page: 81 },
    prompt: 'Cine este autorul textului „Biblioteca personală”?',
    options: ['Ion Stoica', 'Ana Maria Sandu', 'Valer Simion Cosma', 'Nicolae Dabija'], correct: 0 },
  { ...b, id: 'r10m2-t2-5', topicId: T(2), difficulty: 'intermediate', type: 'mcq', source: { page: 81 },
    prompt: 'Ce înseamnă cuvântul „elan”?',
    options: ['însuflețire creatoare, entuziasm', 'lux, măreție', 'senzație de frig', 'instrument de metal'], correct: 0 },

  // t3 Motivația și succesul școlar (p. 88–109)
  { ...b, id: 'r10m2-t3-1', topicId: T(3), difficulty: 'intermediate', type: 'multi', source: { page: 102 },
    prompt: 'În care îmbinări este un verb la supin? Alege toate variantele corecte.',
    options: ['problemă de rezolvat', 'mașină de spălat', 'ochelari de citit', 'tema rezolvată', 'un elev pregătit'], correct: [0, 1, 2] },
  { ...b, id: 'r10m2-t3-2', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 102 },
    prompt: 'Cu ce prepoziție se formează de obicei supinul?',
    options: ['de (pentru, la, pe)', 'cu', 'fără', 'spre'], correct: 0 },
  { ...b, id: 'r10m2-t3-3', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 96 },
    prompt: 'Cine este autorul textului „Bacalaureat”?',
    options: ['Ion Luca Caragiale', 'Marin Sorescu', 'Mircea Sântimbreanu', 'Aureliu Busuioc'], correct: 0 },
  { ...b, id: 'r10m2-t3-4', topicId: T(3), difficulty: 'intermediate', type: 'mcq', source: { page: 96 },
    prompt: 'În textul „Bacalaureat”, la ce disciplină „s-a-nțepenit” Ovidiu Georgescu?',
    options: ['Morală', 'Drept', 'Filosofie', 'Istorie'], correct: 0 },
  { ...b, id: 'r10m2-t3-5', topicId: T(3), difficulty: 'basic', type: 'mcq', source: { page: 92 },
    prompt: 'Cine este autorul poeziei „La lecție”?',
    options: ['Marin Sorescu', 'Ion Luca Caragiale', 'Lucian Blaga', 'Nicolae Dabija'], correct: 0 },
  { ...b, id: 'r10m2-t3-6', topicId: T(3), difficulty: 'intermediate', type: 'mcq', source: { page: 93 },
    prompt: 'Care este sinonimul cuvântului „anapoda” din poezia „La lecție”?',
    options: ['aiurea, prost', 'durabil, statornic', 'etapă, stadiu', 'dascăl, magistru'], correct: 0 },

  // t4 Cultura sănătății (p. 110–124)
  { ...b, id: 'r10m2-t4-1', topicId: T(4), difficulty: 'basic', type: 'match', source: { page: 119 },
    prompt: 'Ce exprimă interjecția?',
    left: ['vai!', 'hai!', 'cucurigu!'],
    right: ['sentimente, emoții', 'îndemnuri, dorințe', 'imitații din natură'],
    pairs: [0, 1, 2] },
  { ...b, id: 'r10m2-t4-2', topicId: T(4), difficulty: 'intermediate', type: 'multi', source: { page: 119 },
    prompt: 'Care interjecții imită sunete din natură (onomatopee)? Alege toate variantele corecte.',
    options: ['miau!', 'trosc!', 'tic-tac!', 'bravo!', 'poftim!'], correct: [0, 1, 2] },
  { ...b, id: 'r10m2-t4-3', topicId: T(4), difficulty: 'intermediate', type: 'mcq', source: { page: 119 },
    prompt: 'Care dintre următoarele este o locuțiune interjecțională?',
    options: ['Ia te uită!', 'Ura!', 'Of!', 'Hapciu!'], correct: 0 },
  { ...b, id: 'r10m2-t4-4', topicId: T(4), difficulty: 'basic', type: 'mcq', source: { page: 113 },
    prompt: 'Cu câți ani trăiesc, în medie, mai mult cei care participă regulat la activități culturale (textul „Cultura ca sănătate”)?',
    options: ['2,5 ani', '12 ani', '5 ani', '1 an'], correct: 0 },
  { ...b, id: 'r10m2-t4-5', topicId: T(4), difficulty: 'basic', type: 'mcq', source: { page: 113 },
    prompt: 'Cine este autorul textului „Cultura ca sănătate”?',
    options: ['Ștefan Teișanu', 'Ion Stoica', 'Elena Ungureanu', 'Laura Grünberg'], correct: 0 },
  { ...b, id: 'r10m2-t4-6', topicId: T(4), difficulty: 'intermediate', type: 'mcq', source: { page: 114 },
    prompt: 'Care este antonimul cuvântului „contagios”?',
    options: ['necontagios', 'molipsitor', 'secundar', 'insuficient'], correct: 0 },
]
