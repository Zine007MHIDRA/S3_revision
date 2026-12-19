import type { Paper } from '../../types'
import { exercise } from '../../engine/paper'

/*
 * Original papers with the structure of the real one: grouped statistics, a density and
 * a transformed variable, a discrete law with its normal approximation.
 * Every result is recomputed by scripts/verify_exams.py.
 */

const TABLE1 = `Calculatrice autorisée, résultats arrondis à $10^{-2}$.

Extrait de la table de $N(0,1)$ : $\\Phi(1{,}01)=0{,}8438$ ; $\\Phi(1{,}23)=0{,}8907$ ; $\\Phi(1{,}645)=0{,}95$.`

const TABLE2 = `Extrait de la table de $N(0,1)$ : $\\Phi(1{,}26)=0{,}8962$ ; $\\Phi(1{,}645)=0{,}95$ ; $\\Phi(2)=0{,}9772$.`

const sujet1: Paper = {
  id: 'pr-s1',
  title: 'Sujet 1',
  summary: 'Statistique en classes, densité et changement de variable, loi de Poisson.',
  minutes: 90,
  exercises: [
    exercise(
      'Statistique descriptive',
      `On relève le temps de trajet $X$ (en minutes) de 80 étudiants. Les bornes $a$ et $b$ ont été effacées.

| Classe | $[a,10[$ | $[10,20[$ | $[20,30[$ | $[30,50[$ | $[50,b[$ |
| --- | --- | --- | --- | --- | --- |
| Effectif | 10 | 22 | 26 | 14 | 8 |

La moyenne est $\\bar x=26{,}125$ et l'étendue vaut 66. Calculatrice autorisée, résultats arrondis à $10^{-2}$.`,
      [
        {
          id: 'pr-ex1-1',
          type: 'open',
          prompt: `1. Donne la population et la nature de la variable $X$.
2. Montre que $a=4$ et $b=70$.`,
          solution: `1. Population : les 80 étudiants. $X$ est **quantitative continue**.
2. On utilise les centres de classes. L'étendue donne $b-a=66$. La moyenne donne :

$$10\\cdot\\frac{a+10}2+22\\cdot15+26\\cdot25+14\\cdot40+8\\cdot\\frac{50+b}2=80\\times26{,}125=2090$$

Donc $5a+50+1540+200+4b=2090$, soit $5a+4b=300$. Avec $b=a+66$ : $9a=36$, d'où $a=4$ et $b=70$.`,
          criteria: [
            { text: 'Population et variable quantitative continue', points: 0.5 },
            { text: 'Équation de l\'étendue $b-a=66$', points: 0.25 },
            { text: 'Équation de la moyenne avec les centres de classes', points: 0.75 },
            { text: 'Résolution : $a=4$, $b=70$', points: 0.5 },
          ],
          explain: 'Deux inconnues demandent deux équations : cherche-les dans les deux informations données (moyenne, étendue). L\'étendue d\'une série en classes va de la première à la dernière borne.',
        },
        {
          id: 'pr-ex1-2',
          type: 'open',
          prompt: `3. Calcule les densités et dessine l'histogramme. Quelle est la classe modale ?
4. Calcule la médiane et les quartiles $Q_1$ et $Q_3$ par interpolation.`,
          solution: `3. Les classes n'ont pas la même largeur, donc la **hauteur** est la densité $d_i=n_i/\\text{largeur}$ :

| Classe | $[4,10[$ | $[10,20[$ | $[20,30[$ | $[30,50[$ | $[50,70[$ |
| --- | --- | --- | --- | --- | --- |
| Largeur | 6 | 10 | 10 | 20 | 20 |
| Densité | 1,67 | 2,2 | 2,6 | 0,7 | 0,4 |
| Effectif cumulé | 10 | 32 | 58 | 72 | 80 |

Classe modale : $[20,30[$.

4. On cherche la classe qui contient le rang voulu, puis on avance en proportion :

$$Me=20+10\\cdot\\frac{40-32}{26}=23{,}08\\qquad Q_1=10+10\\cdot\\frac{20-10}{22}=14{,}55\\qquad Q_3=30+20\\cdot\\frac{60-58}{14}=32{,}86$$`,
          criteria: [
            { text: 'Densités justes et histogramme à la bonne échelle', points: 1 },
            { text: 'Classe modale $[20,30[$', points: 0.5 },
            { text: 'Médiane 23,08', points: 0.75 },
            { text: 'Quartiles 14,55 et 32,86', points: 1 },
          ],
          explain: 'Formule d\'interpolation : $\\text{borne}+\\text{largeur}\\times\\dfrac{\\text{rang}-\\text{cumul avant}}{\\text{effectif de la classe}}$. Les rangs sont $n/4$, $n/2$ et $3n/4$. Dans un histogramme, c\'est l\'**aire** qui représente l\'effectif.',
        },
        {
          id: 'pr-ex1-3',
          type: 'open',
          prompt: `5. Dessine la boîte à moustaches.
6. Calcule l'écart-type et le coefficient de variation.
7. Calcule le coefficient d'asymétrie de Yule et interprète-le.`,
          solution: `5. $EIQ=32{,}86-14{,}55=18{,}31$. Limites : $Q_1-1{,}5\\,EIQ=-12{,}92$ et $Q_3+1{,}5\\,EIQ=60{,}32$. La moustache gauche s'arrête au minimum 4, la droite à 60,32. Au-delà, les valeurs (jusqu'à 70) sont atypiques.

6. $\\sum n_ix_i^2=72\\,890$, donc :

$$V=\\frac{72890}{80}-26{,}125^2=228{,}61\\qquad \\sigma=15{,}12\\qquad CV=\\frac{15{,}12}{26{,}125}=0{,}58$$

La dispersion est forte : 58 % de la moyenne.

7. $A_Y=\\dfrac{32{,}86+14{,}55-2\\times23{,}08}{18{,}31}=0{,}07$. Positif mais proche de 0 : légèrement étalée à droite.`,
          criteria: [
            { text: 'Boîte de $Q_1$ à $Q_3$ avec la médiane, moustaches à 4 et 60,32', points: 1 },
            { text: 'Variance 228,61 et écart-type 15,12', points: 1 },
            { text: 'Coefficient de variation 0,58', points: 0.25 },
            { text: 'Yule 0,07 et interprétation', points: 0.5 },
          ],
          explain: 'La moustache s\'arrête à la limite **ou** à la valeur extrême, selon ce qui vient en premier. Garde les valeurs exactes dans la calculatrice et arrondis seulement à la fin.',
        },
      ],
    ),
    exercise(
      'Variable à densité',
      `Soit $X$ une variable de densité $f(x)=k\\,x(2-x)$ si $0\\le x\\le2$, et $f(x)=0$ sinon.`,
      [
        {
          id: 'pr-ex1-4',
          type: 'open',
          prompt: `1. Montre que $k=\\frac34$.
2. Calcule $E(X)$ et $V(X)$.
3. Détermine la fonction de répartition $F$, puis $P(X>1{,}5\\mid X>1)$.`,
          solution: `1. $\\int_0^2(2x-x^2)\\,dx=\\left[x^2-\\frac{x^3}3\\right]_0^2=4-\\frac83=\\frac43$, donc $k=\\frac34$. De plus $f\\ge0$ sur $[0,2]$.

2. $E(X)=\\frac34\\int_0^2(2x^2-x^3)\\,dx=\\frac34\\left(\\frac{16}3-4\\right)=1$.

$E(X^2)=\\frac34\\int_0^2(2x^3-x^4)\\,dx=\\frac34\\left(8-\\frac{32}5\\right)=\\frac65$, donc $V(X)=\\frac65-1=\\frac15$.

3. $F(x)=0$ si $x<0$ ; $F(x)=\\dfrac{3x^2-x^3}4$ si $0\\le x\\le2$ ; $F(x)=1$ si $x>2$.

$$P(X>1{,}5\\mid X>1)=\\frac{P(X>1{,}5)}{P(X>1)}=\\frac{1-F(1{,}5)}{1-F(1)}=\\frac{0{,}15625}{0{,}5}=0{,}3125$$`,
          criteria: [
            { text: '$k$ par la condition d\'intégrale égale à 1', points: 0.75 },
            { text: '$E(X)=1$', points: 0.5 },
            { text: '$V(X)=\\frac15$', points: 0.75 },
            { text: '$F$ donnée sur les trois morceaux', points: 0.75 },
            { text: 'Probabilité conditionnelle 0,31', points: 0.75 },
          ],
          explain: 'Vérifie $F(0)=0$ et $F(2)=1$ : $(12-8)/4=1$. La densité est symétrique autour de 1, donc $E(X)=1$ se voit sans calcul. $\\{X>1{,}5\\}$ est inclus dans $\\{X>1\\}$ : l\'intersection est $\\{X>1{,}5\\}$.',
        },
        {
          id: 'pr-ex1-5',
          type: 'open',
          prompt: '4. On pose $Y=X^2$. Détermine la densité de $Y$.',
          solution: `On passe par la fonction de répartition. $X$ est dans $[0,2]$, donc $Y$ est dans $[0,4]$. Pour $0\\le y\\le4$ :

$$G(y)=P(X^2\\le y)=P(X\\le\\sqrt y)=F(\\sqrt y)$$

On dérive :

$$g(y)=f(\\sqrt y)\\cdot\\frac1{2\\sqrt y}=\\frac34\\sqrt y\\,(2-\\sqrt y)\\cdot\\frac1{2\\sqrt y}=\\frac38\\,(2-\\sqrt y)$$

et $g(y)=0$ en dehors de $[0,4]$.`,
          criteria: [
            { text: 'Ensemble de valeurs $[0,4]$', points: 0.25 },
            { text: '$G(y)=F(\\sqrt y)$, en justifiant que $X\\ge0$', points: 0.5 },
            { text: 'Dérivation et résultat $\\frac38(2-\\sqrt y)$', points: 0.75 },
          ],
          explain: 'La méthode marche pour toute fonction : écrire $P(g(X)\\le y)$, isoler $X$, remplacer par $F$, dériver. Contrôle : $\\int_0^4\\frac38(2-\\sqrt y)\\,dy=\\frac38\\left(8-\\frac{16}3\\right)=1$.',
        },
      ],
    ),
    exercise(
      'Loi de Poisson',
      `Un serveur reçoit des requêtes. Le nombre de requêtes reçues en une minute suit une loi de Poisson de paramètre 2. Un second serveur, indépendant du premier, en reçoit selon une loi de Poisson de paramètre 3.

${TABLE1}`,
      [
        {
          id: 'pr-ex1-6',
          type: 'open',
          prompt: `1. Pour le premier serveur, calcule la probabilité de ne recevoir aucune requête en une minute, puis d'en recevoir au plus 2.
2. Quelle est la loi du nombre total $S$ de requêtes reçues par les deux serveurs en une minute ? Calcule $P(S=4)$.`,
          solution: `1. $P(X=0)=e^{-2}=0{,}14$.

$P(X\\le2)=e^{-2}\\left(1+2+\\frac{2^2}{2!}\\right)=5e^{-2}=0{,}68$.

2. Somme de deux Poisson **indépendantes** : $S\\sim P(2+3)=P(5)$.

$P(S=4)=e^{-5}\\dfrac{5^4}{4!}=0{,}18$.`,
          criteria: [
            { text: '$P(X=0)=0{,}14$', points: 0.5 },
            { text: '$P(X\\le2)=0{,}68$', points: 0.75 },
            { text: '$S\\sim P(5)$ avec l\'indépendance', points: 0.75 },
            { text: '$P(S=4)=0{,}18$', points: 0.5 },
          ],
          explain: '« Au plus 2 » comprend 0, 1 et 2. Sans l\'indépendance, on ne peut pas additionner les paramètres.',
        },
        {
          id: 'pr-ex1-7',
          type: 'open',
          prompt: `3. Soit $N$ le nombre total de requêtes reçues en **4 minutes**. Donne sa loi, son espérance et son écart-type.
4. Par quelle loi peut-on l'approcher ? Calcule alors $P(15\\le N\\le24)$.`,
          solution: `3. Les minutes sont indépendantes : $N\\sim P(4\\times5)=P(20)$. $E(N)=20$ et $\\sigma=\\sqrt{20}=4{,}47$.

4. $\\lambda=20\\ge16$, donc $N\\approx N(20,20)$. Avec la correction de continuité :

$$P(15\\le N\\le24)\\approx P(14{,}5\\le N_c\\le24{,}5)=\\Phi\\!\\left(\\frac{4{,}5}{4{,}47}\\right)-\\Phi\\!\\left(\\frac{-5{,}5}{4{,}47}\\right)$$

$$=\\Phi(1{,}01)-\\left(1-\\Phi(1{,}23)\\right)=0{,}8438+0{,}8907-1=0{,}73$$`,
          criteria: [
            { text: '$N\\sim P(20)$, espérance et écart-type', points: 0.75 },
            { text: 'Approximation $N(20,20)$ avec la condition $\\lambda\\ge16$', points: 0.5 },
            { text: 'Correction de continuité : 14,5 et 24,5', points: 0.75 },
            { text: 'Centrage-réduction et résultat 0,73', points: 0.75 },
          ],
          explain: 'On passe du discret au continu : on élargit l\'intervalle de 0,5 de chaque côté pour ne pas perdre les bornes. $\\Phi(-z)=1-\\Phi(z)$. La valeur exacte est 0,74 : l\'approximation est bonne.',
        },
        {
          id: 'pr-ex1-8',
          type: 'open',
          prompt: `5. Les serveurs peuvent traiter $k$ requêtes en 4 minutes. Avec l'approximation précédente, trouve le plus petit entier $k$ tel que la probabilité de saturation $P(N>k)$ soit inférieure à 5 %.`,
          solution: `On veut $P(N\\le k)\\ge0{,}95$, soit avec la correction de continuité :

$$\\Phi\\!\\left(\\frac{k+0{,}5-20}{4{,}47}\\right)\\ge0{,}95=\\Phi(1{,}645)$$

Donc $k\\ge19{,}5+1{,}645\\times4{,}47=26{,}86$. Le plus petit entier est $k=27$.`,
          criteria: [
            { text: 'Traduction en $P(N\\le k)\\ge0{,}95$', points: 0.5 },
            { text: 'Lecture inverse de la table : 1,645', points: 0.5 },
            { text: 'Calcul et arrondi **vers le haut** : 27', points: 0.75 },
          ],
          explain: 'Un seuil minimal s\'arrondit toujours vers le haut : avec 26, la probabilité dépasserait 5 %. Dans ce type de question, on lit la table à l\'envers : de la probabilité vers $z$.',
        },
      ],
    ),
  ],
}

const sujet2: Paper = {
  id: 'pr-s2',
  title: 'Sujet 2',
  summary: 'Statistique en classes et régression, densité, probabilités conditionnelles et loi binomiale.',
  minutes: 90,
  exercises: [
    exercise(
      'Statistique descriptive',
      `On mesure la durée $X$ (en heures) de 80 réparations. Deux effectifs, $u$ et $v$, sont illisibles.

| Classe | $[0,2[$ | $[2,4[$ | $[4,6[$ | $[6,10[$ | $[10,16[$ |
| --- | --- | --- | --- | --- | --- |
| Effectif | 9 | 24 | $u$ | $v$ | 5 |

La durée moyenne est 4,9 heures. Calculatrice autorisée, résultats arrondis à $10^{-2}$.`,
      [
        {
          id: 'pr-ex2-1',
          type: 'open',
          prompt: `1. Montre que $u=30$ et $v=12$.
2. Détermine la classe modale.`,
          solution: `1. Total : $9+24+u+v+5=80$, donc $u+v=42$.

Moyenne : $9\\cdot1+24\\cdot3+5u+8v+5\\cdot13=80\\times4{,}9=392$, donc $5u+8v=246$.

En remplaçant $u=42-v$ : $210+3v=246$, d'où $v=12$ et $u=30$.

2. Les largeurs diffèrent, on compare les densités : 4,5 ; 12 ; **15** ; 3 ; 0,83. Classe modale : $[4,6[$.`,
          criteria: [
            { text: 'Équation des effectifs', points: 0.25 },
            { text: 'Équation de la moyenne avec les centres', points: 0.5 },
            { text: 'Résolution', points: 0.25 },
            { text: 'Classe modale trouvée avec les densités', points: 0.5 },
          ],
          explain: 'Ici l\'effectif le plus grand et la densité la plus grande tombent sur la même classe. Ce n\'est pas toujours vrai : justifie toujours par la densité.',
        },
        {
          id: 'pr-ex2-2',
          type: 'open',
          prompt: `3. Calcule la médiane et les quartiles.
4. Calcule la variance, l'écart-type et le coefficient de variation.
5. La plus longue réparation a duré 16 heures. Est-elle atypique au sens de la boîte à moustaches ?`,
          solution: `3. Effectifs cumulés : 9, 33, 63, 75, 80.

$$Q_1=2+2\\cdot\\frac{20-9}{24}=2{,}92\\qquad Me=4+2\\cdot\\frac{40-33}{30}=4{,}47\\qquad Q_3=4+2\\cdot\\frac{60-33}{30}=5{,}8$$

4. $\\sum n_ix_i^2=2588$, donc $V=\\dfrac{2588}{80}-4{,}9^2=8{,}34$, $\\sigma=2{,}89$ et $CV=0{,}59$.

5. $EIQ=2{,}88$ et $Q_3+1{,}5\\,EIQ=10{,}13$. Comme $16>10{,}13$, oui, elle est atypique.`,
          criteria: [
            { text: 'Médiane 4,47', points: 0.75 },
            { text: 'Quartiles 2,92 et 5,8', points: 1 },
            { text: 'Variance 8,34, écart-type 2,89, CV 0,59', points: 1 },
            { text: 'Limite 10,13 et conclusion', points: 0.75 },
          ],
          explain: 'La médiane et $Q_3$ tombent dans la même classe : c\'est possible quand elle est très chargée. La formule de Koenig est $V=\\overline{x^2}-\\bar x^2$.',
        },
      ],
    ),
    exercise(
      'Régression linéaire',
      `Pour 6 étudiants, $x$ est le nombre d'heures de révision par semaine et $y$ la note obtenue.

| $x$ | 1 | 3 | 4 | 6 | 8 | 8 |
| --- | --- | --- | --- | --- | --- | --- |
| $y$ | 6 | 8 | 10 | 11 | 14 | 17 |`,
      [
        {
          id: 'pr-ex2-3',
          type: 'open',
          prompt: `1. Calcule $\\bar x$, $\\bar y$, $V(X)$, $V(Y)$ et la covariance.
2. Calcule le coefficient de corrélation et interprète-le.
3. Donne la droite de régression de $y$ en $x$ et estime la note pour 7 heures.`,
          solution: `1. $\\bar x=\\frac{30}6=5$, $\\bar y=\\frac{66}6=11$.

$V(X)=\\frac{190}6-25=6{,}67$ ; $V(Y)=\\frac{806}6-121=13{,}33$ ; $\\operatorname{cov}(X,Y)=\\frac{384}6-5\\times11=9$.

2. $r=\\dfrac9{\\sqrt{6{,}67\\times13{,}33}}=0{,}95$. Proche de 1 : forte liaison linéaire croissante.

3. $a=\\dfrac{\\operatorname{cov}}{V(X)}=\\dfrac9{6{,}67}=1{,}35$ et $b=\\bar y-a\\bar x=11-6{,}75=4{,}25$.

Droite : $y=1{,}35x+4{,}25$. Pour $x=7$ : $y=13{,}7$.`,
          criteria: [
            { text: 'Moyennes et variances', points: 1 },
            { text: 'Covariance 9', points: 0.75 },
            { text: '$r=0{,}95$ et interprétation', points: 0.75 },
            { text: 'Droite $y=1{,}35x+4{,}25$', points: 1 },
            { text: 'Estimation 13,7', points: 0.5 },
          ],
          explain: 'On divise par $V(X)$, la variance de la variable **explicative**. La droite passe toujours par $(\\bar x,\\bar y)$ : $1{,}35\\times5+4{,}25=11$. Une forte corrélation ne prouve pas une cause.',
        },
      ],
    ),
    exercise(
      'Variable à densité',
      `Soit $X$ une variable de densité $f(x)=\\dfrac k{x^2}$ si $1\\le x\\le3$, et $f(x)=0$ sinon.`,
      [
        {
          id: 'pr-ex2-4',
          type: 'open',
          prompt: `1. Détermine $k$.
2. Calcule $E(X)$ et $V(X)$.
3. Détermine $F$, puis la médiane de $X$.`,
          solution: `1. $\\int_1^3\\frac{dx}{x^2}=\\left[-\\frac1x\\right]_1^3=\\frac23$, donc $k=\\frac32$.

2. $E(X)=\\frac32\\int_1^3\\frac{dx}x=\\frac32\\ln3=1{,}65$.

$E(X^2)=\\frac32\\int_1^3dx=3$, donc $V(X)=3-\\left(\\frac32\\ln3\\right)^2=0{,}28$.

3. Pour $1\\le x\\le3$ : $F(x)=\\frac32\\left(1-\\frac1x\\right)$. $F(x)=0$ avant 1 et $F(x)=1$ après 3.

Médiane : $\\frac32\\left(1-\\frac1m\\right)=\\frac12$ donne $\\frac1m=\\frac23$, soit $m=1{,}5$.`,
          criteria: [
            { text: '$k=\\frac32$', points: 0.75 },
            { text: '$E(X)=\\frac32\\ln3$', points: 0.75 },
            { text: '$V(X)=0{,}28$', points: 0.75 },
            { text: '$F$ sur les trois morceaux', points: 0.5 },
            { text: 'Médiane 1,5', points: 0.75 },
          ],
          explain: 'La médiane est la solution de $F(m)=\\frac12$. Elle est plus petite que la moyenne : la densité décroît, la loi est étalée à droite.',
        },
        {
          id: 'pr-ex2-5',
          type: 'open',
          prompt: '4. On pose $Y=\\dfrac1X$. Montre que $Y$ suit une loi uniforme et précise l\'intervalle.',
          solution: `$X$ est dans $[1,3]$, donc $Y$ est dans $\\left[\\frac13,1\\right]$. Pour $y$ dans cet intervalle :

$$G(y)=P\\!\\left(\\frac1X\\le y\\right)=P\\!\\left(X\\ge\\frac1y\\right)=1-F\\!\\left(\\frac1y\\right)=1-\\frac32(1-y)=\\frac32y-\\frac12$$

En dérivant : $g(y)=\\frac32$, constante. Donc $Y\\sim U\\left[\\frac13,1\\right]$, et on vérifie que $\\dfrac1{1-\\frac13}=\\dfrac32$.`,
          criteria: [
            { text: 'Intervalle $[\\frac13,1]$', points: 0.25 },
            { text: 'Inégalité **inversée** : $P(X\\ge\\frac1y)$', points: 0.5 },
            { text: 'Densité constante $\\frac32$ et conclusion', points: 0.75 },
          ],
          explain: 'La fonction $x\\mapsto\\frac1x$ est décroissante : l\'inégalité change de sens. Oublier ce point donne une densité négative, ce qui doit t\'alerter.',
        },
      ],
    ),
    exercise(
      'Probabilités conditionnelles et loi binomiale',
      `Une usine a deux lignes. La ligne A fournit 60 % des pièces, dont 3 % sont défectueuses. La ligne B fournit le reste, dont 8 % sont défectueuses.

${TABLE2}`,
      [
        {
          id: 'pr-ex2-6',
          type: 'open',
          prompt: `1. On prend une pièce au hasard. Calcule la probabilité qu'elle soit défectueuse.
2. Elle est défectueuse. Calcule la probabilité qu'elle vienne de la ligne B.`,
          solution: `1. Probabilités totales : $P(D)=0{,}6\\times0{,}03+0{,}4\\times0{,}08=0{,}018+0{,}032=0{,}05$.

2. Bayes : $P(B\\mid D)=\\dfrac{0{,}4\\times0{,}08}{0{,}05}=0{,}64$.`,
          criteria: [
            { text: 'Formule des probabilités totales et 0,05', points: 1 },
            { text: 'Formule de Bayes et 0,64', points: 1 },
          ],
          explain: 'La ligne B ne fait que 40 % des pièces mais 64 % des défauts. Un arbre pondéré évite de confondre $P(D\\mid B)$ et $P(B\\mid D)$.',
        },
        {
          id: 'pr-ex2-7',
          type: 'open',
          prompt: `3. On prélève 10 pièces, avec un tirage assimilé à un tirage avec remise. Soit $X$ le nombre de pièces défectueuses. Donne la loi de $X$, son espérance, et $P(X\\ge2)$.
4. On prélève maintenant 400 pièces. Avec une approximation justifiée, calcule la probabilité d'avoir au plus 25 pièces défectueuses.`,
          solution: `3. 10 épreuves indépendantes de probabilité 0,05 : $X\\sim B(10\\,;0{,}05)$, $E(X)=0{,}5$.

$P(X\\ge2)=1-P(X=0)-P(X=1)=1-0{,}95^{10}-10\\times0{,}05\\times0{,}95^9=1-0{,}599-0{,}315=0{,}09$.

4. $n=400\\ge30$, $np=20\\ge5$, $npq=19\\ge5$ : $X\\approx N(20,19)$, avec $\\sigma=4{,}36$.

$$P(X\\le25)\\approx\\Phi\\!\\left(\\frac{25{,}5-20}{4{,}36}\\right)=\\Phi(1{,}26)=0{,}90$$`,
          criteria: [
            { text: 'Loi binomiale justifiée et espérance', points: 1 },
            { text: '$P(X\\ge2)=0{,}09$ par le complémentaire', points: 1 },
            { text: 'Conditions de l\'approximation vérifiées', points: 0.75 },
            { text: 'Correction de continuité et 0,90', points: 1.25 },
          ],
          explain: 'La variance de la loi approchée est $npq=19$, pas $np$. Pour « au plus 25 » on prend 25,5 ; pour « au moins 25 » ce serait 24,5.',
        },
      ],
    ),
  ],
}

export const papers: Paper[] = [sujet1, sujet2]
