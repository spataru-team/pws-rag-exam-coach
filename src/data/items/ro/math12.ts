import type { QuickItemTranslation } from '@/types'

/**
 * Romanian versions of the grade 12 mathematics items, worded with the terms of the Romanian edition of the
 * same textbook (ctice 518). Only the words differ: every formula is the original's LaTeX and the answer keys
 * are untouched.
 */
export const math12Ro: Record<string, QuickItemTranslation> = {
  // m1-t1
  'm12m1-t1-1': { prompt: 'Aflați primitiva funcției $f(x)=3x^2$. Constanta poate fi notată cu $C$.' },
  'm12m1-t1-2': { prompt: 'Aflați $\\int\\cos x\\,dx$. Constanta poate fi notată cu $C$.' },
  'm12m1-t1-3': { prompt: 'Aflați $\\int\\frac{1}{x}\\,dx$. Constanta poate fi notată cu $C$.' },
  'm12m1-t1-4': { prompt: 'Aflați $\\int(e^x+2x)\\,dx$. Constanta poate fi notată cu $C$.' },
  'm12m1-t1-5': { prompt: 'Aflați $\\int\\sqrt{x}\\,dx$. Constanta poate fi notată cu $C$.' },
  'm12m1-t1-6': { prompt: 'Aflați primitiva $F$ a funcției $f(x)=2x$, pentru care $F(1)=3$.' },
  'm12m1-t1-7': { prompt: 'Funcția $F$ este o primitivă a funcției $f$ pe intervalul $I$, dacă pentru orice $x\\in I$…', options: ['$F\'(x)=f(x)$', '$F(x)=f\'\'(x)$', '$F(x)=f(x)+C$', '$F(x)\\cdot f(x)=1$'] },
  // m1-t2
  'm12m1-t2-1': { prompt: 'Aflați $\\int(2x+1)^5\\,dx$. Constanta poate fi notată cu $C$.' },
  'm12m1-t2-2': { prompt: 'Aflați $\\int\\sin(3x)\\,dx$. Constanta poate fi notată cu $C$.' },
  'm12m1-t2-3': { prompt: 'Aflați $\\int e^{5x}\\,dx$. Constanta poate fi notată cu $C$.' },
  'm12m1-t2-4': { prompt: 'Aflați $\\int\\frac{2x}{x^2+1}\\,dx$. Constanta poate fi notată cu $C$.' },
  'm12m1-t2-5': { prompt: 'Aflați $\\int x e^{x^2}\\,dx$. Constanta poate fi notată cu $C$.' },
  // m1-t3
  'm12m1-t3-1': { prompt: 'Aflați $\\int x e^x\\,dx$. Constanta poate fi notată cu $C$.' },
  'm12m1-t3-2': { prompt: 'Aflați $\\int x\\cos x\\,dx$. Constanta poate fi notată cu $C$.' },
  'm12m1-t3-3': { prompt: 'Aflați $\\int\\ln x\\,dx$. Constanta poate fi notată cu $C$.' },
  'm12m1-t3-4': { prompt: 'Aflați $\\int x\\sin x\\,dx$. Constanta poate fi notată cu $C$.' },
  'm12m1-t3-5': { prompt: 'Aflați $\\int x\\ln x\\,dx$. Constanta poate fi notată cu $C$.' },
  'm12m1-t3-6': { prompt: 'Formula integrării prin părți:', options: ['$\\int u\\,dv=uv-\\int v\\,du$', '$\\int u\\,dv=uv+\\int v\\,du$', '$\\int u\\,dv=u\\int v\\,du$', '$\\int u\\,dv=u\'v-\\int v\\,du$'] },
}
