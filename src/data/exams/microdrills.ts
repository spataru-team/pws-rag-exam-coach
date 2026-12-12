import type { DrillItem, RescueSkillTag } from '@/types'

/**
 * Hand-authored practice items for Exam Rescue Mode microdrills — NOT exam content,
 * ordinary training material (see docs/superpowers/plans/2026-08-11-exam-rescue-mode.md §G).
 * Reuses the ExamItem barem shape so gradeItem() grades these exactly like exam items.
 */
export const microdrillsBySkill: Partial<Record<RescueSkillTag, DrillItem[]>> = {
  felicitare: [
    {
      id: 'drill-felicitare-1', order: 1, skillTag: 'felicitare', type: 'open', maxPoints: 5,
      prompt: 'Scrie, în numele clasei, o felicitare adresată prietenei tale Ana cu ocazia zilei de naștere. Utilizează o urare deosebită. Respectă rigorile de aranjare a textului în pagină.',
      baremRule: 'Se punctează pe sub-criterii (vezi mai jos).',
      subCriteria: [
        { id: 'adresare', title: { ru: 'Обращение и концовка', ro: 'Adresare + încheiere' }, maxPoints: 1, rule: '1 p. pentru formula de adresare + cea de încheiere.', skillTag: 'felicitare' },
        { id: 'ocazie', title: { ru: 'Повод', ro: 'Ocazia' }, maxPoints: 1, rule: '1 p. pentru indicarea ocaziei.', skillTag: 'felicitare' },
        { id: 'urare', title: { ru: 'Пожелание', ro: 'Urare' }, maxPoints: 2, rule: '2 p. pentru o urare deosebită; 1 p. pentru una simplă.', skillTag: 'felicitare' },
        { id: 'asezare', title: { ru: 'Оформление', ro: 'Așezare în pagină' }, maxPoints: 1, rule: '1 p. pentru așezarea corectă a textului în pagină.', skillTag: 'felicitare' },
      ],
    },
    {
      id: 'drill-felicitare-2', order: 2, skillTag: 'felicitare', type: 'open', maxPoints: 5,
      prompt: 'Scrie, în numele familiei, o felicitare adresată bunicii tale cu ocazia sărbătorii de 8 Martie. Utilizează o urare deosebită. Respectă rigorile de aranjare a textului în pagină.',
      baremRule: 'Se punctează pe sub-criterii (vezi mai jos).',
      subCriteria: [
        { id: 'adresare', title: { ru: 'Обращение и концовка', ro: 'Adresare + încheiere' }, maxPoints: 1, rule: '1 p.', skillTag: 'felicitare' },
        { id: 'ocazie', title: { ru: 'Повод', ro: 'Ocazia' }, maxPoints: 1, rule: '1 p.', skillTag: 'felicitare' },
        { id: 'urare', title: { ru: 'Пожелание', ro: 'Urare' }, maxPoints: 2, rule: '2 p. deosebită / 1 p. simplă.', skillTag: 'felicitare' },
        { id: 'asezare', title: { ru: 'Оформление', ro: 'Așezare în pagină' }, maxPoints: 1, rule: '1 p.', skillTag: 'felicitare' },
      ],
    },
    {
      id: 'drill-felicitare-3', order: 3, skillTag: 'felicitare', type: 'open', maxPoints: 5,
      prompt: 'Scrie, în numele colegilor, o felicitare adresată profesoarei de limba română cu ocazia Zilei Limbii Române (31 august). Utilizează o urare deosebită. Respectă rigorile de aranjare a textului în pagină.',
      baremRule: 'Se punctează pe sub-criterii (vezi mai jos).',
      subCriteria: [
        { id: 'adresare', title: { ru: 'Обращение и концовка', ro: 'Adresare + încheiere' }, maxPoints: 1, rule: '1 p.', skillTag: 'felicitare' },
        { id: 'ocazie', title: { ru: 'Повод', ro: 'Ocazia' }, maxPoints: 1, rule: '1 p.', skillTag: 'felicitare' },
        { id: 'urare', title: { ru: 'Пожелание', ro: 'Urare' }, maxPoints: 2, rule: '2 p. deosebită / 1 p. simplă.', skillTag: 'felicitare' },
        { id: 'asezare', title: { ru: 'Оформление', ro: 'Așezare în pagină' }, maxPoints: 1, rule: '1 p.', skillTag: 'felicitare' },
      ],
    },
  ],
  'transformare-gramaticala': [
    {
      id: 'drill-transformare-1', order: 1, skillTag: 'transformare-gramaticala', type: 'open', maxPoints: 5,
      prompt: 'Pune cuvântul copiii la singular și rescrie enunțul, realizând modificările necesare: „Copiii veseli au alergat repede spre casă și au povestit totul părinților."',
      baremRule: 'Câte 1 punct pentru fiecare modificare realizată corect (5 modificări). Nu se admit corectări în cuvintele modificate.',
      acceptedAnswers: ['Copilul vesel a alergat repede spre casă și a povestit totul părinților.'],
    },
    {
      id: 'drill-transformare-2', order: 2, skillTag: 'transformare-gramaticala', type: 'open', maxPoints: 5,
      prompt: 'Pune cuvântul fetele la singular și rescrie enunțul: „Fetele harnice au terminat tema și au ieșit la joacă în curte."',
      baremRule: 'Câte 1 punct pentru fiecare modificare realizată corect (5 modificări).',
      acceptedAnswers: ['Fata harnică a terminat tema și a ieșit la joacă în curte.'],
    },
    {
      id: 'drill-transformare-3', order: 3, skillTag: 'transformare-gramaticala', type: 'open', maxPoints: 5,
      prompt: 'Pune cuvântul elevii la singular și rescrie enunțul: „Elevii atenți au ascultat explicația și au notat ideile principale."',
      baremRule: 'Câte 1 punct pentru fiecare modificare realizată corect (5 modificări).',
      acceptedAnswers: ['Elevul atent a ascultat explicația și a notat ideile principale.'],
    },
    {
      id: 'drill-transformare-4', order: 4, skillTag: 'transformare-gramaticala', type: 'open', maxPoints: 5,
      prompt: 'Pune cuvântul prietenii la singular și rescrie enunțul: „Prietenii mei buni m-au ajutat mereu și m-au susținut la nevoie."',
      baremRule: 'Câte 1 punct pentru fiecare modificare realizată corect (5 modificări).',
      acceptedAnswers: ['Prietenul meu bun m-a ajutat mereu și m-a susținut la nevoie.'],
    },
  ],
  dialog: [
    {
      id: 'drill-dialog-1', order: 1, skillTag: 'dialog', type: 'open', maxPoints: 6,
      prompt: 'Continuă dialogul cu șase replici complete. Nu folosi replici de tipul: Bună ziua! La revedere! Respectă tema.\n- Andrei, ce plănuiești să faci în vacanța de vară?',
      baremRule: 'Se evaluează dialogul ca produs. Nu se acceptă replici dintr-un singur cuvânt.',
      subCriteria: [
        { id: 'lexic', title: { ru: 'Лексика', ro: 'Lexic' }, maxPoints: 2, rule: 'Lexic variat, minimum 4-5 cuvinte, corespunde temei.', skillTag: 'dialog' },
        { id: 'replici', title: { ru: 'Реплики', ro: 'Replici' }, maxPoints: 4, rule: '4 p. pentru 6 replici; 3 p. pentru 5 replici.', skillTag: 'dialog' },
      ],
    },
    {
      id: 'drill-dialog-2', order: 2, skillTag: 'dialog', type: 'open', maxPoints: 6,
      prompt: 'Continuă dialogul cu șase replici complete. Nu folosi replici de tipul: Bună ziua! La revedere! Respectă tema.\n- Maria, ai citit vreo carte interesantă în ultima vreme? Care?',
      baremRule: 'Se evaluează dialogul ca produs. Nu se acceptă replici dintr-un singur cuvânt.',
      subCriteria: [
        { id: 'lexic', title: { ru: 'Лексика', ro: 'Lexic' }, maxPoints: 2, rule: 'Lexic variat, corespunde temei.', skillTag: 'dialog' },
        { id: 'replici', title: { ru: 'Реплики', ro: 'Replici' }, maxPoints: 4, rule: '4 p. pentru 6 replici; 3 p. pentru 5 replici.', skillTag: 'dialog' },
      ],
    },
    {
      id: 'drill-dialog-3', order: 3, skillTag: 'dialog', type: 'open', maxPoints: 6,
      prompt: 'Continuă dialogul cu șase replici complete. Nu folosi replici de tipul: Bună ziua! La revedere! Respectă tema.\n- Nicu, crezi că este important să faci sport? De ce?',
      baremRule: 'Se evaluează dialogul ca produs. Nu se acceptă replici dintr-un singur cuvânt.',
      subCriteria: [
        { id: 'lexic', title: { ru: 'Лексика', ro: 'Lexic' }, maxPoints: 2, rule: 'Lexic variat, corespunde temei.', skillTag: 'dialog' },
        { id: 'replici', title: { ru: 'Реплики', ro: 'Replici' }, maxPoints: 4, rule: '4 p. pentru 6 replici; 3 p. pentru 5 replici.', skillTag: 'dialog' },
      ],
    },
  ],
  'intrebari-directe': [
    {
      id: 'drill-intrebari-1', order: 1, skillTag: 'intrebari-directe', type: 'open', maxPoints: 4,
      prompt: 'Mihai este un elev pasionat de fotbal, care se antrenează zilnic în echipa școlii. Adresează-i lui Mihai patru întrebări directe, folosind: tu/tău/ție.',
      baremRule: 'Se acordă câte un punct pentru fiecare întrebare directă adecvată.',
    },
    {
      id: 'drill-intrebari-2', order: 2, skillTag: 'intrebari-directe', type: 'open', maxPoints: 4,
      prompt: 'Doamna Popescu este bibliotecara școlii de 20 de ani și organizează cluburi de lectură pentru elevi. Adresează-i doamnei Popescu patru întrebări directe, folosind: dumneavoastră/vă.',
      baremRule: 'Se acordă câte un punct pentru fiecare întrebare directă adecvată.',
    },
    {
      id: 'drill-intrebari-3', order: 3, skillTag: 'intrebari-directe', type: 'open', maxPoints: 4,
      prompt: 'Ana a câștigat locul întâi la un concurs național de robotică. Adresează-i Anei patru întrebări directe, folosind: tu/tău/ție.',
      baremRule: 'Se acordă câte un punct pentru fiecare întrebare directă adecvată.',
    },
  ],
  'eseu-repere': [
    {
      id: 'drill-eseu-repere-1', order: 1, skillTag: 'eseu-repere', type: 'open', maxPoints: 2,
      prompt: 'Scrie un text de exact 4 enunțuri la tema „Prietenia adevărată". Respectă reperele: a) explică ce înseamnă pentru tine prietenia; b) dă un exemplu concret.',
      baremRule: '1 p. pentru fiecare reper respectat (2 repere).',
      subCriteria: [{ id: 'repere', title: { ru: 'Опоры', ro: 'Repere' }, maxPoints: 2, rule: '1 p. per reper respectat.', skillTag: 'eseu-repere' }],
    },
    {
      id: 'drill-eseu-repere-2', order: 2, skillTag: 'eseu-repere', type: 'open', maxPoints: 2,
      prompt: 'Scrie un text de exact 4 enunțuri la tema „Munca și succesul". Respectă reperele: a) explică ce înseamnă pentru tine munca; b) dă un exemplu concret.',
      baremRule: '1 p. pentru fiecare reper respectat (2 repere).',
      subCriteria: [{ id: 'repere', title: { ru: 'Опоры', ro: 'Repere' }, maxPoints: 2, rule: '1 p. per reper respectat.', skillTag: 'eseu-repere' }],
    },
    {
      id: 'drill-eseu-repere-3', order: 3, skillTag: 'eseu-repere', type: 'open', maxPoints: 2,
      prompt: 'Scrie un text de exact 4 enunțuri la tema „Natura și omul". Respectă reperele: a) explică ce înseamnă pentru tine natura; b) dă un exemplu concret.',
      baremRule: '1 p. pentru fiecare reper respectat (2 repere).',
      subCriteria: [{ id: 'repere', title: { ru: 'Опоры', ro: 'Repere' }, maxPoints: 2, rule: '1 p. per reper respectat.', skillTag: 'eseu-repere' }],
    },
  ],
  'eseu-volum': [
    {
      id: 'drill-eseu-volum-1', order: 1, skillTag: 'eseu-volum', type: 'open', maxPoints: 2,
      prompt: 'Scrie exact 4 enunțuri despre cartea ta preferată.',
      baremRule: '2 p. pentru exact 4 enunțuri; 1 p. pentru 3 enunțuri; 0 p. pentru mai puțin.',
      subCriteria: [{ id: 'volum', title: { ru: 'Объём', ro: 'Volum' }, maxPoints: 2, rule: '2 p. pentru 4 enunțuri; 1 p. pentru 3.', skillTag: 'eseu-volum' }],
    },
    {
      id: 'drill-eseu-volum-2', order: 2, skillTag: 'eseu-volum', type: 'open', maxPoints: 2,
      prompt: 'Scrie exact 4 enunțuri despre orașul/satul tău natal.',
      baremRule: '2 p. pentru exact 4 enunțuri; 1 p. pentru 3 enunțuri; 0 p. pentru mai puțin.',
      subCriteria: [{ id: 'volum', title: { ru: 'Объём', ro: 'Volum' }, maxPoints: 2, rule: '2 p. pentru 4 enunțuri; 1 p. pentru 3.', skillTag: 'eseu-volum' }],
    },
    {
      id: 'drill-eseu-volum-3', order: 3, skillTag: 'eseu-volum', type: 'open', maxPoints: 2,
      prompt: 'Scrie exact 4 enunțuri despre un hobby pe care îl practici.',
      baremRule: '2 p. pentru exact 4 enunțuri; 1 p. pentru 3 enunțuri; 0 p. pentru mai puțin.',
      subCriteria: [{ id: 'volum', title: { ru: 'Объём', ro: 'Volum' }, maxPoints: 2, rule: '2 p. pentru 4 enunțuri; 1 p. pentru 3.', skillTag: 'eseu-volum' }],
    },
  ],
  // P1 skills — added with the grade-10 summative models (romanian-10-summative.ts), which test
  // them; until then a route skill with no drills was kept out of the route (rescueService).
  'completare-text': [
    {
      id: 'drill-completare-1', order: 1, skillTag: 'completare-text', type: 'open', maxPoints: 3,
      prompt: 'Citește: „Biblioteca școlii s-a mutat în sala de la etajul doi. Acum are calculatoare noi și un colț pentru lectură. Elevii pot împrumuta cărți de luni până vineri.” Transcrie enunțurile care indică: a. unde se află biblioteca; b. ce s-a schimbat în ea; c. când se pot împrumuta cărți.',
      baremRule: 'Câte 1 punct pentru fiecare enunț transcris corect (3 enunțuri).',
      acceptedAnswers: ['Biblioteca școlii s-a mutat în sala de la etajul doi.', 'Acum are calculatoare noi și un colț pentru lectură.', 'Elevii pot împrumuta cărți de luni până vineri.'],
    },
    {
      id: 'drill-completare-2', order: 2, skillTag: 'completare-text', type: 'open', maxPoints: 3,
      prompt: 'Citește: „Mihai s-a trezit devreme, pentru că avea concurs. A luat micul dejun în grabă. La concurs, a obținut locul al doilea.” Completează enunțurile, folosind textul: a) Mihai s-a trezit devreme...; b) Micul dejun...; c) La concurs...',
      baremRule: 'Câte 1 punct pentru fiecare enunț completat corect, conform textului.',
      acceptedAnswers: ['Mihai s-a trezit devreme, pentru că avea concurs.', 'Micul dejun l-a luat în grabă.', 'La concurs, a obținut locul al doilea.'],
    },
    {
      id: 'drill-completare-3', order: 3, skillTag: 'completare-text', type: 'open', maxPoints: 3,
      prompt: 'Citește: „Voluntarii au plantat o sută de copaci lângă școală. Primarul le-a mulțumit în fața tuturor. Anul viitor, ei vor curăța malul râului.” Transcrie enunțurile care indică: a. ce au făcut voluntarii; b. cine le-a mulțumit; c. ce planuri au.',
      baremRule: 'Câte 1 punct pentru fiecare enunț transcris corect (3 enunțuri).',
      acceptedAnswers: ['Voluntarii au plantat o sută de copaci lângă școală.', 'Primarul le-a mulțumit în fața tuturor.', 'Anul viitor, ei vor curăța malul râului.'],
    },
  ],
  'sinonime-antonime': [
    {
      id: 'drill-sinonime-1', order: 1, skillTag: 'sinonime-antonime', type: 'short', maxPoints: 4,
      prompt: 'Scrie câte un sinonim pentru: frumos, a începe; și câte un antonim pentru: vesel, a urca. Separă răspunsurile prin virgulă.',
      baremRule: 'Câte 1 punct pentru fiecare cuvânt corect.',
      acceptedAnswers: ['minunat', 'încântător', 'arătos', 'chipeș', 'a porni', 'a demara', 'a iniția', 'trist', 'abătut', 'posomorât', 'a coborî'],
    },
    {
      id: 'drill-sinonime-2', order: 2, skillTag: 'sinonime-antonime', type: 'short', maxPoints: 4,
      prompt: 'Scrie câte un sinonim pentru: curajos, a vorbi; și câte un antonim pentru: aproape, a câștiga. Separă răspunsurile prin virgulă.',
      baremRule: 'Câte 1 punct pentru fiecare cuvânt corect.',
      acceptedAnswers: ['viteaz', 'îndrăzneț', 'brav', 'neînfricat', 'a grăi', 'a spune', 'a discuta', 'a conversa', 'departe', 'a pierde'],
    },
    {
      id: 'drill-sinonime-3', order: 3, skillTag: 'sinonime-antonime', type: 'short', maxPoints: 4,
      prompt: 'Scrie câte un sinonim pentru: liniștit, a privi; și câte un antonim pentru: bogat, a intra. Separă răspunsurile prin virgulă.',
      baremRule: 'Câte 1 punct pentru fiecare cuvânt corect.',
      acceptedAnswers: ['calm', 'tihnit', 'potolit', 'senin', 'a se uita', 'a contempla', 'a observa', 'sărac', 'nevoiaș', 'a ieși'],
    },
  ],
  'enunt-reflexiv': [
    {
      id: 'drill-enunt-1', order: 1, skillTag: 'enunt-reflexiv', type: 'open', maxPoints: 2,
      prompt: 'Scrie câte un enunț dezvoltat cu fiecare expresie: a-și da silința; a pune la inimă.',
      baremRule: 'Câte 1 punct pentru fiecare enunț dezvoltat în care expresia este folosită corect.',
    },
    {
      id: 'drill-enunt-2', order: 2, skillTag: 'enunt-reflexiv', type: 'open', maxPoints: 2,
      prompt: 'Scrie câte un enunț dezvoltat cu fiecare cuvânt: a aminti; a-și aminti.',
      baremRule: 'Câte 1 punct pentru fiecare enunț dezvoltat corect; verbul reflexiv trebuie folosit cu pronumele potrivit.',
    },
    {
      id: 'drill-enunt-3', order: 3, skillTag: 'enunt-reflexiv', type: 'open', maxPoints: 3,
      prompt: 'Scrie câte un enunț dezvoltat cu fiecare expresie: din când în când; a ține minte; a da de veste.',
      baremRule: 'Câte 1 punct pentru fiecare enunț dezvoltat în care expresia este folosită corect.',
    },
  ],
  concluzii: [
    {
      id: 'drill-concluzii-1', order: 1, skillTag: 'concluzii', type: 'open', maxPoints: 2,
      prompt: 'Citește: „Ion a pierdut meciul, dar a doua zi a venit primul la antrenament.” Alege titlul potrivit și argumentează alegerea într-un enunț: „Înfrângerea”; „Încă o încercare”; „Meciul”.',
      baremRule: '1 p. pentru alegerea titlului; 1 p. pentru argumentul legat de text.',
    },
    {
      id: 'drill-concluzii-2', order: 2, skillTag: 'concluzii', type: 'open', maxPoints: 3,
      prompt: 'Citește: „Maria a găsit pe stradă un portofel cu acte și bani. S-a oprit și s-a uitat în jur.” Propune, în trei enunțuri, un final al întâmplării.',
      baremRule: 'Câte 1 punct pentru fiecare enunț logic legat de text (3 enunțuri).',
    },
    {
      id: 'drill-concluzii-3', order: 3, skillTag: 'concluzii', type: 'open', maxPoints: 3,
      prompt: 'Formulează, în trei enunțuri, concluzia care reiese din proverbul „Cine se scoală de dimineață departe ajunge”.',
      baremRule: 'Câte 1 punct pentru fiecare enunț care formulează o concluzie adecvată.',
    },
  ],
  'portret-caracterizare': [
    {
      id: 'drill-portret-1', order: 1, skillTag: 'portret-caracterizare', type: 'open', maxPoints: 4,
      prompt: 'Citește: „Elena împarte mereu gustarea cu colegii. Când cineva lipsește, îi trimite temele. La olimpiadă a învățat zile întregi.” Numește patru trăsături ale Elenei și argumentează fiecare printr-o faptă din text.',
      baremRule: 'Câte 1 punct pentru fiecare trăsătură argumentată cu o faptă din text.',
      acceptedAnswers: ['generoasă', 'grijulie', 'săritoare', 'harnică', 'perseverentă'],
    },
    {
      id: 'drill-portret-2', order: 2, skillTag: 'portret-caracterizare', type: 'open', maxPoints: 4,
      prompt: 'Caracterizează, în patru enunțuri argumentate, un personaj dintr-o operă studiată în clasa a X-a (de exemplu, Ghiță din „Moara cu noroc” sau Dan din „Dan, căpitan de plai”).',
      baremRule: 'Câte 1 punct pentru fiecare trăsătură argumentată cu o faptă a personajului.',
    },
    {
      id: 'drill-portret-3', order: 3, skillTag: 'portret-caracterizare', type: 'open', maxPoints: 4,
      prompt: 'Descrie, în patru enunțuri, un prieten: două trăsături fizice și două trăsături morale, fiecare cu un exemplu.',
      baremRule: '1 p. pentru fiecare trăsătură (2 fizice + 2 morale), cu exemplu.',
    },
  ],
  'eseu-coerenta': [
    {
      id: 'drill-coerenta-1', order: 1, skillTag: 'eseu-coerenta', type: 'open', maxPoints: 2,
      prompt: 'Leagă enunțurile într-un text coerent, folosind conectori (în primul rând, de asemenea, prin urmare, în concluzie): „Lectura dezvoltă vocabularul. Lectura ne învață să gândim. Trebuie să citim zilnic.”',
      baremRule: '2 p. pentru un text coerent cu cel puțin trei conectori folosiți corect; 1 p. pentru coerență parțială.',
      subCriteria: [{ id: 'coerenta', title: { ru: 'Связность', ro: 'Coerență' }, maxPoints: 2, rule: '2 p. coerență deplină; 1 p. parțială.', skillTag: 'eseu-coerenta' }],
    },
    {
      id: 'drill-coerenta-2', order: 2, skillTag: 'eseu-coerenta', type: 'open', maxPoints: 2,
      prompt: 'Scrie un paragraf din patru enunțuri despre voluntariat: o idee, un argument, un exemplu și o concluzie, legate prin conectori.',
      baremRule: '2 p. pentru un paragraf în care ideea, argumentul, exemplul și concluzia se leagă logic; 1 p. pentru coerență parțială.',
      subCriteria: [{ id: 'coerenta', title: { ru: 'Связность', ro: 'Coerență' }, maxPoints: 2, rule: '2 p. coerență deplină; 1 p. parțială.', skillTag: 'eseu-coerenta' }],
    },
    {
      id: 'drill-coerenta-3', order: 3, skillTag: 'eseu-coerenta', type: 'open', maxPoints: 2,
      prompt: 'Rescrie enunțurile în ordinea logică și leagă-le într-un paragraf: „În concluzie, sportul ne face mai puternici. Mai întâi, sportul întărește corpul. Apoi, el ne învață disciplina.”',
      baremRule: '2 p. pentru ordinea logică și legarea corectă; 1 p. pentru ordine corectă fără legare.',
      subCriteria: [{ id: 'coerenta', title: { ru: 'Связность', ro: 'Coerență' }, maxPoints: 2, rule: '2 p. coerență deplină; 1 p. parțială.', skillTag: 'eseu-coerenta' }],
    },
  ],
}

export function microdrillsForSkill(tag: RescueSkillTag): DrillItem[] {
  return microdrillsBySkill[tag] ?? []
}
