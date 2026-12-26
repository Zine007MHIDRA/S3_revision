import type { Method } from '../../types'

/*
 * Original exercises, one per question type of the real papers.
 * Every result is recomputed by scripts/verify_methods.py.
 */
const t = String.raw

const SERIE = t`On a relevé le temps de trajet $X$ (en minutes) de 50 employés :

| Classe | $[0,10[$ | $[10,20[$ | $[20,30[$ | $[30,50[$ | $[50,70[$ |
|---|---|---|---|---|---|
| Effectif $n_i$ | 6 | 12 | 16 | 12 | 4 |`

export const methodsIntro = t`Les sujets le disent : « il sera tenu compte de la clarté des raisonnements et de la **qualité de la rédaction** ». Le schéma d'une bonne réponse :

1. **Définir** la variable avec des mots : « Soit $X$ le nombre de pièces défectueuses parmi les 10 ».
2. **Donner sa loi avec la justification** : « épreuves indépendantes, même probabilité $p$, donc $X\sim\mathcal B(n,p)$ ».
3. **Traduire** la question en probabilité : « au plus 3 » devient $P(X\le3)$.
4. **Écrire la formule littérale**, puis les nombres, puis le résultat arrondi.
5. **Interpréter** en une phrase quand on te le demande.

**Vocabulaire à traduire**

| Énoncé | Écriture |
|---|---|
| au plus $k$ | $P(X\le k)$ |
| au moins $k$ | $P(X\ge k)=1-P(X\le k-1)$ (loi discrète) |
| moins de $k$ | $P(X<k)=P(X\le k-1)$ (loi discrète) |
| plus de $k$ | $P(X>k)=1-P(X\le k)$ |
| sachant que | probabilité conditionnelle |

**Arrondi** : il est imposé en haut du sujet ($10^{-2}$ ou $10^{-4}$). Garde toutes les décimales dans la calculatrice et arrondis **à la fin**. Les résultats ci-dessous sont à $10^{-2}$ sauf indication.

**Contrôle** : une probabilité est dans $[0,1]$, une variance est $\ge0$, la médiane tombe dans la bonne classe.`

export const methods: Method[] = [
  {
    id: 'pr-m-manquantes',
    title: 'Série en classes : retrouver des bornes ou des effectifs',
    spot: t`« Certaines données sont manquantes », « sachant que la moyenne est… et l'étendue est…, déterminer $x$ et $y$ », « quelle est la variable étudiée et sa nature ? ».`,
    formulas: t`- Centre : $c_i=\dfrac{\text{borne inf}+\text{borne sup}}2$. Moyenne : $\bar x=\dfrac1n\sum n_ic_i$.
- Étendue : dernière borne $-$ première borne. Effectif total : $n=\sum n_i$.`,
    steps: t`1. Population, variable, nature (qualitative ; quantitative **discrète** ou **continue**).
2. Autant d'équations que d'inconnues : moyenne, étendue, total.
3. Résous le système et vérifie.
4. S'il manque une équation, utilise « les valeurs sont entières » et teste les cas.`,
    statement: t`Temps de trajet $X$ (en minutes) de 50 employés. La moyenne est 26,6 et l'étendue 70. Donner la nature de $X$ et déterminer $a$ et $b$.

| Classe | $[a,10[$ | $[10,20[$ | $[20,30[$ | $[30,50[$ | $[50,b[$ |
|---|---|---|---|---|---|
| Effectif | 6 | 12 | 16 | 12 | 4 |`,
    answer: t`La population est l'ensemble des 50 employés. La variable $X$ = « temps de trajet en minutes » est **quantitative continue**.

**Étendue :** $b-a=70$, donc $b=a+70$.

**Moyenne :** les centres des classes sont $\dfrac{a+10}2,\ 15,\ 25,\ 40,\ \dfrac{50+b}2$, donc :

$$6\cdot\frac{a+10}2+12\cdot15+16\cdot25+12\cdot40+4\cdot\frac{50+b}2=50\times26{,}6=1330$$

soit $3a+30+1060+100+2b=1330$, c'est-à-dire $3a+2b=140$.

En remplaçant $b$ par $a+70$ : $5a+140=140$, donc $a=0$ et $b=70$.

**Conclusion :** $a=0$ et $b=70$.`,
    traps: t`- Utiliser les bornes au lieu des **centres**.
- Oublier de multiplier la moyenne par $n$.
- Dire « quantitative » sans préciser continue ou discrète.`,
  },
  {
    id: 'pr-m-histogramme',
    title: 'Histogramme et classe modale',
    spot: t`« Représenter la série par un graphique approprié », « déterminer la classe modale (le mode) ».`,
    formulas: t`- Fréquence : $f_i=\dfrac{n_i}n$. Amplitude $a_i$ : largeur de la classe.
- Fréquence corrigée (hauteur du rectangle) : $\dfrac{f_i}{a_i}$, ou $\dfrac{n_i}{a_i}$.`,
    steps: t`1. Regarde les amplitudes : sont-elles égales ?
2. Si non, calcule les fréquences **corrigées**.
3. Trace des rectangles collés, hauteur = fréquence corrigée, axes légendés.
4. Classe modale : plus grande hauteur.`,
    statement: t`${SERIE}

Représenter la série et déterminer la classe modale.`,
    answer: t`La variable est quantitative continue, regroupée en classes : le graphique approprié est l'**histogramme**. Les classes n'ont pas la même amplitude, on utilise donc les fréquences corrigées $f_i/a_i$ :

| Classe | $[0,10[$ | $[10,20[$ | $[20,30[$ | $[30,50[$ | $[50,70[$ |
|---|---|---|---|---|---|
| $f_i$ | 0,12 | 0,24 | 0,32 | 0,24 | 0,08 |
| $a_i$ | 10 | 10 | 10 | 20 | 20 |
| $f_i/a_i$ | 0,012 | 0,024 | 0,032 | 0,012 | 0,004 |

(On trace les cinq rectangles avec ces hauteurs.)

La plus grande fréquence corrigée est 0,032. La classe modale est donc $[20,30[$, et on peut prendre pour mode son centre : $Mo\approx25$ minutes.`,
    traps: t`- Tracer les effectifs bruts quand les amplitudes diffèrent : $[10,20[$ et $[30,50[$ ont le même effectif, mais pas la même hauteur.
- Laisser des espaces entre les rectangles : c'est un diagramme en bâtons, pour une variable **discrète**.`,
  },
  {
    id: 'pr-m-quartiles',
    title: 'Médiane, quartiles et boîte à moustaches',
    spot: t`« Déterminer la médiane et les quartiles », « construire la boîte à moustaches (box-plot) et conclure ».`,
    formulas: t`- **Classes** (interpolation, $F$ = fréquence cumulée) : $x_p=\text{borne inf}+\text{amplitude}\times\dfrac{p-F_{\text{avant}}}{F_{\text{après}}-F_{\text{avant}}}$.
- **Liste ordonnée** : $np$ entier : $\dfrac{x_{(np)}+x_{(np+1)}}2$ ; sinon $x_{(\lceil np\rceil)}$.
- $EIQ=Q_3-Q_1$ ; moustaches : $\max(Q_1-1{,}5\,EIQ\,;x_{\min})$ et $\min(Q_3+1{,}5\,EIQ\,;x_{\max})$.`,
    steps: t`1. Tableau des fréquences cumulées.
2. Pour $p=0{,}25$, $0{,}5$, $0{,}75$ : repère la classe où $F$ dépasse $p$.
3. Interpolation linéaire.
4. $EIQ$, puis les deux moustaches.
5. Dessine sur un axe gradué et conclus sur les valeurs aberrantes.`,
    statement: t`${SERIE}

Déterminer $Q_1$, $Me$, $Q_3$, puis construire la boîte à moustaches et conclure.`,
    answer: t`Fréquences cumulées à la fin de chaque classe : $0{,}12\ ;\ 0{,}36\ ;\ 0{,}68\ ;\ 0{,}92\ ;\ 1$.

**Médiane.** $0{,}36<0{,}5\le0{,}68$, donc $Me\in[20,30[$. Par interpolation linéaire :

$$\frac{Me-20}{30-20}=\frac{0{,}5-0{,}36}{0{,}68-0{,}36}\quad\Rightarrow\quad Me=20+10\times\frac{0{,}14}{0{,}32}\approx24{,}38$$

**Quartiles.** De même, $Q_1\in[10,20[$ et $Q_3\in[30,50[$ :

$$Q_1=10+10\times\frac{0{,}25-0{,}12}{0{,}36-0{,}12}\approx15{,}42\qquad Q_3=30+20\times\frac{0{,}75-0{,}68}{0{,}92-0{,}68}\approx35{,}83$$

**Boîte à moustaches.** $EIQ=Q_3-Q_1\approx20{,}42$.

- Moustache inférieure : $\max(15{,}42-1{,}5\times20{,}42\ ;\ 0)=\max(-15{,}21\ ;\ 0)=0$.
- Moustache supérieure : $\min(35{,}83+1{,}5\times20{,}42\ ;\ 70)=\min(66{,}46\ ;\ 70)=66{,}46$.

(On trace la boîte de $Q_1$ à $Q_3$, un trait à $Me$, et les moustaches jusqu'à 0 et 66,46.)

**Conclusion :** la moitié des employés mettent moins de 24,38 minutes. Les temps supérieurs à 66,46 minutes, s'il y en a, sont des valeurs aberrantes ; il n'y en a pas du côté inférieur.`,
    traps: t`- Prendre $F$ de la mauvaise classe : c'est la fréquence cumulée **avant** la classe qu'on soustrait.
- Oublier le $\max$ et le $\min$ : une moustache ne dépasse jamais les données.
- Pour une liste, oublier de l'**ordonner**.`,
  },
  {
    id: 'pr-m-dispersion',
    title: t`Variance, coefficient de variation et asymétrie`,
    spot: t`« Calculer l'écart-type et le coefficient de variation, interpréter », « calculer le coefficient d'asymétrie et conclure ».`,
    formulas: t`- $V(X)=\dfrac1n\sum n_ic_i^2-\bar x^2$ ; $\sigma=\sqrt{V(X)}$ ; $CV=\dfrac\sigma{\bar x}$.
- Yule : $A_Y=\dfrac{Q_3+Q_1-2Me}{Q_3-Q_1}$. Pearson : $A_P=\dfrac{3(\bar x-Me)}\sigma$.

| Seuil du cours | Interprétation |
|---|---|
| $CV<0{,}15$ | série très homogène |
| $0{,}15\le CV<0{,}85$ | série homogène |
| $CV\ge0{,}85$ | série non homogène |`,
    steps: t`1. Moyenne $\bar x$.
2. $\overline{x^2}=\frac1n\sum n_ic_i^2$ (souvent donné dans l'énoncé).
3. Koenig, puis racine carrée.
4. $CV$ et phrase d'interprétation avec les seuils.
5. Asymétrie : $>0$ à droite, $<0$ à gauche, $=0$ symétrique.`,
    statement: t`${SERIE}

On donne $Q_1\approx15{,}42$, $Me\approx24{,}38$, $Q_3\approx35{,}83$. Calculer la moyenne, l'écart-type, le coefficient de variation et le coefficient d'asymétrie de Yule. Interpréter.`,
    answer: t`Les centres des classes sont $5,\ 15,\ 25,\ 40,\ 60$.

**Moyenne :** $\bar x=\dfrac{6\cdot5+12\cdot15+16\cdot25+12\cdot40+4\cdot60}{50}=\dfrac{1330}{50}=26{,}6$ minutes.

**Variance** (formule de Koenig) :

$$V(X)=\frac{6\cdot5^2+12\cdot15^2+16\cdot25^2+12\cdot40^2+4\cdot60^2}{50}-26{,}6^2=929-707{,}56=221{,}44$$

donc $\sigma=\sqrt{221{,}44}\approx14{,}88$ minutes.

**Coefficient de variation :** $CV=\dfrac{14{,}88}{26{,}6}\approx0{,}56$. Comme $0{,}15\le0{,}56<0{,}85$, la série est **homogène**.

**Asymétrie :**

$$A_Y=\frac{35{,}83+15{,}42-2\times24{,}38}{35{,}83-15{,}42}\approx0{,}12>0$$

La série présente une légère **asymétrie à droite** (elle est étalée vers les grandes valeurs), ce qui est cohérent avec $\bar x>Me$.`,
    traps: t`- Oublier de retrancher $\bar x^2$, ou retrancher $\bar x$.
- Donner $V$ quand on demande $\sigma$.
- Donner le $CV$ sans phrase : l'interprétation a ses propres points.`,
  },
  {
    id: 'pr-m-regression',
    title: 'Covariance, corrélation et droite de régression',
    spot: t`Deux variables sur les mêmes individus : « nuage de points », « coefficient de corrélation, interpréter », « équation de la droite de régression », « estimer… ».`,
    formulas: t`- $\operatorname{Cov}(X,Y)=\dfrac1n\sum x_iy_i-\bar x\,\bar y$ ; $r=\dfrac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y}\in[-1,1]$.
- Droite de $Y$ en $X$ : $y=ax+b$, $a=\dfrac{\operatorname{Cov}(X,Y)}{V(X)}$, $b=\bar y-a\bar x$.`,
    steps: t`1. Sommes : $\sum x_i,\sum y_i,\sum x_i^2,\sum y_i^2,\sum x_iy_i$.
2. Moyennes, variances, covariance.
3. $r$ et interprétation : **force** (proche de $\pm1$) et **sens** (signe).
4. $a$, $b$, équation.
5. Estimation : remplace $x$, puis phrase avec l'unité.`,
    statement: t`Pour 5 étudiants, $X$ est le nombre d'absences et $Y$ la note sur 20.

| $x_i$ | 1 | 2 | 4 | 6 | 7 |
|---|---|---|---|---|---|
| $y_i$ | 15 | 11 | 11 | 8 | 5 |

Calculer le coefficient de corrélation, l'interpréter, donner la droite de régression de $Y$ en $X$ et estimer la note pour 5 absences.`,
    answer: t`On calcule $\sum x_i=20$, $\sum y_i=50$, $\sum x_i^2=106$, $\sum y_i^2=556$, $\sum x_iy_i=164$ avec $n=5$.

**Moyennes :** $\bar x=\dfrac{20}5=4$ et $\bar y=\dfrac{50}5=10$.

**Variances :** $V(X)=\dfrac{106}5-4^2=5{,}2$ et $V(Y)=\dfrac{556}5-10^2=11{,}2$.

**Covariance :** $\operatorname{Cov}(X,Y)=\dfrac{164}5-4\times10=-7{,}2$.

**Corrélation :**

$$r=\frac{-7{,}2}{\sqrt{5{,}2}\times\sqrt{11{,}2}}\approx-0{,}94$$

$r$ est proche de $-1$ : il existe une **forte liaison linéaire décroissante** entre $X$ et $Y$. Un ajustement affine est donc justifié.

**Droite de régression :** $a=\dfrac{-7{,}2}{5{,}2}\approx-1{,}38$ et $b=\bar y-a\bar x=10+\dfrac{7{,}2}{5{,}2}\times4\approx15{,}54$, donc :

$$y=-1{,}38\,x+15{,}54$$

**Estimation :** pour $x=5$, $y\approx8{,}6$. D'après ce modèle, un étudiant absent 5 fois aurait environ 8,6 sur 20.`,
    traps: t`- Diviser par $V(Y)$ au lieu de $V(X)$.
- Calculer $b$ avec un $a$ trop arrondi.
- Conclure « les absences **causent** la mauvaise note » : une corrélation ne prouve pas une cause.
- Contrôle : la droite passe par $(\bar x,\bar y)$, et $r$ et $a$ ont le même signe.`,
  },
  {
    id: 'pr-m-denombrement',
    title: 'Dénombrement',
    spot: t`« Combien de… peut-on former ? », « de combien de façons… ? ». Deux questions décident : l'**ordre** compte-t-il ? Y a-t-il **répétition** ?`,
    formulas: t`| | Sans répétition | Avec répétition |
|---|---|---|
| Ordre compte | $A_n^k=\dfrac{n!}{(n-k)!}$ | $n^k$ |
| Ordre ne compte pas | $C_n^k=\dfrac{n!}{k!(n-k)!}$ | $C_{n+k-1}^k$ |

Permutations : $n!$, et $\dfrac{n!}{n_1!\,n_2!\cdots}$ avec des objets identiques.`,
    steps: t`1. Écris la nature du tirage : « simultané » = sans ordre et sans remise ; « successif avec remise » = ordre et répétition.
2. Nomme l'outil : arrangement, combinaison, $p$-liste.
3. « **Et** » : on multiplie. « **Ou** » (cas disjoints) : on additionne.
4. « Au moins un » : passe par le complémentaire.`,
    statement: t`Un club compte 7 filles et 5 garçons.

1. On élit un président, un secrétaire et un trésorier. Combien de bureaux possibles ?
2. On choisit une délégation de 4 membres. Combien de délégations ?
3. Combien contiennent exactement 2 filles ? Combien contiennent au moins un garçon ?`,
    answer: t`**1.** Les trois postes sont différents, donc l'ordre compte, et une personne occupe un seul poste (sans répétition). Un bureau est un **arrangement** de 3 personnes parmi 12 :

$$A_{12}^3=12\times11\times10=1320$$

**2.** Dans une délégation, l'ordre ne compte pas et il n'y a pas de répétition. C'est une **combinaison** de 4 personnes parmi 12 :

$$C_{12}^4=\frac{12!}{4!\,8!}=495$$

**3.** Exactement 2 filles : on choisit 2 filles parmi 7 **et** 2 garçons parmi 5. D'après le principe multiplicatif :

$$C_7^2\times C_5^2=21\times10=210$$

Au moins un garçon : le contraire est « aucun garçon », c'est-à-dire 4 filles parmi 7. Il y a donc $C_{12}^4-C_7^4=495-35=460$ délégations avec au moins un garçon.`,
    traps: t`- Additionner au lieu de multiplier pour « 2 filles **et** 2 garçons ».
- Compter « au moins un » par $C_5^1\times C_{11}^3$ : on compte plusieurs fois la même délégation.
- Donner le nombre sans dire pourquoi c'est une combinaison ou un arrangement.`,
  },
  {
    id: 'pr-m-bayes',
    title: 'Probabilités totales et formule de Bayes',
    spot: t`Une population partagée en groupes avec des pourcentages, puis « on choisit au hasard… quelle est la probabilité que… ? » et « **sachant que**…, quelle est la probabilité qu'il vienne de… ? ».`,
    formulas: t`Si $(A_1,\dots,A_n)$ est un système complet d'évènements :

$$P(D)=\sum_iP(A_i)\,P(D\mid A_i)\qquad P(A_j\mid D)=\frac{P(A_j)\,P(D\mid A_j)}{P(D)}$$`,
    steps: t`1. Nomme les évènements avec des phrases.
2. Traduis chaque nombre de l'énoncé : $P(A_i)$ ou $P(D\mid A_i)$ ?
3. Écris « $(A_1,A_2,A_3)$ forme un système complet d'évènements ».
4. Probabilités totales, puis Bayes. Un arbre pondéré aide à vérifier.`,
    statement: t`Un site reçoit ses commandes de trois entrepôts : $A$ (50 %), $B$ (30 %), $C$ (20 %). La proportion de colis abîmés est 2 % pour $A$, 4 % pour $B$, 5 % pour $C$. On choisit un colis au hasard.

1. Quelle est la probabilité qu'il soit abîmé ?
2. Il est abîmé. Quelle est la probabilité qu'il vienne de $C$ ?`,
    answer: t`Notons $A$, $B$, $C$ les évènements « le colis vient de l'entrepôt $A$ (resp. $B$, $C$) » et $D$ : « le colis est abîmé ». D'après l'énoncé :

- $P(A)=0{,}5$, $P(B)=0{,}3$, $P(C)=0{,}2$ ;
- $P(D\mid A)=0{,}02$, $P(D\mid B)=0{,}04$, $P(D\mid C)=0{,}05$.

**1.** Chaque colis vient d'un seul entrepôt, donc $(A,B,C)$ est un système complet d'évènements. D'après la formule des probabilités totales :

$$P(D)=0{,}5\times0{,}02+0{,}3\times0{,}04+0{,}2\times0{,}05=0{,}01+0{,}012+0{,}01=0{,}032$$

La probabilité qu'un colis soit abîmé est 0,032, soit 3,2 %.

**2.** $P(D)\ne0$, donc d'après la formule de Bayes :

$$P(C\mid D)=\frac{P(C)\,P(D\mid C)}{P(D)}=\frac{0{,}01}{0{,}032}=0{,}3125\approx0{,}31$$

Sachant que le colis est abîmé, il vient de l'entrepôt $C$ avec une probabilité d'environ 0,31.`,
    traps: t`- Confondre $P(D\mid C)$ (donné) et $P(C\mid D)$ (cherché).
- Oublier de dire que les évènements forment un système complet.
- Contrôle : $P(A\mid D)+P(B\mid D)+P(C\mid D)=1$.`,
  },
  {
    id: 'pr-m-discrete',
    title: 'Loi d\'une variable discrète (tirage simultané)',
    spot: t`« On prélève **simultanément** (ou sans remise) $k$ objets », « déterminer la loi de $X$ », « calculer $E(X)$ et $V(X)$ ».`,
    formulas: t`- Tirage sans remise de $k$ objets parmi $N$, dont $M$ « succès » (loi hypergéométrique) : $P(X=i)=\dfrac{C_M^i\,C_{N-M}^{k-i}}{C_N^k}$.
- $E(X)=\sum x_ip_i$ ; $V(X)=\sum x_i^2p_i-E(X)^2$ ; ici $E(X)=k\dfrac MN$.`,
    steps: t`1. Univers : nombre de tirages et équiprobabilité.
2. Valeurs possibles : $X(\Omega)=\{\dots\}$.
3. Chaque $P(X=i)$, avec le même dénominateur.
4. Tableau, et vérifie que la somme vaut 1.
5. $E(X)$, puis $E(X^2)$, puis $V(X)$.`,
    statement: t`Un lot de 10 composants en contient 3 défectueux. On prélève simultanément 3 composants. Soit $X$ le nombre de composants défectueux obtenus. Déterminer la loi de $X$, son espérance et sa variance.`,
    answer: t`Le tirage est simultané : sans ordre et sans remise. Il y a donc $\operatorname{Card}(\Omega)=C_{10}^3=120$ tirages possibles, tous équiprobables.

**Valeurs.** On tire 3 composants et il y a 3 défectueux, donc $X(\Omega)=\{0,1,2,3\}$.

**Loi.** Pour $i\in\{0,1,2,3\}$, on choisit $i$ défectueux parmi 3 et $3-i$ bons parmi 7 :

$$P(X=i)=\frac{C_3^i\,C_7^{3-i}}{C_{10}^3}$$

| $x_i$ | 0 | 1 | 2 | 3 | Total |
|---|---|---|---|---|---|
| $P(X=x_i)$ | $\frac{35}{120}$ | $\frac{63}{120}$ | $\frac{21}{120}$ | $\frac1{120}$ | 1 |

**Espérance :**

$$E(X)=\frac{0\cdot35+1\cdot63+2\cdot21+3\cdot1}{120}=\frac{108}{120}=0{,}9$$

**Variance :** $E(X^2)=\dfrac{63+4\cdot21+9\cdot1}{120}=\dfrac{156}{120}=1{,}3$, donc $V(X)=1{,}3-0{,}9^2=0{,}49$.

En moyenne, on obtient 0,9 composant défectueux par prélèvement.`,
    traps: t`- Utiliser la loi **binomiale** : elle demande des tirages indépendants, donc **avec** remise.
- Oublier la valeur 0.
- Ne pas vérifier que la somme des probabilités vaut 1.`,
  },
  {
    id: 'pr-m-binomiale',
    title: 'Loi binomiale et ses deux approximations',
    spot: t`« Tirage assimilé à un tirage **avec remise** », $n$ répétitions, « nombre de… ». Puis « pour $n=\dots$, on peut approcher la loi de $X$ par une loi discrète / continue ».`,
    formulas: t`- $X\sim\mathcal B(n,p)$ : $P(X=k)=C_n^kp^kq^{n-k}$, $E(X)=np$, $V(X)=npq$.
- **Poisson** $\mathcal P(np)$ si $n\ge30$, $p\le0{,}1$, $np\le5$.
- **Normale** $\mathcal N(np,npq)$ si $n\ge30$, $np\ge5$, $npq\ge5$, avec la **correction de continuité** : $P(X\le k)\approx P(X_c\le k+\frac12)$.`,
    steps: t`1. Justifie la binomiale : $n$ épreuves de Bernoulli **indépendantes**, même $p$.
2. Traduis la question, passe au complémentaire si c'est plus court.
3. Approximation : vérifie **chaque** condition, puis donne la loi et ses paramètres.
4. Loi normale : correction de continuité, centrage-réduction, table.`,
    statement: t`3 % des pièces produites par une machine sont défectueuses. On prélève $n$ pièces, le tirage étant assimilé à un tirage avec remise. Soit $X$ le nombre de pièces défectueuses.

1. Donner la loi de $X$. Pour $n=10$, calculer $P(X\ge2)$ à $10^{-4}$ près.
2. Pour $n=100$, calculer $P(X\le2)$ avec une loi discrète approchée.
3. Pour $n=1000$, calculer $P(X\le38)$ avec une loi continue approchée. On donne $\Phi(1{,}58)=0{,}9429$.`,
    answer: t`**1.** On répète $n$ fois, de façon indépendante, une épreuve de Bernoulli de succès « la pièce est défectueuse », de probabilité $p=0{,}03$. $X$ compte les succès, donc $X\sim\mathcal B(n\,;0{,}03)$.

Pour $n=10$ :

$$P(X\ge2)=1-P(X=0)-P(X=1)=1-0{,}97^{10}-10\times0{,}03\times0{,}97^9\approx0{,}0345$$

**2.** Ici $n=100\ge30$, $p=0{,}03\le0{,}1$ et $np=3\le5$. On peut donc approcher la loi de $X$ par la loi de Poisson $\mathcal P(3)$ :

$$P(X\le2)\approx e^{-3}\left(1+3+\frac{3^2}{2!}\right)=8{,}5\,e^{-3}\approx0{,}42$$

**3.** Ici $n=1000\ge30$, $np=30\ge5$ et $npq=29{,}1\ge5$. On peut donc approcher la loi de $X$ par la loi normale $\mathcal N(30\,;29{,}1)$, d'écart-type $\sqrt{29{,}1}\approx5{,}39$. Avec la correction de continuité, en notant $X_c$ la variable normale et $Z\sim\mathcal N(0,1)$ :

$$P(X\le38)\approx P(X_c\le38{,}5)=P\left(Z\le\frac{38{,}5-30}{5{,}39}\right)=\Phi(1{,}58)\approx0{,}94$$`,
    traps: t`- Annoncer l'approximation **sans vérifier les conditions** : les points sont dans « en justifiant ».
- Diviser par la variance $npq$ au lieu de $\sqrt{npq}$.
- Correction de continuité : $P(X\ge k)$ utilise $k-\frac12$, $P(X\le k)$ utilise $k+\frac12$.
- Oublier « indépendantes » dans la justification.`,
  },
  {
    id: 'pr-m-poisson',
    title: 'Loi de Poisson : durée, somme, seuil',
    spot: t`« Le **nombre moyen** de… par heure (semaine, mois) est… » : appels, pannes, réclamations. Puis un changement de durée, une somme de deux centres, et un seuil $k$.`,
    formulas: t`- $X\sim\mathcal P(\lambda)$ : $P(X=k)=e^{-\lambda}\dfrac{\lambda^k}{k!}$, $E(X)=V(X)=\lambda$.
- Durée multipliée par $c$ : le paramètre devient $c\lambda$.
- $X\sim\mathcal P(\lambda_1)$ et $Y\sim\mathcal P(\lambda_2)$ **indépendantes** : $X+Y\sim\mathcal P(\lambda_1+\lambda_2)$.
- Si $\lambda\ge16$ : $\mathcal P(\lambda)\approx\mathcal N(\lambda,\lambda)$.`,
    steps: t`1. Justifie : évènements rares comptés sur un intervalle, $\lambda$ = nombre **moyen**.
2. Ramène tout à la **même durée** avant d'additionner.
3. Approximation normale : $\lambda\ge16$, écart-type $\sqrt\lambda$, correction de continuité.
4. Seuil : transforme $P(Y>k)\le\alpha$ en $\Phi(\cdot)\ge1-\alpha$, lis la table à l'envers, arrondis **vers le haut**.`,
    statement: t`Un standard A reçoit en moyenne 3 appels par heure, un standard B en reçoit 5, indépendamment.

1. Calculer la probabilité que A reçoive au plus un appel en une heure.
2. Soit $Y$ le nombre total d'appels reçus par A et B en 3 heures. Donner la loi de $Y$ et une loi approchée.
3. Calculer $P(20\le Y\le30)$, puis le plus petit entier $k$ tel que $P(Y>k)\le0{,}05$.

On donne $\Phi(1{,}33)=0{,}9082$, $\Phi(0{,}92)=0{,}8212$, $\Phi(1{,}645)=0{,}95$.`,
    answer: t`**1.** Soit $X$ le nombre d'appels reçus par A en une heure. On compte des évènements rares sur un intervalle de temps, avec un nombre moyen de 3, donc $X\sim\mathcal P(3)$ :

$$P(X\le1)=e^{-3}(1+3)=4e^{-3}\approx0{,}20$$

**2.** En 3 heures, A reçoit un nombre d'appels de loi $\mathcal P(9)$ et B de loi $\mathcal P(15)$. Ces variables sont **indépendantes**, donc leur somme suit $Y\sim\mathcal P(9+15)=\mathcal P(24)$.

Comme $\lambda=24\ge16$, on peut approcher cette loi par la loi normale $\mathcal N(24,24)$, d'écart-type $\sqrt{24}\approx4{,}90$.

**3.** Avec la correction de continuité :

$$P(20\le Y\le30)\approx P(19{,}5\le Y_c\le30{,}5)=\Phi\left(\frac{6{,}5}{4{,}90}\right)-\Phi\left(\frac{-4{,}5}{4{,}90}\right)$$
$$=\Phi(1{,}33)-\big(1-\Phi(0{,}92)\big)=0{,}9082+0{,}8212-1\approx0{,}73$$

Pour le seuil : $P(Y>k)\le0{,}05\iff P(Y\le k)\ge0{,}95$, soit

$$\Phi\left(\frac{k+0{,}5-24}{4{,}90}\right)\ge0{,}95=\Phi(1{,}645)$$

$\Phi$ est croissante, donc $k\ge23{,}5+1{,}645\times4{,}90\approx31{,}56$. Le plus petit entier qui convient est $k=32$.`,
    traps: t`- Additionner 3 et 5 **par heure** et oublier de multiplier par 3 heures.
- Additionner des lois de Poisson sans écrire « indépendantes ».
- Écart-type : $\sqrt\lambda$, pas $\lambda$.
- « Au plus un » contient aussi 0.`,
  },
  {
    id: 'pr-m-densite',
    title: t`Variable à densité : constante, $E$, $V$, $F$`,
    spot: t`« Soit $X$ de densité $f(x)=\dots$ si $\dots$, 0 sinon ». « Déterminer $k$ », « fonction de répartition », « $P(X=\frac14)$ et $P(X>\frac12)$ ».`,
    formulas: t`- $f\ge0$ et $\displaystyle\int_{-\infty}^{+\infty}f(x)\,dx=1$.
- $\displaystyle E(X)=\int xf(x)\,dx$ ; $\displaystyle E(X^2)=\int x^2f(x)\,dx$ ; $V(X)=E(X^2)-E(X)^2$.
- $\displaystyle F(x)=\int_{-\infty}^xf(u)\,du$ ; $P(X>a)=1-F(a)$ ; $P(X=a)=0$.
- Avec une exponentielle : intégration par parties $\displaystyle\int uv'=[uv]-\int u'v$.`,
    steps: t`1. $k$ : les deux conditions, positivité et intégrale égale à 1.
2. $E(X)$, puis $E(X^2)$, puis $V(X)$.
3. $F$ par **morceaux** : avant, dans, après l'intervalle.
4. Probabilités avec $F$.`,
    statement: t`Soit $X$ de densité $f(x)=k(1-x^2)$ si $0\le x\le1$, et $f(x)=0$ sinon.

1. Déterminer $k$.
2. Calculer $E(X)$ et $V(X)$.
3. Déterminer la fonction de répartition $F$, puis $P\left(X=\frac14\right)$ et $P\left(X>\frac12\right)$.`,
    answer: t`**1.** $f$ est une densité si et seulement si $f\ge0$ et $\int_{-\infty}^{+\infty}f(x)\,dx=1$. Or :

$$\int_0^1k(1-x^2)\,dx=k\left[x-\frac{x^3}3\right]_0^1=\frac{2k}3$$

donc $k=\dfrac32$. Comme $1-x^2\ge0$ sur $[0,1]$, on a bien $f\ge0$.

**2.**

$$E(X)=\frac32\int_0^1(x-x^3)\,dx=\frac32\left[\frac{x^2}2-\frac{x^4}4\right]_0^1=\frac38$$
$$E(X^2)=\frac32\int_0^1(x^2-x^4)\,dx=\frac32\left(\frac13-\frac15\right)=\frac15$$

donc $V(X)=\dfrac15-\left(\dfrac38\right)^2=\dfrac{19}{320}\approx0{,}06$.

**3.** Soit $x\in\mathbb R$.

- Si $x<0$ : $F(x)=0$.
- Si $0\le x\le1$ : $F(x)=\displaystyle\int_0^x\frac32(1-u^2)\,du=\frac{3x-x^3}2$.
- Si $x>1$ : $F(x)=1$.

$X$ est une variable continue, donc $P\left(X=\frac14\right)=0$. Enfin :

$$P\left(X>\frac12\right)=1-F\left(\frac12\right)=1-\frac{\frac32-\frac18}2=1-\frac{11}{16}=\frac5{16}\approx0{,}31$$`,
    traps: t`- Donner $F$ seulement sur $[0,1]$ : il faut les **trois** morceaux.
- Oublier de vérifier $f\ge0$.
- Calculer $f\left(\frac14\right)$ pour $P\left(X=\frac14\right)$ : cette probabilité est nulle.
- Contrôle : $F(0)=0$ et $F(1)=1$.`,
  },
  {
    id: 'pr-m-transformee',
    title: t`Loi d'une variable transformée $Y=g(X)$`,
    spot: t`« Déterminer la densité de $Y=-\ln X$ (ou $X^2$, $\frac1X$, $aX+b$…) », « reconnaître la loi de $Y$ ».`,
    formulas: t`- $G(y)=P(Y\le y)$, puis $g(y)=G'(y)$.
- $g$ décroissante : l'inégalité **change de sens**.`,
    steps: t`1. Valeurs de $Y$ : où varie $g(x)$ quand $x$ parcourt l'intervalle ?
2. Pour $y$ hors de cet ensemble : $G(y)=0$ ou $1$.
3. Pour $y$ dedans : écris $P(g(X)\le y)$ et **isole $X$**.
4. Exprime avec $F$, puis dérive.
5. Reconnais une loi usuelle si possible.`,
    statement: t`Soit $X$ de densité $f(x)=2x$ sur $[0,1]$, nulle ailleurs. Déterminer la loi de $Y=-\ln X$.`,
    answer: t`**Fonction de répartition de $X$ :** pour $0\le x\le1$, $F(x)=\displaystyle\int_0^x2u\,du=x^2$.

**Valeurs de $Y$ :** $X$ prend presque sûrement ses valeurs dans $]0,1]$, donc $Y=-\ln X$ prend ses valeurs dans $[0,+\infty[$.

**Fonction de répartition $G$ de $Y$.** Si $y<0$, $G(y)=P(Y\le y)=0$. Si $y\ge0$ :

$$G(y)=P(-\ln X\le y)=P(\ln X\ge-y)=P(X\ge e^{-y})$$

car la fonction exponentielle est croissante. Comme $e^{-y}\in]0,1]$ et que $X$ est continue :

$$G(y)=1-F(e^{-y})=1-\left(e^{-y}\right)^2=1-e^{-2y}$$

**Densité.** En dérivant : $g(y)=2e^{-2y}$ si $y\ge0$, et $g(y)=0$ si $y<0$.

**Conclusion :** $Y$ suit la **loi exponentielle de paramètre 2**.`,
    traps: t`- Remplacer $x$ par $y$ directement dans la densité : il faut passer par $G$.
- Oublier de changer le sens de l'inégalité en multipliant par $-1$.
- Oublier de préciser où la densité est nulle.
- Contrôle : une densité négative signale une erreur de sens.`,
  },
  {
    id: 'pr-m-exponentielle',
    title: 'Loi exponentielle (durée de vie)',
    spot: t`« La durée de vie suit une loi exponentielle », « durée moyenne », « sans défaillance pendant… », « sachant qu'il a déjà fonctionné… ».`,
    formulas: t`- $E(X)=\sigma(X)=\dfrac1\lambda$ ; $F(x)=1-e^{-\lambda x}$ ; $P(X>x)=e^{-\lambda x}$ pour $x\ge0$.
- **Sans mémoire** : $P(X>s+t\mid X>s)=P(X>t)$.
- Médiane : $\dfrac{\ln2}\lambda$.`,
    steps: t`1. $\lambda=\dfrac1{E(X)}$.
2. Traduis : « fonctionne plus de $x$ » : $P(X>x)$ ; « tombe en panne avant $x$ » : $F(x)$.
3. « Sachant » : absence de mémoire.
4. « Combien sur 1000 » : $1000\times$ la probabilité.
5. « 50 % fonctionnent pendant » : résous $F(x)=0{,}5$.`,
    statement: t`La durée de vie $X$ (en années) d'un appareil suit une loi exponentielle, de moyenne 4 ans.

1. Déterminer $\lambda$ et la probabilité qu'il fonctionne plus de 6 ans.
2. Il a déjà fonctionné 2 ans. Quelle est la probabilité qu'il dépasse 6 ans ?
3. Au bout de combien de temps la moitié des appareils sont-ils en panne ?`,
    answer: t`**1.** $E(X)=\dfrac1\lambda=4$, donc $\lambda=0{,}25$. Alors :

$$P(X>6)=1-F(6)=e^{-0{,}25\times6}=e^{-1{,}5}\approx0{,}22$$

**2.** On cherche $P(X>6\mid X>2)$. La loi exponentielle est sans mémoire, donc :

$$P(X>6\mid X>2)=P(X>4)=e^{-0{,}25\times4}=e^{-1}\approx0{,}37$$

**3.** On cherche $m$ tel que $F(m)=0{,}5$ :

$$1-e^{-0{,}25m}=0{,}5\iff e^{-0{,}25m}=0{,}5\iff m=\frac{\ln2}{0{,}25}=4\ln2\approx2{,}77$$

La moitié des appareils sont en panne au bout d'environ 2,77 ans.`,
    traps: t`- Prendre $\lambda=4$ : 4 est la **moyenne**, donc $\frac1\lambda$.
- Confondre médiane (2,77) et moyenne (4).
- Dans la question 2, répondre $P(X>6)$ sans tenir compte de « déjà fonctionné ».`,
  },
  {
    id: 'pr-m-normale',
    title: 'Loi normale : probabilités et seuil',
    spot: t`« $X$ suit une loi normale de moyenne $\mu$ et d'écart-type $\sigma$ », « probabilité que $X$ soit compris entre… », « seuil tel que seuls les 10 % les plus élevés… ».`,
    formulas: t`- $Z=\dfrac{X-\mu}\sigma\sim\mathcal N(0,1)$ ; $P(X\le x)=\Phi\left(\dfrac{x-\mu}\sigma\right)$.
- $\Phi(-z)=1-\Phi(z)$ ; $P(|Z|\le z)=2\Phi(z)-1$ ; $P(X>x)=1-\Phi(\cdot)$.
- Somme de normales **indépendantes** : les moyennes et les **variances** s'additionnent.`,
    steps: t`1. Écris $\mu$ et $\sigma$. Attention : $\mathcal N(\mu,\sigma^2)$ donne la **variance**.
2. Centre et réduis, en écrivant $Z\sim\mathcal N(0,1)$.
3. Ramène tout à $\Phi$ d'un nombre positif.
4. Table : ligne = unité et dixième, colonne = centième.
5. Seuil : trouve $z$ avec $\Phi(z)=\dots$, puis $x=\mu+z\sigma$.`,
    statement: t`Le poids $X$ (en g) d'un produit suit la loi normale de moyenne 100 et d'écart-type 8. On donne $\Phi(1{,}25)=0{,}8944$ et $\Phi(1{,}28)\approx0{,}90$.

1. Calculer $P(X<110)$ et $P(90<X<110)$.
2. Déterminer $s$ tel que seuls 10 % des produits pèsent plus de $s$.`,
    answer: t`Posons $Z=\dfrac{X-100}8$. Alors $Z\sim\mathcal N(0,1)$.

**1.**

$$P(X<110)=P\left(Z<\frac{110-100}8\right)=\Phi(1{,}25)=0{,}8944\approx0{,}89$$
$$P(90<X<110)=P(-1{,}25<Z<1{,}25)=\Phi(1{,}25)-\Phi(-1{,}25)=2\Phi(1{,}25)-1\approx0{,}79$$

**2.** On cherche $s$ tel que $P(X>s)=0{,}1$ :

$$P(X>s)=0{,}1\iff1-\Phi\left(\frac{s-100}8\right)=0{,}1\iff\Phi\left(\frac{s-100}8\right)=0{,}9$$

D'après la table, $\dfrac{s-100}8\approx1{,}28$, donc $s\approx100+8\times1{,}28=110{,}24$.

**Conclusion :** environ 10 % des produits pèsent plus de 110,24 g.`,
    traps: t`- Diviser par la variance : c'est par l'**écart-type**.
- Correction de continuité sur une loi normale « de départ » : non, elle ne sert que pour approcher une loi **discrète**.
- « 10 % les plus élevés » donne $\Phi=0{,}9$, pas $0{,}1$.`,
  },
]
