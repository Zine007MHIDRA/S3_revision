import type { Lesson } from '../../types'

export const lessons: Lesson[] = [
  {
    id: 'pr-stat1',
    title: 'Statistique descriptive univariée',
    body: `**Vocabulaire** : population, individu, variable (qualitative, quantitative discrète ou continue), effectif $n_i$, fréquence $f_i=n_i/n$, effectifs et fréquences **cumulés**.

**Nombre de classes** (variable continue) : Sturges $k\\approx1+3{,}3\\log_{10}n$ (arrondi à l'entier le plus proche). Ex. $n=100$ : $1+3{,}3\\times2=7{,}6\\to8$.

**Tendance centrale**
- **Mode** : valeur la plus fréquente.
- **Moyenne** $\\bar x=\\frac1n\\sum x_i$ (sensible aux valeurs extrêmes).
- **Médiane** et **quantiles** d'ordre $p$ (règle du cours) : on ordonne la série ; si $np$ est **entier**, $x_p=\\frac{x_{(np)}+x_{(np+1)}}2$ ; sinon $x_p=x_{(\\lceil np\\rceil)}$. $Q_1$ : $p=0{,}25$ ; $Me$ : $p=0{,}5$ ; $Q_3$ : $p=0{,}75$.

**Dispersion**
- **Étendue** $e=x_{\\max}-x_{\\min}$. **Écart interquartile** $EIQ=Q_3-Q_1$.
- **Variance** (en $1/n$ dans ce cours) $V(X)=\\frac1n\\sum(x_i-\\bar x)^2=\\overline{x^2}-\\bar x^2$ (**formule de Koenig**). **Écart-type** $\\sigma=\\sqrt V$. **Coefficient de variation** $CV=\\sigma/\\bar x$ (sans unité).

**Changement d'origine et d'unité** : si $Y=aX+b$ alors $\\bar y=a\\bar x+b$, $V(Y)=a^2V(X)$, $\\sigma_Y=|a|\\sigma_X$. Le $b$ **disparaît** de la variance. Variable **centrée** : moyenne 0 ; **réduite** : variance 1 ; $Z=\\frac{X-\\bar x}{\\sigma}$.

**Forme** : asymétrie de Yule $A_Y=\\frac{Q_3+Q_1-2Me}{Q_3-Q_1}$ ($>0$ : étalée à droite). **Boîte à moustaches** : boîte de $Q_1$ à $Q_3$ avec la médiane ; moustaches limitées à $Q_1-1{,}5EIQ$ et $Q_3+1{,}5EIQ$.

Exemple : série 3, 4, 5, 6, 7, 8, 8, 9 ($n=8$) : $\\bar x=\\frac{25}4$, $Me=6{,}5$ ($np=4$ entier), $V=43-\\left(\\frac{25}4\\right)^2=\\frac{63}{16}$, $Q_1=4{,}5$, $Q_3=8$, $EIQ=3{,}5$, $e=6$, mode 8.`,
  },
  {
    id: 'pr-stat2',
    title: 'Statistique bivariée et régression',
    body: `Deux variables $X,Y$ observées sur les mêmes individus (nuage de points).

- **Covariance** $\\operatorname{cov}(X,Y)=\\frac1n\\sum(x_i-\\bar x)(y_i-\\bar y)=\\overline{xy}-\\bar x\\,\\bar y$.
- **Corrélation linéaire** $r=\\dfrac{\\operatorname{cov}(X,Y)}{\\sigma_X\\sigma_Y}\\in[-1,1]$. $|r|$ proche de 1 : forte relation **linéaire** ; $r$ a le **signe de la pente** ; $r\\approx0$ : pas de relation linéaire (mais peut-être non linéaire). Corrélation $\\ne$ causalité.
- **Droite de régression de $Y$ en $X$** (moindres carrés) : $y=ax+b$ avec
$$a=\\frac{\\operatorname{cov}(X,Y)}{V(X)},\\qquad b=\\bar y-a\\,\\bar x.$$
Elle passe par le point moyen $(\\bar x,\\bar y)$. Le **coefficient de détermination** est $r^2$ (part de variance de $Y$ expliquée).
- **Prédiction** : on remplace $x$ dans la droite ; fiable seulement **dans l'étendue** des données et si $|r|$ est grand.

Exemple : $x=1,2,3,4,5$ ; $y=2,4,5,4,5$. $\\bar x=3$, $\\bar y=4$, $\\operatorname{cov}=\\frac65$, $V(X)=2$, $V(Y)=\\frac65$ : $a=\\frac35$, $b=\\frac{11}5$, $r=\\sqrt{\\frac35}\\approx0{,}775$. Prédiction en $x=6$ : $\\frac35\\cdot6+\\frac{11}5=\\frac{29}5$.`,
  },
  {
    id: 'pr-denombrement',
    title: 'Dénombrement',
    body: `- **Principe multiplicatif** : $n_1$ choix puis $n_2$ choix donnent $n_1n_2$ possibilités. **Principe additif** : cas disjoints, on additionne.
- **Permutations** de $n$ objets distincts : $n!$. Avec répétitions (anagrammes) : $\\dfrac{n!}{n_1!\\,n_2!\\cdots}$ (« MAMAN » : $\\frac{5!}{2!\\,2!}=30$).
- **Arrangements sans répétition** (ordre compte) : $A_n^k=\\dfrac{n!}{(n-k)!}$. **Avec répétition** : $n^k$.
- **Combinaisons sans répétition** (ordre ne compte pas) : $\\binom nk=\\dfrac{n!}{k!(n-k)!}$. **Avec répétition** : $\\binom{n+k-1}{k}$ (choisir $k$ objets parmi $n$ types).
- **Pascal** : $\\binom nk=\\binom{n-1}{k-1}+\\binom{n-1}k$ ; symétrie $\\binom nk=\\binom n{n-k}$. **Binôme** : $(a+b)^n=\\sum_k\\binom nka^kb^{n-k}$ donc $\\sum_k\\binom nk=2^n$.

**Choisir la bonne formule** : l'**ordre** compte-t-il ? Y a-t-il des **répétitions** (remise) ? Exemples : code à 4 chiffres : $10^4$ ; podium de 3 parmi 10 : $A_{10}^3=720$ ; comité de 3 parmi 10 : $\\binom{10}3=120$ ; comité de 2 hommes (sur 5) et 2 femmes (sur 4) : $\\binom52\\binom42=60$.`,
  },
  {
    id: 'pr-probabilites',
    title: 'Probabilités : axiomes, conditionnement, Bayes, indépendance',
    body: `**Espace probabilisé** $(\\Omega,\\mathcal F,P)$ : $P(\\Omega)=1$, $P(A)\\ge0$, additivité sur les évènements **incompatibles** (disjoints).
Propriétés : $P(\\bar A)=1-P(A)$ ; $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$ ; $A\\subset B\\Rightarrow P(A)\\le P(B)$. **Équiprobabilité** : $P(A)=\\frac{|A|}{|\\Omega|}$.

**Probabilité conditionnelle** ($P(B)>0$) : $P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}$, donc $P(A\\cap B)=P(B)P(A\\mid B)$.

**Probabilités totales** : si $(B_i)$ est une partition, $P(A)=\\sum_iP(B_i)P(A\\mid B_i)$. **Bayes** : $P(B_j\\mid A)=\\dfrac{P(B_j)P(A\\mid B_j)}{\\sum_iP(B_i)P(A\\mid B_i)}$.

Test médical : $P(M)=0{,}01$, $P(+\\mid M)=0{,}95$, $P(+\\mid\\bar M)=0{,}05$. $P(+)=0{,}0095+0{,}0495=0{,}059$ et $P(M\\mid+)=\\frac{0{,}0095}{0{,}059}=\\frac{19}{118}\\approx0{,}16$ (une maladie rare rend un test positif peu concluant).

**Indépendance** : $A,B$ indépendants $\\iff P(A\\cap B)=P(A)P(B)$ (alors $P(A\\mid B)=P(A)$). **Piège** : deux évènements **incompatibles** de probabilités non nulles ne sont **jamais** indépendants ($P(A\\cap B)=0\\ne P(A)P(B)$).

**Au moins un** : $P(\\text{au moins un})=1-P(\\text{aucun})$. Ex. au moins un 6 en 3 lancers : $1-(\\frac56)^3=\\frac{91}{216}$.

**Variable aléatoire** $X:\\Omega\\to\\mathbb R$. **Fonction de répartition** $F(x)=P(X\\le x)$ : **croissante**, **continue à droite**, $\\lim_{-\\infty}F=0$, $\\lim_{+\\infty}F=1$, $P(a<X\\le b)=F(b)-F(a)$.`,
  },
  {
    id: 'pr-discretes',
    title: 'Variables aléatoires discrètes et lois usuelles',
    body: `**Loi** : $p_k=P(X=x_k)$, $\\sum p_k=1$.
**Espérance** $E(X)=\\sum x_kp_k$ ; **théorème de transfert** $E(g(X))=\\sum g(x_k)p_k$ ; linéarité $E(aX+b)=aE(X)+b$. **Variance** (Koenig) $V(X)=E(X^2)-E(X)^2$ ; $V(aX+b)=a^2V(X)$ ; si $X,Y$ **indépendantes**, $V(X+Y)=V(X)+V(Y)$.

**Inégalité de Bienaymé-Tchebychev** : $P(|X-\\mu|\\ge t)\\le\\dfrac{\\sigma^2}{t^2}$. Ex. $\\mu=50$, $\\sigma=5$, $t=10$ : borne $\\frac{25}{100}=0{,}25$.

| Loi | Situation | $P(X=k)$ | $E$ | $V$ |
|---|---|---|---|---|
| Uniforme $U\\{1..n\\}$ | $n$ issues équiprobables | $\\frac1n$ | $\\frac{n+1}2$ | $\\frac{n^2-1}{12}$ |
| Bernoulli $B(p)$ | un essai, succès avec prob. $p$ | $p$ ou $q=1-p$ | $p$ | $pq$ |
| Binomiale $B(n,p)$ | **nombre de succès** en $n$ essais indépendants | $\\binom nkp^kq^{n-k}$ | $np$ | $npq$ |
| Géométrique $G(p)$ | **nombre d'essais** jusqu'au 1ᵉʳ succès ($k\\ge1$) | $q^{k-1}p$ | $\\frac1p$ | $\\frac q{p^2}$ |
| Poisson $P(\\lambda)$ | **évènements rares** sur un intervalle | $e^{-\\lambda}\\frac{\\lambda^k}{k!}$ | $\\lambda$ | $\\lambda$ |

**Sommes de variables indépendantes** : $B(n_1,p)+B(n_2,p)=B(n_1+n_2,p)$ (même $p$) ; $P(\\lambda_1)+P(\\lambda_2)=P(\\lambda_1+\\lambda_2)$.

**Approximation de $B(n,p)$ par $P(np)$** : si $n\\ge30$, $p\\le0{,}1$ et $np\\le5$ (évènements rares). Ex. $B(100,0{,}02)\\approx P(2)$.

*(Hors programme : lois du Khi-deux, de Student, de Fisher et de Cauchy.)*`,
  },
  {
    id: 'pr-continues',
    title: 'Variables continues, loi normale et approximations',
    body: `**Densité** $f\\ge0$, $\\int_{-\\infty}^{+\\infty}f=1$. $P(a\\le X\\le b)=\\int_a^bf$ ; $F(x)=\\int_{-\\infty}^xf$, $F'=f$. Pour une variable continue, **$P(X=x)=0$** donc $P(X<x)=P(X\\le x)$.
$E(X)=\\int xf(x)\\,dx$ ; $V(X)=E(X^2)-E(X)^2$ avec $E(X^2)=\\int x^2f$. Les propriétés $E(aX+b)$, $V(aX+b)$ et $V(X+Y)$ (indépendantes) sont les mêmes que dans le cas discret.

Exemple : $f(x)=3x^2$ sur $[0,1]$ : $F(x)=x^3$, $E=\\frac34$, $E(X^2)=\\frac35$, $V=\\frac35-\\frac9{16}=\\frac3{80}$, $P(X>\\frac12)=1-\\frac18=\\frac78$.

| Loi | Densité / $F$ | $E$ | $V$ |
|---|---|---|---|
| Uniforme $U[a,b]$ | $f=\\frac1{b-a}$ sur $[a,b]$ ; $F(x)=\\frac{x-a}{b-a}$ | $\\frac{a+b}2$ | $\\frac{(b-a)^2}{12}$ |
| Exponentielle $E(\\lambda)$ | $f=\\lambda e^{-\\lambda x}$ ($x\\ge0$) ; $P(X>x)=e^{-\\lambda x}$ | $\\frac1\\lambda$ | $\\frac1{\\lambda^2}$ |
| Normale $N(\\mu,\\sigma^2)$ | cloche symétrique autour de $\\mu$ | $\\mu$ | $\\sigma^2$ |

**Exponentielle** : **sans mémoire** : $P(X>s+t\\mid X>s)=P(X>t)$. Modélise un temps d'attente (durée de vie).

**Loi normale** (attention : le 2ᵉ paramètre est la **variance** $\\sigma^2$, pas l'écart-type). **Centrage-réduction** : $Z=\\frac{X-\\mu}\\sigma\\sim N(0,1)$. Fonction de répartition $\\Phi$ (table) ; **$\\Phi(-z)=1-\\Phi(z)$** ; $P(a\\le X\\le b)=\\Phi\\!\\left(\\frac{b-\\mu}\\sigma\\right)-\\Phi\\!\\left(\\frac{a-\\mu}\\sigma\\right)$.
Valeurs de table : $\\Phi(0{,}5)=0{,}6915$ ; $\\Phi(1)=0{,}8413$ ; $\\Phi(1{,}5)=0{,}9332$ ; $\\Phi(1{,}645)=0{,}95$ ; $\\Phi(1{,}96)=0{,}975$ ; $\\Phi(2)=0{,}9772$.
**Somme** de normales **indépendantes** : $N(\\mu_1,\\sigma_1^2)+N(\\mu_2,\\sigma_2^2)=N(\\mu_1+\\mu_2,\\sigma_1^2+\\sigma_2^2)$ (les variances s'additionnent).

**Approximations par la loi normale**
- $B(n,p)\\approx N(np,\\,npq)$ si $n\\ge30$, $np\\ge5$ et $npq\\ge5$.
- $P(\\lambda)\\approx N(\\lambda,\\lambda)$ si $\\lambda\\ge16$.
- **Correction de continuité** (discret vers continu) : $P(X=x_0)\\approx P(x_0-\\frac12\\le X_c\\le x_0+\\frac12)$ ; $P(X\\le k)\\approx P(X_c\\le k+\\frac12)$.

Exemple : $X\\sim B(100;0{,}5)\\approx N(50;25)$ : $P(X\\le55)\\approx\\Phi\\!\\left(\\frac{55{,}5-50}{5}\\right)=\\Phi(1{,}1)=0{,}8643$.

*(Hors programme : lois de Cauchy, du Khi-deux, de Student et de Fisher.)*`,
  },
]
