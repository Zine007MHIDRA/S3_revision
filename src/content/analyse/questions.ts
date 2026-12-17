import type { Question } from '../../types'

/**
 * All questions are original. Math answer keys are checked by
 * `npm run verify` (scripts/verify-content.mjs) against a second computation.
 */
export const questions: Question[] = [
  /* ---------------- DL : coefficients ---------------- */
  {
    id: 'an-dl-01',
    type: 'math',
    topic: 'DL',
    prompt: 'Coefficient de $x^3$ dans le $DL_3(0)$ de $e^x\\ln(1+x)$ ?',
    answer: '1/3',
    explain:
      '$\\ln(1+x)=x-\\frac{x^2}2+\\frac{x^3}3$ et $e^x=1+x+\\frac{x^2}2$. Termes en $x^3$ : $x\\cdot\\frac{x^2}{2}+(-\\frac{x^2}{2})\\cdot x+\\frac{x^3}{3}=\\frac12-\\frac12+\\frac13=\\frac13$. Donc $e^x\\ln(1+x)=x+\\frac{x^2}2+\\frac{x^3}3+o(x^3)$.',
  },
  {
    id: 'an-dl-02',
    type: 'math',
    topic: 'DL',
    prompt: 'Coefficient de $x^2$ dans le $DL_2(0)$ de $\\dfrac{\\cos x}{1+x}$ ?',
    answer: '1/2',
    explain:
      '$\\cos x=1-\\frac{x^2}2$ et $\\frac1{1+x}=1-x+x^2$. Produit : $1-x+x^2-\\frac{x^2}2=1-x+\\frac{x^2}2$.',
  },
  {
    id: 'an-dl-03',
    type: 'math',
    topic: 'DL',
    prompt: 'Coefficient de $x^2$ dans le $DL_2(0)$ de $\\sqrt{1+2x}$ ?',
    answer: '-1/2',
    explain:
      'On compose avec $u=2x\\to0$ : $\\sqrt{1+u}=1+\\frac u2-\\frac{u^2}8$ donne $1+x-\\frac{4x^2}{8}=1+x-\\frac{x^2}2$.',
  },
  {
    id: 'an-dl-04',
    type: 'math',
    topic: 'DL',
    prompt: 'Coefficient de $x^3$ dans le $DL_3(0)$ de $e^{\\sin x}$ ?',
    answer: '0',
    hint: 'Pose $u=\\sin x=x-\\frac{x^3}6$ puis utilise $e^u=1+u+\\frac{u^2}2+\\frac{u^3}6$.',
    explain:
      '$e^{\\sin x}=1+\\left(x-\\frac{x^3}{6}\\right)+\\frac{x^2}{2}+\\frac{x^3}{6}+o(x^3)=1+x+\\frac{x^2}2+0\\cdot x^3$. Les deux termes en $x^3$ se compensent.',
  },
  {
    id: 'an-dl-05',
    type: 'math',
    topic: 'DL',
    prompt: 'Coefficient de $x^2$ dans le $DL_2(0)$ de $\\dfrac{1}{\\sqrt{1+x}}$ ?',
    answer: '3/8',
    explain:
      '$\\alpha=-\\frac12$ : coefficient de $x^2$ = $\\frac{\\alpha(\\alpha-1)}{2}=\\frac{(-1/2)(-3/2)}{2}=\\frac38$.',
  },
  {
    id: 'an-dl-06',
    type: 'math',
    topic: 'DL',
    prompt: 'Écris le $DL_2(0)$ de $\\ln(1+x)\\cdot\\cos x$ (polynôme en $x$, sans le $o$).',
    answer: 'x - x^2/2',
    vars: ['x'],
    explain:
      '$\\ln(1+x)=x-\\frac{x^2}{2}+\\dots$ et $\\cos x=1-\\frac{x^2}{2}$ : à l\'ordre 2, le terme $-\\frac{x^2}2\\cdot x$ est en $x^3$, donc ignoré. Résultat : $x-\\frac{x^2}2$.',
  },
  /* ---------------- DL : limites ---------------- */
  {
    id: 'an-lim-01',
    type: 'math',
    topic: 'Limites par DL',
    prompt: '$\\displaystyle\\lim_{x\\to0}\\frac{\\tan x-x}{x^3}$ = ?',
    answer: '1/3',
    explain: '$\\tan x=x+\\frac{x^3}3+o(x^3)$, donc $\\tan x-x\\sim\\frac{x^3}3$.',
  },
  {
    id: 'an-lim-02',
    type: 'math',
    topic: 'Limites par DL',
    prompt: '$\\displaystyle\\lim_{x\\to0}\\frac{\\arctan x-x}{x^3}$ = ?',
    answer: '-1/3',
    explain: '$\\arctan x=x-\\frac{x^3}3+o(x^3)$.',
  },
  {
    id: 'an-lim-03',
    type: 'math',
    topic: 'Limites par DL',
    prompt: '$\\displaystyle\\lim_{x\\to0}\\frac{\\cos x-1+\\frac{x^2}{2}}{x^4}$ = ?',
    answer: '1/24',
    explain: '$\\cos x=1-\\frac{x^2}2+\\frac{x^4}{24}+o(x^4)$.',
  },
  {
    id: 'an-lim-04',
    type: 'math',
    topic: 'Limites par DL',
    prompt: '$\\displaystyle\\lim_{x\\to0}\\frac{(1+x)^{1/x}-e}{x}$ = ? (tape `e` pour le nombre $e$)',
    answer: '-e/2',
    hint: 'Écris $(1+x)^{1/x}=\\exp\\!\\left(\\frac{\\ln(1+x)}{x}\\right)$.',
    explain:
      '$\\frac{\\ln(1+x)}x=1-\\frac x2+\\frac{x^2}3+\\dots$ donc $(1+x)^{1/x}=e\\cdot e^{-x/2+o(x)}=e\\left(1-\\frac x2+o(x)\\right)$. La limite vaut $-\\frac e2$.',
  },
  {
    id: 'an-lim-05',
    type: 'math',
    topic: 'Limites par DL',
    prompt: '$\\displaystyle\\lim_{x\\to0}\\frac{e^x-1-x}{x^2}$ = ?',
    answer: '1/2',
    explain: '$e^x-1-x=\\frac{x^2}2+o(x^2)$.',
  },
  /* ---------------- Tangente & position ---------------- */
  {
    id: 'an-tan-01',
    type: 'qcm',
    topic: 'Tangente',
    prompt: '$f(x)=x-\\sin x$ en $0$. Que dire de la courbe par rapport à sa tangente ?',
    choices: [
      'Tangente $y=0$, courbe au-dessus des deux côtés',
      'Tangente $y=0$, courbe en dessous des deux côtés',
      'Tangente $y=0$, la courbe traverse la tangente (inflexion)',
      'Tangente $y=x$, courbe au-dessus',
    ],
    answer: [2],
    explain:
      '$x-\\sin x=\\frac{x^3}6+o(x^3)$ : $a_1=0$ donc tangente $y=0$. Premier terme non nul : $k=3$ impair, donc $\\frac{x^3}6$ change de signe en $0$ : la courbe traverse sa tangente.',
  },
  {
    id: 'an-tan-02',
    type: 'qcm',
    topic: 'Tangente',
    prompt: '$f(x)=e^x-\\sin x$ en $0$. Tangente et position ?',
    choices: [
      '$y=1$, courbe au-dessus de la tangente au voisinage de $0$',
      '$y=1$, courbe en dessous de la tangente',
      '$y=1+x$, courbe au-dessus de la tangente',
      '$y=1$, la courbe traverse la tangente',
    ],
    answer: [0],
    explain:
      '$e^x-\\sin x=1+x+\\frac{x^2}2+\\frac{x^3}6-x+\\frac{x^3}6=1+\\frac{x^2}{2}+\\frac{x^3}3+o(x^3)$. $a_1=0$ donc $y=1$. Premier terme après : $\\frac{x^2}2>0$, $k=2$ pair : au-dessus.',
  },
  {
    id: 'an-tan-03',
    type: 'math',
    topic: 'Tangente',
    prompt:
      'Pour $f(x)=\\ln(1+x)-x+\\frac{x^2}{2}$ en $0$, quel est le premier exposant $k$ non nul du DL ?',
    answer: '3',
    explain: '$\\ln(1+x)=x-\\frac{x^2}2+\\frac{x^3}3$ donc $f(x)=\\frac{x^3}3+o(x^3)$ : $k=3$.',
  },
  /* ---------------- Asymptotes ---------------- */
  {
    id: 'an-asy-01',
    type: 'math',
    topic: 'Asymptote',
    prompt: '$f(x)=\\sqrt{x^2+3x}$ en $+\\infty$. Quelle est l\'ordonnée à l\'origine $p$ de l\'asymptote $y=x+p$ ?',
    answer: '3/2',
    explain: '$f(x)=x\\sqrt{1+\\frac3x}=x+\\frac32-\\frac{9}{8x}+\\dots$',
  },
  {
    id: 'an-asy-02',
    type: 'math',
    topic: 'Asymptote',
    prompt: 'Pour le même $f(x)=\\sqrt{x^2+3x}$, quel est le coefficient $c$ du terme $\\frac{c}{x}$ dans le DL en $+\\infty$ ?',
    answer: '-9/8',
    explain: '$\\sqrt{1+u}=1+\\frac u2-\\frac{u^2}8$ avec $u=\\frac3x$ : $-\\frac{9}{8x^2}\\cdot x=-\\frac{9}{8x}$.',
  },
  {
    id: 'an-asy-03',
    type: 'qcm',
    topic: 'Asymptote',
    prompt: '$f(x)=\\dfrac{x^2+1}{x+1}$ en $+\\infty$. Asymptote et position ?',
    choices: [
      '$y=x-1$, courbe au-dessus',
      '$y=x-1$, courbe en dessous',
      '$y=x+1$, courbe au-dessus',
      'Pas d\'asymptote oblique',
    ],
    answer: [0],
    explain:
      '$\\frac{x^2+1}{x+1}=x-1+\\frac{2}{x+1}=x-1+\\frac2x-\\dots$. Le terme $\\frac2x>0$ en $+\\infty$ : la courbe est au-dessus de $y=x-1$.',
  },
  {
    id: 'an-asy-04',
    type: 'qcm',
    topic: 'Asymptote',
    prompt: 'Piège : pour $f(x)=\\sqrt{x^2+3x}$ **en $-\\infty$**, la bonne factorisation est',
    choices: [
      '$f(x)=x\\sqrt{1+\\frac3x}$',
      '$f(x)=-x\\sqrt{1+\\frac3x}$',
      '$f(x)=|x|+\\frac32$',
      'Il n\'y a pas de DL possible en $-\\infty$',
    ],
    answer: [1],
    explain: 'En $-\\infty$, $\\sqrt{x^2}=|x|=-x$. On obtient $f(x)=-x+(-\\tfrac32)+\\dots$ : asymptote $y=-x-\\frac32$.',
  },
  /* ---------------- Courbes paramétrées ---------------- */
  {
    id: 'an-cp-01',
    type: 'qcm',
    topic: 'Courbes : nature',
    prompt:
      '$x(t)=t^2,\\ y(t)=t^3$ en $t=0$. Quels sont $(p,q)$ et la nature du point ?',
    choices: [
      '$(2,3)$, rebroussement de 1ʳᵉ espèce',
      '$(2,4)$, rebroussement de 2ⁿᵈᵉ espèce',
      '$(3,4)$, point ordinaire',
      '$(3,5)$, point d\'inflexion',
    ],
    answer: [0],
    explain:
      '$M^{(2)}(0)=(2,0)\\ne\\vec0$ donc $p=2$. $M^{(3)}(0)=(0,6)$ et $\\det\\begin{pmatrix}2&0\\\\0&6\\end{pmatrix}=12\\ne0$ donc $q=3$. $p$ pair, $q$ impair : rebroussement de 1ʳᵉ espèce. Tangente : l\'axe $(Ox)$.',
  },
  {
    id: 'an-cp-02',
    type: 'qcm',
    topic: 'Courbes : nature',
    prompt: '$x(t)=t^3,\\ y(t)=t^5$ en $t=0$ : nature du point ?',
    choices: [
      'Point ordinaire',
      'Point d\'inflexion',
      'Rebroussement de 1ʳᵉ espèce',
      'Rebroussement de 2ⁿᵈᵉ espèce',
    ],
    answer: [1],
    explain:
      '$M^{(k)}(0)=\\vec0$ pour $k=1,2$ ; $M^{(3)}=(6,0)$ donc $p=3$ ; $M^{(4)}=(0,0)$ ; $M^{(5)}=(0,120)$, $\\det\\neq0$ donc $q=5$. $p$ et $q$ impairs : point d\'inflexion.',
  },
  {
    id: 'an-cp-03',
    type: 'qcm',
    topic: 'Courbes : nature',
    prompt: '$x(t)=t^2,\\ y(t)=t^4+t^5$ en $t=0$ : nature du point ?',
    choices: [
      'Point ordinaire',
      'Point d\'inflexion',
      'Rebroussement de 1ʳᵉ espèce',
      'Rebroussement de 2ⁿᵈᵉ espèce',
    ],
    answer: [3],
    explain:
      '$M^{(2)}(0)=(2,0)$ donc $p=2$. $M^{(3)}(0)=(0,0)$ (colinéaire, ne compte pas). $M^{(4)}(0)=(0,24)$, $\\det=48\\ne0$ donc $q=4$. $(p,q)$ = (pair, pair) : rebroussement de 2ⁿᵈᵉ espèce.',
  },
  {
    id: 'an-cp-04',
    type: 'qcm',
    topic: 'Courbes : nature',
    prompt: '$x(t)=t^3,\\ y(t)=t^4$ en $t=0$ : nature du point ?',
    choices: [
      'Point ordinaire (stationnaire mais régulier)',
      'Point d\'inflexion',
      'Rebroussement de 1ʳᵉ espèce',
      'Rebroussement de 2ⁿᵈᵉ espèce',
    ],
    answer: [0],
    explain: '$p=3$ ($M^{(3)}=(6,0)$) et $q=4$ ($M^{(4)}=(0,24)$). (impair, pair) : point ordinaire.',
  },
  {
    id: 'an-cp-05',
    type: 'math',
    topic: 'Courbes : p et q',
    prompt:
      'Cycloïde $x(t)=t-\\sin t,\\ y(t)=1-\\cos t$ en $t=0$. Donne la valeur de $q$ (avec $p=2$).',
    answer: '3',
    hint: '$M^{(2)}(0)=(\\sin 0,\\cos 0)=(0,1)$. Calcule $M^{(3)}(0)$ et le déterminant.',
    explain:
      '$M^{(2)}(0)=(0,1)$ donc $p=2$. $M^{(3)}(0)=(\\cos0,-\\sin0)=(1,0)$ et $\\det\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}=-1\\ne0$ donc $q=3$. Rebroussement de 1ʳᵉ espèce, tangente verticale : ce sont les points de rebroussement de la cycloïde.',
  },
  {
    id: 'an-cp-06',
    type: 'qcm',
    topic: 'Courbes : branches infinies',
    prompt:
      '$x(t)=e^t,\\ y(t)=t$ quand $t\\to+\\infty$. Quelle branche infinie ?',
    choices: [
      'Branche parabolique de direction $(Ox)$',
      'Branche parabolique de direction $(Oy)$',
      'Asymptote horizontale',
      'Asymptote oblique',
    ],
    answer: [0],
    explain: '$x\\to+\\infty$, $y\\to+\\infty$ et $\\frac yx=te^{-t}\\to0$ : branche parabolique de direction $(Ox)$.',
  },
  {
    id: 'an-cp-07',
    type: 'math',
    topic: 'Courbes : branches infinies',
    prompt:
      '$x(t)=\\dfrac1{t-1},\\ y(t)=\\dfrac{t^2}{t-1}$ quand $t\\to1$. Donne la pente $m=\\lim\\frac yx$.',
    answer: '1',
    explain: '$\\frac yx=t^2\\to1$. Il reste à calculer $\\lim(y-x)$.',
  },
  {
    id: 'an-cp-08',
    type: 'math',
    topic: 'Courbes : branches infinies',
    prompt:
      'Même courbe : $\\lim_{t\\to1}(y-mx)$ avec $m=1$ donne l\'ordonnée $p$ de l\'asymptote $y=x+p$. Valeur de $p$ ?',
    answer: '2',
    explain: '$y-x=\\frac{t^2-1}{t-1}=t+1\\to2$ : asymptote $y=x+2$.',
  },
  /* ---------------- Cours : QCM de réflexes ---------------- */
  {
    id: 'an-th-01',
    type: 'qcm',
    topic: 'Cours',
    prompt: 'On peut composer le DL de $g$ en $0$ avec $u(x)$ si',
    choices: ['$u(0)=1$', '$u(x)\\to0$ quand $x\\to0$', '$u$ est croissante', '$u$ est paire'],
    answer: [1],
    explain: 'La composition $g(u(x))$ avec le DL de $g$ en $0$ exige $u(x)\\to0$.',
  },
  {
    id: 'an-th-02',
    type: 'qcm',
    topic: 'Cours',
    prompt: 'Le DL de $\\tan x$ en $0$ contient',
    choices: [
      'seulement des puissances paires',
      'seulement des puissances impaires',
      'des puissances paires et impaires',
      'seulement un terme constant',
    ],
    answer: [1],
    explain: '$\\tan$ est impaire : $\\tan x=x+\\frac{x^3}3+\\frac{2x^5}{15}+\\dots$',
  },
  {
    id: 'an-th-03',
    type: 'qcm',
    topic: 'Cours',
    prompt: 'Dans la classification d\'un point critique, que signifie « $p$ pair et $q$ pair » ?',
    choices: [
      'Point ordinaire',
      'Point d\'inflexion',
      'Rebroussement de 1ʳᵉ espèce',
      'Rebroussement de 2ⁿᵈᵉ espèce',
    ],
    answer: [3],
    explain: '(pair, pair) : rebroussement de 2ⁿᵈᵉ espèce (branches du même côté de la tangente).',
  },
  {
    id: 'an-th-04',
    type: 'math',
    topic: 'Cours',
    prompt: 'Coefficient de $x^5$ dans le DL de $\\arctan x$ en $0$ ?',
    answer: '1/5',
    explain: '$\\arctan x=x-\\frac{x^3}3+\\frac{x^5}5-\\dots$',
  },
  {
    id: 'an-th-05',
    type: 'math',
    topic: 'Cours',
    prompt: 'Coefficient de $x^5$ dans le DL de $\\tan x$ en $0$ ?',
    answer: '2/15',
    explain: '$\\tan x=x+\\frac{x^3}3+\\frac{2x^5}{15}+o(x^5)$.',
  },
]
