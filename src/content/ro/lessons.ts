import type { Lesson } from '../../types'

export const lessons: Lesson[] = [
  {
    id: 'ro-formulation',
    title: 'Programmation linéaire : formulation et résolution graphique',
    body: `Un **programme linéaire** (PL) optimise une fonction **linéaire** sous des contraintes **linéaires** (égalités ou inégalités) avec des variables $\\ge 0$.

**Formuler** : (1) choisir les **variables de décision** (ce qu'on décide, avec leur unité), (2) écrire la **fonction objectif** (max profit ou min coût), (3) écrire **une contrainte par ressource limitée** ou exigence, (4) ajouter $x\\ge0$.

Exemple : une usine fait des tables ($x_1$, profit 40) et des chaises ($x_2$, profit 30) ; bois : $4x_1+3x_2\\le240$ ; travail : $2x_1+x_2\\le100$.
$$\\max\\ 40x_1+30x_2\\quad\\text{s.c.}\\quad 4x_1+3x_2\\le240,\\ 2x_1+x_2\\le100,\\ x_1,x_2\\ge0.$$

**Résolution graphique (2 variables)** : tracer chaque droite, hachurer le **polyèdre** admissible, puis déplacer une droite d'isovaleur de l'objectif. **L'optimum est atteint en un sommet** (si le problème est borné). On compare l'objectif aux sommets.

Cas particuliers :
- **Optima multiples** : l'objectif est parallèle à une contrainte active (ici $(40,30)\\parallel(4,3)$) : tout le segment entre deux sommets est optimal (ici $(0,80)$ et $(30,40)$, valeur 2400).
- **Non borné** : on peut améliorer l'objectif indéfiniment (ex. $\\max x_1+x_2$ avec $x_1-x_2\\le1$).
- **Infaisable** : polyèdre vide (ex. $x_1+x_2\\le1$ et $x_1+x_2\\ge3$).`,
  },
  {
    id: 'ro-simplexe',
    title: 'Méthode du simplexe (tableaux)',
    body: `**Forme standard** : contraintes en **égalités** avec des variables $\\ge0$, second membre $b\\ge0$. On ajoute une **variable d'écart** par contrainte $\\le$ (qui forme la base initiale), une variable **d'excès** (surplus) par contrainte $\\ge$.

Pour $\\max\\ 3x_1+2x_2$ s.c. $x_1+x_2\\le4$, $x_1+3x_2\\le6$, $x_1\\le3$ : 3 écarts $s_1,s_2,s_3$ ; base initiale $(s_1,s_2,s_3)$ ; sommet de départ $(0,0)$.

**Une itération** (problème de **maximisation**, ligne des coûts réduits $c_j-z_j$) :
1. **Test d'arrêt** : si tous les coûts réduits sont $\\le0$, la base est **optimale**.
2. **Variable entrante** : celle de plus grand coût réduit $>0$ (ici $x_1$, coût 3).
3. **Variable sortante** : on fait le **test du rapport minimum** $\\dfrac{b_i}{a_{ie}}$ sur les lignes avec $a_{ie}>0$ : ici $\\frac41,\\frac61,\\frac31$ donc minimum 3, la variable de base de la 3ᵉ ligne ($s_3$) sort.
4. **Pivot** : on rend la colonne entrante égale à un vecteur unité (opérations sur les lignes, y compris la ligne des coûts).

Ici 2 itérations mènent à $x=(3,1)$, $z=11$.

**Cas particuliers**
- **Non borné** : une colonne entrante avec **tous** les $a_{ie}\\le0$ (pas de rapport possible).
- **Dégénérescence** : égalité dans le rapport minimum, une variable de base vaut 0 au sommet suivant.
- **Optima multiples** : un coût réduit **nul** pour une variable hors base à l'optimum.
- Une **base** compte autant de variables que de contraintes ($m$). Pour **minimiser** : on maximise $-z$, ou on entre la variable de coût réduit le plus négatif.`,
  },
  {
    id: 'ro-2phases',
    title: 'Simplexe à deux phases',
    body: `Quand il n'y a pas de base évidente (contraintes $=$ ou $\\ge$), on ajoute des **variables artificielles**.

Exemple : $\\min\\ 2x_1+3x_2$ s.c. $x_1+x_2=4$ ; $x_1-x_2\\ge1$ ; $x\\ge0$.

- Contrainte $=$ : une **artificielle** $a_1$.
- Contrainte $\\ge$ : une variable d'**excès** $e_2$ (avec $-e_2$) **et** une artificielle $a_2$.
- Total : 5 variables ($x_1,x_2,e_2,a_1,a_2$), 2 artificielles.

**Phase 1** : on minimise $w=a_1+a_2$ (somme des artificielles) avec le simplexe.
- Si l'optimum de la phase 1 est **$>0$** : le PL est **infaisable**.
- Si $w=0$ : on obtient une base faisable sans artificielle.

**Phase 2** : on supprime les artificielles, on remet la vraie fonction objectif et on continue le simplexe.

Ici l'optimum est $x=(4,0)$ avec $z=8$ (sur $x_1+x_2=4$, $z=8+x_2$ est minimal pour $x_2=0$ ; contrainte 2 : $4\\ge1$ vérifiée).`,
  },
  {
    id: 'ro-dualite',
    title: 'Dualité',
    body: `À chaque PL (le **primal**) on associe un **dual** :

| Primal | Dual |
|---|---|
| $\\max\\ c^Tx$ s.c. $Ax\\le b$, $x\\ge0$ | $\\min\\ b^Ty$ s.c. $A^Ty\\ge c$, $y\\ge0$ |
| une **contrainte** $i$ | une **variable** $y_i$ |
| une **variable** $x_j$ | une **contrainte** $j$ |
| second membre $b$ | coefficients de l'objectif du dual |
| coefficients $c$ | seconds membres du dual |

Le dual d'un $\\min$ est un $\\max$ (et réciproquement). Contrainte $\\ge$ dans un $\\max$ : variable duale $\\le0$ ; contrainte $=$ : variable duale **libre** (signe quelconque).

**Théorèmes**
- **Dualité faible** : pour des solutions admissibles $x$ et $y$, $c^Tx\\le b^Ty$ (cas max/min).
- **Dualité forte** : si le primal a un optimum fini, le dual aussi, **avec la même valeur**.
- **Écarts complémentaires** : $x^*$ et $y^*$ sont optimaux ssi $x_j^*\\,(A^Ty^*-c)_j=0$ et $y_i^*\\,(b-Ax^*)_i=0$ : si une variable est **strictement positive**, la contrainte correspondante de l'autre problème est **saturée** (serrée).

**Résoudre le dual sans simplexe** : si $x^*>0$ (toutes ses composantes) alors **toutes** les contraintes duales sont des égalités : on résout un système linéaire.

Exemple : $\\max\\ 2x_1+3x_2$ s.c. $x_1+2x_2\\le8$, $3x_1+x_2\\le9$ a pour optimum $x^*=(2,3)$, $z=13$. Dual : $\\min\\ 8y_1+9y_2$ s.c. $y_1+3y_2\\ge2$, $2y_1+y_2\\ge3$. Comme $x^*>0$ : $y_1+3y_2=2$ et $2y_1+y_2=3$ donnent $y^*=(\\frac75,\\frac15)$ et $8\\cdot\\frac75+9\\cdot\\frac15=13$ ✔.`,
  },
  {
    id: 'ro-gomory',
    title: 'PL en nombres entiers : coupes de Gomory',
    body: `Un **PLNE** impose $x\\in\\mathbb N^n$. On résout la **relaxation continue** (sans l'intégrité) : si la solution est entière, c'est fini ; sinon on ajoute une **coupe**, une contrainte qui élimine la solution fractionnaire sans exclure de point entier.

*(La méthode de séparation et évaluation, ou branch and bound, n'est pas au programme. On utilise seulement les coupes de Gomory.)*

**Hypothèse** : $A$ et $b$ **entiers** (alors les variables d'écart sont entières aussi).

**Partie fractionnaire** : $\\langle a\\rangle=a-\\lfloor a\\rfloor\\in[0,1[$. Attention aux négatifs : $\\langle-\\frac14\\rangle=\\frac34$, $\\langle-\\frac73\\rangle=\\frac23$.

**Coupe fractionnaire de Gomory** : on choisit la ligne $r$ de la dernière table dont $\\langle b_r\\rangle$ est **maximal** (et $>0$) : $x_r+\\sum_j a_{rj}x_j=b_r$ (somme sur les variables **hors base**). La coupe est
$$\\sum_j\\langle a_{rj}\\rangle\\,x_j\\ \\ge\\ \\langle b_r\\rangle\\quad\\Longleftrightarrow\\quad -\\sum_j\\langle a_{rj}\\rangle x_j+x_{\\text{new}}=-\\langle b_r\\rangle,\\ x_{\\text{new}}\\ge0.$$

Cette ligne est **ajoutée** au tableau. Elle a un second membre **négatif** (primal infaisable) mais les coûts réduits restent **de bon signe** (dual faisable) : on applique le **simplexe dual** :
- **sortante** : la ligne au second membre le plus négatif (ici la coupe) ;
- **entrante** : parmi les $a_{rj}<0$, celle qui minimise $\\left|\\dfrac{c_j}{a_{rj}}\\right|$.

On répète jusqu'à une solution entière.

**Exemple** : $\\max\\ 3x_1+2x_2$ s.c. $2x_1+2x_2\\le9$, $3x_1+x_2\\le10$. Relaxation : $x=(\\frac{11}4,\\frac74)$, $z=\\frac{47}4$. Ligne de $x_1$ : $x_1-\\frac14s_1+\\frac12s_2=\\frac{11}4$ donc coupe $\\frac34s_1+\\frac12s_2\\ge\\frac34$, soit en $x$ : $3x_1+2x_2\\le11$. Un pivot de simplexe dual donne $x=(3,1)$, $z=11$ entier : optimum du PLNE.

**Variables binaires** ($x_j\\in\\{0,1\\}$) : on ajoute $x_j\\le1$ à la relaxation, puis on applique les coupes.`,
  },
  {
    id: 'ro-pnl',
    title: 'Programmation non linéaire',
    body: `**Convexité** : $f$ de classe $C^2$ est **convexe** sur $\\mathbb R^n$ ssi son **hessien** $\\nabla^2f(x)$ est **semi-défini positif** pour tout $x$ ; **strictement convexe** s'il est **défini positif**.
- Défini positif $\\iff$ tous les **mineurs principaux successifs** sont $>0$ (Sylvester). Exemple : $f=x^2+2y^2+2xy$, $\\nabla^2f=\\begin{pmatrix}2&2\\\\2&4\\end{pmatrix}$, $\\Delta_1=2>0$, $\\Delta_2=8-4=4>0$ : strictement convexe.
- Si un mineur est négatif (ex. $x^2+y^2-4xy$ : $\\Delta_2=4-16=-12$), $f$ n'est **pas** convexe.
- Semi-défini positif : tous les mineurs principaux (pas seulement les successifs) sont $\\ge0$.

**Sans contrainte** ($\\min f(x)$)
- **CNPO** (condition nécessaire du 1ᵉʳ ordre) : $\\nabla f(x^*)=0$ (point critique).
- **CNSO** : $\\nabla^2f(x^*)$ semi-défini positif.
- **Condition suffisante** : $\\nabla f(x^*)=0$ et $\\nabla^2f(x^*)$ **défini positif** donnent un minimum local strict. Si $f$ est **convexe**, un point critique est un **minimum global**.
- Hessien **indéfini** (valeurs propres de signes opposés) : **point selle** (col).

Exemple : $f=x^3-3x+y^2$ : $\\nabla f=(3x^2-3,\\,2y)=0$ donne $(1,0)$ et $(-1,0)$. $\\nabla^2f=\\operatorname{diag}(6x,2)$ : en $(1,0)$ valeurs propres $6,2>0$ : minimum **local** ($f=-2$) ; en $(-1,0)$ : $-6,2$ : **selle**. Pas de minimum global ($f\\to-\\infty$ quand $x\\to-\\infty$).

**Avec contraintes d'égalité** $h_i(x)=0$ : lagrangien $L=f+\\sum\\lambda_ih_i$, résoudre $\\nabla L=0$ et $h=0$. Exemple : $\\min x^2+y^2$ s.c. $x+y=2$ : $2x+\\lambda=0$, $2y+\\lambda=0$ donc $x=y=1$, valeur 2.

**Avec contraintes d'inégalité** $g_j(x)\\le0$ (conditions de **KKT**, minimisation) :
$$\\nabla f(x)+\\sum_j\\mu_j\\nabla g_j(x)=0,\\quad \\mu_j\\ge0,\\quad \\mu_jg_j(x)=0\\ (\\text{complémentarité}),\\quad g_j(x)\\le0.$$
Pour chaque contrainte : **inactive** ($\\mu_j=0$) ou **active** ($g_j=0$). Si le problème est **convexe**, KKT est **suffisant**.

Exemple : $\\min (x-3)^2+(y-2)^2$ s.c. $x+y\\le4$. Le minimum libre $(3,2)$ viole la contrainte : elle est active. $(-1,-1)+\\mu(1,1)=0$ donne $\\mu=1\\ge0$, $x+y=4$ avec $(x,y)=(\\frac52,\\frac32)$, valeur $\\frac12$.`,
  },
  {
    id: 'ro-flots',
    title: 'Flots : Ford-Fulkerson et Klein',
    body: `**Réseau de transport** : graphe orienté avec une **entrée** $e$ (source), une **sortie** $s$ (puits), une **capacité** $b(u)\\ge0$ par arc. Un **flot** $f$ vérifie $0\\le f(u)\\le b(u)$ et la **conservation** (Kirchhoff) en tout sommet $j\\ne e,s$ : flux entrant $=$ flux sortant. Sa **valeur** $|f|$ est le flux sortant de $e$. Exemple de conservation : entrées 3 et 2, sorties 4 et $x$ donnent $x=1$.

**Coupe** $(W,\\bar W)$ avec $e\\in W$, $s\\in\\bar W$ : capacité $c(W)=\\sum b(u)$ des arcs allant de $W$ vers $\\bar W$. Pour tout flot, $|f|\\le c(W)$. **Théorème flot max / coupe min** : $\\max|f|=\\min c(W)$.

**Algorithme de Ford-Fulkerson** (partir d'un flot réalisable, éventuellement nul) :
1. **Marquer** $e$. Un sommet marqué $i$ marque $j$ si l'arc $(i,j)$ est **non saturé** ($f<b$, marquage **avant**) ou si l'arc $(j,i)$ a un flux **positif** ($f>0$, marquage **arrière**).
2. Si $s$ est marqué : on a une **chaîne améliorante**. $\\delta$ = minimum de $b-f$ sur les arcs avant et de $f$ sur les arcs arrière. On ajoute $\\delta$ sur les arcs avant, on retire $\\delta$ sur les arcs arrière.
3. Si $s$ n'est **pas** marqué : le flot est **maximal**, et la coupe minimale est (sommets marqués, non marqués).

Exemple : arcs $s\\to a$ (4), $s\\to b$ (3), $a\\to b$ (1), $a\\to t$ (2), $b\\to t$ (5). Flot max $=6$ ; coupe minimale $W=\\{s,a\\}$ : arcs sortants $s\\to b$ (3) + $a\\to b$ (1) + $a\\to t$ (2) $=6$ ✔.

**Flot de coût minimal : algorithme de Klein**. Chaque arc a une capacité $b$ et un **coût unitaire** $c$ ; le coût d'un flot est $\\sum c(u)f(u)$.
1. Obtenir (avec Ford-Fulkerson) un flot réalisable de **valeur donnée** $v_0$.
2. Construire le **graphe d'écart** $Y(f)$ : pour un arc $(i,j)$ avec $f<b$ : arc $(i,j)$ de capacité $b-f$ et coût $+c$ ; avec $f>0$ : arc **inverse** $(j,i)$ de capacité $f$ et coût $-c$.
3. Chercher un **circuit de coût négatif** dans $Y(f)$. S'il n'y en a pas, le flot est de **coût minimal** pour sa valeur. Sinon, faire circuler $\\delta=$ capacité résiduelle minimale du circuit : le coût diminue de $\\delta\\times|\\text{coût du circuit}|$. Recommencer.

Un circuit qui passe par l'arc inverse $(t\\to a)$ de coût $-4$, puis $a\\to b$ (coût 1) et $b\\to t$ (coût 1) a pour coût $-4+1+1=-2<0$ : il améliore le flot.

*(Les algorithmes de chemins optimaux de Dijkstra et Bellman ne sont pas au programme.)*`,
  },
]
