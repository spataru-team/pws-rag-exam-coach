import type { QuickItemTranslation } from '@/types'

/**
 * Romanian versions of the grade 9 mathematics items, worded with the terms of the Romanian edition of
 * the same textbook (ctice 561; its sections start on the same pages as in the Russian edition, 654).
 * Only the words differ: every formula is the original's LaTeX and the answer keys are untouched.
 */
export const math9Ro: Record<string, QuickItemTranslation> = {
  // m1-t1
  'm9m1-t1-1': { prompt: 'Care dintre numere este irațional?' },
  'm9m1-t1-2': { prompt: 'Calculați $|-9|-|4|$.' },
  'm9m1-t1-3': { prompt: 'Rezolvați ecuația $|x|=6$.' },
  'm9m1-t1-4': { prompt: 'Între ce numere întregi consecutive se află $\\sqrt{30}$?', options: ['$4$ și $5$', '$29$ și $31$', '$5$ și $6$', '$6$ și $7$'] },
  'm9m1-t1-5': { prompt: 'Explicitați modulul: $|3-\\sqrt{10}|$.' },
  // m1-t2
  'm9m1-t2-1': { prompt: 'Calculați $(-15):(-3)+2\\cdot(-4)$.' },
  'm9m1-t2-2': { prompt: 'Calculați $\\frac{3}{4}-\\frac{5}{6}$.' },
  'm9m1-t2-3': { prompt: 'Calculați $\\left(\\frac{2}{3}+\\frac{1}{6}\\right):\\frac{5}{12}$.' },
  'm9m1-t2-4': { prompt: 'Care dintre numere este cel mai mare?' },
  'm9m1-t2-5': { prompt: 'Calculați $1{,}2\\cdot 0{,}5-2{,}1$.' },
  // m1-t3
  'm9m1-t3-1': { prompt: 'Calculați $\\left(\\frac{2}{3}\\right)^{-2}$.' },
  'm9m1-t3-2': { prompt: 'Calculați $\\sqrt{12}\\cdot\\sqrt{3}$.' },
  'm9m1-t3-3': { prompt: 'Calculați $\\frac{2^5\\cdot 2^{-3}}{2^{-1}}$.' },
  'm9m1-t3-4': { prompt: 'Cu ce este egal $\\sqrt{50}-\\sqrt{8}$?' },
  'm9m1-t3-5': { prompt: 'Calculați $\\left(\\frac{10}{\\sqrt{5}}-\\sqrt{5}\\right)\\cdot\\sqrt{5}$.' },
  // m2-t1
  'm9m2-t1-1': { prompt: 'Pentru ce valoare a lui $x$ raportul $\\frac{x+2}{x-5}$ nu are sens?' },
  'm9m2-t1-2': { prompt: 'Aflați valoarea raportului $\\frac{x^2-1}{x+3}$ pentru $x=2$.' },
  'm9m2-t1-3': { prompt: 'Pentru ce valori ale lui $x$ raportul $\\frac{7}{x^2-9}$ nu are sens?' },
  'm9m2-t1-4': { prompt: 'Pentru ce valoare a lui $x$ raportul $\\frac{x-4}{x+1}$ este egal cu zero?' },
  'm9m2-t1-5': { prompt: 'Pentru ce valoare a lui $x$ raportul $\\frac{x^2-4}{x-2}$ este egal cu zero?' },
  // m2-t2
  'm9m2-t2-1': { prompt: 'Simplificați: $\\frac{x^2-25}{x+5}$.' },
  'm9m2-t2-2': { prompt: 'Simplificați: $\\frac{12x^3y}{8xy^2}$.' },
  'm9m2-t2-3': { prompt: 'Care simplificare este corectă?' },
  'm9m2-t2-4': { prompt: 'Simplificați: $\\frac{x^2-6x+9}{x^2-9}$.' },
  'm9m2-t2-5': { prompt: 'Simplificați: $\\frac{x^2-5x+6}{x-2}$.' },
  // m2-t3
  'm9m2-t3-1': { prompt: 'Efectuați adunarea: $\\frac{2}{x}+\\frac{3}{x}$.' },
  'm9m2-t3-2': { prompt: 'Efectuați înmulțirea: $\\frac{x+1}{4}\\cdot\\frac{8}{x+1}$.' },
  'm9m2-t3-3': { prompt: 'Efectuați împărțirea: $\\frac{x^2}{6}:\\frac{x}{3}$.' },
  'm9m2-t3-4': { prompt: 'Efectuați scăderea: $\\frac{1}{x-1}-\\frac{1}{x+1}$.' },
  'm9m2-t3-5': { prompt: 'Cu ce este egal $\\left(\\frac{2a}{b^2}\\right)^3$?' },
  // m2-t4
  'm9m2-t4-1': { prompt: 'Aduceți la forma cea mai simplă: $(x+3)^2-6x$.' },
  'm9m2-t4-2': { prompt: 'Descompuneți în factori: $x^2-49$.' },
  'm9m2-t4-3': { prompt: 'Aduceți la forma cea mai simplă: $(x-2)(x+2)-x^2$.' },
  'm9m2-t4-4': { prompt: 'Care egalitate este o identitate?' },
  'm9m2-t4-5': { prompt: 'Aduceți la forma cea mai simplă: $\\left(1+\\frac{1}{x}\\right)\\cdot\\frac{x}{x+1}$.' },
  // m3-t1
  'm9m3-t1-1': { prompt: 'Fie funcția $f(x)=x^2-3x$. Aflați $f(-2)$.' },
  'm9m3-t1-2': { prompt: 'Funcția este definită prin formula $f(x)=4x-7$. Pentru ce valoare a lui $x$ valoarea funcției este egală cu $5$?' },
  'm9m3-t1-3': { prompt: 'Care punct aparține graficului funcției $f(x)=2x-1$?' },
  'm9m3-t1-4': { prompt: 'Scrieți domeniul de definiție al funcției $f(x)=\\sqrt{x-3}$.' },
  'm9m3-t1-5': { prompt: 'Graficul funcției $f(x)=ax+2$ trece prin punctul $(3;8)$. Aflați $a$.' },
  // m3-t2
  'm9m3-t2-1': { prompt: 'Aflați zeroul funcției $f(x)=3x+12$.' },
  'm9m3-t2-2': { prompt: 'Pe ce interval funcția $f(x)=2x-6$ ia valori pozitive?' },
  'm9m3-t2-3': { prompt: 'Care funcție este descrescătoare pe $\\mathbb{R}$?' },
  'm9m3-t2-4': { prompt: 'În ce cadrane este situat graficul funcției $f(x)=-\\frac{6}{x}$?', options: ['I și III', 'I și II', 'III și IV', 'II și IV'] },
  'm9m3-t2-5': { prompt: 'Graficul funcției $f(x)=\\frac{k}{x}$ trece prin punctul $(4;-3)$. Aflați $k$.' },
  // m3-t3
  'm9m3-t3-1': { prompt: 'Aflați abscisa vârfului parabolei $y=x^2-6x+5$.' },
  'm9m3-t3-2': { prompt: 'Aflați cea mai mică valoare a funcției $f(x)=x^2-6x+5$.' },
  'm9m3-t3-3': { prompt: 'Cum sunt orientate ramurile parabolei $y=-2x^2+3x+1$?', options: ['În sus', 'În jos', 'Spre dreapta', 'Spre stânga'] },
  'm9m3-t3-4': { prompt: 'Aflați zerourile funcției $f(x)=x^2+2x-8$.' },
  'm9m3-t3-5': { prompt: 'Vârful parabolei $y=x^2+4x+c$ este situat pe axa $Ox$. Aflați $c$.' },
  // m3-t4
  'm9m3-t4-1': { prompt: 'Fie funcția $f(x)=x^3$. Aflați $f(-2)$.' },
  'm9m3-t4-2': { prompt: 'Pentru ce valoare a lui $x$ funcția $f(x)=x^3$ este egală cu $27$?' },
  'm9m3-t4-3': { prompt: 'Care afirmație despre funcția $f(x)=x^3$ este adevărată?', options: ['Este crescătoare pe $\\mathbb{R}$', 'Este descrescătoare pe $\\mathbb{R}$', 'Ia numai valori nenegative', 'Graficul ei este simetric față de axa $Oy$'] },
  'm9m3-t4-4': { prompt: 'Care punct aparține graficului funcției $f(x)=x^3$?' },
  'm9m3-t4-5': { prompt: 'Pentru ce valori ale lui $x$ are loc egalitatea $x^3=x$?' },
  // m4-t1
  'm9m4-t1-1': { prompt: 'Rezolvați ecuația $5x-8=2x+7$.' },
  'm9m4-t1-2': { prompt: 'Rezolvați ecuația $3(x-2)=x+4$.' },
  'm9m4-t1-3': { prompt: 'Rezolvați ecuația $\\frac{x}{2}+\\frac{x}{3}=10$.' },
  'm9m4-t1-4': { prompt: 'Câte soluții are ecuația $2(x+3)=2x+5$?', options: ['Una', 'O infinitate', 'Două', 'Niciuna'] },
  'm9m4-t1-5': { prompt: 'Rezolvați ecuația $\\frac{2x-1}{3}=\\frac{x+4}{2}$.' },
  // m4-t2
  'm9m4-t2-1': { prompt: 'Rezolvați ecuația $x^2-7x+10=0$.' },
  'm9m4-t2-2': { prompt: 'Aflați discriminantul ecuației $2x^2-3x-5=0$.' },
  'm9m4-t2-3': { prompt: 'Rezolvați ecuația $2x^2+5x-3=0$.' },
  'm9m4-t2-4': { prompt: 'Fără a rezolva ecuația $x^2-9x+4=0$, aflați suma soluțiilor ei.' },
  'm9m4-t2-5': { prompt: 'Rezolvați ecuația $x^4-5x^2+4=0$.' },
  // m4-t3
  'm9m4-t3-1': { prompt: 'Rezolvați ecuația $\\frac{6}{x}=2$.' },
  'm9m4-t3-2': { prompt: 'Rezolvați ecuația $\\frac{x^2-4}{x-2}=0$.' },
  'm9m4-t3-3': { prompt: 'Rezolvați ecuația $\\frac{x}{x-3}=\\frac{3}{x-3}$.', options: ['$x=3$', '$x=0$', 'Nu are soluții', '$x=-3$'] },
  'm9m4-t3-4': { prompt: 'Rezolvați ecuația $\\frac{x+6}{x}=x$.' },
  'm9m4-t3-5': { prompt: 'Rezolvați ecuația $\\frac{1}{x-1}+\\frac{1}{x+1}=\\frac{2}{x^2-1}$.', options: ['Nu are soluții', '$x=1$', '$x=-1$', '$x=2$'] },
  // m4-t4
  'm9m4-t4-1': { prompt: 'Fie sistemul $\\begin{cases}x+y=7\\\\x-y=3\\end{cases}$. Aflați $x$.' },
  'm9m4-t4-2': { prompt: 'Fie sistemul $\\begin{cases}y=2x\\\\x+y=9\\end{cases}$. Aflați $x$.' },
  'm9m4-t4-3': { prompt: 'Care pereche $(x;y)$ este soluție a sistemului $\\begin{cases}2x+y=8\\\\x-y=1\\end{cases}$?' },
  'm9m4-t4-4': { prompt: 'Fie sistemul $\\begin{cases}3x+2y=16\\\\5x-2y=8\\end{cases}$. Aflați $x\\cdot y$.' },
  'm9m4-t4-5': { prompt: 'Fie sistemul $\\begin{cases}x+y=5\\\\xy=6\\end{cases}$. Scrieți toate valorile lui $x$.' },
  // m4-t5
  'm9m4-t5-1': { prompt: 'Un caiet costă $6$ lei, iar un pix – $9$ lei. Pentru $10$ obiecte s-au plătit $72$ de lei. Câte pixuri s-au cumpărat?' },
  'm9m4-t5-2': { prompt: 'Unul dintre două numere este cu $5$ mai mare decât celălalt, iar produsul lor este egal cu $84$. Aflați numărul mai mic, dacă ambele numere sunt naturale.' },
  'm9m4-t5-3': { prompt: 'Lungimea unui dreptunghi este cu $3$ cm mai mare decât lățimea, iar aria lui este egală cu $40$ cm². Aflați lățimea (în cm).' },
  'm9m4-t5-4': { prompt: 'Un tren a parcurs $180$ km. Dacă ar fi mers cu $15$ km/h mai repede, ar fi avut nevoie de cu $1$ oră mai puțin. Aflați viteza trenului (în km/h).' },
  'm9m4-t5-5': { prompt: 'Tatăl are $40$ de ani, iar fiul – $12$ ani. Peste câți ani tatăl va avea de trei ori vârsta fiului?' },
  // m5-t1
  'm9m5-t1-1': { prompt: 'Rezolvați inecuația $2x-6>0$. Scrieți răspunsul sub formă de interval.' },
  'm9m5-t1-2': { prompt: 'Rezolvați inecuația $-3x\\ge 12$. Scrieți răspunsul sub formă de interval.' },
  'm9m5-t1-3': { prompt: 'Rezolvați sistemul $\\begin{cases}x-1>0\\\\2x\\le 10\\end{cases}$. Scrieți răspunsul sub formă de interval.' },
  'm9m5-t1-4': { prompt: 'Aflați cel mai mare număr întreg care este soluție a inecuației $5x-3<2x+9$.' },
  'm9m5-t1-5': { prompt: 'Aflați cel mai mic număr natural care este soluție a inecuației $x(x-2)<x^2-7$.' },
  // m5-t2
  'm9m5-t2-1': { prompt: 'Rezolvați inecuația $x^2-9<0$. Scrieți răspunsul sub formă de interval.' },
  'm9m5-t2-2': { prompt: 'Rezolvați inecuația $x^2-5x+4\\le 0$. Scrieți răspunsul sub formă de interval.' },
  'm9m5-t2-3': { prompt: 'Rezolvați inecuația $(x-2)(x+5)>0$.' },
  'm9m5-t2-4': { prompt: 'Rezolvați inecuația $\\frac{x-1}{x+3}\\le 0$.' },
  'm9m5-t2-5': { prompt: 'Câte soluții are inecuația $x^2+4<0$?', options: ['Niciuna', 'Una', 'Două', 'O infinitate'] },
  // m6-t1
  'm9m6-t1-1': { prompt: 'Se aruncă un zar. Care eveniment este sigur?', options: ['Apare un număr par', 'Apare $6$', 'Apare un număr mai mic decât $7$', 'Apare $0$'] },
  'm9m6-t1-2': { prompt: 'Se aruncă un zar. Care eveniment este imposibil?', options: ['Apare $7$', 'Apare $1$', 'Apare un număr prim', 'Apare un număr mai mare decât $5$'] },
  'm9m6-t1-3': { prompt: 'Într-o cutie sunt numai bile roșii și albastre. Se extrage o bilă. Evenimentul „Bila este roșie” este', options: ['sigur', 'aleator', 'imposibil'] },
  'm9m6-t1-4': { prompt: 'O monedă se aruncă de două ori. Câte rezultate posibile sunt în total?' },
  'm9m6-t1-5': { prompt: 'Se aruncă două zaruri diferite. Câte rezultate posibile sunt în total?' },
  // m6-t2
  'm9m6-t2-1': { prompt: 'Într-o urnă sunt $3$ bile albe și $7$ bile negre. Se extrage la întâmplare o bilă. Aflați probabilitatea că bila extrasă este albă.' },
  'm9m6-t2-2': { prompt: 'Se aruncă un zar. Aflați probabilitatea că va apărea un număr mai mare decât $4$.' },
  'm9m6-t2-3': { prompt: 'Probabilitatea de a câștiga este egală cu $0{,}15$. Aflați probabilitatea de a pierde, dacă nu există rezultat egal.' },
  'm9m6-t2-4': { prompt: 'Dintre numerele de la $1$ la $20$ se ia la întâmplare unul. Aflați probabilitatea că numărul este multiplu al lui $6$.' },
  'm9m6-t2-5': { prompt: 'Se aruncă două zaruri. Aflați probabilitatea că suma punctelor este egală cu $5$.' },
  // m6-t3
  'm9m6-t3-1': { prompt: 'Notele unui elev sunt: $7$, $8$, $9$, $8$. Aflați media aritmetică.' },
  'm9m6-t3-2': { prompt: 'Dintre cei $25$ de elevi, $10$ sunt fete. Câte procente constituie fetele?' },
  'm9m6-t3-3': { prompt: 'Într-o săptămână temperaturile au fost: $2$, $4$, $4$, $5$, $4$, $1$, $1$ grade. Aflați temperatura medie.' },
  'm9m6-t3-4': { prompt: 'Media aritmetică a cinci numere este egală cu $6$. Patru dintre ele sunt: $4$, $5$, $7$, $8$. Aflați al cincilea număr.' },
  'm9m6-t3-5': { prompt: 'Într-o clasă sunt $6$ note de nouă, $9$ note de opt și $5$ note de șapte. Aflați nota medie.' },
  // m6-t4
  'm9m6-t4-1': { prompt: 'Aflați $15\\%$ din numărul $240$.' },
  'm9m6-t4-2': { prompt: 'Din $350$ de prăjituri s-au vândut $315$. Câte procente din prăjituri nu s-au vândut?' },
  'm9m6-t4-3': { prompt: 'O marfă costa $400$ de lei și s-a ieftinit cu $20\\%$. Câți lei costă acum?' },
  'm9m6-t4-4': { prompt: 'Prețul fără TVA este de $500$ de lei, iar TVA-ul constituie $20\\%$. Aflați prețul cu TVA (în lei).' },
  'm9m6-t4-5': { prompt: 'Un preț s-a majorat cu $20\\%$, apoi s-a micșorat cu $20\\%$. Cum s-a schimbat prețul inițial?', options: ['Nu s-a schimbat', 'S-a micșorat cu $4\\%$', 'S-a majorat cu $4\\%$', 'S-a micșorat cu $2\\%$'] },
  // m7-t1
  'm9m7-t1-1': { prompt: 'Raza unui cerc este de $7$ cm. Aflați lungimea celei mai mari coarde a cercului (în cm).' },
  'm9m7-t1-2': { prompt: 'Distanța de la centrul cercului la o dreaptă este de $6$ cm, iar raza – de $5$ cm. Câte puncte comune au dreapta și cercul?', options: ['Unul', 'Două', 'Niciunul'] },
  'm9m7-t1-3': { prompt: 'Ce unghi formează tangenta la cerc cu raza dusă în punctul de tangență? Scrieți răspunsul în grade.' },
  'm9m7-t1-4': { prompt: 'Din punctul $M$, situat la distanța de $13$ cm de la centrul cercului, este dusă tangenta $MA$. Raza este de $5$ cm. Aflați $MA$ (în cm).' },
  'm9m7-t1-5': { prompt: 'O coardă cu lungimea de $16$ cm este situată la distanța de $6$ cm de la centrul cercului. Aflați raza (în cm).' },
  // m7-t2
  'm9m7-t2-1': { prompt: 'Un unghi înscris în cerc cuprinde între laturile sale un arc de $80^\\circ$. Aflați măsura unghiului (în grade).' },
  'm9m7-t2-2': { prompt: 'Măsura unui unghi înscris în cerc este de $25^\\circ$. Aflați măsura unghiului la centru corespunzător aceluiași arc (în grade).' },
  'm9m7-t2-3': { prompt: 'Laturile unghiului $ACB$ trec prin capetele diametrului $AB$, iar vârful lui aparține cercului. Aflați măsura unghiului (în grade).' },
  'm9m7-t2-4': { prompt: 'Două unghiuri înscrise în cerc cuprind între laturi același arc. Măsura primului este de $37^\\circ$. Aflați măsura celui de-al doilea (în grade).' },
  'm9m7-t2-5': { prompt: 'Triunghiul $ABC$ este înscris în cerc, $AB$ este diametru, $\\angle A=28^\\circ$. Aflați $\\angle B$ (în grade).' },
  // m8-t1
  'm9m8-t1-1': { prompt: 'Aflați aria pătratului cu latura de $9$ cm (în cm²).' },
  'm9m8-t1-2': { prompt: 'Latura unui paralelogram este de $12$ cm, iar înălțimea corespunzătoare ei – de $5$ cm. Aflați aria (în cm²).' },
  'm9m8-t1-3': { prompt: 'Diagonalele unui romb sunt de $10$ cm și $24$ cm. Aflați aria (în cm²).' },
  'm9m8-t1-4': { prompt: 'Diagonala unui pătrat este de $6$ cm. Aflați aria lui (în cm²).' },
  'm9m8-t1-5': { prompt: 'Laturile unui paralelogram sunt de $8$ cm și $6$ cm, iar unghiul dintre ele – de $30^\\circ$. Aflați aria (în cm²).' },
  // m8-t2
  'm9m8-t2-1': { prompt: 'Latura unui triunghi este de $14$ cm, iar înălțimea corespunzătoare ei – de $6$ cm. Aflați aria (în cm²).' },
  'm9m8-t2-2': { prompt: 'Catetele unui triunghi dreptunghic sunt de $5$ cm și $12$ cm. Aflați aria (în cm²).' },
  'm9m8-t2-3': { prompt: 'Laturile unui triunghi sunt de $13$, $14$ și $15$ cm. Aflați aria (în cm²).' },
  'm9m8-t2-4': { prompt: 'Aria triunghiului echilateral cu latura de $4$ cm este egală cu', options: ['$16\\sqrt{3}$ cm²', '$8$ cm²', '$8\\sqrt{3}$ cm²', '$4\\sqrt{3}$ cm²'] },
  'm9m8-t2-5': { prompt: 'Într-un triunghi cu aria de $36$ cm² este dusă o mediană. Aflați aria fiecăreia dintre cele două părți (în cm²).' },
  // m8-t3
  'm9m8-t3-1': { prompt: 'Bazele unui trapez sunt de $5$ cm și $11$ cm, iar înălțimea – de $4$ cm. Aflați aria (în cm²).' },
  'm9m8-t3-2': { prompt: 'Linia mijlocie a unui trapez este de $9$ cm, iar înălțimea – de $6$ cm. Aflați aria (în cm²).' },
  'm9m8-t3-3': { prompt: 'Aria unui trapez este de $60$ cm², iar bazele – de $8$ cm și $12$ cm. Aflați înălțimea (în cm).' },
  'm9m8-t3-4': { prompt: 'Bazele unui trapez isoscel sunt de $6$ cm și $12$ cm, iar latura laterală – de $5$ cm. Aflați aria (în cm²).' },
  'm9m8-t3-5': { prompt: 'Aria trapezului cu bazele $a$, $b$ și înălțimea $h$ este egală cu' },
  // m8-t4
  'm9m8-t4-1': { prompt: 'Raza unui disc este de $5$ cm. Scrieți aria lui (în cm²) cu ajutorul lui $\\pi$.' },
  'm9m8-t4-2': { prompt: 'Raza unui cerc este de $4$ cm. Scrieți lungimea lui (în cm) cu ajutorul lui $\\pi$.' },
  'm9m8-t4-3': { prompt: 'Lungimea unui cerc este de $18\\pi$ cm. Aflați raza lui (în cm).' },
  'm9m8-t4-4': { prompt: 'Latura unui hexagon regulat este de $6$ cm. Aflați raza cercului circumscris lui (în cm).' },
  'm9m8-t4-5': { prompt: 'Raza unui disc s-a mărit de $3$ ori. De câte ori s-a mărit aria lui?' },
  // m9-t1
  'm9m9-t1-1': { prompt: 'Câte muchii are cubul?' },
  'm9m9-t1-2': { prompt: 'Câte fețe are o piramidă patrulateră (împreună cu baza)?' },
  'm9m9-t1-3': { prompt: 'Care corp NU este poliedru?', options: ['Cubul', 'Piramida', 'Cilindrul', 'Prisma'] },
  'm9m9-t1-4': { prompt: 'Câte vârfuri are o prismă triunghiulară?' },
  'm9m9-t1-5': { prompt: 'Dimensiunile unui paralelipiped dreptunghic sunt de $2$, $3$ și $6$ cm. Aflați diagonala lui (în cm).' },
  // m9-t2
  'm9m9-t2-1': { prompt: 'Muchia unui cub este de $4$ cm. Aflați volumul lui (în cm³).' },
  'm9m9-t2-2': { prompt: 'Muchia unui cub este de $5$ cm. Aflați aria totală a cubului (în cm²).' },
  'm9m9-t2-3': { prompt: 'Aria bazei unei prisme drepte este de $15$ cm², iar înălțimea – de $8$ cm. Aflați volumul (în cm³).' },
  'm9m9-t2-4': { prompt: 'Baza unei prisme drepte este un triunghi dreptunghic cu catetele de $3$ și $4$ cm, iar înălțimea prismei este de $10$ cm. Aflați aria laterală (în cm²).' },
  'm9m9-t2-5': { prompt: 'Un acvariu cu dimensiunile $50\\times 30\\times 40$ cm este umplut până la margine. Câți litri de apă conține?' },
  // m9-t3
  'm9m9-t3-1': { prompt: 'Aria bazei unei piramide este de $27$ cm², iar înălțimea – de $10$ cm. Aflați volumul (în cm³).' },
  'm9m9-t3-2': { prompt: 'Latura bazei unei piramide patrulatere regulate este de $6$ cm, iar apotema piramidei – de $5$ cm. Aflați aria laterală (în cm²).' },
  'm9m9-t3-3': { prompt: 'Latura bazei unei piramide patrulatere regulate este de $6$ cm, iar apotema piramidei – de $5$ cm. Aflați înălțimea (în cm).' },
  'm9m9-t3-4': { prompt: 'Latura bazei unei piramide patrulatere regulate este de $6$ cm, iar apotema piramidei – de $5$ cm. Aflați volumul (în cm³).' },
  'm9m9-t3-5': { prompt: 'O prismă și o piramidă au bazele de arii egale și înălțimile egale. De câte ori volumul prismei este mai mare?' },
  // m10-t1
  'm9m10-t1-1': { prompt: 'Raza bazei unui cilindru este de $3$ cm, iar înălțimea – de $5$ cm. Scrieți volumul (în cm³) cu ajutorul lui $\\pi$.' },
  'm9m10-t1-2': { prompt: 'Raza bazei unui cilindru este de $4$ cm, iar înălțimea – de $7$ cm. Scrieți aria laterală (în cm²) cu ajutorul lui $\\pi$.' },
  'm9m10-t1-3': { prompt: 'Secțiunea axială a unui cilindru este un pătrat cu latura de $10$ cm. Aflați raza bazei (în cm).' },
  'm9m10-t1-4': { prompt: 'Raza bazei unui cilindru este de $2$ cm, iar înălțimea – de $3$ cm. Scrieți aria totală (în cm²) cu ajutorul lui $\\pi$.' },
  'm9m10-t1-5': { prompt: 'Raza unui cilindru s-a mărit de $2$ ori, iar înălțimea nu s-a schimbat. De câte ori s-a mărit volumul?' },
  // m10-t2
  'm9m10-t2-1': { prompt: 'Raza bazei unui con este de $3$ cm, iar înălțimea – de $4$ cm. Scrieți volumul (în cm³) cu ajutorul lui $\\pi$.' },
  'm9m10-t2-2': { prompt: 'Raza bazei unui con este de $6$ cm, iar înălțimea – de $8$ cm. Aflați generatoarea (în cm).' },
  'm9m10-t2-3': { prompt: 'Raza bazei unui con este de $5$ cm, iar generatoarea – de $13$ cm. Scrieți aria laterală (în cm²) cu ajutorul lui $\\pi$.' },
  'm9m10-t2-4': { prompt: 'Un cilindru și un con au razele egale și înălțimile egale. Volumul cilindrului este de $90$ cm³. Aflați volumul conului (în cm³).' },
  'm9m10-t2-5': { prompt: 'Razele bazelor unui trunchi de con sunt de $2$ și $5$ cm, iar înălțimea – de $4$ cm. Aflați generatoarea (în cm).' },
  // m10-t3
  'm9m10-t3-1': { prompt: 'Raza unei bile este de $3$ cm. Scrieți volumul ei (în cm³) cu ajutorul lui $\\pi$.' },
  'm9m10-t3-2': { prompt: 'Raza unei sfere este de $5$ cm. Scrieți aria ei (în cm²) cu ajutorul lui $\\pi$.' },
  'm9m10-t3-3': { prompt: 'Aria unei sfere este de $64\\pi$ cm². Aflați raza ei (în cm).' },
  'm9m10-t3-4': { prompt: 'Raza unei bile este de $10$ cm. Un plan trece la distanța de $6$ cm de la centru. Aflați raza secțiunii (în cm).' },
  'm9m10-t3-5': { prompt: 'O bilă metalică cu raza de $3$ cm a fost topită și turnată într-un cilindru cu raza bazei de $3$ cm. Aflați înălțimea cilindrului (în cm).' },
}
