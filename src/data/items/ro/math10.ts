import type { QuickItemTranslation } from '@/types'

/**
 * Romanian versions of the grade 10 mathematics items, worded with the terms of the Romanian edition of the
 * same textbook (ctice 642). Only the words differ: every formula is the original's LaTeX and the answer keys
 * are untouched.
 */
export const math10Ro: Record<string, QuickItemTranslation> = {
  // m3-t1
  'm10m3-t1-1': { prompt: 'Calculați $\\sqrt[3]{-27}$.' },
  'm10m3-t1-2': { prompt: 'Calculați $\\sqrt{12}\\cdot\\sqrt{3}$.' },
  'm10m3-t1-3': { prompt: 'Simplificați: $\\sqrt{50}-\\sqrt{8}$.' },
  'm10m3-t1-4': { prompt: 'Raționalizați numitorul: $\\frac{6}{\\sqrt{3}}$.' },
  'm10m3-t1-5': { prompt: 'Simplificați $\\sqrt{x^2}$ pentru orice număr real $x$.' },
  'm10m3-t1-6': { prompt: 'Simplificați expresia, scriind fiecare transformare pe un rând nou.' },
  'm10m3-t1-7': { prompt: 'Pentru ce valori ale lui $n$ radicalul $\\sqrt[n]{a}$ este definit pentru $a$ negativ?', options: ['Pentru $n$ impar', 'Pentru $n$ par', 'Pentru orice $n$', 'Pentru niciun $n$'] },
  // m3-t2
  'm10m3-t2-1': { prompt: 'Calculați $27^{\\frac{2}{3}}$.' },
  'm10m3-t2-2': { prompt: 'Calculați $16^{-\\frac{3}{4}}$.' },
  'm10m3-t2-3': { prompt: 'Calculați $8^{\\frac{1}{3}}\\cdot 4^{\\frac{1}{2}}$.' },
  'm10m3-t2-4': { prompt: 'Simplificați $x^{\\frac{1}{2}}\\cdot x^{\\frac{3}{2}}$, $x>0$.' },
  'm10m3-t2-5': { prompt: 'Comparați numerele $2^{\\sqrt{3}}$ și $2^{1{,}7}$.', options: ['$2^{\\sqrt{3}}>2^{1{,}7}$', '$2^{\\sqrt{3}}<2^{1{,}7}$', '$2^{\\sqrt{3}}=2^{1{,}7}$', 'Nu pot fi comparate'] },
  'm10m3-t2-6': { prompt: 'Calculați pas cu pas.' },
  // m3-t3
  'm10m3-t3-1': { prompt: 'Calculați $\\log_2 32$.' },
  'm10m3-t3-2': { prompt: 'Calculați $\\lg 0{,}01$.' },
  'm10m3-t3-3': { prompt: 'Calculați $\\log_3 18-\\log_3 2$.' },
  'm10m3-t3-4': { prompt: 'Calculați $3^{\\log_3 7}$.' },
  'm10m3-t3-5': { prompt: 'Calculați $\\log_{\\frac{1}{2}} 8$.' },
  'm10m3-t3-6': { prompt: 'Calculați pas cu pas, utilizând proprietățile logaritmilor.' },
  'm10m3-t3-7': { prompt: 'Cu ce este egal $\\log_a 1$ pentru $a>0$, $a\\ne 1$?', options: ['$0$', '$1$', '$a$', 'Nu este definit'] },
  // m4-t1
  'm10m4-t1-1': { prompt: 'Unghiurile $AOC$ și $COB$ sunt adiacente suplementare, $\\angle AOC=125°$. Aflați măsura unghiului $COB$ (în grade).' },
  'm10m4-t1-2': { prompt: 'Dreptele $AB$ și $CD$ se intersectează în punctul $O$, $\\angle AOC=38°$. Aflați măsura unghiului $BOD$, opus la vârf cu acesta (în grade).' },
  'm10m4-t1-3': { prompt: 'Dreptele $AB$ și $CD$ sunt paralele, iar o secantă le intersectează în punctele $E$ și $F$. $\\angle AEF=64°$. Aflați măsura unghiului $EFD$ (în grade).' },
  'm10m4-t1-4': { prompt: 'Dreptele $AB$ și $CD$ sunt paralele, iar o secantă le intersectează în punctele $E$ și $F$. $\\angle BEF=108°$. Aflați măsura unghiului $EFD$ (în grade).' },
  'm10m4-t1-5': { prompt: 'În triunghiul $ABC$, $\\angle A=62°$, $\\angle B=48°$. Punctul $D$ aparține prelungirii laturii $AC$ dincolo de punctul $C$. Aflați măsura unghiului exterior $BCD$ (în grade).' },
  'm10m4-t1-6': { prompt: 'Semidreapta $OB$ este bisectoarea unghiului $AOC$, iar semidreapta $OD$ este situată în interiorul unghiului $AOB$. $\\angle AOD=30°$, $\\angle DOC=80°$. Aflați măsura unghiului $BOD$ (în grade).' },
  // m4-t2
  'm10m4-t2-1': { prompt: 'Măsura unghiului înscris $BAC$ este de $35°$. Aflați măsura unghiului la centru $BOC$, corespunzător aceluiași arc (în grade).' },
  'm10m4-t2-2': { prompt: 'Punctele $A$, $B$, $C$ și $D$ aparțin cercului, $\\angle BAC=43°$. Aflați măsura unghiului $BDC$ (în grade).' },
  'm10m4-t2-3': { prompt: 'Punctele $A$, $B$ și $C$ aparțin cercului, $AC$ este diametru, $\\angle BAC=28°$. Aflați măsura unghiului $ACB$ (în grade).' },
  'm10m4-t2-4': { prompt: 'Dreptele $BA$ și $BC$ sunt tangente la cercul cu centrul $O$ în punctele $A$ și $C$, $\\angle AOC=130°$. Aflați măsura unghiului $ABC$ (în grade).' },
  'm10m4-t2-5': { prompt: 'Dreptele $BA$ și $BC$ sunt tangente la cerc în punctele $A$ și $C$, $\\angle ABC=60°$, $AB=9$ cm. Aflați lungimea coardei $AC$ (în cm).' },
  'm10m4-t2-6': { prompt: 'Coardele $AC$ și $BD$ se intersectează în punctul $E$. $AE=4$ cm, $EC=6$ cm, $BE=3$ cm. Aflați lungimea segmentului $ED$ (în cm).' },
  'm10m4-t2-7': { prompt: 'Două cercuri cu razele de 12 cm și 20 cm sunt tangente exterior. Aflați distanța dintre centrele lor $O$ și $P$ (în cm).' },
  // m4-t3
  'm10m4-t3-1': { prompt: 'Perimetrul triunghiului isoscel $ABC$ este de 50 cm, iar baza $AB=14$ cm. Aflați lungimea laturii $AC$ (în cm).' },
  'm10m4-t3-2': { prompt: 'În triunghiul isoscel $ABC$, $AB=BC$, $\\angle B=40°$. Aflați măsura unghiului $A$ (în grade).' },
  'm10m4-t3-3': { prompt: 'Segmentele $AB$ și $CD$ sunt împărțite în jumătăți de punctul lor de intersecție $O$, $BD=9$ cm. Aflați lungimea segmentului $AC$ (în cm).' },
  'm10m4-t3-4': { prompt: 'Perimetrul triunghiului isoscel $ABC$ este de 36 cm, iar baza $AB$ este cu 3 cm mai scurtă decât fiecare dintre celelalte două laturi. Aflați înălțimea $CD$, corespunzătoare bazei (în cm).' },
  'm10m4-t3-5': { prompt: 'Lungimile laturilor unui triunghi se raportă ca $3:4:5$, iar perimetrul lui este de 48 cm. Aflați lungimea celei mai mari laturi $AB$ (în cm).' },
  'm10m4-t3-6': { prompt: 'În desen, $AB=AD$ și $\\angle BAC=\\angle CAD$. Conform cărui criteriu sunt congruente triunghiurile $ABC$ și $ADC$?', options: ['Latură – unghi – latură (LUL)', 'Unghi – latură – unghi (ULU)', 'Latură – latură – latură (LLL)', 'Nu sunt neapărat congruente'] },
  // m4-t4
  'm10m4-t4-1': { prompt: 'În triunghiul $ABC$, punctul $M$ aparține laturii $AB$, iar punctul $N$ – laturii $BC$, $MN\\parallel AC$. $BM=6$ cm, $MA=2$ cm, $NC=2{,}25$ cm. Aflați $BN$ (în cm).' },
  'm10m4-t4-2': { prompt: 'În triunghiul $ABC$, $M\\in AB$, $N\\in BC$, $MN\\parallel AC$. $AB=20$ cm, $AC=25$ cm, $MN=15$ cm. Aflați lungimea segmentului $AM$ (în cm).' },
  'm10m4-t4-3': { prompt: 'Prelungirile laturilor neparalele $AB$ și $DC$ ale trapezului $ABCD$ ($BC\\parallel AD$) se intersectează în punctul $E$. $AD=12$ cm, $BC=8$ cm, $AB=5$ cm. Aflați lungimea segmentului $AE$ (în cm).' },
  'm10m4-t4-4': { prompt: 'În triunghiul $ABC$ cu înălțimea $AD=6$ cm și latura $BC=12$ cm este înscris pătratul $KLNM$: vârfurile $M$ și $N$ aparțin laturii $BC$, $K$ – laturii $AB$, $L$ – laturii $AC$. Aflați latura pătratului (în cm).' },
  'm10m4-t4-5': { prompt: 'Laturile unui triunghi se raportă ca $2:4:5$. Perimetrul unui triunghi asemenea cu el este de 55 cm. Aflați cea mai mică latură a celui de-al doilea triunghi (în cm).' },
  'm10m4-t4-6': { prompt: 'În același moment al zilei, lungimile umbrelor a doi copaci sunt de 9,6 m și 1,6 m. Înălțimea celui de-al doilea copac este de 1,2 m. Aflați înălțimea primului copac (în metri).' },
  // m4-t5
  'm10m4-t5-1': { prompt: 'În triunghiul $ABC$, $AC=14$ cm, $AM$ și $CN$ sunt mediane. Aflați lungimea segmentului $MN$ (în cm).' },
  'm10m4-t5-2': { prompt: 'Medianele triunghiului $ABC$ se intersectează în punctul $G$, mediana $CM=12$ cm. Aflați lungimea segmentului $CG$ (în cm).' },
  'm10m4-t5-3': { prompt: 'Laturile triunghiului $ABC$ sunt de 10 cm, 7 cm și 9 cm. Punctele $M$, $N$ și $P$ sunt mijloacele laturilor lui. Aflați perimetrul triunghiului $MNP$ (în cm).' },
  'm10m4-t5-4': { prompt: 'Bisectoarea $BK$ a triunghiului $ABC$ împarte latura $AC$ în segmentele $AK=6$ cm și $KC=4$ cm, $BC=6$ cm. Aflați lungimea laturii $AB$ (în cm).' },
  'm10m4-t5-5': { prompt: 'În triunghiul $ABC$, $M\\in AB$, $N\\in BC$, $MN\\parallel AC$. $MN=6$ cm, $NC=4$ cm, $AC=10$ cm. Aflați lungimea segmentului $BN$ (în cm).' },
  'm10m4-t5-6': { prompt: 'Prin punctul $G$ de intersecție a medianelor triunghiului $ABC$ este dus segmentul $MN\\parallel AB$ cu extremitățile pe laturile $AC$ și $BC$, $AB=30$ cm. Aflați lungimea segmentului $MN$ (în cm).' },
  'm10m4-t5-7': { prompt: 'În triunghiul dreptunghic $ABC$ ($\\angle C=90°$), mediana $CM$ și cateta $AC$ au lungimea de 4 cm fiecare. Aflați lungimea catetei $BC$ (în cm).' },
  // m4-t6
  'm10m4-t6-1': { prompt: 'În triunghiul dreptunghic $ABC$ ($\\angle C=90°$), înălțimea $CD$ împarte ipotenuza în segmentele $AD=4$ cm și $DB=9$ cm. Aflați înălțimea $CD$ (în cm).' },
  'm10m4-t6-2': { prompt: 'În triunghiul dreptunghic $ABC$ ($\\angle C=90°$), $CD$ este înălțime, $AD=9$ cm, $DB=16$ cm. Aflați lungimea catetei $AC$ (în cm).' },
  'm10m4-t6-3': { prompt: 'Catetele unui triunghi dreptunghic sunt de 5 cm și 12 cm. Aflați raza cercului înscris în acest triunghi (în cm).' },
  'm10m4-t6-4': { prompt: 'Catetele unui triunghi dreptunghic sunt de 10 cm și 24 cm. Aflați raza cercului circumscris acestui triunghi (în cm).' },
  'm10m4-t6-5': { prompt: 'În triunghiul $ABC$, $AB=8$ cm, $AC=5$ cm, $\\angle A=60°$. Aflați lungimea laturii $BC$ (în cm).' },
  'm10m4-t6-6': { prompt: 'În triunghiul $ABC$, $\\angle A=45°$, $\\angle B=60°$, $BC=6$ cm. Aflați lungimea laturii $AC$ (în cm).' },
  'm10m4-t6-7': { prompt: 'Raza cercului înscris în triunghiul echilateral $ABC$ este de 2 cm. Aflați perimetrul triunghiului (în cm).' },
  // m7-t1
  'm10m7-t1-1': { prompt: 'Rezolvați ecuația $3x-7=2x+5$.' },
  'm10m7-t1-2': { prompt: 'Rezolvați ecuația $\\frac{x}{3}+\\frac{x}{2}=5$.' },
  'm10m7-t1-3': { prompt: 'Rezolvați inecuația $2x-5>3$. Scrieți răspunsul ca interval.' },
  'm10m7-t1-4': { prompt: 'Rezolvați inecuația $-3x\\le 12$.' },
  'm10m7-t1-5': { prompt: 'Rezolvați ecuația, scriind fiecare pas pe un rând nou.' },
  'm10m7-t1-6': { prompt: 'Rezolvați ecuația $|x-2|=5$.' },
  // m7-t2
  'm10m7-t2-1': { prompt: 'Rezolvați ecuația $x^2-5x+6=0$.' },
  'm10m7-t2-2': { prompt: 'Rezolvați ecuația $x^2+4=0$ pe mulțimea $\\mathbb{R}$.' },
  'm10m7-t2-3': { prompt: 'Rezolvați ecuația $x^2-6x+9=0$.' },
  'm10m7-t2-4': { prompt: 'Rezolvați inecuația $x^2-4x+3<0$.' },
  'm10m7-t2-5': { prompt: 'Rezolvați inecuația $x^2-9\\ge 0$.' },
  'm10m7-t2-6': { prompt: 'Descompuneți în factori: $x^2-5x+6$.' },
  'm10m7-t2-7': { prompt: 'Rezolvați ecuația cu ajutorul discriminantului, rând cu rând.' },
  'm10m7-t2-8': { prompt: 'Aflați abscisa vârfului parabolei $y=x^2-4x+1$.' },
  // m7-t3
  'm10m7-t3-1': { prompt: 'Rezolvați ecuația $\\sqrt{x+3}=2$.' },
  'm10m7-t3-2': { prompt: 'Rezolvați ecuația $\\sqrt{2x-1}=x-2$.' },
  'm10m7-t3-3': { prompt: 'Rezolvați ecuația rând cu rând. Nu uitați de verificare.' },
  'm10m7-t3-4': { prompt: 'Rezolvați ecuația $\\sqrt[3]{x-1}=2$.' },
  'm10m7-t3-5': { prompt: 'Rezolvați inecuația $\\sqrt{x-2}<3$.' },
  'm10m7-t3-6': { prompt: 'Domeniul valorilor admisibile al ecuației $\\sqrt{x-4}=x-6$ este determinat de condiția…', options: ['$x\\ge 4$', '$x>4$', '$x\\ge 6$', '$x\\in\\mathbb{R}$'] },
  // m7-t4
  'm10m7-t4-1': { prompt: 'Rezolvați ecuația $2^x=32$.' },
  'm10m7-t4-2': { prompt: 'Rezolvați ecuația $3^{x-1}=27$.' },
  'm10m7-t4-3': { prompt: 'Rezolvați ecuația $4^x=\\frac{1}{16}$.' },
  'm10m7-t4-4': { prompt: 'Rezolvați inecuația $2^x>8$.' },
  'm10m7-t4-5': { prompt: 'Rezolvați inecuația $\\left(\\frac{1}{2}\\right)^x\\ge 4$.' },
  'm10m7-t4-6': { prompt: 'Rezolvați ecuația, utilizând substituția $t=2^x$, rând cu rând.' },
  // m7-t5
  'm10m7-t5-1': { prompt: 'Rezolvați ecuația $\\log_2 x=3$.' },
  'm10m7-t5-2': { prompt: 'Rezolvați ecuația $\\log_3(x-1)=2$.' },
  'm10m7-t5-3': { prompt: 'Rezolvați ecuația $\\lg(x+2)=\\lg(2x-1)$.' },
  'm10m7-t5-4': { prompt: 'Rezolvați inecuația $\\log_2 x<3$.' },
  'm10m7-t5-5': { prompt: 'Rezolvați inecuația $\\log_{\\frac{1}{2}}(x-1)\\ge -1$.' },
  'm10m7-t5-6': { prompt: 'Rezolvați ecuația rând cu rând; țineți cont de DVA.' },
  'm10m7-t5-7': { prompt: 'Pentru ce bază $a$ funcția $y=\\log_a x$ este descrescătoare?', options: ['$0<a<1$', '$a>1$', '$a<0$', 'Pentru orice $a>0$'] },
}
