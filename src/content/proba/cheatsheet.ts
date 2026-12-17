export const cheatsheet = `### Statistique descriptive (variance en $1/n$)
- Moyenne $\\bar x$ ; **médiane / quantiles** : $np$ entier : $\\frac{x_{(np)}+x_{(np+1)}}2$ ; sinon $x_{(\\lceil np\\rceil)}$. $Q_1$ : $p=0{,}25$, $Q_3$ : $p=0{,}75$. $EIQ=Q_3-Q_1$ ; étendue $=x_{\\max}-x_{\\min}$ ; mode.
- $V=\\overline{x^2}-\\bar x^2$ (Koenig) ; $\\sigma=\\sqrt V$ ; $CV=\\sigma/\\bar x$. **Sturges** $k\\approx1+3{,}3\\log_{10}n$ (arrondi).
- $Y=aX+b$ : $\\bar y=a\\bar x+b$, $V(Y)=a^2V(X)$ (le $b$ disparaît). Centrée réduite : $Z=\\frac{X-\\bar x}\\sigma$. Asymétrie de Yule $\\frac{Q_3+Q_1-2Me}{Q_3-Q_1}$.
- Série 3,4,5,6,7,8,8,9 : $\\bar x=\\frac{25}4$, $Me=\\frac{13}2$, $V=\\frac{63}{16}$, $Q_1=\\frac92$, $Q_3=8$.

### Régression
- $\\operatorname{cov}=\\overline{xy}-\\bar x\\bar y$ ; $r=\\frac{\\operatorname{cov}}{\\sigma_X\\sigma_Y}\\in[-1,1]$ (signe de la pente ; $r=0$ : pas de lien **linéaire**). Droite $y=ax+b$, $a=\\frac{\\operatorname{cov}}{V(X)}$, $b=\\bar y-a\\bar x$ ; passe par $(\\bar x,\\bar y)$ ; $r^2$ = part expliquée.
- $x=1..5$, $y=2,4,5,4,5$ : $a=\\frac35$, $b=\\frac{11}5$, $r=\\sqrt{3/5}$, prédiction en 6 : $\\frac{29}5$.

### Dénombrement
- Permutations $n!$ ; anagrammes $\\frac{n!}{n_1!n_2!}$ (MAMAN : 30). Arrangements $A_n^k=\\frac{n!}{(n-k)!}$ (ordre), avec répétition $n^k$. Combinaisons $\\binom nk$ (sans ordre), avec répétition $\\binom{n+k-1}k$.
- Pascal ; binôme ; $\\sum\\binom nk=2^n$. Comité 2H/5 et 2F/4 : $\\binom52\\binom42=60$.

### Probabilités
- $P(\\bar A)=1-P(A)$ ; $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$ ; équiprobable $\\frac{|A|}{|\\Omega|}$.
- $P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}$. **Totales** $P(A)=\\sum P(B_i)P(A\\mid B_i)$. **Bayes** $P(B_j\\mid A)=\\frac{P(B_j)P(A\\mid B_j)}{P(A)}$ (test : $\\frac{19}{118}$).
- **Indépendants** : $P(A\\cap B)=P(A)P(B)$. **Incompatibles** (prob. non nulles) : **jamais** indépendants. « Au moins un » : $1-P(\\text{aucun})$.
- $F(x)=P(X\\le x)$ : croissante, $[0,1]$, continue à droite, limites 0 et 1.

### Discrètes
$E(X)=\\sum x_kp_k$ ; $E(g(X))=\\sum g(x_k)p_k$ ; $V=E(X^2)-E(X)^2$ ; $V(X+Y)=V(X)+V(Y)$ (indépendantes). **Tchebychev** : $P(|X-\\mu|\\ge t)\\le\\frac{\\sigma^2}{t^2}$.

| Loi | Situation | $E$ | $V$ |
|---|---|---|---|
| Uniforme $\\{1..n\\}$ | équiprobable | $\\frac{n+1}2$ | $\\frac{n^2-1}{12}$ |
| Bernoulli $B(p)$ | 1 essai | $p$ | $pq$ |
| Binomiale $B(n,p)$ | **nb de succès**, $\\binom nkp^kq^{n-k}$ | $np$ | $npq$ |
| Géométrique $G(p)$ | **nb d'essais** jusqu'au 1ᵉʳ succès, $q^{k-1}p$ | $\\frac1p$ | $\\frac q{p^2}$ |
| Poisson $P(\\lambda)$ | évènements rares, $e^{-\\lambda}\\frac{\\lambda^k}{k!}$ | $\\lambda$ | $\\lambda$ |
- Sommes indépendantes : $B(n_1,p)+B(n_2,p)=B(n_1+n_2,p)$ ; $P(\\lambda_1)+P(\\lambda_2)=P(\\lambda_1+\\lambda_2)$.
- $B(n,p)\\approx P(np)$ si $n\\ge30$, $p\\le0{,}1$, $np\\le5$.

### Continues
- Densité $f\\ge0$, $\\int f=1$ ; **$P(X=x)=0$**. $E=\\int xf$ ; $V=E(X^2)-E(X)^2$.

| Loi | $E$ | $V$ | Utile |
|---|---|---|---|
| $U[a,b]$ | $\\frac{a+b}2$ | $\\frac{(b-a)^2}{12}$ | $F=\\frac{x-a}{b-a}$ |
| $E(\\lambda)$ | $\\frac1\\lambda$ | $\\frac1{\\lambda^2}$ | $P(X>x)=e^{-\\lambda x}$, **sans mémoire** |
| $N(\\mu,\\sigma^2)$ | $\\mu$ | $\\sigma^2$ | $Z=\\frac{X-\\mu}\\sigma$ |
- **Normale** : $\\Phi(-z)=1-\\Phi(z)$ ; $\\Phi(1)=0{,}8413$, $\\Phi(1{,}5)=0{,}9332$, $\\Phi(1{,}96)=0{,}975$ ; sommes indépendantes : **variances** s'additionnent ; $P(a\\le X\\le b)=\\Phi(\\frac{b-\\mu}\\sigma)-\\Phi(\\frac{a-\\mu}\\sigma)$.
- $B(n,p)\\approx N(np,npq)$ si $n\\ge30$, $np\\ge5$, $npq\\ge5$ ; $P(\\lambda)\\approx N(\\lambda,\\lambda)$ si $\\lambda\\ge16$. **Correction de continuité** : $P(X\\le k)\\approx P(X_c\\le k+\\frac12)$ ; $P(X=k)\\approx P(k-\\frac12\\le X_c\\le k+\\frac12)$.
`
