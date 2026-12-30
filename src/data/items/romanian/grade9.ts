import type { QuickItem } from '@/types'

/**
 * Romanian (alolingvi) grade 9: six items for each topic of the national exam. Written for the app
 * after the task types of the five official 2026 papers (src/data/exams/romanian-*26*.ts), with
 * other sentences, so that a check does not give away an exam task. No grade 9 textbook is in the
 * packs, so the source is the exam task the item prepares for, not a page.
 */
const b = { subjectId: 'romanian', status: 'approved', lang: 'ro' } as const
const src = (item: number | string) => ({ ref: `model: examenul 2026, itemul ${item}` })
/** The right option first in the code, at position `at` on the screen. */
const mc = (at: number, right: string, ...wrong: string[]) => ({ type: 'mcq' as const, options: [...wrong.slice(0, at), right, ...wrong.slice(at)], correct: at })
const w = (...accepted: string[]) => ({ accepted })

export const romanian9Items: QuickItem[] = [
  // Pluralul, pronumele
  { ...b, id: 'r9-grammar-1', topicId: 'ro-grammar', difficulty: 'basic', type: 'cloze', source: src(7), strictDiacritics: true,
    prompt: 'Scrie substantivele la plural.', text: 'un băiat – doi ___; o casă – două ___; un oraș – două ___', blanks: [w('băieți'), w('case'), w('orașe')] },
  { ...b, id: 'r9-grammar-2', topicId: 'ro-grammar', difficulty: 'intermediate', source: src(4),
    prompt: 'Alege forma de politețe: „Domnule învățător, cine ___ ajutat?”', ...mc(2, 'v-a', 'te-a', 'i-a', 'ne-a') },
  { ...b, id: 'r9-grammar-3', topicId: 'ro-grammar', difficulty: 'basic', type: 'match', source: src(4),
    prompt: 'Potrivește pronumele cu adjectivul posesiv.', left: ['eu', 'tu', 'noi', 'voi'], right: ['cartea voastră', 'cartea mea', 'cartea noastră', 'cartea ta'], pairs: [1, 3, 2, 0] },
  { ...b, id: 'r9-grammar-4', topicId: 'ro-grammar', difficulty: 'intermediate', source: src(4),
    prompt: 'Care întrebare i se adresează direct lui Andrei?', ...mc(1, 'Cine te-a ajutat, Andrei?', 'Cine l-a ajutat pe Andrei?', 'Cine i-a ajutat pe Andrei și pe Ion?', 'Pe cine a ajutat Andrei?') },
  { ...b, id: 'r9-grammar-5', topicId: 'ro-grammar', difficulty: 'intermediate', type: 'cloze', source: src(11), strictDiacritics: true,
    prompt: 'Completează cu „sau” ori „s-au”.', text: 'Băieții ___ dus acasă. Vrei ceai ___ cafea?', blanks: [w('s-au'), w('sau')] },
  { ...b, id: 'r9-grammar-6', topicId: 'ro-grammar', difficulty: 'basic', type: 'multi', source: src(7),
    prompt: 'Care cuvinte sunt la plural? Alege toate variantele corecte.', options: ['copii', 'faptă', 'elevi', 'fete', 'băiat'], correct: [0, 2, 3] },

  // Articolul
  { ...b, id: 'r9-article-1', topicId: 'ro-article', difficulty: 'basic', type: 'cloze', source: src(11), strictDiacritics: true,
    prompt: 'Scrie forma articulată cu articol hotărât, la singular.', text: 'un băiat – ___; o fată – ___; un elev – ___', blanks: [w('băiatul'), w('fata'), w('elevul')] },
  { ...b, id: 'r9-article-2', topicId: 'ro-article', difficulty: 'basic', source: src(11),
    prompt: 'Alege forma corectă: „Am găsit cartea ___.” (un elev)', ...mc(3, 'elevului', 'elevul', 'elevilor', 'elev') },
  { ...b, id: 'r9-article-3', topicId: 'ro-article', difficulty: 'intermediate', source: src(11),
    prompt: 'Alege forma corectă: „Rochia ___ este albă.” (o mireasă)', ...mc(0, 'miresei', 'mireasa', 'mireselor', 'mireasă') },
  { ...b, id: 'r9-article-4', topicId: 'ro-article', difficulty: 'intermediate', type: 'cloze', source: src(7), strictDiacritics: true,
    prompt: 'Scrie forma articulată, la plural.', text: 'băieți – ___; fete – ___; sate – ___', blanks: [w('băieții'), w('fetele'), w('satele')] },
  { ...b, id: 'r9-article-5', topicId: 'ro-article', difficulty: 'intermediate', source: src(11),
    prompt: '„___ se jucau în livadă.” Alege forma articulată corectă.', ...mc(2, 'Copiii', 'Copii', 'Copilii', 'Copiilor') },
  { ...b, id: 'r9-article-6', topicId: 'ro-article', difficulty: 'advanced', type: 'cloze', source: src(11),
    prompt: 'Completează cu al, a, ai, ale.', text: 'un prieten ___ mamei; o carte ___ fratelui; niște flori ___ bunicii', blanks: [w('al'), w('a'), w('ale')] },

  // Verbul
  { ...b, id: 'r9-verb-1', topicId: 'ro-verb', difficulty: 'basic', source: src(3),
    prompt: '„Mihai ___ la școală în fiecare dimineață.” Alege forma corectă.', ...mc(1, 'se duce', 'duce', 'îl duce', 'se duc') },
  { ...b, id: 'r9-verb-2', topicId: 'ro-verb', difficulty: 'basic', source: src(3),
    prompt: '„Mama ___ copilul la grădiniță.” Alege forma corectă.', ...mc(0, 'duce', 'se duce', 'te duce', 'duc') },
  { ...b, id: 'r9-verb-3', topicId: 'ro-verb', difficulty: 'intermediate', type: 'cloze', source: src(11), strictDiacritics: true,
    prompt: 'Pune verbele la perfectul compus.', text: 'Bunicul ___ (a mânca) o prăjitură. Copiii ___ (a pleca) acasă. Noi ___ (a citi) textul.', blanks: [w('a mâncat'), w('au plecat'), w('am citit')] },
  { ...b, id: 'r9-verb-4', topicId: 'ro-verb', difficulty: 'intermediate', type: 'cloze', source: src(11), strictDiacritics: true,
    prompt: 'Pune verbele la imperfect.', text: 'În copilărie, bunicul ___ (a trăi) la sat și ___ (a merge) pe jos la școală.', blanks: [w('trăia'), w('mergea')] },
  { ...b, id: 'r9-verb-5', topicId: 'ro-verb', difficulty: 'advanced', type: 'cloze', source: src(7), strictDiacritics: true,
    prompt: 'Treci verbele de la „tu” la „voi”.', text: 'să fii – să ___; să citești – să ___; să nu uiți – să nu ___', blanks: [w('fiți'), w('citiți'), w('uitați')] },
  { ...b, id: 'r9-verb-6', topicId: 'ro-verb', difficulty: 'intermediate', source: src(7),
    prompt: '„Faptele bune ___ în memoria oamenilor.” Alege forma de viitor.', ...mc(3, 'vor rămâne', 'va rămâne', 'vom rămâne', 'au rămas') },

  // Acordul
  { ...b, id: 'r9-agreement-1', topicId: 'ro-agreement', difficulty: 'basic', type: 'cloze', source: src(7), strictDiacritics: true,
    prompt: 'Acordă adjectivul cu substantivul.', text: 'o femeie ___ (modest); niște oameni ___ (generos); două prăjituri ___ (gustos)', blanks: [w('modestă'), w('generoși'), w('gustoase')] },
  { ...b, id: 'r9-agreement-2', topicId: 'ro-agreement', difficulty: 'intermediate', source: src(7),
    prompt: 'Care enunț este singularul pentru „Acești elevi sunt atenți”?', ...mc(2, 'Acest elev este atent.', 'Această elev este atent.', 'Acest elev sunt atent.', 'Acest elev este atenți.') },
  { ...b, id: 'r9-agreement-3', topicId: 'ro-agreement', difficulty: 'intermediate', source: src(7),
    prompt: 'Care enunț este pluralul pentru „Fata harnică a terminat tema”?', ...mc(1, 'Fetele harnice au terminat tema.', 'Fetele harnică au terminat tema.', 'Fetele harnice a terminat tema.', 'Fetele harnici au terminat tema.') },
  { ...b, id: 'r9-agreement-4', topicId: 'ro-agreement', difficulty: 'advanced', type: 'cloze', source: src(7), strictDiacritics: true,
    prompt: 'Rescrie la plural: „Elevul atent a ascultat explicația.”', text: '___ ___ ___ ascultat explicația.', blanks: [w('elevii'), w('atenți'), w('au')] },
  { ...b, id: 'r9-agreement-5', topicId: 'ro-agreement', difficulty: 'basic', type: 'match', source: src(7),
    prompt: 'Potrivește adjectivul demonstrativ cu substantivul.', left: ['acest', 'această', 'acești', 'aceste'], right: ['fapte', 'elev', 'băieți', 'carte'], pairs: [1, 3, 2, 0] },
  { ...b, id: 'r9-agreement-6', topicId: 'ro-agreement', difficulty: 'intermediate', source: src(7),
    prompt: '„Mărul era dulce și fata ___ mânca cu plăcere.” Alege pronumele potrivit.', ...mc(3, 'îl', 'o', 'le', 'îi') },

  // Vocabularul
  { ...b, id: 'r9-vocabulary-1', topicId: 'ro-vocabulary', difficulty: 'basic', type: 'match', source: src(2),
    prompt: 'Potrivește sinonimele.', left: ['a răspunde', 'curajos', 'bucurie', 'a termina'], right: ['a sfârși', 'viteaz', 'a replica', 'veselie'], pairs: [2, 1, 3, 0] },
  { ...b, id: 'r9-vocabulary-2', topicId: 'ro-vocabulary', difficulty: 'basic', type: 'match', source: src(2),
    prompt: 'Potrivește antonimele.', left: ['bătrân', 'a râde', 'greu', 'prieten'], right: ['a plânge', 'dușman', 'tânăr', 'ușor'], pairs: [2, 0, 3, 1] },
  { ...b, id: 'r9-vocabulary-3', topicId: 'ro-vocabulary', difficulty: 'basic', source: src(2),
    prompt: 'Care este forma inițială a verbului „mergeau”?', ...mc(1, 'a merge', 'mers', 'merg', 'mergând') },
  { ...b, id: 'r9-vocabulary-4', topicId: 'ro-vocabulary', difficulty: 'basic', type: 'short', source: src(2),
    prompt: 'Scrie, la forma inițială, antonimul verbului „a cumpăra”.', accepted: ['a vinde', 'vinde'] },
  { ...b, id: 'r9-vocabulary-5', topicId: 'ro-vocabulary', difficulty: 'intermediate', type: 'cloze', source: src(2), strictDiacritics: true,
    prompt: 'Scrie forma inițială a cuvintelor.', text: 'fetele (substantiv) – ___; gustoase (adjectiv) – ___; plecau (verb) – a ___', blanks: [w('fată', 'o fată'), w('gustos'), w('pleca', 'a pleca')] },
  { ...b, id: 'r9-vocabulary-6', topicId: 'ro-vocabulary', difficulty: 'intermediate', type: 'multi', source: src(2),
    prompt: 'Alege toate sinonimele verbului „a ajuta”.', options: ['a încurca', 'a sprijini', 'a uita', 'a susține'], correct: [1, 3] },

  // Înțelegerea textului
  { ...b, id: 'r9-reading-1', topicId: 'ro-reading', difficulty: 'basic', source: src(1),
    prompt: 'Citește: „Mihai a găsit pe o bancă un telefon. A aflat cine este proprietarul și i-a dus telefonul acasă. Omul a vrut să-i dea bani, dar Mihai a refuzat: – Am făcut ce era firesc.” De ce a refuzat Mihai banii?',
    ...mc(2, 'Credea că a făcut un lucru firesc.', 'Banii erau prea puțini.', 'Nu avea încredere în om.', 'Telefonul era stricat.') },
  { ...b, id: 'r9-reading-2', topicId: 'ro-reading', difficulty: 'intermediate', type: 'multi', source: src(5),
    prompt: 'Mihai a găsit un telefon, l-a dus proprietarului și a refuzat banii. Ce trăsături îl caracterizează?', options: ['lacom', 'cinstit', 'modest', 'leneș'], correct: [1, 2] },
  { ...b, id: 'r9-reading-3', topicId: 'ro-reading', difficulty: 'intermediate', source: src(6),
    prompt: 'Mihai a găsit un telefon, l-a dus proprietarului și a refuzat banii. Care concluzie se potrivește?',
    ...mc(0, 'Omul cinstit face binele fără să ceară răsplată.', 'Mihai a găsit un telefon pe o bancă.', 'Telefoanele sunt scumpe.', 'Pentru orice faptă trebuie să primești bani.') },
  { ...b, id: 'r9-reading-4', topicId: 'ro-reading', difficulty: 'intermediate', type: 'order', source: src(1),
    prompt: 'Citește: „Duminică, clasa a IX-a a plantat douăzeci de copaci lângă școală. După aceasta, directoarea le-a mulțumit elevilor. La sfârșit, vecinii au promis că vor uda copacii vara.” Ordonează întâmplările.',
    items: ['Elevii au plantat copaci.', 'Directoarea le-a mulțumit elevilor.', 'Vecinii au promis să ude copacii.'] },
  { ...b, id: 'r9-reading-5', topicId: 'ro-reading', difficulty: 'intermediate', source: src(1),
    prompt: '„Clasa a IX-a a plantat douăzeci de copaci. Vecinii au promis că vor uda copacii vara.” Completează după text: „Vecinii…”',
    ...mc(1, '…vor avea grijă de copaci vara.', '…au plantat copacii.', '…vor tăia copacii.', '…nu iubesc natura.') },
  { ...b, id: 'r9-reading-6', topicId: 'ro-reading', difficulty: 'basic', type: 'short', source: src(1),
    prompt: '„Duminică, clasa a IX-a a plantat douăzeci de copaci lângă școală.” Unde au plantat elevii copacii?', accepted: ['lângă școală', 'lângă o școală', 'elevii au plantat copacii lângă școală', 'copacii au fost plantați lângă școală'] },

  // Corectarea propozițiilor
  { ...b, id: 'r9-correction-1', topicId: 'ro-sentence-correction', difficulty: 'basic', source: src(11),
    prompt: 'Care enunț este corect?', ...mc(3, 'Mi-e foame.', 'Eu sunt foame.', 'Mă este foame.', 'Eu am foame.') },
  { ...b, id: 'r9-correction-2', topicId: 'ro-sentence-correction', difficulty: 'basic', source: src(11),
    prompt: 'Care enunț este corect?', ...mc(1, 'Îmi place să citesc.', 'Eu plac să citesc.', 'Mă place să citesc.', 'Îmi plac să citesc.') },
  { ...b, id: 'r9-correction-3', topicId: 'ro-sentence-correction', difficulty: 'intermediate', type: 'cloze', source: src(11), strictDiacritics: true,
    prompt: 'Completează cu „ia” ori „i-a”.', text: 'Mama ___ dat lui Ion un măr. Acum Ion ___ mărul și pleacă.', blanks: [w('i-a'), w('ia')] },
  { ...b, id: 'r9-correction-4', topicId: 'ro-sentence-correction', difficulty: 'intermediate', type: 'cloze', source: src(11), strictDiacritics: true,
    prompt: 'Completează cu „la” ori „l-a”.', text: 'Ion ___ văzut pe profesor ___ bibliotecă.', blanks: [w('l-a'), w('la')] },
  { ...b, id: 'r9-correction-5', topicId: 'ro-sentence-correction', difficulty: 'intermediate', source: src(11),
    prompt: 'Care enunț este corect?', ...mc(2, 'Îl aștept pe Andrei.', 'Aștept Andrei.', 'Îl aștept Andrei.', 'Îi aștept pe Andrei.') },
  { ...b, id: 'r9-correction-6', topicId: 'ro-sentence-correction', difficulty: 'basic', source: src(4),
    prompt: 'Care întrebare este corectă?', ...mc(0, 'Câți ani ai?', 'Cât ani ai?', 'Câte ani ai?', 'Câți ani ești?') },

  // Redactarea textului
  { ...b, id: 'r9-text-1', topicId: 'ro-text-production', difficulty: 'intermediate', type: 'order', source: src(9),
    prompt: 'Ordonează părțile unei felicitări.', items: ['formula de adresare', 'ocazia', 'urarea', 'formula de încheiere', 'semnătura'] },
  { ...b, id: 'r9-text-2', topicId: 'ro-text-production', difficulty: 'intermediate', source: src(9),
    prompt: 'Care urare este deosebită, nu simplă?', ...mc(2, 'Fie ca fiecare încercare să-ți aducă o nouă victorie!', 'Te felicit!', 'La mulți ani!', 'Mult succes!') },
  { ...b, id: 'r9-text-3', topicId: 'ro-text-production', difficulty: 'basic', source: src(9),
    prompt: 'Care este o formulă de încheiere?', ...mc(1, 'Cu drag, colegii tăi', 'Dragă Elena,', 'Te felicităm cu ocazia zilei de naștere!', 'Stimată doamnă profesoară,') },
  { ...b, id: 'r9-text-4', topicId: 'ro-text-production', difficulty: 'basic', type: 'match', source: src(9),
    prompt: 'Ce rol are fiecare parte a felicitării?', left: ['Dragă Elena,', 'cu ocazia câștigării concursului', 'Îți dorim să cucerești noi culmi!', 'Cu drag, clasa ta'], right: ['urarea', 'încheierea', 'adresarea', 'ocazia'], pairs: [2, 3, 0, 1] },
  { ...b, id: 'r9-text-5', topicId: 'ro-text-production', difficulty: 'intermediate', type: 'order', source: src(10),
    prompt: 'Ordonează părțile eseului de la examen.', items: ['explic ce înseamnă pentru mine tema', 'aduc un exemplu din literatură sau din viață', 'formulez concluzia'] },
  { ...b, id: 'r9-text-6', topicId: 'ro-text-production', difficulty: 'basic', source: src(8),
    prompt: '„– Vrei să facem ceva pentru parc?” Care replică aduce puncte în dialog?', ...mc(3, '– Da, putem strânge gunoiul sâmbătă.', '– Da.', '– Bună ziua!', '– Desigur.') },

  // Sarcini de examen: cum se dau punctele
  { ...b, id: 'r9-exam-1', topicId: 'ro-exam-tasks', difficulty: 'basic', source: src(10),
    prompt: 'Câte enunțuri trebuie să aibă eseul pentru punctajul maxim la volum?', ...mc(1, '8', '4', '12', '6') },
  { ...b, id: 'r9-exam-2', topicId: 'ro-exam-tasks', difficulty: 'basic', source: src(3),
    prompt: 'Care enunț este dezvoltat (subiect, predicat și încă o parte de propoziție)?', ...mc(2, 'Elevii citesc cu plăcere.', 'Elevii citesc.', 'Citesc.', 'Elevii harnici.') },
  { ...b, id: 'r9-exam-3', topicId: 'ro-exam-tasks', difficulty: 'basic', source: src(8),
    prompt: 'Câte replici complete se cer la continuarea dialogului?', ...mc(0, '6', '3', '4', '8') },
  { ...b, id: 'r9-exam-4', topicId: 'ro-exam-tasks', difficulty: 'intermediate', source: src(9),
    prompt: 'În felicitare ai scris formula de adresare, dar ai uitat formula de încheiere. Câte puncte primești pentru aceste două formule?', ...mc(3, '0 puncte', '1 punct', 'jumătate de punct', '2 puncte') },
  { ...b, id: 'r9-exam-5', topicId: 'ro-exam-tasks', difficulty: 'advanced', type: 'cloze', source: src(7), strictDiacritics: true,
    prompt: 'Pune cuvântul „cărți” la singular: „Aceste cărți sunt interesante și vor fi citite de elevi.”', text: '___ carte ___ ___ și ___ fi ___ de elevi.', blanks: [w('această'), w('este', 'e'), w('interesantă'), w('va'), w('citită')] },
  { ...b, id: 'r9-exam-6', topicId: 'ro-exam-tasks', difficulty: 'basic', source: src(2),
    prompt: 'La itemul cu sinonime și antonime, cuvintele se scriu…', ...mc(1, 'la forma inițială', 'la forma din text', 'la plural', 'cu articol hotărât') },
]
