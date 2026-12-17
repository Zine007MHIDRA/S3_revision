import type { Lesson } from '../../types'

export const lessons: Lesson[] = [
  {
    id: 'alg-bases',
    title: 'Familles libres, bases, dimension, Grassmann',
    body: `- $(u_1,\\dots,u_k)$ est **libre** si $\\lambda_1u_1+\\dots+\\lambda_ku_k=0\\Rightarrow$ tous les $\\lambda_i=0$. Sinon elle est **liée** (un vecteur dépend des autres).
- **Génératrice** de $F$ : $F=\\operatorname{Vect}(u_1,\\dots,u_k)$. **Base** = libre **et** génératrice. La **dimension** est le nombre de vecteurs d'une base.
- Dans $\\mathbb R^n$ : une famille de **plus de $n$ vecteurs est liée** ; $n$ vecteurs libres forment une base.
- Droite vectorielle : $\\dim=1$. Plan : $\\dim=2$. **Hyperplan vectoriel** de $\\mathbb R^n$ : $\\dim=n-1$.
- **Formule de Grassmann** : $\\dim(F+G)=\\dim F+\\dim G-\\dim(F\\cap G)$.
- Le **translaté** d'un point $A$ par un vecteur $u$ est $A+u$ : c'est l'opération qui sert à décrire droites, plans et hyperplans **affines**.

Pour tester si $(u,v,w)$ est libre, on vérifie si un vecteur est combinaison des autres (par exemple $w=u+v$ rend la famille liée).`,
  },
  {
    id: 'alg-hyperplans',
    title: 'Hyperplans affines : équation, normale, direction, paramétrage',
    body: `Soit $H$ un hyperplan affine de $\\mathbb R^n$ d'équation $a_1x_1+\\dots+a_nx_n=b$ (les $a_i$ pas tous nuls).

| Notion | Formule |
|---|---|
| Vecteur normal | $n=(a_1,\\dots,a_n)$ |
| Direction (hyperplan vectoriel) | $\\vec H:\\ a_1x_1+\\dots+a_nx_n=0$, soit $u\\in\\vec H\\iff n\\cdot u=0$ |
| Équation à partir de $A$ et $n$ | $M\\in H\\iff n\\cdot\\overrightarrow{AM}=0$ |
| Description vectorielle | $H=A+\\operatorname{Vect}(u_1,\\dots,u_{n-1})$ |
| Paramétrage | $M=A+\\sum t_iu_i$ |

**Méthodes**

- **Trouver un point** : choisir $n-1$ coordonnées libres (par exemple 0) et résoudre pour la dernière.
- **Base de la direction** : résoudre $a_1x_1+\\dots+a_nx_n=0$ en exprimant une variable en fonction des autres, puis lire les $n-1$ vecteurs.
- **Droite et plan** : une droite de vecteur directeur $u$ est **parallèle** à l'hyperplan si $n\\cdot u=0$. Pour l'intersection d'une droite $A+tu$ avec $H$, on remplace dans l'équation, on résout en $t$.
- En $\\mathbb R^2$ un hyperplan est une droite ($ax+by=c$, $n=(a,b)$) ; en $\\mathbb R^3$ un plan.`,
  },
  {
    id: 'alg-projection',
    title: 'Distance à un hyperplan et projeté orthogonal',
    body: `Soit $H:\\ n\\cdot x=b$ et $M\\in\\mathbb R^n$.

$$d(M,H)=\\frac{|n\\cdot M-b|}{\\|n\\|}\\qquad M_H=M-\\frac{n\\cdot M-b}{\\|n\\|^2}\\,n$$

- Le **projeté orthogonal** $M_H$ est le point de $H$ le plus proche de $M$ : $\\overrightarrow{MM_H}$ est colinéaire à $n$.
- $d(M,H)=\\|\\overrightarrow{MM_H}\\|$ : pour tout autre $P\\in H$, $\\|MP\\|\\ge\\|MM_H\\|$ (Pythagore : $MP^2=MM_H^2+M_HP^2$ car $\\overrightarrow{M_HP}\\perp\\overrightarrow{MM_H}$).
- **Vérification** : $M_H$ doit satisfaire l'équation de $H$.

Dans $\\mathbb R^3$ (plan $ax+by+cz=e$) : $d=\\dfrac{|ax_0+by_0+cz_0-e|}{\\sqrt{a^2+b^2+c^2}}$.`,
  },
  {
    id: 'alg-barycentre',
    title: 'Barycentres et combinaisons affines',
    body: `Un **point pondéré** est un couple $(A,\\lambda)$. Si $\\sum\\lambda_i\\ne0$, le **barycentre** $G$ de $(A_i,\\lambda_i)$ est l'unique point tel que
$$\\sum\\lambda_i\\overrightarrow{GA_i}=\\vec0\\iff G=\\frac{\\sum\\lambda_iA_i}{\\sum\\lambda_i}.$$

- Les poids peuvent être **négatifs** ; il suffit que leur somme soit non nulle.
- **Combinaison affine** : $\\sum\\lambda_iA_i$ avec $\\sum\\lambda_i=1$ (c'est alors un point).
- **Isobarycentre** : tous les poids égaux, $G=\\frac1n\\sum A_i$.
- Exemple : $A(1,2)$ de poids 1 et $B(4,5)$ de poids 2 : $G=\\frac{A+2B}{3}=(3,4)$.`,
  },
  {
    id: 'alg-polynomes',
    title: 'Polynômes : division, racines, Taylor',
    body: `**Division euclidienne** : pour $B\\ne0$, il existe un unique couple $(Q,R)$ avec $A=BQ+R$ et $\\deg R<\\deg B$.

**Racines** : $a$ est racine de $P$ ssi $(x-a)\\mid P$. Elle est de **multiplicité $m$** ssi $P(a)=P'(a)=\\dots=P^{(m-1)}(a)=0$ et $P^{(m)}(a)\\ne0$.

**Taylor** : $P(x)=\\sum_{k}\\frac{P^{(k)}(a)}{k!}(x-a)^k$. Cela donne le **reste de la division par $(x-a)^2$** : $R(x)=P(a)+P'(a)(x-a)$ (de degré $\\le1$). Plus généralement, le reste par $(x-a)^m$ est la somme tronquée de Taylor jusqu'à l'ordre $m-1$.

**Reste par $(x-a)$** : $P(a)$.

**Dans $\\mathbb C[x]$** (d'Alembert-Gauss) : tout polynôme non constant se factorise en facteurs de degré 1.

**Dans $\\mathbb R[x]$** : les irréductibles sont de degré 1, ou de degré 2 à **discriminant $<0$**. Si $P$ est **réel** et $z$ racine complexe, alors $\\bar z$ est racine **avec la même multiplicité**. Ainsi $1+2i$ racine double d'un polynôme réel donne le facteur $(x^2-2x+5)^2$.

Astuce : $x^4+4=(x^2+2)^2-4x^2=(x^2+2x+2)(x^2-2x+2)$.`,
  },
  {
    id: 'alg-elements-simples',
    title: 'Décomposition en éléments simples sur R',
    body: `Pour $F=\\dfrac{P}{Q}$ :

1. Si $\\deg P\\ge\\deg Q$, faire la division : $F=E+\\dfrac{R}{Q}$ ($E$ = **partie entière**).
2. Factoriser $Q$ dans $\\mathbb R[x]$.
3. Écrire la **forme** : un facteur $(x-a)^k$ donne $\\frac{c_1}{x-a}+\\dots+\\frac{c_k}{(x-a)^k}$ ; un facteur $(x^2+px+q)^k$ (irréductible) donne $\\frac{\\alpha_1x+\\beta_1}{x^2+px+q}+\\dots+\\frac{\\alpha_kx+\\beta_k}{(x^2+px+q)^k}$.
4. Calculer les coefficients.

**Techniques**

- **Pôle simple $a$** : $c=\\big[(x-a)F(x)\\big]_{x=a}$.
- **Pôle d'ordre $k$** : le coefficient de $\\frac1{(x-a)^k}$ est $\\big[(x-a)^kF(x)\\big]_{x=a}$.
- Multiplier par $x$ et faire $x\\to\\infty$ (si $\\deg P<\\deg Q$) : la limite vaut la somme des coefficients des termes en $\\frac{1}{x-a}$ et en $\\frac{\\alpha x}{x^2+px+q}$.
- **Parité** : si $F$ est paire (impaire), la décomposition ne garde que les termes de même parité, ce qui annule des coefficients.
- Évaluer en une valeur simple de $x$ pour fermer le système.

Exemple : $\\dfrac1{x(x-1)}=-\\dfrac1x+\\dfrac1{x-1}$.`,
  },
]
