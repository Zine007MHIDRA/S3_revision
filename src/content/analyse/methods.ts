import type { Method } from '../../types'

/*
 * Original exercises, one per question type of the Analyse 1 final.
 * Every result is recomputed by scripts/verify_methods.py.
 */
const t = String.raw

export const methodsIntro = t`La copie doit montrer **pourquoi** tu as le droit d'écrire chaque ligne. Le schéma est toujours le même :

1. **Introduire** : « Soit $n\in\mathbb N$ », « Soit $x\in\mathbb R$ », « Posons $h=\frac1x$ ».
2. **Vérifier les hypothèses** du théorème, une par une : « $f$ est continue sur $[a,b]$ et dérivable sur $]a,b[$ ».
3. **Nommer** le théorème : « d'après le théorème des accroissements finis ».
4. **Conclure** par une phrase qui répond à la question, encadrée.

**Mots de liaison** : or, donc, d'où, ainsi, par conséquent, il existe… tel que, pour tout.

**À ne jamais faire**
- Écrire $\lim u_n=\ell$ avant d'avoir prouvé que la suite converge.
- Oublier le $o(x^n)$ dans un DL, ou écrire $f(x)=1+x$ au lieu de $f(x)=1+x+o(x)$.
- Écrire « $f(x)$ est continue » : c'est la **fonction** $f$ qui est continue, sur un **intervalle** à préciser.
- Enchaîner des calculs sans $=$ ni $\Leftrightarrow$ entre eux.

**Où sont les points** (contrôle final de février 2026) : suite récurrente 4, TAF 3, prolongement 3, DL avec tangente et asymptote 6, courbe paramétrée 4.`

export const methods: Method[] = [
  {
    id: 'an-m-recurrente',
    title: t`Suite récurrente $u_{n+1}=f(u_n)$`,
    spot: t`« Soit $(u_n)$ définie par $u_0=\dots$ et $u_{n+1}=\dots$ » puis « montrer que $a\le u_n\le b$ », « étudier la monotonie », « en déduire que $(u_n)$ converge et calculer sa limite ».`,
    formulas: t`- **Limite monotone** : croissante et majorée $\Rightarrow$ converge ; décroissante et minorée $\Rightarrow$ converge.
- Si $u_n\to\ell$ et $f$ est **continue en $\ell$**, alors $f(\ell)=\ell$.
- Quantité conjuguée : $\sqrt A-B=\dfrac{A-B^2}{\sqrt A+B}$.`,
    steps: t`1. **Encadrement** par récurrence : initialisation, hérédité, conclusion. Si l'énoncé donne une identité (par ex. $u_{n+1}^2-4=\dots$), utilise-la : un carré est $\ge0$.
2. **Monotonie** : signe de $u_{n+1}-u_n$, factorisé.
3. **Convergence** : cite le théorème de la limite monotone.
4. **Limite** : résous $f(\ell)=\ell$, puis élimine les solutions hors de l'encadrement.`,
    statement: t`Soit $u_0=1$ et $u_{n+1}=\sqrt{3u_n+4}$ pour tout $n\in\mathbb N$.

1. Montrer que $0\le u_n\le4$ pour tout $n$.
2. Étudier la monotonie de $(u_n)$.
3. En déduire que $(u_n)$ converge et calculer sa limite.`,
    answer: t`**1.** Montrons par récurrence la propriété $\mathcal P(n)$ : « $0\le u_n\le4$ ».

- **Initialisation** : $u_0=1$ et $0\le1\le4$, donc $\mathcal P(0)$ est vraie.
- **Hérédité** : soit $n\in\mathbb N$, supposons $\mathcal P(n)$ vraie. Alors $4\le3u_n+4\le16$. La fonction racine carrée est croissante sur $\mathbb R_+$, donc $2\le u_{n+1}\le4$, et en particulier $0\le u_{n+1}\le4$. Donc $\mathcal P(n+1)$ est vraie.
- **Conclusion** : par récurrence, $0\le u_n\le4$ pour tout $n\in\mathbb N$.

**2.** Soit $n\in\mathbb N$. En multipliant par la quantité conjuguée (non nulle car $u_{n+1}\ge2$ et $u_n\ge0$) :

$$u_{n+1}-u_n=\frac{3u_n+4-u_n^2}{\sqrt{3u_n+4}+u_n}=\frac{(4-u_n)(u_n+1)}{\sqrt{3u_n+4}+u_n}$$

D'après la question 1, $4-u_n\ge0$ et $u_n+1>0$. Le dénominateur est strictement positif. Donc $u_{n+1}-u_n\ge0$ : la suite $(u_n)$ est **croissante**.

**3.** La suite $(u_n)$ est croissante et majorée par 4. D'après le théorème de la limite monotone, elle converge vers un réel $\ell$, et par passage à la limite dans l'encadrement, $0\le\ell\le4$.

La fonction $x\mapsto\sqrt{3x+4}$ est continue sur $[0,4]$, donc par passage à la limite dans la relation de récurrence :

$$\ell=\sqrt{3\ell+4}\ \Rightarrow\ \ell^2-3\ell-4=0\ \Rightarrow\ (\ell-4)(\ell+1)=0$$

Or $\ell\ge0$, donc $\ell=4$. **Conclusion :** $\displaystyle\lim_{n\to+\infty}u_n=4$.`,
    traps: t`- Résoudre $f(\ell)=\ell$ **sans avoir montré la convergence** : le point est perdu.
- Oublier de dire que $f$ est continue avant de passer à la limite.
- Croire que « $f$ croissante » donne « $(u_n)$ croissante » : elle donne seulement $(u_n)$ **monotone**, le sens dépend de $u_1-u_0$.`,
  },
  {
    id: 'an-m-adjacentes',
    title: 'Suites adjacentes et théorème des gendarmes',
    spot: t`« Montrer que $(u_n)$ et $(v_n)$ sont adjacentes. Que peut-on en conclure ? » ou une limite avec $\sin n$, $\cos n$, $(-1)^n$, une partie entière.`,
    formulas: t`- **Adjacentes** : $(u_n)$ croissante, $(v_n)$ décroissante, $v_n-u_n\to0$. Alors elles convergent vers la même limite $\ell$ et $u_n\le\ell\le v_n$.
- **Gendarmes** : $a_n\le w_n\le b_n$ avec $a_n\to\ell$ et $b_n\to\ell$ $\Rightarrow$ $w_n\to\ell$.`,
    steps: t`1. Signe de $u_{n+1}-u_n$.
2. Signe de $v_{n+1}-v_n$ : réduis au même dénominateur.
3. Limite de $v_n-u_n$.
4. Cite les trois points, puis le théorème.`,
    statement: t`1. Pour $n\ge1$, on pose $u_n=\displaystyle\sum_{k=1}^n\frac1{k^2}$ et $v_n=u_n+\dfrac1n$. Montrer que $(u_n)$ et $(v_n)$ sont adjacentes et conclure.
2. Calculer $\displaystyle\lim_{n\to+\infty}\frac{n+\cos n}{n+2}$.`,
    answer: t`**1.** Soit $n\ge1$.

- $u_{n+1}-u_n=\dfrac1{(n+1)^2}>0$, donc $(u_n)$ est croissante.
- Pour $(v_n)$ :

$$v_{n+1}-v_n=\frac1{(n+1)^2}+\frac1{n+1}-\frac1n=\frac{n+n(n+1)-(n+1)^2}{n(n+1)^2}=\frac{-1}{n(n+1)^2}<0$$

donc $(v_n)$ est décroissante.

- $v_n-u_n=\dfrac1n\to0$ quand $n\to+\infty$.

Les suites $(u_n)$ et $(v_n)$ sont donc **adjacentes**. D'après le théorème des suites adjacentes, elles convergent vers une même limite $\ell$, et $u_n\le\ell\le v_n$ pour tout $n\ge1$.

**2.** Pour tout $n\in\mathbb N$, $-1\le\cos n\le1$. Comme $n+2>0$ :

$$\frac{n-1}{n+2}\le\frac{n+\cos n}{n+2}\le\frac{n+1}{n+2}$$

Or $\dfrac{n-1}{n+2}\to1$ et $\dfrac{n+1}{n+2}\to1$. D'après le théorème des gendarmes, $\displaystyle\lim_{n\to+\infty}\frac{n+\cos n}{n+2}=1$.`,
    traps: t`- Le théorème donne l'**existence** de la limite, pas sa valeur : ici on ne demande pas $\ell$.
- Diviser une inégalité sans dire que le dénominateur est positif.
- Dire « $\cos n$ n'a pas de limite, donc la suite diverge » : faux, elle est bornée et divisée par $n$.`,
  },
  {
    id: 'an-m-tvi',
    title: t`Montrer qu'une équation a une unique solution (TVI)`,
    spot: t`« Montrer que l'équation $\dots$ admet une unique solution $\alpha$ dans $[a,b]$ », « donner un encadrement de $\alpha$ ».`,
    formulas: t`- **TVI** : $f$ continue sur $[a,b]$ et $f(a)f(b)<0$ $\Rightarrow$ il existe $c\in]a,b[$ tel que $f(c)=0$.
- **Unicité** : $f$ strictement monotone $\Rightarrow$ au plus une solution.`,
    steps: t`1. Ramène l'équation à $f(x)=0$ et **pose** la fonction $f$.
2. Continuité de $f$ sur $[a,b]$.
3. Dérivée, signe, stricte monotonie.
4. Calcule $f(a)$ et $f(b)$ : signes contraires.
5. Existence par le TVI, unicité par la stricte monotonie.
6. Pour encadrer : teste le signe au milieu.`,
    statement: t`Montrer que l'équation $e^x=3-2x$ admet une unique solution $\alpha$ dans $[0,1]$, puis que $\alpha>\frac12$.`,
    answer: t`Posons $f(x)=e^x+2x-3$ pour $x\in[0,1]$. L'équation équivaut à $f(x)=0$.

**Existence.** $f$ est continue sur $[0,1]$ comme somme de fonctions continues. De plus $f(0)=1-3=-2<0$ et $f(1)=e+2-3=e-1>0$. D'après le théorème des valeurs intermédiaires, il existe $\alpha\in]0,1[$ tel que $f(\alpha)=0$.

**Unicité.** $f$ est dérivable sur $[0,1]$ et $f'(x)=e^x+2>0$. Donc $f$ est strictement croissante sur $[0,1]$, elle s'annule au plus une fois.

**Conclusion :** l'équation admet une unique solution $\alpha$ dans $[0,1]$.

**Encadrement.** $f\left(\frac12\right)=\sqrt e-2<0$ car $\sqrt e\approx1{,}65$. Ainsi $f\left(\frac12\right)<0=f(\alpha)$, et comme $f$ est strictement croissante, $\alpha>\frac12$.`,
    traps: t`- Oublier le mot **continue** : sans lui, le TVI ne s'applique pas.
- Écrire « croissante » au lieu de « **strictement** croissante » pour l'unicité.
- Confondre existence (TVI) et unicité (monotonie) : deux arguments, deux phrases.`,
  },
  {
    id: 'an-m-bijection',
    title: t`Bijection et dérivée de la réciproque`,
    spot: t`« Montrer que $f$ réalise une bijection de $I$ sur $J$ (à préciser) », « calculer $(f^{-1})'(y_0)$ ».`,
    formulas: t`- $f$ continue et strictement monotone sur l'intervalle $I$ $\Rightarrow$ bijection de $I$ sur $J=f(I)$.
- $(f^{-1})'(y_0)=\dfrac1{f'(x_0)}$ où $x_0=f^{-1}(y_0)$, si $f'(x_0)\ne0$.`,
    steps: t`1. Continuité et dérivabilité sur $I$.
2. Signe strict de $f'$.
3. Limites (ou valeurs) aux bornes de $I$ : elles donnent $J$.
4. Pour $(f^{-1})'(y_0)$ : cherche $x_0$ avec $f(x_0)=y_0$, souvent une valeur évidente (0, 1, $e$).`,
    statement: t`Soit $f(x)=x+\ln x$ sur $]0,+\infty[$. Montrer que $f$ est une bijection de $]0,+\infty[$ sur un intervalle $J$ à préciser, puis calculer $(f^{-1})'(1)$.`,
    answer: t`$f$ est continue et dérivable sur $]0,+\infty[$ comme somme de fonctions dérivables, et pour tout $x>0$ :

$$f'(x)=1+\frac1x>0$$

Donc $f$ est **strictement croissante** sur $]0,+\infty[$. De plus $\displaystyle\lim_{x\to0^+}f(x)=-\infty$ et $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$.

D'après le théorème de la bijection, $f$ réalise une bijection de $]0,+\infty[$ sur $J=]-\infty,+\infty[=\mathbb R$.

On remarque que $f(1)=1+\ln1=1$, donc $f^{-1}(1)=1$. Comme $f'(1)=2\ne0$, la fonction $f^{-1}$ est dérivable en 1 et :

$$(f^{-1})'(1)=\frac1{f'(f^{-1}(1))}=\frac1{f'(1)}=\frac12$$`,
    traps: t`- Calculer $\frac1{f'(y_0)}$ au lieu de $\frac1{f'(x_0)}$. Ici les deux valent 1, par hasard : écris toujours $f^{-1}(y_0)$ d'abord.
- Oublier de préciser $J$ avec les limites.`,
  },
  {
    id: 'an-m-taf',
    title: t`Inégalités avec le TAF ou l'IAF`,
    spot: t`« Montrer que pour tous $x,y$ : $|f(x)-f(y)|\le k|x-y|$ », « montrer que $\dots<\ln(1+x)<\dots$ », « en utilisant le théorème des accroissements finis ».`,
    formulas: t`- **Rolle** : $f$ continue sur $[a,b]$, dérivable sur $]a,b[$, $f(a)=f(b)$ $\Rightarrow$ $\exists c\in]a,b[$, $f'(c)=0$.
- **TAF** : mêmes hypothèses sans $f(a)=f(b)$ $\Rightarrow$ $\exists c\in]a,b[$, $f(b)-f(a)=f'(c)(b-a)$.
- **IAF** : si $|f'|\le M$ sur $]a,b[$, alors $|f(b)-f(a)|\le M|b-a|$.`,
    steps: t`1. Choisis la fonction et l'intervalle $[a,b]$ : lis-les dans la différence $f(b)-f(a)$.
2. Écris les **deux** hypothèses.
3. Applique le TAF : « il existe $c\in]a,b[$ tel que… ».
4. Encadre $f'(c)$ à partir de $a<c<b$.
5. Multiplie par $b-a>0$.
6. Avec des valeurs absolues : traite le cas $x=y$ à part, puis suppose $x<y$.`,
    statement: t`1. Montrer que pour tout $x>0$ : $\dfrac x{1+x}<\ln(1+x)<x$.
2. En déduire $\displaystyle\lim_{n\to+\infty}\left(1+\frac1n\right)^n$.`,
    answer: t`**1.** Soit $x>0$. La fonction $g:t\mapsto\ln(1+t)$ est continue sur $[0,x]$ et dérivable sur $]0,x[$, avec $g'(t)=\dfrac1{1+t}$. D'après le théorème des accroissements finis, il existe $c\in]0,x[$ tel que :

$$\ln(1+x)-\ln1=\frac1{1+c}\,(x-0),\quad\text{soit}\quad\ln(1+x)=\frac x{1+c}$$

Or $0<c<x$, donc $1<1+c<1+x$, d'où $\dfrac1{1+x}<\dfrac1{1+c}<1$. En multipliant par $x>0$ :

$$\frac x{1+x}<\ln(1+x)<x$$

**2.** Soit $n\ge1$. On applique le résultat avec $x=\frac1n>0$ : $\dfrac1{n+1}<\ln\left(1+\frac1n\right)<\dfrac1n$. En multipliant par $n$ :

$$\frac n{n+1}<n\ln\left(1+\frac1n\right)<1$$

D'après le théorème des gendarmes, $n\ln\left(1+\frac1n\right)\to1$. La fonction exponentielle est continue sur $\mathbb R$, donc :

$$\left(1+\frac1n\right)^n=e^{\,n\ln\left(1+\frac1n\right)}\ \longrightarrow\ e$$`,
    traps: t`- Dire « d'après le TAF » sans les hypothèses : c'est là que sont les points.
- Le $c$ dépend de $x$ : ne le remplace jamais par une valeur précise.
- En passant à l'inverse, l'ordre **s'inverse**.`,
  },
  {
    id: 'an-m-prolongement',
    title: t`Prolongement par continuité, dérivabilité en un point, classe $C^1$`,
    spot: t`« $f$ est-elle prolongeable par continuité en 0 ? », « le prolongement est-il dérivable en 0 ? », « $f'$ est-elle continue ? ».`,
    formulas: t`- Prolongeable en $x_0$ $\iff$ $\displaystyle\lim_{x\to x_0}f(x)=\ell$ **finie** ; on pose $f(x_0)=\ell$.
- Dérivable en $x_0$ $\iff$ $\displaystyle\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}$ existe et est **finie**.
- $C^1$ : $f$ dérivable et $f'$ continue.
- Croissances comparées : pour tout $n$, $\dfrac{e^{-1/x^2}}{x^n}\to0$ et $x^n\ln x\to0$ en $0^+$ ($n\ge1$).`,
    steps: t`1. **Limite** de $f$ en $x_0$ : limite usuelle, DL ou croissances comparées.
2. **Taux d'accroissement** en $x_0$ avec la valeur que tu viens de poser.
3. **Hors de $x_0$** : calcule $f'(x)$ avec les formules.
4. **Continuité de $f'$ en $x_0$** : compare $\lim f'(x)$ et $f'(x_0)$.`,
    statement: t`Soit $f(x)=\dfrac{e^x-1}x$ pour $x\ne0$.

1. Montrer que $f$ est prolongeable par continuité en 0.
2. Montrer que le prolongement est dérivable en 0 et calculer $f'(0)$.
3. Montrer que $f$ est de classe $C^1$ sur $\mathbb R$.`,
    answer: t`**1.** Au voisinage de 0, $e^x=1+x+o(x)$, donc $\dfrac{e^x-1}x=1+o(1)\to1$. La limite est finie : $f$ est prolongeable par continuité en 0 en posant $f(0)=1$.

**2.** Pour $x\ne0$, le taux d'accroissement est :

$$\frac{f(x)-f(0)}{x-0}=\frac{\frac{e^x-1}x-1}x=\frac{e^x-1-x}{x^2}$$

Or $e^x=1+x+\dfrac{x^2}2+o(x^2)$, donc ce taux vaut $\dfrac12+o(1)$ et tend vers $\dfrac12$. Ainsi $f$ est dérivable en 0 et $f'(0)=\dfrac12$.

**3.** Sur $\mathbb R^*$, $f$ est dérivable comme quotient de fonctions dérivables dont le dénominateur ne s'annule pas, et :

$$f'(x)=\frac{xe^x-(e^x-1)}{x^2}=\frac{xe^x-e^x+1}{x^2}$$

Cette expression est continue sur $\mathbb R^*$. En 0 :

$$xe^x-e^x+1=\left(x+x^2\right)-\left(1+x+\frac{x^2}2\right)+1+o(x^2)=\frac{x^2}2+o(x^2)$$

donc $\displaystyle\lim_{x\to0}f'(x)=\frac12=f'(0)$ : $f'$ est continue en 0.

**Conclusion :** $f$ est dérivable sur $\mathbb R$ et $f'$ est continue sur $\mathbb R$, donc $f$ est de classe $C^1$ sur $\mathbb R$.`,
    traps: t`- Calculer $f'(0)$ avec la formule valable pour $x\ne0$ : en 0, il faut le **taux d'accroissement**.
- S'arrêter à « $f$ est dérivable » quand on demande $C^1$.
- Avec $e^{-1/x^2}$ : dis d'abord que $-\frac1{x^2}\to-\infty$, puis compose avec l'exponentielle.`,
  },
  {
    id: 'an-m-limite-dl',
    title: 'Calculer une limite avec un DL',
    spot: t`Forme $\frac00$ en 0 avec un mélange de $\sin$, $\cos$, $\ln$, $\exp$, racines.`,
    formulas: t`En 0, à l'ordre 3 :

$$e^x=1+x+\tfrac{x^2}2+\tfrac{x^3}6+o(x^3)\qquad\ln(1+x)=x-\tfrac{x^2}2+\tfrac{x^3}3+o(x^3)$$
$$\sin x=x-\tfrac{x^3}6+o(x^3)\qquad\cos x=1-\tfrac{x^2}2+o(x^3)\qquad\tan x=x+\tfrac{x^3}3+o(x^3)$$

Équivalents en 0 : $\sin x\sim x$, $\ln(1+x)\sim x$, $e^x-1\sim x$, $1-\cos x\sim\frac{x^2}2$.`,
    steps: t`1. Dénominateur d'abord : son équivalent donne l'**ordre** nécessaire.
2. Développe le numérateur à cet ordre, avec le $o$.
3. Simplifie le quotient par la puissance de $x$.
4. Conclus avec la limite.

Si la limite est en $a\ne0$, pose $x=a+h$ avec $h\to0$.`,
    statement: t`Calculer $\displaystyle\lim_{x\to0}\frac{x\cos x-\sin x}{x^2\ln(1+x)}$.`,
    answer: t`C'est une forme indéterminée $\frac00$. Au voisinage de 0, $\ln(1+x)\sim x$, donc le dénominateur vérifie $x^2\ln(1+x)\sim x^3$. On développe alors le numérateur à l'ordre 3 :

$$x\cos x=x\left(1-\frac{x^2}2+o(x^2)\right)=x-\frac{x^3}2+o(x^3)\qquad\sin x=x-\frac{x^3}6+o(x^3)$$

Par différence :

$$x\cos x-\sin x=-\frac{x^3}2+\frac{x^3}6+o(x^3)=-\frac{x^3}3+o(x^3)\sim-\frac{x^3}3$$

Par quotient d'équivalents, $\dfrac{x\cos x-\sin x}{x^2\ln(1+x)}\sim\dfrac{-x^3/3}{x^3}=-\dfrac13$.

**Conclusion :** la limite vaut $-\dfrac13$.`,
    traps: t`- **Additionner des équivalents** est interdit : $x\cos x\sim x$ et $\sin x\sim x$ ne donnent pas $0$. Pour une somme, utilise le DL.
- Ordre trop petit : si tout s'annule et qu'il reste $o(x^2)$, recommence à l'ordre suivant.`,
  },
  {
    id: 'an-m-tangente',
    title: 'DL, équation de la tangente et position',
    spot: t`« Donner le DL à l'ordre 2 en 0 », « en déduire l'équation de la tangente et la position de la courbe ». C'est l'exercice le plus rentable.`,
    formulas: t`- $f(x)=a_0+a_1x+a_kx^k+o(x^k)$ avec $a_k\ne0$, $k\ge2$ : tangente $y=a_0+a_1x$, position donnée par le signe de $a_kx^k$.
- $\sqrt{1+t}=1+\dfrac t2-\dfrac{t^2}8+o(t^2)$ ; $\dfrac1{1+t}=1-t+t^2+o(t^2)$ ; $e^t=1+t+\dfrac{t^2}2+o(t^2)$.`,
    steps: t`1. Écris chaque DL usuel à l'ordre demandé.
2. **Produit** : développe et jette les puissances trop grandes. **Composition** : pose $t=u(x)$ et vérifie que $t\to0$.
3. Tangente : partie de degré $\le1$.
4. Position : signe de $f(x)-(a_0+a_1x)$, donné par le premier terme suivant.
5. Conclus « au voisinage de 0 ».`,
    statement: t`Soit $f(x)=e^{-x}\sqrt{1+x}$ sur $[-1,+\infty[$. Donner le $DL_2(0)$ de $f$, puis l'équation de la tangente à $\mathcal C_f$ au point d'abscisse 0 et leur position relative.`,
    answer: t`**DL.** Au voisinage de 0 :

$$e^{-x}=1-x+\frac{x^2}2+o(x^2)\qquad\sqrt{1+x}=1+\frac x2-\frac{x^2}8+o(x^2)$$

Par produit, en tronquant à l'ordre 2 :

$$f(x)=1+\left(\frac12-1\right)x+\left(-\frac18-\frac12+\frac12\right)x^2+o(x^2)=1-\frac x2-\frac{x^2}8+o(x^2)$$

**Tangente.** La partie de degré au plus 1 du DL donne l'équation de la tangente $(T)$ au point d'abscisse 0 : $y=1-\dfrac x2$.

**Position.** Au voisinage de 0 :

$$f(x)-\left(1-\frac x2\right)=-\frac{x^2}8+o(x^2)\sim-\frac{x^2}8<0\quad(x\ne0)$$

**Conclusion :** $(T):y=1-\dfrac x2$ et $\mathcal C_f$ est **en dessous** de sa tangente au voisinage de 0.`,
    traps: t`- Dans un produit, oublier un terme en $x^2$ : il y en a **trois** ($1\cdot x^2$, $x\cdot x$, $x^2\cdot1$).
- Si le terme suivant est en $x^3$, le signe change : la courbe **traverse** la tangente (point d'inflexion).
- La position n'est vraie qu'**au voisinage** de 0 : écris-le.
- En $x_0\ne0$ : pose $x=x_0+h$ et reviens à $x$ à la fin.`,
  },
  {
    id: 'an-m-asymptote',
    title: t`DL en $\pm\infty$ et asymptote oblique`,
    spot: t`« Développement au voisinage de $+\infty$ », « montrer que $\mathcal C_f$ admet une asymptote et préciser la position ».`,
    formulas: t`- $f(x)=mx+p+\dfrac c{x^k}+o\left(\dfrac1{x^k}\right)$ : asymptote $y=mx+p$, position donnée par le signe de $\dfrac c{x^k}$.
- $\sqrt{x^2}=|x|$ : vaut $x$ en $+\infty$ et $-x$ en $-\infty$.`,
    steps: t`1. Factorise le terme dominant ($x^2$ sous la racine sort en $|x|$).
2. Pose $h=\frac1x\to0$ et fais un DL en $h$, à l'ordre 2.
3. Multiplie par $x$ et reviens à $x$.
4. Montre que $f(x)-(mx+p)\to0$ : c'est la définition de l'asymptote.
5. Signe du terme suivant : position.`,
    statement: t`Soit $f(x)=\sqrt{x^2+2x+3}$. Étudier les asymptotes de $\mathcal C_f$ en $+\infty$ et en $-\infty$, avec les positions.`,
    answer: t`$f$ est définie sur $\mathbb R$ car $x^2+2x+3$ a pour discriminant $-8<0$. Pour $x\ne0$ :

$$f(x)=\sqrt{x^2\left(1+\frac2x+\frac3{x^2}\right)}=|x|\sqrt{1+\frac2x+\frac3{x^2}}$$

Posons $h=\dfrac1x$, qui tend vers 0 quand $x\to\pm\infty$, et $t=2h+3h^2\to0$. Alors :

$$\sqrt{1+t}=1+\frac t2-\frac{t^2}8+o(t^2)=1+h+\frac{3h^2}2-\frac{4h^2}8+o(h^2)=1+h+h^2+o(h^2)$$

**En $+\infty$**, $|x|=x$ :

$$f(x)=x\left(1+\frac1x+\frac1{x^2}+o\left(\frac1{x^2}\right)\right)=x+1+\frac1x+o\left(\frac1x\right)$$

Donc $\displaystyle\lim_{x\to+\infty}\big(f(x)-(x+1)\big)=0$ : la droite $y=x+1$ est asymptote oblique en $+\infty$. De plus $f(x)-(x+1)\sim\dfrac1x>0$ : $\mathcal C_f$ est **au-dessus** de l'asymptote au voisinage de $+\infty$.

**En $-\infty$**, $|x|=-x$ :

$$f(x)=-x-1-\frac1x+o\left(\frac1x\right)$$

La droite $y=-x-1$ est donc asymptote oblique en $-\infty$. Comme $x<0$, $-\dfrac1x>0$ : $\mathcal C_f$ est **au-dessus** de l'asymptote au voisinage de $-\infty$.`,
    traps: t`- Écrire $\sqrt{x^2}=x$ en $-\infty$ : c'est $-x$.
- Oublier le $-\frac{t^2}8$ : il contribue au terme en $h^2$.
- En $-\infty$, le signe de $\frac cx$ est l'**opposé** de celui de $c$.`,
  },
  {
    id: 'an-m-stationnaire',
    title: t`Courbe paramétrée : point stationnaire, $p$ et $q$`,
    spot: t`« Déterminer les points critiques (stationnaires) », « nature du point et tangente en ce point ».`,
    formulas: t`- Point stationnaire : $x'(t_0)=y'(t_0)=0$.
- $p$ : premier entier $\ge2$ avec $\overrightarrow{M^{(p)}}(t_0)\ne\vec0$ ; il **dirige la tangente**.
- $q$ : premier entier $>p$ avec $\det\left(\overrightarrow{M^{(p)}},\overrightarrow{M^{(q)}}\right)\ne0$.

| $p$ | $q$ | Nature |
|---|---|---|
| impair | pair | point ordinaire |
| impair | impair | inflexion |
| pair | impair | rebroussement de 1ʳᵉ espèce |
| pair | pair | rebroussement de 2ᵉ espèce |`,
    steps: t`1. Domaine, puis $x'(t)$ et $y'(t)$.
2. Résous $x'(t)=0$ **et** $y'(t)=0$ : garde les solutions communes.
3. Dérivées successives en $t_0$ : trouve $p$.
4. Déterminants : trouve $q$.
5. Lis la nature dans le tableau.
6. Tangente : passe par $M(t_0)$, dirigée par $\overrightarrow{M^{(p)}}(t_0)$.`,
    statement: t`Soit la courbe $x(t)=t^2-2t$, $y(t)=t^3-3t$, $t\in\mathbb R$. Déterminer le point stationnaire, sa nature et l'équation de la tangente en ce point.`,
    answer: t`Les fonctions $x$ et $y$ sont polynomiales, donc de classe $C^\infty$ sur $\mathbb R$, et :

$$x'(t)=2t-2=2(t-1)\qquad y'(t)=3t^2-3=3(t-1)(t+1)$$

$x'(t)=0\iff t=1$ et $y'(t)=0\iff t\in\{-1,1\}$. Les deux dérivées s'annulent ensemble seulement pour $t=1$ : l'unique point stationnaire est $M(1)=(-1,-2)$.

**Recherche de $p$.** $x''(t)=2$ et $y''(t)=6t$, donc $\overrightarrow{M''}(1)=(2,6)\ne\vec0$ : $p=2$.

**Recherche de $q$.** $x'''(t)=0$ et $y'''(t)=6$, donc $\overrightarrow{M'''}(1)=(0,6)$ et :

$$\det\left(\overrightarrow{M''}(1),\overrightarrow{M'''}(1)\right)=\begin{vmatrix}2&0\\6&6\end{vmatrix}=12\ne0$$

donc $q=3$.

**Nature.** $p=2$ est pair et $q=3$ est impair : $M(1)$ est un **point de rebroussement de première espèce**.

**Tangente.** Elle est dirigée par $\overrightarrow{M''}(1)=(2,6)$, donc de pente $3$, et passe par $(-1,-2)$ : $y+2=3(x+1)$, soit $y=3x+1$.`,
    traps: t`- Annuler seulement $x'$ : on obtient une tangente **verticale**, pas un point stationnaire.
- Prendre $q=p+1$ sans calculer le déterminant : si les vecteurs sont colinéaires, il faut continuer.
- Diriger la tangente par $\overrightarrow{M'}$, qui est nul ici.
- Avec $\ln$ ou une fraction, un DL de $x$ et $y$ en $t_0$ est plus rapide que les dérivées.`,
  },
  {
    id: 'an-m-branches',
    title: t`Courbe paramétrée : branches infinies`,
    spot: t`« Étudier les branches infinies », une coordonnée tend vers l'infini en une borne du domaine.`,
    formulas: t`| $x(t)$ | $y(t)$ | Conclusion |
|---|---|---|
| $\to a$ | $\to\pm\infty$ | asymptote verticale $x=a$ |
| $\to\pm\infty$ | $\to b$ | asymptote horizontale $y=b$ |
| $\to\pm\infty$ | $\to\pm\infty$ | étudier $\frac yx$ |

- $\frac yx\to0$ : branche parabolique de direction $(Ox)$. $\frac yx\to\pm\infty$ : direction $(Oy)$.
- $\frac yx\to m\ne0$ : étudier $y-mx$. Si elle tend vers $p$ : asymptote $y=mx+p$. Si elle tend vers l'infini : branche parabolique de direction $y=mx$.`,
    steps: t`1. Domaine : liste toutes les bornes ($\pm\infty$ et valeurs interdites).
2. Pour chaque borne, limites de $x$ et de $y$.
3. Applique le tableau.
4. Position si demandé : signe de $y-(mx+p)$.`,
    statement: t`Soit $x(t)=\dfrac{t^2}{t-1}$ et $y(t)=\dfrac{t^2}{t^2-1}$. Étudier les branches infinies.`,
    answer: t`Le domaine de définition est $D=\mathbb R\setminus\{-1,1\}$. Les bornes à étudier sont $\pm\infty$, $-1$ et $1$.

**Quand $t\to\pm\infty$** : $x(t)\to\pm\infty$ et $y(t)\to1$. La droite $y=1$ est asymptote horizontale.

**Quand $t\to-1$** : $x(t)\to-\dfrac12$ et $|y(t)|\to+\infty$. La droite $x=-\dfrac12$ est asymptote verticale.

**Quand $t\to1$** : $|x(t)|\to+\infty$ et $|y(t)|\to+\infty$. On étudie le quotient :

$$\frac{y(t)}{x(t)}=\frac{t^2}{(t-1)(t+1)}\cdot\frac{t-1}{t^2}=\frac1{t+1}\ \longrightarrow\ \frac12$$

Puis la différence :

$$y(t)-\frac12x(t)=\frac{t^2}{t-1}\left(\frac1{t+1}-\frac12\right)=\frac{t^2}{t-1}\cdot\frac{1-t}{2(t+1)}=\frac{-t^2}{2(t+1)}\ \longrightarrow\ -\frac14$$

La limite est finie : la droite $y=\dfrac12x-\dfrac14$ est **asymptote oblique** quand $t\to1$.`,
    traps: t`- Oublier une borne du domaine : fais la liste **avant** de calculer.
- S'arrêter à $\frac yx\to m$ : sans la limite de $y-mx$, on ne sait pas s'il y a une asymptote.
- Confondre $t\to\pm\infty$ (le paramètre) et $x\to\pm\infty$ (la branche infinie).`,
  },
]
