import type { ExamItem, ExamPaper } from '@/types'

/**
 * Romanian (alolingvi), grade 10 — two MODEL summative papers ("Evaluare sumativă").
 *
 * Grade 10 has no national exam. The textbook (ctice 711, Știința 2026) ends every unit
 * with an "Evaluare sumativă" of 60 points: a reading text, then — transcribe from the text
 * (3 p), synonyms (6 p), sentences with expressions (3 p), four direct questions (4 p), choose
 * and argue a title (2 p), characterize a character (6 p), propose an ending (3 p), a grammar
 * task (3 p), a short communicative task (4 p), a 10-sentence essay on a quotation with
 * conditions a–f (20 p) and correctness (6 p). Total 60 p (textbook p. 59–60).
 *
 * These two papers follow that STRUCTURE and point split, but the reading texts are
 * ORIGINAL (written for this app), so no copyrighted literary fragment is republished.
 * The essay quotations are the ones the textbook itself prints (p. 71, p. 157).
 * The textbook prints points per task but no barem: the scoring rules below are
 * PEDAGOGICAL, modelled on the ANCE grade-9 barems (see romanian-sb26.ts), not official.
 */

function essay(prefix: string, order: number, quote: string): ExamItem {
  return {
    id: `${prefix}-${order}`, order, type: 'open', maxPoints: 20,
    prompt: `Scrie, în zece enunțuri, un eseu, având drept reper afirmația: ${quote} Respectă condițiile: a. explică ideea afirmației; b. prezintă două argumente; c. exprimă-ți opinia; d. folosește un exemplu; e. formulează o concluzie; f. intitulează textul.`,
    baremRule: 'Se punctează pe sub-criterii (vezi mai jos).',
    subCriteria: [
      { id: 'repere', title: { ru: 'Соблюдение условий a–f', ro: 'Respectarea condițiilor a–f' }, maxPoints: 10,
        rule: 'a. explicarea ideii – 2 p.; b. două argumente – 4 p. (câte 2 p.); c. opinia – 1 p.; d. exemplul – 1 p.; e. concluzia – 1 p.; f. titlul – 1 p.', skillTag: 'eseu-repere' },
      { id: 'coerenta', title: { ru: 'Связность', ro: 'Coerență' }, maxPoints: 4,
        rule: '4 p. coerență deplină; 2 p. coerență parțială; 0 p. lipsă de coerență.', skillTag: 'eseu-coerenta' },
      { id: 'volum', title: { ru: 'Объём', ro: 'Volum' }, maxPoints: 6,
        rule: '6 p. pentru 10 enunțuri; 4 p. pentru 8–9 enunțuri; 2 p. pentru 6–7 enunțuri; 0 p. pentru mai puțin de 6.', skillTag: 'eseu-volum' },
    ],
  }
}

function correctness(prefix: string, order: number): ExamItem {
  return {
    id: `${prefix}-${order}`, order, type: 'correctness', maxPoints: 6, skillTag: 'corectitudine',
    prompt: 'Corectitudinea exprimării în întreaga lucrare.',
    baremRule: '6 p. pentru 0–3 greșeli; 5 p. pentru 4–7; 4 p. pentru 8–11; 3 p. pentru 12–15; 2 p. pentru 16–19; 1 p. pentru 20–23. Estimare cu încredere redusă.',
  }
}

function dialog(prefix: string, order: number, situation: string): ExamItem {
  return {
    id: `${prefix}-${order}`, order, type: 'open', maxPoints: 4,
    prompt: `Alcătuiește un dialog din șase replici: ${situation}`,
    baremRule: 'Se punctează pe sub-criterii (vezi mai jos).',
    subCriteria: [
      { id: 'lexic', title: { ru: 'Лексика', ro: 'Lexic' }, maxPoints: 1, rule: 'Lexic variat care corespunde temei.', skillTag: 'dialog' },
      { id: 'replici', title: { ru: 'Реплики', ro: 'Replici' }, maxPoints: 3, rule: '3 p. pentru 6 replici; 2 p. pentru 4–5 replici; 1 p. pentru 2–3 replici.', skillTag: 'dialog' },
    ],
  }
}

export const romanian10SummativeA: ExamPaper = {
  id: 'ro10-sa',
  subjectId: 'romanian',
  year: 2026,
  grade: 10,
  source: 'model',
  title: 'Evaluare sumativă, cl. a X-a — model A: Biblioteca din pod',
  titleI18n: { en: 'Summative test, grade 10 — model A: «Biblioteca din pod»' },
  timeLimitMin: 90,
  totalPoints: 60,
  sourceText: `Biblioteca din pod

În vara aceea, Andrei a ajuns la bunicul său, într-un sat de lângă Orhei, cu o singură dorință: să plece cât mai repede înapoi la oraș. Telefonul nu prindea semnal decât lângă fântână, iar zilele i se păreau nesfârșite. În primele zile, dormea până la prânz și se plimba fără rost prin livadă.

Bunicul Ion fusese, timp de patruzeci de ani, învățător în sat. Era un om înalt, cu mustața albă și cu o voce liniștită, care nu ridica niciodată tonul. Într-o seară, când a început să plouă, i-a spus nepotului:
– Urcă în pod. Lângă fereastra mică vei găsi o ladă de lemn. Ce e acolo e al tău.

Andrei a urcat mai mult din plictiseală. În ladă erau cărți vechi, cu colțurile îndoite și cu foi îngălbenite: Creangă, Eminescu, Jules Verne, un atlas cu hărți desenate de mână. Pe prima pagină a fiecărei cărți, bunicul scrisese data la care o citise. A deschis o carte de aventuri și s-a oprit abia când s-a lăsat întunericul.

De atunci, în fiecare după-amiază, Andrei urca în pod. Seara, îi povestea bunicului ce a citit, iar bătrânul asculta zâmbind și punea întrebări la care nepotul nu se gândise. Uneori discutau până târziu, în liniștea casei, despre oameni curajoși și despre țări îndepărtate.

La sfârșitul verii, când a venit autobuzul, Andrei a luat cu el două cărți din ladă.
– Ți le dau cu o condiție, a zis bunicul. Când le termini, să le dai altcuiva. O carte citită de un singur om e o carte pe jumătate închisă.

Andrei a promis. Pe drum spre oraș, n-a mai scos telefonul din buzunar.`,
  items: [
    { id: 'ro10sa-1', order: 1, type: 'open', maxPoints: 3, skillTag: 'completare-text',
      prompt: 'Transcrie, din text, enunțurile care indică: a. locul unde se aflau cărțile; b. cum își petrecea Andrei primele zile; c. condiția pusă de bunic.',
      baremRule: 'Câte 1 punct pentru fiecare enunț transcris corect (3 enunțuri).',
      acceptedAnswers: [
        'Lângă fereastra mică vei găsi o ladă de lemn.',
        'În primele zile, dormea până la prânz și se plimba fără rost prin livadă.',
        'Când le termini, să le dai altcuiva.',
      ] },
    { id: 'ro10sa-2', order: 2, type: 'short', maxPoints: 6, skillTag: 'sinonime-antonime',
      prompt: 'Scrie câte un sinonim pentru: liniște, a privi, bucurie; și câte un antonim pentru: vechi, a deschide, întuneric. Separă răspunsurile prin virgulă.',
      baremRule: 'Câte 1 punct pentru fiecare cuvânt corect (6 cuvinte).',
      acceptedAnswers: [
        'calm', 'pace', 'tăcere', 'acalmie', 'seninătate',
        'a se uita', 'a contempla', 'a observa', 'a examina',
        'veselie', 'fericire', 'mulțumire', 'încântare',
        'nou', 'modern', 'tânăr', 'recent',
        'a închide', 'a astupa',
        'lumină', 'zi',
      ] },
    { id: 'ro10sa-3', order: 3, type: 'open', maxPoints: 3, skillTag: 'enunt-reflexiv',
      prompt: 'Scrie câte un enunț dezvoltat cu fiecare expresie: a ridica tonul; fără rost; a se lăsa întunericul.',
      baremRule: 'Câte 1 punct pentru fiecare enunț dezvoltat în care expresia este folosită corect.' },
    { id: 'ro10sa-4', order: 4, type: 'open', maxPoints: 4, skillTag: 'intrebari-directe',
      prompt: 'Adresează-i bunicului Ion patru întrebări directe, având drept reper conținutul textului: Ce ...? De ce ...? Când ...? Cum ...?',
      baremRule: 'Câte 1 punct pentru fiecare întrebare directă formulată corect, cu semnul întrebării, legată de text.' },
    { id: 'ro10sa-5', order: 5, type: 'open', maxPoints: 2, skillTag: 'concluzii',
      prompt: 'Selectează unul dintre titlurile care ilustrează mesajul textului și argumentează alegerea într-un enunț: „O vară fără semnal”; „Lada cu cărți”; „Cartea care se dă mai departe”.',
      baremRule: '1 p. pentru alegerea titlului; 1 p. pentru argumentul legat de text.' },
    { id: 'ro10sa-6', order: 6, type: 'open', maxPoints: 6, skillTag: 'portret-caracterizare',
      prompt: 'Caracterizează-l pe bunicul Ion în patru enunțuri argumentate, exprimându-ți atitudinea față de el.',
      baremRule: '4 p. pentru patru trăsături argumentate cu fapte din text (câte 1 p.); 1 p. pentru atitudinea exprimată; 1 p. pentru coerență.',
      acceptedAnswers: ['răbdător', 'înțelept', 'calm', 'iubitor de carte', 'generos'] },
    { id: 'ro10sa-7', order: 7, type: 'open', maxPoints: 3, skillTag: 'concluzii',
      prompt: 'Propune, în trei enunțuri, ce s-a întâmplat cu cele două cărți după ce Andrei le-a citit.',
      baremRule: 'Câte 1 punct pentru fiecare enunț logic legat de conținutul textului (3 enunțuri).' },
    { id: 'ro10sa-8', order: 8, type: 'short', maxPoints: 3, skillTag: 'transformare-gramaticala',
      prompt: 'Scrie verbele la modul indicativ, timpul perfect compus, persoana I singular: a citi, a urca, a promite. Separă răspunsurile prin virgulă.',
      baremRule: 'Câte 1 punct pentru fiecare formă corectă.',
      acceptedAnswers: ['am citit', 'am urcat', 'am promis'] },
    dialog('ro10sa', 9, 'Andrei îi propune unui coleg să citească una dintre cărțile primite de la bunic.'),
    essay('ro10sa', 10, '„Cartea este ca un izvor nesecat, fiecare dintre noi sorbind din ea după puterea noastră de înțelegere.” (Lucian Blaga)'),
    correctness('ro10sa', 11),
  ],
}

export const romanian10SummativeB: ExamPaper = {
  id: 'ro10-sb',
  subjectId: 'romanian',
  year: 2026,
  grade: 10,
  source: 'model',
  title: 'Evaluare sumativă, cl. a X-a — model B: Sâmbăta de la centrul de zi',
  titleI18n: { en: 'Summative test, grade 10 — model B: «Sâmbăta de la centrul de zi»' },
  timeLimitMin: 90,
  totalPoints: 60,
  sourceText: `Sâmbăta de la centrul de zi

Când diriginta a anunțat că clasa a X-a va merge, în fiecare sâmbătă, ca voluntari la centrul de zi pentru vârstnici, Ana a oftat. Avea alte planuri: antrenamentul de dans, cumpărăturile cu prietenele, filmul de seară. A acceptat doar pentru că nu voia să-și dezamăgească colegii.

Prima vizită a fost stângace. Ana nu știa ce să spună și stătea lângă ușă, cu mâinile în buzunare. Atunci o femeie mică de statură, cu ochelari groși și cu un batic albastru, i-a făcut semn să se apropie.
– Eu sunt Elena. Știi să joci table? Nu? Atunci te învăț eu.

Doamna Elena fusese profesoară de muzică. Avea optzeci și doi de ani, dar își amintea numele tuturor elevilor ei. Le povestea voluntarilor despre concertele de odinioară și, uneori, cânta încet, cu o voce subțire, dar curată. Ana a observat că, atunci când cânta, celelalte bătrâne se opreau din vorbit și zâmbeau.

Peste o lună, Ana a adus la centru o boxă mică și un telefon plin cu cântece vechi, găsite cu ajutorul doamnei Elena. Sâmbăta următoare, sala a fost plină. Câțiva bătrâni au dansat, iar cei care nu se puteau ridica băteau ritmul cu palmele.

La plecare, doamna Elena a strâns-o de mână:
– Voi credeți că veniți să ne ajutați pe noi. Dar, de fapt, ne ajutăm unii pe alții.

În ziua aceea, Ana a renunțat la antrenamentul de sâmbătă. L-a mutat duminica.`,
  items: [
    { id: 'ro10sb-1', order: 1, type: 'open', maxPoints: 3, skillTag: 'completare-text',
      prompt: 'Transcrie, din text, enunțurile care indică: a. de ce a acceptat Ana să meargă la centru; b. cum s-a comportat Ana la prima vizită; c. ce profesie a avut doamna Elena.',
      baremRule: 'Câte 1 punct pentru fiecare enunț transcris corect (3 enunțuri).',
      acceptedAnswers: [
        'A acceptat doar pentru că nu voia să-și dezamăgească colegii.',
        'Ana nu știa ce să spună și stătea lângă ușă, cu mâinile în buzunare.',
        'Doamna Elena fusese profesoară de muzică.',
      ] },
    { id: 'ro10sb-2', order: 2, type: 'short', maxPoints: 6, skillTag: 'sinonime-antonime',
      prompt: 'Scrie câte un sinonim pentru: a ajuta, a zâmbi, a observa; și câte un antonim pentru: plin, a se apropia, curat. Separă răspunsurile prin virgulă.',
      baremRule: 'Câte 1 punct pentru fiecare cuvânt corect (6 cuvinte).',
      acceptedAnswers: [
        'a sprijini', 'a susține', 'a sluji', 'a da o mână de ajutor',
        'a surâde',
        'a remarca', 'a vedea', 'a constata', 'a sesiza', 'a băga de seamă',
        'gol', 'liber', 'pustiu',
        'a se depărta', 'a se îndepărta',
        'murdar', 'impur',
      ] },
    { id: 'ro10sb-3', order: 3, type: 'open', maxPoints: 3, skillTag: 'enunt-reflexiv',
      prompt: 'Scrie câte un enunț dezvoltat cu fiecare expresie: a face semn; a bate ritmul; a da o mână de ajutor.',
      baremRule: 'Câte 1 punct pentru fiecare enunț dezvoltat în care expresia este folosită corect.' },
    { id: 'ro10sb-4', order: 4, type: 'open', maxPoints: 4, skillTag: 'intrebari-directe',
      prompt: 'Adresează-i doamnei Elena patru întrebări directe, având drept reper conținutul textului: Ce ...? De ce ...? Cine ...? Cum ...?',
      baremRule: 'Câte 1 punct pentru fiecare întrebare directă formulată corect, cu semnul întrebării, legată de text.' },
    { id: 'ro10sb-5', order: 5, type: 'open', maxPoints: 2, skillTag: 'concluzii',
      prompt: 'Selectează unul dintre titlurile care ilustrează mesajul textului și argumentează alegerea într-un enunț: „Lecția de table”; „Ne ajutăm unii pe alții”; „Cântecul de sâmbătă”.',
      baremRule: '1 p. pentru alegerea titlului; 1 p. pentru argumentul legat de text.' },
    { id: 'ro10sb-6', order: 6, type: 'open', maxPoints: 6, skillTag: 'portret-caracterizare',
      prompt: 'Caracterizează-o pe Ana în patru enunțuri argumentate, exprimându-ți atitudinea față de ea.',
      baremRule: '4 p. pentru patru trăsături argumentate cu fapte din text (câte 1 p.); 1 p. pentru atitudinea exprimată; 1 p. pentru coerență.',
      acceptedAnswers: ['responsabilă', 'timidă la început', 'inventivă', 'empatică', 'capabilă să se schimbe'] },
    { id: 'ro10sb-7', order: 7, type: 'open', maxPoints: 3, skillTag: 'concluzii',
      prompt: 'Propune, în trei enunțuri, cum ar putea continua voluntariatul clasei a X-a la centrul de zi.',
      baremRule: 'Câte 1 punct pentru fiecare enunț logic legat de conținutul textului (3 enunțuri).' },
    { id: 'ro10sb-8', order: 8, type: 'short', maxPoints: 3, skillTag: 'transformare-gramaticala',
      prompt: 'Formează numeralul multiplicativ de la: doi, trei, zece. Separă răspunsurile prin virgulă.',
      baremRule: 'Câte 1 punct pentru fiecare formă corectă.',
      acceptedAnswers: ['îndoit', 'întreit', 'înzecit'] },
    dialog('ro10sb', 9, 'Ana îi convinge pe colegi să aducă muzică la centrul de zi.'),
    essay('ro10sb', 10, '„Fii tu schimbarea pe care vrei să o vezi în lume.” (Mahatma Gandhi)'),
    correctness('ro10sb', 11),
  ],
}
