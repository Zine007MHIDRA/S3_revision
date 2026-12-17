export const cheatsheet = `### Bases et dimension
- Libre : $\\sum\\lambda_iu_i=0\\Rightarrow$ tous $\\lambda_i=0$. Base = libre **et** génératrice. Dans $\\mathbb R^n$ : plus de $n$ vecteurs sont **liés**.
- Hyperplan vectoriel de $\\mathbb R^n$ : $\\dim=n-1$.
- **Grassmann** : $\\dim(F+G)=\\dim F+\\dim G-\\dim(F\\cap G)$. Deux hyperplans distincts de $\\mathbb R^5$ : intersection de dimension $4+4-5=3$.

### Hyperplan affine $H:\\ a_1x_1+\\dots+a_nx_n=b$
- **Normale** $n=(a_1,\\dots,a_n)$. **Direction** : même équation avec $=0$ ($n\\cdot u=0$).
- Point de $H$ : fixer $n-1$ coordonnées, résoudre la dernière.
- Base de la direction : exprimer une variable, lire $n-1$ vecteurs.
- Plan par $A$ de normale $n$ : $n\\cdot\\overrightarrow{AM}=0$, soit $d=n\\cdot A$.
- Droite $A+tu$ **parallèle** à $H$ si $n\\cdot u=0$. Intersection : remplacer dans l'équation, résoudre en $t$.

### Distance et projection
$$d(M,H)=\\frac{|n\\cdot M-b|}{\\|n\\|}\\qquad M_H=M-\\frac{n\\cdot M-b}{\\|n\\|^2}\\,n$$
- Vérifier que $M_H$ satisfait l'équation de $H$. $M_H$ est le point le plus proche (Pythagore : $\\overrightarrow{M_HP}\\perp\\overrightarrow{MM_H}$).

### Barycentres
- $G=\\dfrac{\\sum\\lambda_iA_i}{\\sum\\lambda_i}$ si $\\sum\\lambda_i\\ne0$ (poids **négatifs** permis). Isobarycentre : poids égaux. Combinaison affine : $\\sum\\lambda_i=1$.
- $A(1,2)$ poids 1, $B(4,5)$ poids 2 : $G=\\frac{A+2B}3=(3,4)$.

### Polynômes
- **Division** $A=BQ+R$, $\\deg R<\\deg B$. Reste par $(x-a)$ : $P(a)$.
- **Reste par $(x-a)^2$** : $R=P(a)+P'(a)(x-a)$. Par $(x-a)^m$ : Taylor tronqué à l'ordre $m-1$.
- Racine de **multiplicité $m$** : $P(a)=\\dots=P^{(m-1)}(a)=0$, $P^{(m)}(a)\\ne0$.
- Taylor : $P(x)=\\sum\\frac{P^{(k)}(a)}{k!}(x-a)^k$.
- $\\mathbb C[x]$ : tout se factorise en degré 1. **$\\mathbb R[x]$** : irréductibles de degré 1, ou de degré 2 avec $\\Delta<0$.
- Polynôme **réel** : si $z$ est racine, $\\bar z$ aussi, **même multiplicité**. $1+2i$ double donne le facteur $(x^2-2x+5)^2$.
- $x^4+4=(x^2+2x+2)(x^2-2x+2)$.

### Éléments simples sur $\\mathbb R$
1. $\\deg P\\ge\\deg Q$ : diviser (partie entière).
2. Factoriser $Q$ dans $\\mathbb R[x]$.
3. Forme : $(x-a)^k\\to\\frac{c_1}{x-a}+\\dots+\\frac{c_k}{(x-a)^k}$ ; $(x^2+px+q)^k\\to\\frac{\\alpha_1x+\\beta_1}{x^2+px+q}+\\dots$
4. Coefficients : **pôle simple** $c=[(x-a)F]_{x=a}$ ; pôle d'ordre $k$ : $[(x-a)^kF]_{x=a}$ pour le terme en $\\frac1{(x-a)^k}$ ; $x\\cdot F\\to$ limite en $\\infty$ ; **parité** de $F$ ; évaluer en une valeur simple.
- $\\frac1{x(x-1)}=-\\frac1x+\\frac1{x-1}$ ; $\\frac1{x^2(x+1)}=-\\frac1x+\\frac1{x^2}+\\frac1{x+1}$.
- Nombre de coefficients de $\\frac1{x^2(x^2+1)^2}$ : $2+2+2=6$.
`
