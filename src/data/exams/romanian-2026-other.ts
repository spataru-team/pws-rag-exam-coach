import type { ExamItem, ExamPaper } from '@/types'

/**
 * ANCE (Republica Moldova) — Limba și literatura română, alolingvi, ciclul gimnazial, 2026:
 * the supplementary session (10.07.2026) and the two practice tests (February 2026).
 * 120 min, 50 puncte each. Source PDFs: 09_llroal_{test,barem}_ss26, _es26 (1 and 2); texts, keys
 * and points were checked against them on 2026-12-30. All three share the marking scheme of
 * romanian-pr26 / romanian-sb26, so only what differs is written out here. Letters with a cedilla
 * and one misprint of the original („Ceilalți elevii”) are corrected.
 */
const ACCEPT = 'Se acceptă și alte variante adecvate.'

interface Texts {
  id: string
  title: string
  titleEn: string
  sourceText: string
  completare: { prompt: string; accepted: string[] }
  cuvinte: { prompt: string; accepted: string[] }
  enunturi: string
  intrebari: { prompt: string; to: string }
  portret: string
  /** The first practice test asks for the conclusions before the portrait. */
  concluziiFirst?: boolean
  transformare: { prompt: string; accepted: string }
  dialog: string
  felicitare: string
  eseu: string
}

function paper(t: Texts): ExamPaper {
  const id = (n: number) => `${t.id.replace(/^ro-/, '')}-${n}`
  const portret = (n: number): ExamItem => ({
    id: id(n), order: n, type: 'open', maxPoints: 3, skillTag: 'portret-caracterizare', prompt: t.portret,
    baremRule: 'Se acordă câte un punct pentru fiecare enunț logic, argumentat.',
  })
  const concluzii = (n: number): ExamItem => ({
    id: id(n), order: n, type: 'open', maxPoints: 2, skillTag: 'concluzii', prompt: 'Formulează două concluzii în baza textului citit.',
    baremRule: 'Se acordă câte un punct pentru fiecare concluzie adecvată, inclusă fie într-un enunț, fie în două.',
  })
  return {
    id: t.id, subjectId: 'romanian', year: 2026, grade: 9, title: t.title, titleI18n: { en: t.titleEn },
    timeLimitMin: 120, totalPoints: 50, sourceText: t.sourceText,
    items: [
      { id: id(1), order: 1, type: 'open', maxPoints: 3, skillTag: 'completare-text', prompt: t.completare.prompt,
        baremRule: `Se acordă câte un punct pentru fiecare enunț completat corect. ${ACCEPT}`, acceptedAnswers: t.completare.accepted },
      { id: id(2), order: 2, type: 'short', maxPoints: 4, skillTag: 'sinonime-antonime', prompt: t.cuvinte.prompt,
        baremRule: `Se acordă câte un punct pentru fiecare cuvânt identificat corect, la forma inițială. Nu se admit corectări. ${ACCEPT}`, acceptedAnswers: t.cuvinte.accepted },
      { id: id(3), order: 3, type: 'open', maxPoints: 2, skillTag: 'enunt-reflexiv', prompt: t.enunturi,
        baremRule: 'Câte 1 punct pentru fiecare enunț logic, dezvoltat (subiect, predicat și minimum încă o parte de propoziție).' },
      { id: id(4), order: 4, type: 'open', maxPoints: 4, skillTag: 'intrebari-directe', prompt: t.intrebari.prompt,
        baremRule: `Se acordă câte un punct pentru fiecare întrebare directă adecvată, adresată ${t.intrebari.to}.` },
      ...(t.concluziiFirst ? [concluzii(5), portret(6)] : [portret(5), concluzii(6)]),
      { id: id(7), order: 7, type: 'open', maxPoints: 5, skillTag: 'transformare-gramaticala', prompt: t.transformare.prompt,
        baremRule: 'Câte 1 punct pentru fiecare modificare realizată corect (5 modificări). Nu se admit corectări în cuvintele modificate.', acceptedAnswers: [t.transformare.accepted] },
      { id: id(8), order: 8, type: 'open', maxPoints: 6,
        prompt: `Continuă dialogul cu șase replici complete. Nu folosi replici de tipul: Bună ziua! La revedere! Respectă tema.\n${t.dialog}`,
        baremRule: 'Se evaluează dialogul ca produs. Nu se acceptă replici care conțin doar un cuvânt (Da. Desigur).',
        subCriteria: [
          { id: 'lexic', title: { ru: 'Лексика', ro: 'Lexic' }, maxPoints: 2, rule: 'Lexic variat care corespunde temei (minimum 4-5 cuvinte).', skillTag: 'dialog' },
          { id: 'replici', title: { ru: 'Реплики', ro: 'Replici' }, maxPoints: 4, rule: '4 p. pentru 6 replici; 3 p. pentru 5 replici.', skillTag: 'dialog' },
        ] },
      { id: id(9), order: 9, type: 'open', maxPoints: 5,
        prompt: `${t.felicitare} Utilizează urări deosebite. Respectă rigorile de aranjare a textului în pagină.`,
        baremRule: 'Se punctează pe sub-criterii (vezi mai jos).',
        subCriteria: [
          { id: 'adresare', title: { ru: 'Обращение и концовка', ro: 'Adresare + încheiere' }, maxPoints: 1, rule: '1 p. pentru formula de adresare + cea de încheiere (dacă doar una → 0 p.).', skillTag: 'felicitare' },
          { id: 'ocazie', title: { ru: 'Повод', ro: 'Ocazia' }, maxPoints: 1, rule: '1 p. pentru indicarea ocaziei.', skillTag: 'felicitare' },
          { id: 'urare', title: { ru: 'Пожелание', ro: 'Urare' }, maxPoints: 2, rule: '2 p. pentru o urare deosebită; 1 p. pentru una simplă.', skillTag: 'felicitare' },
          { id: 'asezare', title: { ru: 'Оформление', ro: 'Așezare în pagină' }, maxPoints: 1, rule: '1 p. pentru așezarea corectă a textului în pagină.', skillTag: 'felicitare' },
        ] },
      { id: id(10), order: 10, type: 'open', maxPoints: 9, prompt: `${t.eseu} Se evaluează doar primele opt enunțuri.`,
        baremRule: 'Se punctează pe sub-criterii (vezi mai jos).',
        subCriteria: [
          { id: 'repere', title: { ru: 'Соблюдение опор', ro: 'Respectarea reperelor' }, maxPoints: 3, rule: 'Respectarea celor trei repere date.', skillTag: 'eseu-repere' },
          { id: 'coerenta', title: { ru: 'Связность', ro: 'Coerență' }, maxPoints: 2, rule: '2 p. coerență deplină; 1 p. parțială; 0 p. lipsă.', skillTag: 'eseu-coerenta' },
          { id: 'volum', title: { ru: 'Объём', ro: 'Volum' }, maxPoints: 4, rule: '4 p. pentru 8 enunțuri; 3 p. pentru 6-7 enunțuri.', skillTag: 'eseu-volum' },
        ] },
      { id: id(11), order: 11, type: 'correctness', maxPoints: 7, skillTag: 'corectitudine', prompt: 'Corectitudinea exprimării în întreaga lucrare.',
        baremRule: '7 p. pentru 0-3 greșeli; 6 p. pentru 4-7; 5 p. pentru 8-11; 4 p. pentru 12-15; 3 p. pentru 16-19; 2 p. pentru 20-23; 1 p. pentru 24-27. Estimare cu încredere redusă.' },
    ],
  }
}

export const romanianSs26 = paper({
  id: 'ro-ss26',
  title: 'Sesiunea suplimentară — Generozitatea lui Creangă (gimnaziu, alolingvi)',
  titleEn: 'Supplementary session — Romanian for minority-language schools (gymnasium)',
  sourceText: `Generozitatea lui Creangă

Ion Creangă a împrumutat (a luat) bani de la un negustor (comerciant) și a semnat documentul de împrumut față de martori. Apoi el a ieșit vesel în stradă cu banii în buzunar.

Peste puțin timp a găsit căsuța, unde tatăl elevului Tudor Butucel a închiriat o cameră. Când a intrat, băiatul l-a privit mirat pe învățător. Apoi, mirarea i s-a transformat treptat în neliniște. Tatăl băiatului a răspuns la salutul lui Ion Creangă.

Creangă a înțeles că cei doi trăiesc fără mamă și gospodină în casă, dar nu a întrebat nimic, nu voia să-i deranjeze cu amintiri dureroase. A zis simplu, vesel:
– Domnule Butucel, ți-am adus cu împrumut (credit) o mie de lei.

Bărbatul s-a încruntat (нахмуриться), l-a privit supărat pe Creangă și s-a gândit: „Ce glume face învățătorul?”. Dar oaspetele a scos banii din buzunar, i-a pus pe masă și a zis:
– Ascultă, domnule Butucel, n-o fă pe boierul. Știu că ai multe nevoi și, pentru a ieși la lumină, îți trebuie pământ. Cu banii aceștia cumpără-ți pământ. Îmi întorci banii când vei avea o situație mai bună.

Domnul Butucel nu găsea cuvinte de mulțumire. Apoi s-a lovit peste frunte, zicând fericit:
– Domnule învățător, mă duc după martor. Doar e vorba de o mie de lei!
– De ce-l cauți? Martorul e aici, zice Creangă și îi face cu ochiul lui Tudor.

Când Ion Creangă a ieșit din casă, băiatul s-a urcat pe un scăunel, și-a lipit fruntea de geam și îl urmărea pe iubitul profesor. Creangă a dispărut demult în întuneric, însă doi ochi de copil continuau să-l petreacă.`,
  completare: {
    prompt: 'Completează enunțurile, folosind textul: a) Ion Creangă…; b) Tatăl și fiul…; c) Băiatul…',
    accepted: ['Ion Creangă a găsit casa elevului său.', 'Tatăl și fiul trăiau modest.', 'Băiatul era impresionat de ajutorul învățătorului.'],
  },
  cuvinte: {
    prompt: 'Scrie, pentru cuvintele date, câte un sinonim, un antonim la forma inițială: a locui, nervos (sinonime); a aduce, aici (antonime).',
    accepted: ['a trăi', 'a domicilia', 'a sta', 'iritabil', 'iritat', 'supărat', 'a duce', 'a purta', 'a transporta', 'acolo', 'colo', 'dincolo'],
  },
  enunturi: 'Scrie câte un enunț dezvoltat cu fiecare cuvânt: (1) a duce; (2) a se duce.',
  intrebari: { prompt: 'Adresează-i lui Tudor 4 întrebări directe: Cine…? Ce…? Câți…? Cum crezi…? Poți folosi formele: tău, tăi, ta, tale, ți-, te.', to: 'lui Tudor' },
  portret: 'Realizează portretul moral al lui Ion Creangă în trei enunțuri argumentate.',
  transformare: {
    prompt: 'Pune cuvintele fii, bun, schimbi, apleci, renunți la plural și rescrie enunțul: „Să fii bun, dar cu măsură, / Să nu schimbi dragostea pe ură, / Să apleci și capul, dar pe jumătate, / Să nu renunți la demnitate!”',
    accepted: 'Să fiți buni, dar cu măsură, Să nu schimbați dragostea pe ură, Să aplecați și capul, dar pe jumătate, Să nu renunțați la demnitate!',
  },
  dialog: '- Alina, trebuie să realizăm un proiect despre o personalitate renumită de la noi. Tu despre cine vrei să scrii?',
  felicitare: 'Scrie, în numele rudelor, o felicitare adresată lui Ștefan Sanduleanu (Liceul „Mircea Eliade”, Chișinău) cu ocazia obținerii medaliei de bronz la olimpiada de fizică (Iran).',
  eseu: 'Scrie, în opt enunțuri, un eseu, pornind de la afirmația lui Lev Tolstoi: „O carte bună este ca o conversație cu un om deștept”. Explică ce înseamnă pentru tine cartea, lectura; argumentează cu un exemplu din literatura română (Ion Luca Caragiale, Nicolae Dabija ș.a.) sau din viață; formulează o concluzie.',
})

export const romanianEs26a = paper({
  id: 'ro-es26-1',
  title: 'Test pentru exersare nr. 1 — Nu-mi plac dulciurile?! (gimnaziu, alolingvi)',
  titleEn: 'Practice test 1 — Romanian for minority-language schools (gymnasium)',
  sourceText: `Nu-mi plac dulciurile?!

Era odată un bunic în vârstă care asista la petrecerea de nuntă a celei mai mici nepoate. Era fericit că participă la un spectacol minunat al întregii familii. Bucuria lor îl făcea un om împlinit. Cât de frumoasă era nepoțica în rochia cea albă! Râdea din tot sufletul în timp ce tăia împreună cu soțul ei tortul monumental de caramel și ciocolată.

Când tânăra a luat și farfuria bunicului, i-a spus:
– Hai, bunicule, gustă din tortul acesta atât de bun!
– Nu, dă-l mai departe, îi spune mama sa, mereu atentă, știi doar că bunicului nu-i plac dulciurile.

A urmat apoi un moment de liniște și, dintr-o dată, s-a auzit vocea veselă a bunicului:
– Ba da, îmi plac prăjiturile! Vreau să primesc felia aceea mare și frumoasă!

Fiica sa îl privea surprinsă:
– Cum adică, îți plac prăjiturile? Dar eu știu că nu ți-au plăcut niciodată! Eu, fiica ta, am cincizeci de ani și niciodată în viața mea nu te-am văzut mâncând prăjituri…
– Da, niciodată în viața ta. Dar nu în viața mea! Adevărul e că îmi plac prăjiturile! Întotdeauna mi-au plăcut. Doar că noi trăiam greu atunci când tu și fratele tău erați mici, mai ții minte? Mama voastră nu putea să cumpere prăjituri, decât foarte rar, doar duminicile sau când era o sărbătoare mare. Lua câte una pentru fiecare dintre noi. Veneai și te așezai pe genunchii mei. Când îți vedeam ochișorii, îți dădeam ție și prăjitura mea. Mă bucuram apoi să te văd mâncând încă una. Și, pentru ca tu să fii și mai fericită, spuneam mereu: „Haide, mănâncă, fetița mea, mie nu-mi plac dulciurile!”. Iar tu savurai cu atâta plăcere prăjitura!

Povestind toate acestea, bătrânul surâdea cu blândețe.`,
  completare: {
    prompt: 'Completează enunțurile, folosind textul: a) Nepoțica…; b) Fiica bunicului…; c) Bunicul…',
    accepted: ['Nepoțica era foarte frumoasă în rochia aceea.', 'Fiica bunicului nu știa că tatălui îi plac prăjiturile.', 'Bunicul a mâncat tortul cu mare plăcere.'],
  },
  cuvinte: {
    prompt: 'Scrie, pentru cuvintele date, câte un sinonim, un antonim la forma inițială: în etate, fericit (sinonime); minciună, gălăgie (antonime).',
    accepted: ['în vârstă', 'bătrân', 'mulțumit', 'vesel', 'bucuros', 'satisfăcut', 'adevăr', 'liniște', 'tăcere'],
  },
  enunturi: 'Scrie câte un enunț dezvoltat cu fiecare cuvânt: a vedea (1); a se vedea (2).',
  intrebari: { prompt: 'Adresează-i fiicei bătrânului (personaj din text) patru întrebări directe: Ce…? Câte…? De ce…? Cum credeți…? Folosește cuvintele dumneavoastră sau vă/v-.', to: 'fiicei bătrânului' },
  portret: 'Realizează portretul moral al bunicului în trei enunțuri argumentate.',
  concluziiFirst: true,
  transformare: {
    prompt: 'Pune cuvântul prăjiturile la singular și rescrie enunțul, realizând modificările necesare: „Aceste prăjituri erau foarte gustoase și fata le mânca cu plăcere.”',
    accepted: 'Această prăjitură era foarte gustoasă și fata o mânca cu plăcere.',
  },
  dialog: '- Andrei, se spune că ocrotirea naturii este datoria fiecăruia. Tu ce părere ai?',
  felicitare: 'Scrie, în numele colegilor, o felicitare adresată lui Palii Laurențiu cu ocazia obținerii marelui premiu la Concursul Național de Științe și Inginerie.',
  eseu: 'Scrie, în opt enunțuri, un eseu la tema: „Limba română – sărbătoare a sufletului și a culturii”. Explică ce înseamnă pentru tine limba română; argumentează cu un exemplu din literatura română (Al. Mateevici, Gr. Vieru ș.a.); formulează o concluzie.',
})

export const romanianEs26b = paper({
  id: 'ro-es26-2',
  title: 'Test pentru exersare nr. 2 — Paharul (gimnaziu, alolingvi)',
  titleEn: 'Practice test 2 — Romanian for minority-language schools (gymnasium)',
  sourceText: `Paharul

Odată, un profesor a chemat în fața clasei un elev. I-a oferit un pahar cu apă și l-a întrebat:
- Cât cântărește paharul?
- Vreo două sute cincizeci de grame. Nu mai mult.
- Nu știu nici eu exact ce greutate are. Dar nu contează... Pune-l acum în palmă și întinde mâna.

Elevul a îndeplinit rugămintea.
- Dacă vei sta așa, cu mâna întinsă, vreo două-trei minute, ce se va schimba?
- Nimic.
- Dar dacă îl vei ține două ore?
- Mâna va începe să cedeze.
- Să presupunem că vei sta așa o zi întreagă. Ce va urma?

Ceilalți elevi s-au implicat și ei:
- O să-i înțepenească (împietrească) mâna. Va obosi! Va avea dureri musculare.
- Bine, a continuat profesorul. De când discutăm, greutatea paharului s-a modificat?
- Nu!
- Atunci, de unde oboseala, durerile? Care e cauza?

Elevii s-au neliniștit. Nu știau ce să răspundă.
- O să vă întreb altfel: ce ar trebui să facă colegul vostru, ca să depășească situația?
- Să scape de pahar! Să-l pună pe masă!
- Perfect! Imaginați-vă acum că acest pahar reprezintă problemele cu care vă confruntați în fiecare zi. Dacă le veți acorda prea multă atenție, problemele vor pune stăpânire pe inima și rațiunea voastră. De aceea, din când în când, trebuie să „puneți paharul jos”, adică să vă detașați, să vă distanțați, să vă odihniți mintea și să priviți lucrurile cu calm. Uneori, o pauză scurtă poate oferi o soluție mai bună decât ore întregi de frământări, de neliniște. În viață e greu uneori, dar contează cum depășim, rezolvăm problemele.`,
  completare: {
    prompt: 'Completează enunțurile, folosind textul: a) Profesorul…; b) Paharul…; c) Pauza…',
    accepted: ['Profesorul le-a dat elevilor o lecție bună.', 'Paharul simbolizează problemele noastre.', 'Pauza te ajută să privești lucrurile cu calm.'],
  },
  cuvinte: {
    prompt: 'Scrie, pentru cuvintele date, câte un sinonim, un antonim la forma inițială: a chema, a discuta (sinonime); scurt, des (antonime).',
    accepted: ['a invita', 'a pofti', 'a vorbi', 'a comunica', 'a conversa', 'a sta de vorbă', 'a dialoga', 'lung', 'rar', 'rareori', 'din când în când'],
  },
  enunturi: 'Scrie câte un enunț dezvoltat cu fiecare cuvânt: a schimba (1); a se schimba (2).',
  intrebari: { prompt: 'Adresează-le elevilor (personaje din text) patru întrebări directe: Ce…? Despre ce…? De ce…? Cum credeți…? Folosește cuvintele: voi, voastră, vostru, voștri, voastre, dumneavoastră sau vă/v-.', to: 'elevilor' },
  portret: 'Realizează portretul moral al profesorului în trei enunțuri argumentate.',
  transformare: {
    prompt: 'Pune cuvântul exemple la singular și rescrie enunțul, realizând modificările necesare: „Aceste exemple sunt utile și vor rămâne în memoria elevilor.”',
    accepted: 'Acest exemplu este util și va rămâne în memoria elevilor.',
  },
  dialog: '- Anișoara, ce sărbătoare marcăm pe 27 august?',
  felicitare: 'Scrie, în numele tatălui, o felicitare adresată lui Victor cu ocazia obținerii locului întâi la concursul tinerelor talente.',
  eseu: 'Scrie, în opt enunțuri, un eseu, pornind de la afirmația: „Succesul vine la cei care își fac cu plăcere munca”. Explică ce înseamnă pentru tine a fi om de succes; argumentează cu un exemplu din literatura română (Mihail Sadoveanu, Nicolae Dabija etc.); formulează o concluzie.',
})
