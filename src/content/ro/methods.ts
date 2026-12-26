import type { Method } from '../../types'

/*
 * Original exercises, one per question type of the real papers.
 * No branch and bound, Dijkstra or Bellman (out of scope).
 * Every result is recomputed by scripts/verify_methods.py.
 */
const t = String.raw

const RESEAU = t`Réseau d'entrée $e$ et de sortie $s$ :

| Arc | $(e,a)$ | $(e,b)$ | $(a,b)$ | $(a,s)$ | $(b,s)$ |
|---|---|---|---|---|---|
| Capacité | 4 | 3 | 2 | 3 | 4 |`

export const methodsIntro = t`En RO, le correcteur suit ta **méthode** : un calcul faux avec une démarche claire garde des points.

1. **Annonce** la méthode : « Appliquons le simplexe à deux phases ».
2. **Forme standard** écrite en entier, avec le rôle de chaque variable ajoutée.
3. **À chaque tableau** : variable entrante (pourquoi), rapports, variable sortante (pourquoi), pivot entouré.
4. **Critère d'arrêt** cité : « tous les coûts réduits sont $\le0$, la solution est optimale ».
5. **Conclusion** : toutes les variables **et** la valeur de l'objectif.

**Convention des tableaux ci-dessous** : la dernière ligne contient les coûts réduits $\Delta_j=c_j-z_j$. Pour un **max**, on s'arrête quand ils sont tous $\le0$ ; pour un **min**, quand ils sont tous $\ge0$. Dans certains corrigés, la case en bas à droite contient $-z$ : lis bien le signe.

**Contrôles rapides**
- Remplace la solution dans les contraintes et dans l'objectif.
- Primal et dual ont la **même valeur** à l'optimum.
- PNL : le minimum avec contrainte est $\ge$ au minimum libre.
- Flots : ce qui entre dans un sommet en sort ; flot maximal = coupe minimale.`

export const methods: Method[] = [
  {
    id: 'ro-m-formulation',
    title: 'Formuler un programme linéaire et le résoudre graphiquement',
    spot: t`Un texte avec des ressources limitées et un profit ou un coût : « formuler le problème », « résoudre graphiquement » (deux variables).`,
    formulas: t`- « Au plus », « dispose de » : $\le$. « Au moins », « exige » : $\ge$.
- L'optimum, s'il existe, est atteint en un **sommet** du domaine admissible.`,
    steps: t`1. Variables de décision, avec leur **unité**.
2. Fonction objectif : max ou min.
3. Une contrainte par ressource, puis $x\ge0$.
4. Graphique : trace chaque droite avec deux points, hachure le côté interdit.
5. Liste les sommets, calcule $z$ en chacun, conclus.`,
    statement: t`Un atelier fabrique des lampes (profit 4 DH) et des cadres (profit 5 DH). Une lampe demande 2 h de machine et 1 h de finition ; un cadre demande 1 h de machine et 2 h de finition. On dispose de 10 h de machine et de 11 h de finition. Formuler le problème et le résoudre graphiquement.`,
    answer: t`**Variables :** soient $x_1$ le nombre de lampes et $x_2$ le nombre de cadres fabriqués.

**Objectif :** maximiser le profit $z=4x_1+5x_2$.

**Programme linéaire :**

$$(P)\quad\begin{cases}\max\ z=4x_1+5x_2\\2x_1+x_2\le10&\text{(machine)}\\x_1+2x_2\le11&\text{(finition)}\\x_1,x_2\ge0\end{cases}$$

**Résolution graphique.** On trace $2x_1+x_2=10$, qui passe par $(5,0)$ et $(0,10)$, et $x_1+2x_2=11$, qui passe par $(11,0)$ et $\left(0,\frac{11}2\right)$. Leur intersection est solution de $x_2=10-2x_1$ et $x_1+2(10-2x_1)=11$, soit $x_1=3$, $x_2=4$.

Le domaine admissible est un polygone borné. L'optimum est donc atteint en un sommet :

| Sommet | $(0,0)$ | $(5,0)$ | $(3,4)$ | $(0,\frac{11}2)$ |
|---|---|---|---|---|
| $z$ | 0 | 20 | **32** | 27,5 |

**Conclusion :** le profit maximal est de 32 DH, avec 3 lampes et 4 cadres.`,
    traps: t`- Oublier $x_1,x_2\ge0$ ou l'unité des variables.
- Lire l'intersection sur le dessin sans la **calculer**.
- Si deux sommets donnent la même valeur : tout le segment est optimal.`,
  },
  {
    id: 'ro-m-simplexe',
    title: 'Méthode du simplexe',
    spot: t`« Calculer une solution optimale par la méthode du simplexe », avec toutes les contraintes en $\le$ et $b\ge0$.`,
    formulas: t`Pour un **max** :

- **Entrante** : plus grand $\Delta_j>0$.
- **Sortante** : plus petit rapport $\dfrac{b_i}{a_{ie}}$ avec $a_{ie}>0$.
- **Arrêt** : tous les $\Delta_j\le0$.`,
    steps: t`1. Forme standard : une variable d'**écart** par contrainte $\le$.
2. Premier tableau : base = variables d'écart, $z=0$.
3. Entrante, rapports, sortante, pivot.
4. Nouvelle ligne du pivot = ancienne ÷ pivot. Autre ligne = ancienne − (coefficient de la colonne pivot) × nouvelle ligne du pivot.
5. Recommence jusqu'au critère d'arrêt, puis lis la solution : variables hors base = 0.`,
    statement: t`Résoudre par le simplexe : $\max\ z=4x_1+5x_2$ s.c. $2x_1+x_2\le10$, $x_1+2x_2\le11$, $x_1,x_2\ge0$.`,
    answer: t`**Forme standard.** On introduit deux variables d'écart $s_1,s_2\ge0$ : $2x_1+x_2+s_1=10$ et $x_1+2x_2+s_2=11$.

**Tableau 1**, base $(s_1,s_2)$ :

| Base | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $b$ |
|---|---|---|---|---|---|
| $s_1$ | 2 | 1 | 1 | 0 | 10 |
| $s_2$ | 1 | **2** | 0 | 1 | 11 |
| $\Delta_j$ | 4 | 5 | 0 | 0 | $z=0$ |

Le plus grand coût réduit positif est 5 : $x_2$ **entre**. Rapports : $\frac{10}1=10$ et $\frac{11}2=5{,}5$. Le minimum est $5{,}5$ : $s_2$ **sort**. Pivot : 2.

**Tableau 2** :

| Base | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $b$ |
|---|---|---|---|---|---|
| $s_1$ | **3/2** | 0 | 1 | −1/2 | 9/2 |
| $x_2$ | 1/2 | 1 | 0 | 1/2 | 11/2 |
| $\Delta_j$ | 3/2 | 0 | 0 | −5/2 | $z=55/2$ |

$\Delta_1=\frac32>0$ : $x_1$ **entre**. Rapports : $\frac{9/2}{3/2}=3$ et $\frac{11/2}{1/2}=11$ : $s_1$ **sort**. Pivot : $\frac32$.

**Tableau 3** :

| Base | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $b$ |
|---|---|---|---|---|---|
| $x_1$ | 1 | 0 | 2/3 | −1/3 | 3 |
| $x_2$ | 0 | 1 | −1/3 | 2/3 | 4 |
| $\Delta_j$ | 0 | 0 | −1 | −2 | $z=32$ |

Tous les coûts réduits sont $\le0$ : la solution est optimale.

**Conclusion :** $x_1^*=3$, $x_2^*=4$, $s_1^*=s_2^*=0$ et $z^*=32$.`,
    traps: t`- Prendre un rapport avec un coefficient **négatif ou nul** : interdit.
- Oublier de transformer la ligne $\Delta_j$ au pivot.
- Aucun coefficient $>0$ dans la colonne entrante : le problème est **non borné**, écris-le.
- Un $\Delta_j=0$ hors base à l'optimum : **optima multiples**.`,
  },
  {
    id: 'ro-m-deux-phases',
    title: 'Simplexe à deux phases',
    spot: t`Au moins une contrainte $\ge$ ou $=$ : pas de base évidente. « En utilisant la méthode du simplexe à 2 phases ».`,
    formulas: t`| Contrainte | On ajoute |
|---|---|
| $\le$ | $+s$ (écart) |
| $\ge$ | $-e$ (excès) $+a$ (artificielle) |
| $=$ | $+a$ (artificielle) |

- **Phase 1** : $\min w=\sum a_i$. Si $w^*>0$ : pas de solution admissible.
- **Phase 2** : on supprime les artificielles, on reprend le vrai objectif et on **recalcule** les $\Delta_j$.`,
    steps: t`1. Forme standard avec $b\ge0$.
2. Phase 1 : $\Delta_j=c_j-\sum(\text{lignes des artificielles})$. Pour un min, entre le $\Delta_j$ le plus **négatif**.
3. Fin de phase 1 : écris « $w^*=0$, on a une base admissible ».
4. Phase 2 : $\Delta_j=c_j-\sum_{i}c_{B_i}a_{ij}$ avec le vrai objectif.
5. Termine le simplexe et conclus.`,
    statement: t`Résoudre : $\min\ z=2x_1+3x_2$ s.c. $x_1+x_2\ge4$, $x_1+3x_2\ge6$, $x_1,x_2\ge0$.`,
    answer: t`**Forme standard.** On introduit deux variables d'excès $e_1,e_2\ge0$ et, comme il n'y a pas de base évidente, deux variables artificielles $a_1,a_2\ge0$ :

$$x_1+x_2-e_1+a_1=4\qquad x_1+3x_2-e_2+a_2=6$$

**Phase 1 :** $\min w=a_1+a_2$, base $(a_1,a_2)$.

| Base | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $a_1$ | $a_2$ | $b$ |
|---|---|---|---|---|---|---|---|
| $a_1$ | 1 | 1 | −1 | 0 | 1 | 0 | 4 |
| $a_2$ | 1 | **3** | 0 | −1 | 0 | 1 | 6 |
| $\Delta_j$ | −2 | −4 | 1 | 1 | 0 | 0 | $w=10$ |

$x_2$ entre ($-4$ est le plus négatif). Rapports : $4$ et $2$ : $a_2$ sort, on supprime sa colonne.

| Base | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $a_1$ | $b$ |
|---|---|---|---|---|---|---|
| $a_1$ | **2/3** | 0 | −1 | 1/3 | 1 | 2 |
| $x_2$ | 1/3 | 1 | 0 | −1/3 | 0 | 2 |
| $\Delta_j$ | −2/3 | 0 | 1 | −1/3 | 0 | $w=2$ |

$x_1$ entre. Rapports : $3$ et $6$ : $a_1$ sort. On obtient $w^*=0$ : la phase 1 est terminée, $(x_1,x_2)$ est une base admissible.

**Phase 2 :** on reprend $z=2x_1+3x_2$ et on recalcule les coûts réduits.

| Base | $x_1$ | $x_2$ | $e_1$ | $e_2$ | $b$ |
|---|---|---|---|---|---|
| $x_1$ | 1 | 0 | −3/2 | 1/2 | 3 |
| $x_2$ | 0 | 1 | 1/2 | −1/2 | 1 |
| $\Delta_j$ | 0 | 0 | 3/2 | 1/2 | $z=9$ |

Par exemple, $\Delta_{e_1}=0-\left(2\cdot\left(-\frac32\right)+3\cdot\frac12\right)=\frac32$.

C'est une minimisation et tous les $\Delta_j$ sont $\ge0$ : la solution est optimale.

**Conclusion :** $x_1^*=3$, $x_2^*=1$ et $z^*=9$.`,
    traps: t`- Garder la ligne $\Delta_j$ de la phase 1 en phase 2 : il faut la recalculer.
- Mélanger les règles du max et du min pour l'entrante et l'arrêt.
- Mettre une artificielle sur une contrainte $\le$ : inutile.
- Ne pas écrire la conclusion de la phase 1 ($w^*=0$ ou $w^*>0$).`,
  },
  {
    id: 'ro-m-dual',
    title: 'Écrire le dual',
    spot: t`« Écrire le programme dual de $(P)$ ».`,
    formulas: t`Règles pour un primal en **max** (dual en min) :

| Primal (max) | Dual (min) |
|---|---|
| contrainte $i$ en $\le$ | $y_i\ge0$ |
| contrainte $i$ en $\ge$ | $y_i\le0$ |
| contrainte $i$ en $=$ | $y_i$ libre |
| $x_j\ge0$ | contrainte $j$ en $\ge$ |
| $x_j$ libre | contrainte $j$ en $=$ |

Pour un primal en **min**, lis le tableau de droite à gauche.`,
    steps: t`1. Une variable duale $y_i$ par contrainte : note-la à côté.
2. Objectif du dual : les seconds membres $b_i$.
3. Une contrainte par variable $x_j$ : lis la **colonne** de $x_j$. Second membre : $c_j$.
4. Sens des contraintes et signes des $y_i$ avec le tableau.`,
    statement: t`Écrire le dual de : $\max\ z=3x_1+2x_2-x_3$ s.c. $x_1+x_2+x_3\le10$, $2x_1-x_2\ge3$, $x_1+3x_3=6$, $x_1,x_2,x_3\ge0$.`,
    answer: t`Le primal est une maximisation avec 3 contraintes et 3 variables. Le dual est donc une minimisation avec 3 variables $y_1,y_2,y_3$ (une par contrainte) et 3 contraintes (une par variable).

- La 1ʳᵉ contrainte est en $\le$ : $y_1\ge0$.
- La 2ᵉ est en $\ge$ : $y_2\le0$.
- La 3ᵉ est une égalité : $y_3$ est de signe quelconque.
- Les $x_j$ sont $\ge0$ : les contraintes duales sont en $\ge$.

$$(D)\quad\begin{cases}\min\ 10y_1+3y_2+6y_3\\y_1+2y_2+y_3\ge3\\y_1-y_2\ge2\\y_1+3y_3\ge-1\\y_1\ge0,\ y_2\le0,\ y_3\in\mathbb R\end{cases}$$`,
    traps: t`- Lire les lignes au lieu des **colonnes** (la matrice est transposée).
- Oublier un coefficient nul : $x_2$ n'est pas dans la 3ᵉ contrainte, donc pas de $y_3$ dans la 2ᵉ contrainte duale.
- Oublier les signes des $y_i$ : ils sont notés.`,
  },
  {
    id: 'ro-m-exclusion',
    title: t`Résoudre le dual sans simplexe (relations d'exclusion)`,
    spot: t`« Calculer une solution optimale du dual **sans utiliser le simplexe** », « en utilisant les relations d'exclusion », « vérifier si $X=(\dots)$ est optimale ».`,
    formulas: t`$x$ et $y$ admissibles sont optimales si et seulement si :

- $x_j>0$ $\Rightarrow$ la contrainte duale $j$ est une **égalité** ;
- contrainte primale $i$ **non saturée** $\Rightarrow$ $y_i=0$.

Valeurs optimales égales : $z^*=w^*$ (dualité forte).`,
    steps: t`1. Écris le dual.
2. Remplace $x$ dans **chaque** contrainte primale : saturée ou non ? (Vérifie en même temps l'admissibilité.)
3. Non saturée : $y_i=0$.
4. $x_j>0$ : contrainte duale $j$ en égalité.
5. Résous le système.
6. Vérifie les **autres** contraintes duales, les signes, et l'égalité des valeurs.`,
    statement: t`Soit $(P)$ : $\max\ z=3x_1+x_2+4x_3$ s.c. $x_1+x_2+x_3\le10$, $2x_1+x_2+2x_3\le24$, $x_1+2x_3\le14$, $x\ge0$. Sans utiliser le simplexe, vérifier que $X=(6,0,4)$ est optimale et donner la solution du dual.`,
    answer: t`**Dual :**

$$(D)\quad\begin{cases}\min\ 10y_1+24y_2+14y_3\\y_1+2y_2+y_3\ge3\\y_1+y_2\ge1\\y_1+2y_2+2y_3\ge4\\y_1,y_2,y_3\ge0\end{cases}$$

**Admissibilité de $X$ :**

- $6+0+4=10$ : contrainte 1 saturée ;
- $12+0+8=20<24$ : contrainte 2 non saturée ;
- $6+8=14$ : contrainte 3 saturée.

$X\ge0$ vérifie toutes les contraintes, donc $X$ est admissible pour $(P)$.

**Relations d'exclusion.** Cherchons $Y=(y_1,y_2,y_3)$ associée :

- la contrainte 2 n'est pas saturée, donc $y_2=0$ ;
- $x_1=6\ne0$, donc $y_1+2y_2+y_3=3$ ;
- $x_3=4\ne0$, donc $y_1+2y_2+2y_3=4$.

On obtient $y_1+y_3=3$ et $y_1+2y_3=4$, d'où $y_3=1$ et $y_1=2$ : $Y=(2,0,1)$.

**Vérification.** $Y\ge0$, et la contrainte duale restante est vérifiée : $y_1+y_2=2\ge1$. Donc $Y$ est admissible pour $(D)$. De plus $z(X)=18+0+16=34$ et $w(Y)=20+0+14=34$.

**Conclusion :** $X$ et $Y$ sont admissibles et donnent la même valeur, donc $X^*=(6,0,4)$ est optimale pour $(P)$ et $Y^*=(2,0,1)$ est optimale pour $(D)$, de valeur commune 34.`,
    traps: t`- Oublier de vérifier la contrainte duale liée à $x_2=0$ : si elle est fausse, $X$ n'est **pas** optimale.
- Écrire $y_i=0$ quand la contrainte est saturée : c'est l'inverse.
- $x_j=0$ ne dit **rien** sur la contrainte duale $j$.`,
  },
  {
    id: 'ro-m-gomory',
    title: 'Coupes de Gomory',
    spot: t`« $x_1,x_2$ entiers », « résoudre par la méthode de coupes de Gomory », souvent avec le tableau final du simplexe donné.`,
    formulas: t`- Partie fractionnaire : $\langle a\rangle=a-\lfloor a\rfloor\in[0,1[$, par ex. $\langle-\frac13\rangle=\frac23$.
- Coupe sur la ligne $r$ : $\displaystyle-\sum_j\langle a_{rj}\rangle x_j+t=-\langle b_r\rangle$, $t\ge0$, somme sur les variables **hors base**.
- **Simplexe dual** : sortante = $b_i$ le plus négatif ; entrante = plus petit $\left|\dfrac{\Delta_j}{a_{rj}}\right|$ parmi les $a_{rj}<0$.`,
    steps: t`1. Lis la solution du tableau final : entière ? Alors c'est fini.
2. Ligne $r$ : plus grande partie fractionnaire de $b_r$.
3. Parties fractionnaires de la ligne, puis la coupe.
4. Ajoute la ligne **et** la colonne $t$ au tableau.
5. Simplexe dual jusqu'à $b\ge0$.
6. Solution entière ? Sinon nouvelle coupe.`,
    statement: t`Résoudre $\max\ z=2x_1+3x_2$ s.c. $x_1+2x_2\le7$, $2x_1+x_2\le9$, $x_1,x_2\in\mathbb N$, sachant que le simplexe appliqué au programme relaxé se termine par :

| Base | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $b$ |
|---|---|---|---|---|---|
| $x_1$ | 1 | 0 | −1/3 | 2/3 | 11/3 |
| $x_2$ | 0 | 1 | 2/3 | −1/3 | 5/3 |
| $\Delta_j$ | 0 | 0 | −4/3 | −1/3 | $z=37/3$ |`,
    answer: t`La solution du programme relaxé est $x_1=\frac{11}3$, $x_2=\frac53$, avec $z=\frac{37}3$. Elle n'est pas entière : on ajoute une coupe de Gomory.

**Choix de la ligne.** $\langle\frac{11}3\rangle=\frac23$ et $\langle\frac53\rangle=\frac23$ : égalité, on choisit la ligne de $x_1$ :

$$x_1-\frac13s_1+\frac23s_2=\frac{11}3$$

**Coupe.** $\langle-\frac13\rangle=\frac23$ et $\langle\frac23\rangle=\frac23$, donc :

$$\frac23s_1+\frac23s_2\ge\frac23\quad\Longleftrightarrow\quad-\frac23s_1-\frac23s_2+t=-\frac23,\quad t\ge0$$

**Simplexe dual.** On ajoute cette ligne au tableau :

| Base | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $t$ | $b$ |
|---|---|---|---|---|---|---|
| $x_1$ | 1 | 0 | −1/3 | 2/3 | 0 | 11/3 |
| $x_2$ | 0 | 1 | 2/3 | −1/3 | 0 | 5/3 |
| $t$ | 0 | 0 | −2/3 | **−2/3** | 1 | −2/3 |
| $\Delta_j$ | 0 | 0 | −4/3 | −1/3 | 0 | $z=37/3$ |

$t$ **sort** (second membre négatif). Rapports : $\frac{4/3}{2/3}=2$ pour $s_1$ et $\frac{1/3}{2/3}=\frac12$ pour $s_2$ : $s_2$ **entre**.

| Base | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $t$ | $b$ |
|---|---|---|---|---|---|---|
| $x_1$ | 1 | 0 | −1 | 0 | 1 | 3 |
| $x_2$ | 0 | 1 | 1 | 0 | −1/2 | 2 |
| $s_2$ | 0 | 0 | 1 | 1 | −3/2 | 1 |
| $\Delta_j$ | 0 | 0 | −1 | 0 | −1/2 | $z=12$ |

Tous les seconds membres sont $\ge0$ et tous les $\Delta_j$ sont $\le0$ : la solution est optimale, et $x_1,x_2$ sont entiers.

**Conclusion :** la solution optimale du programme en nombres entiers est $x_1^*=3$, $x_2^*=2$, avec $z^*=12$.`,
    traps: t`- $\langle-\frac13\rangle=\frac13$ : **faux**, c'est $\frac23$ car $-\frac13=-1+\frac23$.
- Arrondir la solution relaxée au lieu de faire la coupe.
- Oublier les signes « moins » en ajoutant la ligne au tableau.
- Contrôle : $z$ entier $\le z$ relaxé ($12\le12{,}33$). En remplaçant $s_1$ et $s_2$, la coupe s'écrit $x_1+x_2\le5$.`,
  },
  {
    id: 'ro-m-pnl-libre',
    title: 'PNL sans contrainte : points critiques et nature',
    spot: t`« Étudier les extrema de $f$ », « $f$ est-elle convexe ? », sans contrainte.`,
    formulas: t`Pour $f$ de deux variables, de hessienne $H$, avec $\Delta_1=f''_{xx}$ et $\Delta_2=\det H$ :

| Au point critique | Nature |
|---|---|
| $\Delta_2>0$, $\Delta_1>0$ | minimum local |
| $\Delta_2>0$, $\Delta_1<0$ | maximum local |
| $\Delta_2<0$ | point selle |
| $\Delta_2=0$ | on ne peut pas conclure |

Si $H$ est définie positive **partout** : $f$ est strictement convexe, le point critique est l'unique minimum **global**.`,
    steps: t`1. Gradient, puis $\nabla f=0$ : trouve **tous** les points critiques.
2. Hessienne en fonction de $x,y$.
3. En chaque point : $\Delta_1$, $\Delta_2$, nature, valeur de $f$.
4. Global ou local ? Convexité, ou limite de $f$ dans une direction.`,
    statement: t`Étudier les extrema de $f(x,y)=x^3+y^3-6xy$ sur $\mathbb R^2$.`,
    answer: t`$f$ est polynomiale, donc de classe $C^2$ sur $\mathbb R^2$.

**Points critiques** (condition nécessaire du premier ordre) :

$$\nabla f(x,y)=\begin{pmatrix}3x^2-6y\\3y^2-6x\end{pmatrix}=\begin{pmatrix}0\\0\end{pmatrix}\iff\begin{cases}y=\frac{x^2}2\\x=\frac{y^2}2\end{cases}$$

En remplaçant, $x=\dfrac{x^4}8$, soit $x(x^3-8)=0$, donc $x=0$ ou $x=2$. Les points critiques sont $(0,0)$ et $(2,2)$.

**Hessienne :**

$$H(x,y)=\begin{pmatrix}6x&-6\\-6&6y\end{pmatrix}$$

- En $(0,0)$ : $\Delta_2=0\cdot0-36=-36<0$. C'est un **point selle**.
- En $(2,2)$ : $\Delta_1=12>0$ et $\Delta_2=144-36=108>0$. La hessienne est définie positive : c'est un **minimum local** strict, de valeur $f(2,2)=8+8-24=-8$.

**Global ?** $f(x,0)=x^3\to-\infty$ quand $x\to-\infty$, donc $f$ n'est pas minorée.

**Conclusion :** $f$ admet un unique minimum local en $(2,2)$, de valeur $-8$, qui n'est pas global.`,
    traps: t`- Dire « $\nabla f=0$ donc minimum » : la condition est seulement **nécessaire**.
- Simplifier par $x$ et perdre la solution $x=0$.
- Oublier la question « local ou global ».`,
  },
  {
    id: 'ro-m-kkt',
    title: 'PNL avec contraintes : Lagrange et KKT',
    spot: t`« Résoudre le programme non linéaire » avec une contrainte d'égalité et/ou des inégalités.`,
    formulas: t`Forme : $\min f$ s.c. $h_i=0$, $g_j\le0$. Fonction de Lagrange : $L=f+\sum\lambda_ih_i+\sum\mu_jg_j$. Conditions :

- $\nabla_xL=0$ ;
- $h_i=0$ et $g_j\le0$ ;
- $\mu_jg_j=0$ (exclusion) et $\mu_j\ge0$ ; $\lambda_i$ de signe **quelconque**.

$f$ convexe et contraintes affines : ces conditions sont **suffisantes**, le minimum est global.`,
    steps: t`1. Mets sous la forme $\min$, $h=0$, $g\le0$ (un max devient $\min(-f)$).
2. Convexité de $f$ par la hessienne : annonce que KKT est suffisant.
3. Écris $L$, puis **toutes** les conditions.
4. Deux cas par inégalité : $\mu=0$ ou $g=0$.
5. Rejette un cas avec une raison : contrainte violée ou $\mu<0$.
6. Conclus avec le point et la valeur.`,
    statement: t`Résoudre $\min f(x,y)=x^2+2y^2$ s.c. $x+y=6$ et $x\le3$.`,
    answer: t`Le problème s'écrit : $\min f(x,y)$ s.c. $h(x,y)=x+y-6=0$ et $g(x,y)=x-3\le0$.

**Convexité.** $H=\begin{pmatrix}2&0\\0&4\end{pmatrix}$, avec $\Delta_1=2>0$ et $\Delta_2=8>0$ : $f$ est strictement convexe. Les contraintes sont affines, donc les conditions de KKT sont **nécessaires et suffisantes**.

**Fonction de Lagrange :** $L(x,y,\lambda,\mu)=x^2+2y^2+\lambda(x+y-6)+\mu(x-3)$.

**Conditions de KKT :**

$$\begin{cases}2x+\lambda+\mu=0\\4y+\lambda=0\\x+y-6=0\\\mu(x-3)=0\\x-3\le0,\quad\mu\ge0\end{cases}$$

La relation $\mu(x-3)=0$ donne deux cas.

- **Cas 1 : $\mu=0$.** Alors $\lambda=-2x=-4y$, donc $x=2y$. Avec $x+y=6$ : $y=2$ et $x=4$. Or $4>3$ : la contrainte $x\le3$ est violée, ce cas est rejeté.
- **Cas 2 : $x=3$.** Alors $y=3$, $\lambda=-4y=-12$ et $\mu=-2x-\lambda=-6+12=6\ge0$. Toutes les conditions sont vérifiées.

**Conclusion :** par convexité, le minimum global est atteint en $(x^*,y^*)=(3,3)$, avec $f^*=9+18=27$.`,
    traps: t`- Oublier $\mu\ge0$, ou l'imposer aussi à $\lambda$.
- Contrainte $\ge$ : $x\ge1$ s'écrit $1-x\le0$ avant d'écrire $L$.
- Rejeter un cas sans donner la raison.
- Ne pas parler de convexité : sans elle, tu n'as qu'un **candidat**.`,
  },
  {
    id: 'ro-m-ford',
    title: 'Flot maximal (Ford-Fulkerson) et coupe minimale',
    spot: t`« Vérifier si le flot indiqué est maximal », « déterminer un flot maximal », « donner une coupe de capacité minimale ».`,
    formulas: t`- Marquage **avant** $i\to j$ si $f<b$ (reste $b-f$) ; **arrière** si l'arc $(j,i)$ a $f>0$ (on peut retirer $f$).
- $\delta$ = minimum de ces quantités sur la chaîne.
- Flot maximal $\iff$ $s$ ne peut plus être marqué. Alors $v(f)=c(W)$ avec $W$ = sommets marqués.`,
    steps: t`1. Vérifie le flot de départ : capacités et conservation. Donne sa valeur.
2. Marque à partir de $e$. Si $s$ est marqué : chaîne, $\delta$, nouveau flot.
3. Recommence. Sur un arc arrière, on **retire** $\delta$.
4. Quand $s$ n'est plus marqué : donne $W$ et sa capacité.
5. Conclus par le théorème flot max = coupe min.`,
    statement: t`${RESEAU}

On part du flot $ea=2$, $ab=2$, $bs=2$, $eb=0$, $as=0$. Est-il maximal ? Sinon, déterminer un flot maximal et une coupe minimale.`,
    answer: t`**Flot initial.** Chaque flux est compris entre 0 et la capacité. Conservation : en $a$, $2=2+0$ ; en $b$, $0+2=2$. Le flot est réalisable, de valeur $v=2$.

**Itération 1.** On marque $e$, puis $a$ (arc $(e,a)$ non saturé), puis $s$ (arc $(a,s)$ non saturé). La sortie est marquée : le flot n'est **pas maximal**. Chaîne $e\to a\to s$, $\delta=\min(4-2,\ 3-0)=2$. Nouveau flot : $ea=4$, $as=2$, $v=4$.

**Itération 2.** Chaîne $e\to b\to s$, $\delta=\min(3-0,\ 4-2)=2$. Nouveau flot : $eb=2$, $bs=4$, $v=6$.

**Itération 3.** $(e,a)$ et $(b,s)$ sont saturés. On marque $b$ depuis $e$, puis $a$ depuis $b$ par **marquage arrière** (l'arc $(a,b)$ porte un flux 2), puis $s$ depuis $a$. Chaîne $e\to b\leftarrow a\to s$, $\delta=\min(3-2,\ 2,\ 3-2)=1$. Nouveau flot : $eb=3$, $ab=1$, $as=3$, $v=7$.

**Itération 4.** $(e,a)$ et $(e,b)$ sont saturés : à partir de $e$, on ne peut marquer aucun sommet. La sortie $s$ n'est pas marquée, donc le flot est **maximal** :

| Arc | $(e,a)$ | $(e,b)$ | $(a,b)$ | $(a,s)$ | $(b,s)$ |
|---|---|---|---|---|---|
| Flux | 4 | 3 | 1 | 3 | 4 |

**Coupe minimale.** $W=\{e\}$, de capacité $c(W)=4+3=7=v(f)$, ce qui confirme le théorème de Ford-Fulkerson.

**Conclusion :** le flot maximal vaut 7 et une coupe minimale est $(\{e\},\{a,b,s\})$.`,
    traps: t`- Oublier les arcs **arrière** : on s'arrête trop tôt, ici à 6.
- Compter dans la capacité de la coupe un arc qui **entre** dans $W$.
- Dire « maximal » sans montrer que $s$ ne peut pas être marqué.`,
  },
  {
    id: 'ro-m-klein',
    title: 'Flot de coût minimal (algorithme de Klein)',
    spot: t`« Appliquer l'algorithme de Klein pour trouver un flot de valeur $v_0$ et de coût minimum ».`,
    formulas: t`- Coût d'un flot : $\sum c(u)f(u)$.
- **Graphe d'écart** : si $f<b$, arc $(i,j)$ de capacité $b-f$ et de coût $+c$ ; si $f>0$, arc **inverse** $(j,i)$ de capacité $f$ et de coût $-c$.
- Circuit de coût $\gamma<0$ : on y fait passer $\delta$, le coût varie de $\delta\gamma$.
- Pas de circuit de coût négatif $\iff$ coût minimal.`,
    steps: t`1. Vérifie la valeur du flot de départ et calcule son coût. Si la valeur n'est pas $v_0$, ajuste d'abord avec Ford-Fulkerson.
2. Construis le graphe d'écart.
3. Cherche un circuit de coût négatif : compare deux chemins entre les mêmes sommets, le plus cher se prend à l'envers.
4. $\delta$ = plus petite capacité du circuit. Modifie le flot.
5. **Refais** le graphe d'écart. Recommence jusqu'à ne plus avoir de circuit négatif.`,
    statement: t`${RESEAU}

Les coûts unitaires sont : $(e,a)$ : 1, $(e,b)$ : 3, $(a,b)$ : 1, $(a,s)$ : 4, $(b,s)$ : 1. À partir du flot $ea=2$, $eb=3$, $ab=0$, $as=2$, $bs=3$, trouver un flot de valeur 5 et de coût minimal.`,
    answer: t`**Flot initial.** Sa valeur est $2+3=5$, c'est la valeur demandée. Son coût est :

$$2\cdot1+3\cdot3+0\cdot1+2\cdot4+3\cdot1=22$$

**Itération 1.** Dans le graphe d'écart, on considère le circuit $a\to b\to s\to a$ :

| Arc | Type | Capacité | Coût |
|---|---|---|---|
| $a\to b$ | direct | 2 − 0 = 2 | +1 |
| $b\to s$ | direct | 4 − 3 = 1 | +1 |
| $s\to a$ | inverse de $(a,s)$ | 2 | −4 |

Son coût est $1+1-4=-2<0$ et $\delta=\min(2,1,2)=1$. Nouveau flot : $ab=1$, $bs=4$, $as=1$. Nouveau coût : $22-1\times2=20$.

**Itération 2.** Dans le nouveau graphe d'écart, on considère le circuit $e\to a\to b\to e$ :

| Arc | Type | Capacité | Coût |
|---|---|---|---|
| $e\to a$ | direct | 4 − 2 = 2 | +1 |
| $a\to b$ | direct | 2 − 1 = 1 | +1 |
| $b\to e$ | inverse de $(e,b)$ | 3 | −3 |

Son coût est $1+1-3=-1<0$ et $\delta=\min(2,1,3)=1$. Nouveau flot : $ea=3$, $ab=2$, $eb=2$. Nouveau coût : $20-1=19$.

**Itération 3.** Les arcs $(a,b)$ et $(b,s)$ sont saturés. Dans le graphe d'écart, il reste les arcs directs $e\to a$ (1), $e\to b$ (3), $a\to s$ (4) et les arcs inverses $a\to e$ (−1), $b\to e$ (−3), $b\to a$ (−1), $s\to a$ (−4), $s\to b$ (−1). Les circuits de plus de deux arcs sont $e\to b\to a\to e$, de coût $3-1-1=1$, et $a\to s\to b\to a$, de coût $4-1-1=2$, ainsi que $e\to a\to s\to b\to e$, de coût $1+4-1-3=1$. Les allers-retours sur un même arc ont un coût nul. Il n'y a donc **aucun circuit de coût négatif** : le flot est de coût minimal.

**Conclusion :** le flot de valeur 5 et de coût minimal est $ea=3$, $eb=2$, $ab=2$, $as=1$, $bs=4$, de coût **19**.`,
    traps: t`- Oublier le signe **moins** sur le coût des arcs inverses.
- Prendre comme capacité d'un arc inverse la capacité $b$ : c'est le **flux** $f$.
- Garder l'ancien graphe d'écart après une modification.
- Contrôle : recalcule le coût final arc par arc, et vérifie que la valeur est toujours $v_0$.`,
  },
]
