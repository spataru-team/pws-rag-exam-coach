import type { QuickItemTranslation } from '@/types'

/**
 * Romanian versions of the grade 11 mathematics items, worded with the terms of the Romanian edition of the
 * same textbook (ctice 408). Only the words differ: every formula is the original's LaTeX and the answer keys
 * are untouched.
 */
export const math11Ro: Record<string, QuickItemTranslation> = {
  // m1-t2
  'm11m1-t2-1': { prompt: 'Într-o progresie aritmetică $a_1=5$, $r=3$. Aflați $a_{10}$.' },
  'm11m1-t2-2': { prompt: 'Într-o progresie aritmetică $a_1=2$, $a_{20}=40$. Aflați suma primilor $20$ de termeni.' },
  'm11m1-t2-3': { prompt: 'Într-o progresie geometrică $b_1=3$, $q=2$. Aflați $b_6$.' },
  'm11m1-t2-4': { prompt: 'Într-o progresie geometrică $b_1=1$, $q=3$. Aflați suma primilor $5$ termeni.' },
  'm11m1-t2-5': { prompt: 'Numerele $4$, $x$, $25$ sunt termeni consecutivi ai unei progresii geometrice cu termeni pozitivi. Aflați $x$.' },
  // m2-t4
  'm11m2-t4-1': { prompt: 'Calculați $\\lim\\limits_{x\\to 3}\\frac{x^2-9}{x-3}$.' },
  'm11m2-t4-2': { prompt: 'Calculați $\\lim\\limits_{x\\to 0}\\frac{\\sqrt{x+4}-2}{x}$.' },
  'm11m2-t4-3': { prompt: 'Calculați $\\lim\\limits_{x\\to 0}\\frac{\\sin 5x}{x}$.' },
  'm11m2-t4-4': { prompt: 'Calculați $\\lim\\limits_{x\\to +\\infty}\\frac{3x^2+x}{2x^2-1}$.' },
  'm11m2-t4-5': { prompt: 'Calculați $\\lim\\limits_{x\\to 2}\\frac{x^2-5x+6}{x-2}$.' },
  // m4-t2
  'm11m4-t2-1': { prompt: 'Aflați panta tangentei la graficul funcției $f(x)=x^2$ în punctul de abscisă $x_0=3$.' },
  'm11m4-t2-2': { prompt: 'Tangenta la graficul funcției $f(x)=x^2$ în punctul de abscisă $x_0=1$ este dată de ecuația $y=g(x)$. Scrieți expresia $g(x)$.' },
  'm11m4-t2-3': { prompt: 'Tangenta la graficul funcției $f(x)=x^3$ în punctul de abscisă $x_0=1$ este dată de ecuația $y=g(x)$. Scrieți expresia $g(x)$.' },
  'm11m4-t2-4': { prompt: 'Aflați abscisa punctului în care tangenta la graficul funcției $f(x)=x^2-4x$ este paralelă cu axa $Ox$.' },
  'm11m4-t2-5': { prompt: 'Cu ce este egală panta tangentei la graficul funcției derivabile $f$ în punctul de abscisă $x_0$?', options: ['$f\'(x_0)$', '$f(x_0)$', '$\\frac{1}{f\'(x_0)}$', '$x_0\\cdot f\'(x_0)$'] },
  // m4-t3
  'm11m4-t3-1': { prompt: 'Aflați derivata funcției $f(x)=x^5$.' },
  'm11m4-t3-2': { prompt: 'Aflați derivata funcției $f(x)=\\sqrt{x}$.' },
  'm11m4-t3-3': { prompt: 'Aflați derivata funcției $f(x)=\\cos x$.' },
  'm11m4-t3-4': { prompt: 'Aflați derivata funcției $f(x)=2^x$.' },
  'm11m4-t3-5': { prompt: 'Aflați derivata funcției $f(x)=\\ln x$ pentru $x>0$.' },
  // m4-t4
  'm11m4-t4-1': { prompt: 'Aflați derivata funcției $f(x)=3x^2-5x+7$.' },
  'm11m4-t4-2': { prompt: 'Aflați derivata funcției $f(x)=x\\sin x$.' },
  'm11m4-t4-3': { prompt: 'Aflați derivata funcției $f(x)=\\frac{x}{x+1}$.' },
  'm11m4-t4-4': { prompt: 'Aflați derivata funcției $f(x)=(2x+1)^3$.' },
  'm11m4-t4-5': { prompt: 'Cu ce este egală derivata câtului $\\left(\\frac{f}{g}\\right)\'$, dacă $g(x)\\ne 0$?', options: ['$\\frac{f\'g-fg\'}{g^2}$', '$\\frac{f\'g+fg\'}{g^2}$', '$\\frac{f\'}{g\'}$', '$\\frac{f\'g-fg\'}{g}$'] },
  // m5-t1
  'm11m5-t1-1': { prompt: 'Aflați punctele critice ale funcției $f(x)=x^3-3x$.' },
  'm11m5-t1-2': { prompt: 'Aflați punctul de maxim local al funcției $f(x)=x^3-12x$.' },
  'm11m5-t1-3': { prompt: 'Aflați punctul de minim local al funcției $f(x)=x^2-6x+1$.' },
  'm11m5-t1-4': { prompt: 'Aflați cea mai mare valoare a funcției $f(x)=x^2-4x$ pe intervalul $[0;5]$.' },
  'm11m5-t1-5': { prompt: 'Aflați intervalul pe care funcția $f(x)=x^2-8x$ este strict crescătoare. Luați cel mai mare interval, inclusiv extremitatea lui.' },
  // m6-t1
  'm11m6-t1-1': { prompt: 'Aflați modulul numărului complex $z=3-4i$.' },
  'm11m6-t1-2': { prompt: 'Aflați partea reală a numărului $(2+3i)+(4-5i)$.' },
  'm11m6-t1-3': { prompt: 'Aflați partea reală a produsului $(1+2i)(3+i)$.' },
  'm11m6-t1-4': { prompt: 'Aflați produsul $z\\cdot\\overline{z}$ pentru $z=2+i$.' },
  'm11m6-t1-5': { prompt: 'Care este conjugatul numărului $5-2i$?', options: ['$5+2i$', '$-5+2i$', '$-5-2i$', '$2-5i$'] },
  // m7-t2
  'm11m7-t2-1': { prompt: 'Calculați determinantul $\\begin{vmatrix}3&1\\\\2&4\\end{vmatrix}$.' },
  'm11m7-t2-2': { prompt: 'Calculați determinantul $\\begin{vmatrix}-1&5\\\\2&-3\\end{vmatrix}$.' },
  'm11m7-t2-3': { prompt: 'Calculați determinantul $\\begin{vmatrix}2&7&1\\\\0&3&5\\\\0&0&4\\end{vmatrix}$.' },
  'm11m7-t2-4': { prompt: 'Pentru ce valori ale lui $x$ matricea $\\begin{pmatrix}x&2\\\\8&x\\end{pmatrix}$ nu este inversabilă?' },
  'm11m7-t2-5': { prompt: 'Când este inversabilă matricea pătratică $A$?', options: ['$\\det A\\ne 0$', '$\\det A=0$', '$\\det A=1$', '$\\det A>0$'] },
}
