import type { Lesson } from '../../types'

/** Chapters 1 to 4 (suites, continuité, fonctions usuelles, dérivabilité). DL and courbes are in lessons.ts. */
export const lessonsCours: Lesson[] = [
  {
    id: 'an-suites',
    title: 'Suites numériques',
    body: `**Convergence** : $u_n\\to\\ell$ ssi $\\forall\\varepsilon>0,\\exists N,\\forall n\\ge N,\\ |u_n-\\ell|\\le\\varepsilon$. La limite est unique ; toute suite convergente est **bornée** (réciproque fausse : $(-1)^n$).

**Théorèmes**

- **Gendarmes** : $u_n\\le v_n\\le w_n$ et $u_n,w_n\\to\\ell\\Rightarrow v_n\\to\\ell$.
- **Bornée × nulle** : $(u_n)$ bornée et $v_n\\to0\\Rightarrow u_nv_n\\to0$ (ex. $\\frac{\\sin n}{n}\\to0$).
- **Monotone** : croissante et majorée converge ; décroissante et minorée converge ; croissante non majorée tend vers $+\\infty$.
- **Adjacentes** : $u$ croissante, $v$ décroissante, $v_n-u_n\\to0$ : elles convergent vers la **même** limite $\\ell$ et $u_n\\le\\ell\\le v_n$.
- **d'Alembert** : si $\\left|\\frac{u_{n+1}}{u_n}\\right|\\le k<1$ à partir d'un rang, alors $u_n\\to0$.

**Limites à connaître** : $a^n\\to0$ si $|a|<1$ ; $\\left(1+\\frac an\\right)^n\\to e^a$ ; $\\frac{a^n}{n!}\\to0$ ; $\\sum_{k=0}^na^k=\\frac{1-a^{n+1}}{1-a}$ ($a\\ne1$), qui tend vers $\\frac1{1-a}$ si $|a|<1$.

**Suite récurrente $u_{n+1}=f(u_n)$**

1. Trouver un intervalle $I$ **stable** par $f$ qui contient $u_0$.
2. Si $f$ est **croissante** sur $I$ : $(u_n)$ est **monotone** (sens donné par $u_1-u_0$).
3. Si $f$ est **décroissante** : $(u_{2n})$ et $(u_{2n+1})$ sont monotones de **sens contraires**.
4. Si $f$ est continue et $u_n\\to\\ell$, alors $f(\\ell)=\\ell$ (**point fixe**) : on résout $f(\\ell)=\\ell$ et on garde la solution dans l'intervalle.`,
  },
  {
    id: 'an-continuite',
    title: 'Continuité : TVI, bijection, prolongement',
    body: `**Continuité en $x_0$** : $\\lim_{x\\to x_0}f(x)=f(x_0)$ (limites à gauche et à droite égales à $f(x_0)$).

**Prolongement par continuité** : si $f$ est définie sur $I\\setminus\\{x_0\\}$ et a une limite **finie** $\\ell$ en $x_0$, on pose $\\tilde f(x_0)=\\ell$.

**Théorèmes sur un intervalle** (pour $f$ continue)

- **TVI** : sur $[a,b]$, $f$ prend toute valeur entre $f(a)$ et $f(b)$. **Corollaire** : $f(a)f(b)<0\\Rightarrow\\exists c\\in]a,b[,\\ f(c)=0$.
- **Image d'un segment** : $f([a,b])=[m,M]$, $f$ est bornée et atteint ses bornes.
- **Bijection** : $f$ continue **strictement monotone** sur $I$ est une bijection de $I$ sur $J=f(I)$ ; $f^{-1}$ est continue, strictement monotone de même sens.

**Unicité d'une racine** : TVI (existence) + stricte monotonie (unicité).

**Limites usuelles en 0** : $\\frac{\\sin x}{x}\\to1$, $\\frac{e^x-1}{x}\\to1$, $\\frac{\\ln(1+x)}{x}\\to1$, $\\frac{1-\\cos x}{x^2}\\to\\frac12$, $x\\ln x\\to0$.`,
  },
  {
    id: 'an-usuelles',
    title: 'Fonctions usuelles et croissances comparées',
    body: `| $f$ | Domaine | Image | Dérivée |
|---|---|---|---|
| $\\arcsin$ | $[-1,1]$ | $[-\\frac\\pi2,\\frac\\pi2]$ | $\\frac1{\\sqrt{1-x^2}}$ sur $]-1,1[$ |
| $\\arccos$ | $[-1,1]$ | $[0,\\pi]$ | $\\frac{-1}{\\sqrt{1-x^2}}$ sur $]-1,1[$ |
| $\\arctan$ | $\\mathbb R$ | $]-\\frac\\pi2,\\frac\\pi2[$ | $\\frac1{1+x^2}$ |
| $\\operatorname{ch}$ | $\\mathbb R$ | $[1,+\\infty[$ | $\\operatorname{sh}$ |
| $\\operatorname{sh}$ | $\\mathbb R$ | $\\mathbb R$ | $\\operatorname{ch}$ |
| $\\operatorname{th}$ | $\\mathbb R$ | $]-1,1[$ | $1-\\operatorname{th}^2=\\frac1{\\operatorname{ch}^2}$ |

Identités : $\\operatorname{ch}^2-\\operatorname{sh}^2=1$ ; $\\arcsin x+\\arccos x=\\frac\\pi2$ ; pour $x>0$, $\\arctan x+\\arctan\\frac1x=\\frac\\pi2$. $\\ln x\\le x-1$ et $e^x\\ge1+x$.

**Croissances comparées** ($\\alpha,\\beta>0$) : $\\frac{(\\ln x)^\\beta}{x^\\alpha}\\to0$ ($x\\to+\\infty$) ; $x^\\alpha|\\ln x|^\\beta\\to0$ ($x\\to0^+$) ; $\\frac{e^{\\alpha x}}{x^\\beta}\\to+\\infty$. Ordre : $\\ln\\ll$ puissances $\\ll\\exp$.

**Réciproque** : $(f^{-1})'(y_0)=\\dfrac{1}{f'(f^{-1}(y_0))}$ si $f'(f^{-1}(y_0))\\ne0$.`,
  },
  {
    id: 'an-derivabilite',
    title: 'Dérivabilité : Rolle, TAF, IAF, Hôpital, Leibniz',
    body: `**Dérivabilité en $x_0$** : le taux $\\frac{f(x)-f(x_0)}{x-x_0}$ a une limite finie $f'(x_0)$. Tangente : $y=f'(x_0)(x-x_0)+f(x_0)$. Dérivable $\\Rightarrow$ continue (réciproque fausse : $|x|$ en 0).

**Théorèmes** (hypothèses : $f$ continue sur $[a,b]$, dérivable sur $]a,b[$)

- **Extremum local** en $c\\in]a,b[$ $\\Rightarrow f'(c)=0$.
- **Rolle** : si $f(a)=f(b)$, $\\exists c\\in]a,b[,\\ f'(c)=0$.
- **TAF** : $\\exists c\\in]a,b[,\\ f(b)-f(a)=f'(c)(b-a)$.
- **IAF** : si $|f'|\\le M$ sur $]a,b[$, alors $|f(b)-f(a)|\\le M|b-a|$. Ex. $|\\sin x-\\sin y|\\le|x-y|$ et $|\\arctan x-\\arctan y|\\le|x-y|$.
- **Hôpital** : si $f,g$ dérivables près de $x_0$, forme indéterminée $\\frac00$ ou $\\frac\\infty\\infty$, $g'\\ne0$ et $\\frac{f'}{g'}\\to\\ell$, alors $\\frac fg\\to\\ell$.

**Leibniz** : $(fg)^{(n)}=\\sum_{k=0}^{n}\\binom nkf^{(k)}g^{(n-k)}$.

**Pièges classiques**

- $x\\sin\\frac1x$ (prolongée par 0) est **continue** en 0 mais **non dérivable**.
- $x^2\\sin\\frac1x$ est dérivable en 0 ($f'(0)=0$) mais $f'$ n'est **pas continue** en 0.
- $x|x|$ est dérivable en 0 avec $f'(0)=0$.

Pour une inégalité du type $\\ln(1+x)\\le x$ : étudier $g(x)=x-\\ln(1+x)$, ou appliquer le TAF/IAF.`,
  },
]
