import type { Lesson } from '../../types'

export const lessons: Lesson[] = [
  {
    id: 'dl-usuels',
    title: 'DL usuels en 0 (à connaître par cœur)',
    body: `Taylor-Young : si $f$ est de classe $C^n$ en $0$, $f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(0)}{k!}x^k+o(x^n)$.

$$e^x=1+x+\\frac{x^2}{2!}+\\dots+\\frac{x^n}{n!}+o(x^n)$$
$$\\sin x=x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\dots \\qquad \\cos x=1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\dots$$
$$\\frac1{1-x}=1+x+x^2+\\dots \\qquad \\frac1{1+x}=1-x+x^2-\\dots$$
$$\\ln(1+x)=x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\dots \\qquad \\arctan x=x-\\frac{x^3}{3}+\\frac{x^5}{5}-\\dots$$
$$(1+x)^\\alpha=1+\\alpha x+\\frac{\\alpha(\\alpha-1)}{2!}x^2+\\frac{\\alpha(\\alpha-1)(\\alpha-2)}{3!}x^3+\\dots$$
$$\\sqrt{1+x}=1+\\frac x2-\\frac{x^2}{8}+\\frac{x^3}{16}+o(x^3) \\qquad \\tan x=x+\\frac{x^3}{3}+\\frac{2x^5}{15}+o(x^5)$$

**Astuce parité** : $\\cos$, $\\operatorname{ch}$ sont paires (que des puissances paires), $\\sin$, $\\operatorname{sh}$, $\\arctan$, $\\tan$ sont impaires.`,
  },
  {
    id: 'dl-operations',
    title: 'Opérations sur les DL',
    body: `- **Somme** : on additionne coefficient par coefficient.
- **Produit** : on multiplie les polynômes et on **tronque à l'ordre $n$**. Si les deux DL commencent à $x^a$ et $x^b$, le produit commence à $x^{a+b}$ : prévoir l'ordre en conséquence.
- **Composition** $g(u(x))$ : valable seulement si $u(x)\\to 0$. On pose $t=u(x)$, on remplace dans le DL de $g$ et on tronque.
- **Quotient** : écrire $\\frac{1}{1+u}=1-u+u^2-\\dots$ avec $u\\to0$.
- **Intégration terme à terme** : de l'ordre $n$ à $n+1$, on ajoute la constante $f(0)$. On ne dérive un DL qu'avec une hypothèse supplémentaire.

**Pour une limite** $\\lim_{x\\to0}$ d'un quotient : développer numérateur et dénominateur jusqu'au **premier terme non nul** et simplifier.

Exemple : $\\dfrac{\\sin x-x}{x^3}=\\dfrac{-x^3/6+o(x^3)}{x^3}\\to-\\dfrac16$.`,
  },
  {
    id: 'tangente',
    title: 'Tangente et position relative',
    body: `Si $f(x_0+h)=a_0+a_1h+a_kh^k+o(h^k)$ avec $k\\ge2$ et $a_k\\ne0$ (premier terme non nul après $a_1h$) :

- tangente en $x_0$ : $y=a_0+a_1(x-x_0)$ ;
- position relative : signe de $a_k(x-x_0)^k$.

| $k$ | $a_k$ | Position |
|---|---|---|
| pair | $>0$ | courbe **au-dessus** de la tangente (des deux côtés) |
| pair | $<0$ | courbe **en dessous** |
| impair | quelconque | la courbe **traverse** la tangente (point d'inflexion) |

Méthode : DL à l'ordre assez grand pour voir le **premier terme non nul** après $a_1h$.`,
  },
  {
    id: 'asymptote',
    title: 'Asymptote en ±∞ par DL',
    body: `Pour étudier $f$ en $+\\infty$ : poser $h=\\frac1x\\to0$ et développer $\\dfrac{f(x)}{x}$ (ou factoriser $x$ dans $f$).

On obtient $f(x)=mx+p+\\dfrac{c}{x^k}+o\\!\\left(\\dfrac1{x^k}\\right)$ avec $c\\ne0$ :

- asymptote oblique $y=mx+p$ ;
- position : signe de $\\dfrac{c}{x^k}$ (en $+\\infty$ : signe de $c$ ; en $-\\infty$ attention à la parité de $k$).

Exemple : $\\sqrt{x^2+3x}=x\\sqrt{1+\\tfrac3x}=x\\left(1+\\tfrac{3}{2x}-\\tfrac{9}{8x^2}+\\dots\\right)=x+\\tfrac32-\\tfrac{9}{8x}+\\dots$ donc asymptote $y=x+\\frac32$, la courbe est en dessous.

**Piège** : en $-\\infty$, $\\sqrt{x^2}=|x|=-x$.`,
  },
  {
    id: 'courbes-branches',
    title: 'Courbes paramétrées : plan d\'étude et branches infinies',
    body: `Pour $M(t)=(x(t),y(t))$ :

1. Domaine de définition, réduction par périodicité ou parité.
2. Tableau de variations conjoint de $x$ et $y$. Tangente **horizontale** si $y'=0,x'\\ne0$ ; **verticale** si $x'=0,y'\\ne0$.
3. Branches infinies quand $t\\to t_0$ :
   - $x\\to a$ fini, $y\\to\\pm\\infty$ : asymptote **verticale** $x=a$.
   - $x\\to\\pm\\infty$, $y\\to b$ fini : asymptote **horizontale** $y=b$.
   - $x,y\\to\\pm\\infty$ : calculer $\\lim\\frac{y}{x}$ :
     - $0$ : branche parabolique de direction $(Ox)$ ;
     - $\\pm\\infty$ : branche parabolique de direction $(Oy)$ ;
     - $m\\in\\mathbb R^*$ : calculer $\\lim(y-mx)$ ; si $=p$ fini, asymptote $y=mx+p$ ; sinon branche parabolique de direction $y=mx$.`,
  },
  {
    id: 'courbes-critiques',
    title: 'Points critiques : tangente et nature',
    body: `Un point est **critique** (stationnaire) si $\\overrightarrow{M'(t_0)}=\\vec0$. On développe $\\overrightarrow{M(t_0+h)}-\\overrightarrow{M(t_0)}$ :

- $p$ = plus petit entier $\\ge2$ tel que $\\overrightarrow{M^{(p)}(t_0)}\\ne\\vec0$. Ce vecteur **dirige la tangente**.
- $q$ = plus petit entier $>p$ tel que $\\det\\!\\left(\\overrightarrow{M^{(p)}},\\overrightarrow{M^{(q)}}\\right)\\ne0$.

| $p$ | $q$ | Nature |
|---|---|---|
| impair | pair | **point ordinaire** (traverse la normale, même côté de la tangente) |
| impair | impair | **point d'inflexion** (traverse la tangente) |
| pair | impair | **rebroussement de 1ʳᵉ espèce** (branches de part et d'autre de la tangente) |
| pair | pair | **rebroussement de 2ⁿᵈᵉ espèce** (même côté de la tangente) |

Moyen mnémotechnique : $(p,q)$ = (**pair, impair**) est le rebroussement le plus classique ($x=t^2,\\ y=t^3$).

**Erreur fréquente** : oublier que $q$ doit rendre le déterminant non nul. Un vecteur colinéaire à $M^{(p)}$ ne compte pas.`,
  },
]
