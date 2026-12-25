import type { QuickItemTranslation } from '@/types'

/**
 * English versions of the math prototype items (grade 10 modules 3 and 7, grade 12 module 1) for
 * the English demo. Only the words are translated; every formula is the original's LaTeX, and the
 * answer keys are untouched. The decimal comma stays: the formula keyboard is set to ','.
 */
const hint = ' The constant may be written as $C$.'

export const mathEn: Record<string, QuickItemTranslation> = {
  // Grade 10, module 3 "Roots. Powers. Logarithms"
  'm10m3-t1-1': { prompt: 'Evaluate $\\sqrt[3]{-27}$.' },
  'm10m3-t1-2': { prompt: 'Evaluate $\\sqrt{12}\\cdot\\sqrt{3}$.' },
  'm10m3-t1-3': { prompt: 'Simplify: $\\sqrt{50}-\\sqrt{8}$.' },
  'm10m3-t1-4': { prompt: 'Rationalise the denominator: $\\frac{6}{\\sqrt{3}}$.' },
  'm10m3-t1-5': { prompt: 'Simplify $\\sqrt{x^2}$ for any real $x$.' },
  'm10m3-t1-6': { prompt: 'Simplify the expression, writing each step on a new line.' },
  'm10m3-t1-7': {
    prompt: 'For which $n$ is the root $\\sqrt[n]{a}$ defined for a negative $a$?',
    options: ['For odd $n$', 'For even $n$', 'For any $n$', 'For no $n$'],
  },
  'm10m3-t2-1': { prompt: 'Evaluate $27^{\\frac{2}{3}}$.' },
  'm10m3-t2-2': { prompt: 'Evaluate $16^{-\\frac{3}{4}}$.' },
  'm10m3-t2-3': { prompt: 'Evaluate $8^{\\frac{1}{3}}\\cdot 4^{\\frac{1}{2}}$.' },
  'm10m3-t2-4': { prompt: 'Simplify $x^{\\frac{1}{2}}\\cdot x^{\\frac{3}{2}}$, $x>0$.' },
  'm10m3-t2-5': {
    prompt: 'Compare the numbers $2^{\\sqrt{3}}$ and $2^{1{,}7}$.',
    options: ['$2^{\\sqrt{3}}>2^{1{,}7}$', '$2^{\\sqrt{3}}<2^{1{,}7}$', '$2^{\\sqrt{3}}=2^{1{,}7}$', 'They cannot be compared'],
  },
  'm10m3-t2-6': { prompt: 'Evaluate step by step.' },
  'm10m3-t3-1': { prompt: 'Evaluate $\\log_2 32$.' },
  'm10m3-t3-2': { prompt: 'Evaluate $\\lg 0{,}01$.' },
  'm10m3-t3-3': { prompt: 'Evaluate $\\log_3 18-\\log_3 2$.' },
  'm10m3-t3-4': { prompt: 'Evaluate $3^{\\log_3 7}$.' },
  'm10m3-t3-5': { prompt: 'Evaluate $\\log_{\\frac{1}{2}} 8$.' },
  'm10m3-t3-6': { prompt: 'Evaluate step by step, using the properties of logarithms.' },
  'm10m3-t3-7': {
    prompt: 'What is $\\log_a 1$ for $a>0$, $a\\ne 1$?',
    options: ['$0$', '$1$', '$a$', 'Undefined'],
  },

  // Grade 10, module 7 "Equations and inequalities"
  'm10m7-t1-1': { prompt: 'Solve the equation $3x-7=2x+5$.' },
  'm10m7-t1-2': { prompt: 'Solve the equation $\\frac{x}{3}+\\frac{x}{2}=5$.' },
  'm10m7-t1-3': { prompt: 'Solve the inequality $2x-5>3$. Write the answer as an interval.' },
  'm10m7-t1-4': { prompt: 'Solve the inequality $-3x\\le 12$.' },
  'm10m7-t1-5': { prompt: 'Solve the equation, writing each step on a new line.' },
  'm10m7-t1-6': { prompt: 'Solve the equation $|x-2|=5$.' },
  'm10m7-t2-1': { prompt: 'Solve the equation $x^2-5x+6=0$.' },
  'm10m7-t2-2': { prompt: 'Solve the equation $x^2+4=0$ over $\\mathbb{R}$.' },
  'm10m7-t2-3': { prompt: 'Solve the equation $x^2-6x+9=0$.' },
  'm10m7-t2-4': { prompt: 'Solve the inequality $x^2-4x+3<0$.' },
  'm10m7-t2-5': { prompt: 'Solve the inequality $x^2-9\\ge 0$.' },
  'm10m7-t2-6': { prompt: 'Factorise: $x^2-5x+6$.' },
  'm10m7-t2-7': { prompt: 'Solve the equation using the discriminant, line by line.' },
  'm10m7-t2-8': { prompt: 'Find the x-coordinate of the vertex of the parabola $y=x^2-4x+1$.' },
  'm10m7-t3-1': { prompt: 'Solve the equation $\\sqrt{x+3}=2$.' },
  'm10m7-t3-2': { prompt: 'Solve the equation $\\sqrt{2x-1}=x-2$.' },
  'm10m7-t3-3': { prompt: 'Solve the equation line by line. Do not forget to check the roots.' },
  'm10m7-t3-4': { prompt: 'Solve the equation $\\sqrt[3]{x-1}=2$.' },
  'm10m7-t3-5': { prompt: 'Solve the inequality $\\sqrt{x-2}<3$.' },
  'm10m7-t3-6': {
    prompt: 'The domain of the equation $\\sqrt{x-4}=x-6$ is given by the condition…',
    options: ['$x\\ge 4$', '$x>4$', '$x\\ge 6$', '$x\\in\\mathbb{R}$'],
  },
  'm10m7-t4-1': { prompt: 'Solve the equation $2^x=32$.' },
  'm10m7-t4-2': { prompt: 'Solve the equation $3^{x-1}=27$.' },
  'm10m7-t4-3': { prompt: 'Solve the equation $4^x=\\frac{1}{16}$.' },
  'm10m7-t4-4': { prompt: 'Solve the inequality $2^x>8$.' },
  'm10m7-t4-5': { prompt: 'Solve the inequality $\\left(\\frac{1}{2}\\right)^x\\ge 4$.' },
  'm10m7-t4-6': { prompt: 'Solve the equation with the substitution $t=2^x$, line by line.' },
  'm10m7-t5-1': { prompt: 'Solve the equation $\\log_2 x=3$.' },
  'm10m7-t5-2': { prompt: 'Solve the equation $\\log_3(x-1)=2$.' },
  'm10m7-t5-3': { prompt: 'Solve the equation $\\lg(x+2)=\\lg(2x-1)$.' },
  'm10m7-t5-4': { prompt: 'Solve the inequality $\\log_2 x<3$.' },
  'm10m7-t5-5': { prompt: 'Solve the inequality $\\log_{\\frac{1}{2}}(x-1)\\ge -1$.' },
  'm10m7-t5-6': { prompt: 'Solve the equation line by line; mind the domain.' },
  'm10m7-t5-7': {
    prompt: 'For which base $a$ is the function $y=\\log_a x$ decreasing?',
    options: ['$0<a<1$', '$a>1$', '$a<0$', 'For any $a>0$'],
  },

  // Grade 12, module 1 "Antiderivatives and indefinite integrals"
  'm12m1-t1-1': { prompt: `Find an antiderivative of $f(x)=3x^2$.${hint}` },
  'm12m1-t1-2': { prompt: `Find $\\int\\cos x\\,dx$.${hint}` },
  'm12m1-t1-3': { prompt: `Find $\\int\\frac{1}{x}\\,dx$.${hint}` },
  'm12m1-t1-4': { prompt: `Find $\\int(e^x+2x)\\,dx$.${hint}` },
  'm12m1-t1-5': { prompt: `Find $\\int\\sqrt{x}\\,dx$.${hint}` },
  'm12m1-t1-6': { prompt: 'Find the antiderivative $F$ of $f(x)=2x$ with $F(1)=3$.' },
  'm12m1-t1-7': {
    prompt: 'A function $F$ is an antiderivative of $f$ on an interval $I$ if for all $x\\in I$…',
    options: ["$F'(x)=f(x)$", "$F(x)=f''(x)$", '$F(x)=f(x)+C$', '$F(x)\\cdot f(x)=1$'],
  },
  'm12m1-t2-1': { prompt: `Find $\\int(2x+1)^5\\,dx$.${hint}` },
  'm12m1-t2-2': { prompt: `Find $\\int\\sin(3x)\\,dx$.${hint}` },
  'm12m1-t2-3': { prompt: `Find $\\int e^{5x}\\,dx$.${hint}` },
  'm12m1-t2-4': { prompt: `Find $\\int\\frac{2x}{x^2+1}\\,dx$.${hint}` },
  'm12m1-t2-5': { prompt: `Find $\\int x e^{x^2}\\,dx$.${hint}` },
  'm12m1-t3-1': { prompt: `Find $\\int x e^x\\,dx$.${hint}` },
  'm12m1-t3-2': { prompt: `Find $\\int x\\cos x\\,dx$.${hint}` },
  'm12m1-t3-3': { prompt: `Find $\\int\\ln x\\,dx$.${hint}` },
  'm12m1-t3-4': { prompt: `Find $\\int x\\sin x\\,dx$.${hint}` },
  'm12m1-t3-5': { prompt: `Find $\\int x\\ln x\\,dx$.${hint}` },
  'm12m1-t3-6': {
    prompt: 'The formula for integration by parts:',
    options: ['$\\int u\\,dv=uv-\\int v\\,du$', '$\\int u\\,dv=uv+\\int v\\,du$', '$\\int u\\,dv=u\\int v\\,du$', "$\\int u\\,dv=u'v-\\int v\\,du$"],
  },
}
