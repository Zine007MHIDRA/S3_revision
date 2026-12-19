import type { Paper } from '../../types'
import { exercise } from '../../engine/paper'
import s1Flot from './img/ex/s1-flot.svg'
import s2Flot from './img/ex/s2-flot.svg'

/*
 * Original papers with the structure of the real one: two-phase simplex and dual,
 * Gomory cut from a final table, constrained non-linear program, flows.
 * No branch and bound and no shortest path (out of scope).
 * Every result is recomputed by scripts/verify_exams.py; the networks are drawn by
 * scripts/draw_figures.py.
 */

const sujet1: Paper = {
  id: 'ro-s1',
  title: 'Sujet 1',
  summary: 'Simplexe à deux phases et dual, coupe de Gomory, KKT, flot maximal puis de coût minimal.',
  minutes: 90,
  exercises: [
    exercise(
      'Programmation linéaire',
      `On considère le programme $(P)$ :

$$\\max\\ z=2x_1+3x_2\\quad\\text{s.c.}\\quad x_1+x_2\\ge2,\\quad x_1+2x_2\\le10,\\quad 3x_1+x_2\\le15,\\quad x_1,x_2\\ge0$$`,
      [
        {
          id: 'ro-ex1-1',
          type: 'open',
          prompt: '1. Résous $(P)$ par la méthode du simplexe **à deux phases**.',
          solution: `**Forme standard** : $x_1+x_2-e_1+a_1=2$ ; $x_1+2x_2+s_2=10$ ; $3x_1+x_2+s_3=15$.

**Phase 1** : $\\min w=a_1$, base de départ $(a_1,s_2,s_3)$. $x_1$ entre (égalité avec $x_2$, on prend la première), rapports $2,10,5$ : $a_1$ sort. Après ce pivot $w=0$, on supprime $a_1$.

**Phase 2**, coûts réduits $c_j-z_j$ recalculés avec $z=2x_1+3x_2$ :

| Base | $x_1$ | $x_2$ | $e_1$ | $s_2$ | $s_3$ | $b$ |
| --- | --- | --- | --- | --- | --- | --- |
| $x_1$ | 1 | 1 | −1 | 0 | 0 | 2 |
| $s_2$ | 0 | 1 | 1 | 1 | 0 | 8 |
| $s_3$ | 0 | −2 | **3** | 0 | 1 | 9 |
| $c-z$ | 0 | 1 | 2 | 0 | 0 | $z=4$ |

$e_1$ entre, rapports $8$ et $3$ : $s_3$ sort.

| Base | $x_1$ | $x_2$ | $e_1$ | $s_2$ | $s_3$ | $b$ |
| --- | --- | --- | --- | --- | --- | --- |
| $x_1$ | 1 | 1/3 | 0 | 0 | 1/3 | 5 |
| $s_2$ | 0 | **5/3** | 0 | 1 | −1/3 | 5 |
| $e_1$ | 0 | −2/3 | 1 | 0 | 1/3 | 3 |
| $c-z$ | 0 | 7/3 | 0 | 0 | −2/3 | $z=10$ |

$x_2$ entre, rapports $15$ et $3$ : $s_2$ sort.

| Base | $x_1$ | $x_2$ | $e_1$ | $s_2$ | $s_3$ | $b$ |
| --- | --- | --- | --- | --- | --- | --- |
| $x_1$ | 1 | 0 | 0 | −1/5 | 2/5 | 4 |
| $x_2$ | 0 | 1 | 0 | 3/5 | −1/5 | 3 |
| $e_1$ | 0 | 0 | 1 | 2/5 | 1/5 | 5 |
| $c-z$ | 0 | 0 | 0 | −7/5 | −1/5 | $z=17$ |

Tous les coûts réduits sont $\\le0$ : $x^*=(4,3)$ et $z^*=17$.`,
          criteria: [
            { text: 'Forme standard : excès, artificielle et deux écarts', points: 1 },
            { text: 'Phase 1 posée avec $w=a_1$ et terminée à $w=0$', points: 1 },
            { text: 'Coûts réduits recalculés au début de la phase 2', points: 0.5 },
            { text: 'Pivots de la phase 2 corrects', points: 1 },
            { text: 'Conclusion : $x^*=(4,3)$, $z^*=17$', points: 0.5 },
          ],
          explain: `- Une contrainte $\\ge$ demande **deux** variables : l'excès avec un signe moins et l'artificielle.
- L'oubli le plus fréquent : garder la ligne des coûts de la phase 1 pour la phase 2.
- Si tu as fait entrer $x_2$ d'abord, les tableaux diffèrent mais la solution est la même. Contrôle : $4+6=10$, $12+3=15$, $8+9=17$.`,
        },
        {
          id: 'ro-ex1-2',
          type: 'open',
          prompt: `2. Écris le dual $(D)$ de $(P)$.
3. Déduis sa solution optimale **sans refaire de simplexe**.`,
          solution: `2. La première contrainte est en $\\ge$ dans un max, donc $y_1\\le0$ :

$$\\min\\ 2y_1+10y_2+15y_3\\quad\\text{s.c.}\\quad y_1+y_2+3y_3\\ge2,\\quad y_1+2y_2+y_3\\ge3,\\quad y_1\\le0,\\ y_2,y_3\\ge0$$

3. Écarts complémentaires avec $x^*=(4,3)$ :

- $x_1+x_2=7>2$ : contrainte non saturée, donc $y_1=0$.
- $x_1>0$ et $x_2>0$ : les deux contraintes duales sont des égalités.

$y_2+3y_3=2$ et $2y_2+y_3=3$ donnent $y^*=\\left(0,\\frac75,\\frac15\\right)$. Valeur : $14+3=17=z^*$.`,
          criteria: [
            { text: 'Objectif et contraintes du dual', points: 0.5 },
            { text: 'Signes des variables duales, dont $y_1\\le0$', points: 0.5 },
            { text: 'Écarts complémentaires bien appliqués', points: 0.5 },
            { text: '$y^*=(0,\\frac75,\\frac15)$ et valeur 17', points: 0.5 },
          ],
          explain: 'Tu peux aussi lire $y_2$ et $y_3$ dans le dernier tableau : ce sont les opposés des coûts réduits de $s_2$ et $s_3$. L\'égalité des deux valeurs (dualité forte) vérifie tout l\'exercice.',
        },
      ],
    ),
    exercise(
      'Coupe de Gomory',
      `On veut résoudre en **nombres entiers** : $\\max\\ 4x_1+3x_2$ s.c. $3x_1+2x_2\\le17$, $2x_1+4x_2\\le16$, $x_1,x_2\\in\\mathbb N$.

Le simplexe appliqué à la relaxation continue se termine par ce tableau :

| Base | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $b$ |
| --- | --- | --- | --- | --- | --- |
| $x_1$ | 1 | 0 | 1/2 | −1/4 | 9/2 |
| $x_2$ | 0 | 1 | −1/4 | 3/8 | 7/4 |
| $c-z$ | 0 | 0 | −5/4 | −1/8 | $z=93/4$ |`,
      [
        {
          id: 'ro-ex1-3',
          type: 'open',
          prompt: `1. Donne la solution de la relaxation. Pourquoi faut-il continuer ?
2. Écris la coupe de Gomory sur la ligne de plus grande partie fractionnaire.
3. Termine la résolution.`,
          solution: `1. $x=\\left(\\frac92,\\frac74\\right)$, $z=\\frac{93}4$. Elle n'est pas entière.

2. Parties fractionnaires des seconds membres : $\\frac12$ et $\\frac34$. On choisit la ligne de $x_2$. $\\langle-\\frac14\\rangle=\\frac34$ et $\\langle\\frac38\\rangle=\\frac38$, donc :

$$\\frac34s_1+\\frac38s_2\\ge\\frac34\\quad\\Longleftrightarrow\\quad-\\frac34s_1-\\frac38s_2+t=-\\frac34,\\ t\\ge0$$

3. **Simplexe dual** : $t$ sort (second membre négatif). Rapports : $\\frac{5/4}{3/4}=\\frac53$ pour $s_1$, $\\frac{1/8}{3/8}=\\frac13$ pour $s_2$. $s_2$ entre.

| Base | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $t$ | $b$ |
| --- | --- | --- | --- | --- | --- | --- |
| $x_1$ | 1 | 0 | 1 | 0 | −2/3 | 5 |
| $x_2$ | 0 | 1 | −1 | 0 | 1 | 1 |
| $s_2$ | 0 | 0 | 2 | 1 | −8/3 | 2 |
| $c-z$ | 0 | 0 | −1 | 0 | −1/3 | $z=23$ |

Solution entière : $x^*=(5,1)$, $z^*=23$.`,
          criteria: [
            { text: 'Solution de la relaxation et raison de continuer', points: 0.5 },
            { text: 'Bonne ligne choisie', points: 0.5 },
            { text: 'Parties fractionnaires justes, surtout $\\langle-\\frac14\\rangle=\\frac34$', points: 1 },
            { text: 'Simplexe dual : $t$ sort, $s_2$ entre', points: 1 },
            { text: 'Tableau final et conclusion $(5,1)$, $z=23$', points: 1 },
          ],
          explain: 'La partie fractionnaire est toujours dans $[0,1[$ : $-\\frac14=-1+\\frac34$. Contrôles : la coupe élimine bien la solution relaxée ($s_1=s_2=0$ donne $0\\ge\\frac34$, faux) et $23\\le\\frac{93}4$.',
        },
      ],
    ),
    exercise(
      'Programmation non linéaire',
      `On considère $f(x,y)=x^2+y^2-xy-6x$ et le problème $\\min f(x,y)$ sous la contrainte $x+y\\le4$.`,
      [
        {
          id: 'ro-ex1-4',
          type: 'open',
          prompt: `1. Montre que $f$ est strictement convexe.
2. Trouve le minimum de $f$ sans contrainte. Respecte-t-il la contrainte ?
3. Écris les conditions de KKT et résous le problème.`,
          solution: `1. $\\nabla^2f=\\begin{pmatrix}2&-1\\\\-1&2\\end{pmatrix}$, $\\Delta_1=2>0$ et $\\Delta_2=3>0$ : défini positif, donc $f$ est strictement convexe.

2. $\\nabla f=(2x-y-6,\\ 2y-x)=0$ donne $(4,2)$, avec $f=-12$. Mais $4+2=6>4$ : la contrainte est violée.

3. Avec $g=x+y-4$ :

$$2x-y-6+\\mu=0,\\quad 2y-x+\\mu=0,\\quad \\mu\\ge0,\\quad \\mu(x+y-4)=0,\\quad x+y\\le4$$

- $\\mu=0$ : on retrouve $(4,2)$, rejeté.
- $\\mu>0$ : $x+y=4$. En soustrayant les deux premières : $3x-3y=6$, donc $x-y=2$. D'où $(3,1)$ et $\\mu=x-2y=1\\ge0$.

Solution : $(3,1)$ avec $f=-11$. Le problème est convexe : KKT suffit, c'est le minimum **global**.`,
          criteria: [
            { text: 'Hessien et mineurs positifs', points: 0.75 },
            { text: 'Point critique $(4,2)$ et contrainte violée', points: 0.75 },
            { text: 'Conditions de KKT complètes', points: 1 },
            { text: 'Cas $\\mu=0$ étudié puis rejeté', points: 0.5 },
            { text: '$(3,1)$, $\\mu=1$, minimum global par convexité', points: 1 },
          ],
          explain: 'Toujours deux cas par contrainte : inactive ($\\mu=0$) ou active ($g=0$). Vérifie ensuite ce que le cas n\'impose pas : la contrainte dans le premier, $\\mu\\ge0$ dans le second. Logique : $-11$ est plus grand que $-12$, une contrainte ne peut pas améliorer le minimum.',
        },
      ],
    ),
    exercise(
      'Flots',
      'Sur chaque arc sont notés le **flot / la capacité**, puis le **coût unitaire** entre parenthèses.',
      [
        {
          id: 'ro-ex1-5',
          type: 'open',
          prompt: `1. Vérifie que le flot donné est réalisable et donne sa valeur.
2. Applique Ford-Fulkerson à partir de ce flot jusqu'au flot maximal.
3. Donne la coupe minimale et vérifie le théorème.`,
          solution: `1. Chaque flot est inférieur à la capacité et la conservation est vraie : $a$ : 3 = 3 ; $b$ : 3 + 3 = 3 + 3 ; $c$ : 0 + 3 + 3 = 6 ; $d$ : 3 = 3. Valeur : $3+3=6$.

2. **Première chaîne** $e\\to a\\to c\\to s$ : $\\delta=\\min(5,8,2)=2$. Valeur 8, l'arc $(c,s)$ est saturé.

**Deuxième chaîne** $e\\to a\\to c\\leftarrow d\\to s$ : l'arc $(d,c)$ est pris **à l'envers**. $\\delta=\\min(3,6,3,8)=3$. Valeur 11.

Flot obtenu : $ea=8$, $eb=3$, $ab=3$, $ac=5$, $bc=3$, $bd=3$, $dc=0$, $cs=8$, $ds=3$.

Nouveau marquage : $e$ marque $b$, $b$ marque $c$ et $a$. $d$ et $s$ ne sont pas marqués : le flot est maximal.

3. $W=\\{e,a,b,c\\}$. Arcs sortants : $(c,s)$ et $(b,d)$, capacité $8+3=11$ = valeur du flot.`,
          criteria: [
            { text: 'Vérification et valeur 6', points: 0.5 },
            { text: 'Première chaîne avec son $\\delta$', points: 0.5 },
            { text: 'Utilisation d\'un arc **arrière**', points: 0.75 },
            { text: 'Flot maximal 11, justifié par un marquage qui n\'atteint pas $s$', points: 0.5 },
            { text: 'Coupe $\\{e,a,b,c\\}$ de capacité 11', points: 0.75 },
          ],
          explain: 'D\'autres chaînes sont possibles et donnent un autre flot, mais la valeur est toujours 11. Dans la capacité de la coupe, on ne compte que les arcs qui **sortent** de $W$ : l\'arc $(d,c)$ y entre, il ne compte pas.',
        },
        {
          id: 'ro-ex1-6',
          type: 'open',
          prompt: `4. On considère maintenant, sur le même réseau, le flot : $ea=8$, $eb=3$, $ab=3$, $ac=5$, $bc=3$, $bd=3$, $dc=0$, $cs=8$, $ds=3$. Calcule son coût.
5. Avec l'algorithme de **Klein**, trouve le flot de même valeur et de coût minimal.`,
          solution: `4. Coût : $8\\cdot3+3\\cdot5+3\\cdot1+5\\cdot1+3\\cdot5+3\\cdot2+0+8\\cdot3+3\\cdot4=104$.

5. Dans le graphe d'écart, le circuit $a\\to c\\to b\\to a$ utilise :

| Arc | Type | Capacité résiduelle | Coût |
| --- | --- | --- | --- |
| $a\\to c$ | avant | 8 − 5 = 3 | +1 |
| $c\\to b$ | inverse de $(b,c)$ | 3 | −5 |
| $b\\to a$ | inverse de $(a,b)$ | 3 | −1 |

Coût du circuit : $-5<0$. On fait circuler $\\delta=3$ : $ac=8$, $bc=0$, $ab=0$. Nouveau coût : $104-3\\times5=89$.

Il n'y a plus de circuit de coût négatif : ce flot est de coût minimal pour sa valeur.`,
          criteria: [
            { text: 'Coût initial 104', points: 0.5 },
            { text: 'Graphe d\'écart avec arcs inverses de coût opposé', points: 1 },
            { text: 'Circuit $a\\to c\\to b\\to a$ de coût $-5$ et $\\delta=3$', points: 0.75 },
            { text: 'Nouveau flot, coût 89 et conclusion', points: 0.75 },
          ],
          explain: 'Le bon sens confirme : passer directement par $a\\to c$ coûte 1 au lieu de 1 + 5 par $b$. La valeur du flot ne change pas quand on modifie un **circuit** : seul le chemin change.',
        },
      ],
      { src: s1Flot, alt: 'Réseau de six sommets e, a, b, c, d, s avec flot, capacité et coût sur chaque arc' },
    ),
  ],
}

const sujet2: Paper = {
  id: 'ro-s2',
  title: 'Sujet 2',
  summary: 'Contrainte d\'égalité et dual, coupe de Gomory, KKT avec deux contraintes, flots.',
  minutes: 90,
  exercises: [
    exercise(
      'Programmation linéaire',
      `On considère le programme $(P)$ :

$$\\max\\ z=x_1+3x_2\\quad\\text{s.c.}\\quad x_1+x_2=6,\\quad x_1\\le4,\\quad -x_1+x_2\\le4,\\quad x_1,x_2\\ge0$$`,
      [
        {
          id: 'ro-ex2-1',
          type: 'open',
          prompt: '1. Résous $(P)$ par la méthode du simplexe **à deux phases**.',
          solution: `**Forme standard** : $x_1+x_2+a_1=6$ ; $x_1+s_2=4$ ; $-x_1+x_2+s_3=4$. Une égalité n'a besoin que d'une artificielle.

**Phase 1** : $\\min w=a_1$, base $(a_1,s_2,s_3)$, $w=6$. $x_1$ entre, rapports $6$ et $4$ : $s_2$ sort, $w=2$. Puis $x_2$ entre, rapports $2$ et $8$ : $a_1$ sort, $w=0$.

**Phase 2** sans $a_1$ :

| Base | $x_1$ | $x_2$ | $s_2$ | $s_3$ | $b$ |
| --- | --- | --- | --- | --- | --- |
| $x_2$ | 0 | 1 | −1 | 0 | 2 |
| $x_1$ | 1 | 0 | 1 | 0 | 4 |
| $s_3$ | 0 | 0 | **2** | 1 | 6 |
| $c-z$ | 0 | 0 | 2 | 0 | $z=10$ |

$s_2$ entre, rapports $4$ ($x_1$) et $3$ ($s_3$) : $s_3$ sort.

| Base | $x_1$ | $x_2$ | $s_2$ | $s_3$ | $b$ |
| --- | --- | --- | --- | --- | --- |
| $x_2$ | 0 | 1 | 0 | 1/2 | 5 |
| $x_1$ | 1 | 0 | 0 | −1/2 | 1 |
| $s_2$ | 0 | 0 | 1 | 1/2 | 3 |
| $c-z$ | 0 | 0 | 0 | −1 | $z=16$ |

Optimum : $x^*=(1,5)$, $z^*=16$.`,
          criteria: [
            { text: 'Forme standard avec une seule artificielle', points: 1 },
            { text: 'Phase 1 correcte, deux pivots, fin à $w=0$', points: 1.25 },
            { text: 'Coûts réduits recalculés pour la phase 2', points: 0.5 },
            { text: 'Pivot de la phase 2', points: 0.75 },
            { text: 'Conclusion : $x^*=(1,5)$, $z^*=16$', points: 0.5 },
          ],
          explain: 'Contrôle par substitution : $x_2=6-x_1$ donne $z=18-2x_1$, donc on veut $x_1$ le plus petit possible. La troisième contrainte impose $6-2x_1\\le4$, soit $x_1\\ge1$. On retrouve $(1,5)$.',
        },
        {
          id: 'ro-ex2-2',
          type: 'open',
          prompt: `2. Écris le dual $(D)$ de $(P)$.
3. Déduis sa solution optimale **sans refaire de simplexe**.`,
          solution: `2. Une contrainte d'égalité donne une variable duale de **signe libre** :

$$\\min\\ 6y_1+4y_2+4y_3\\quad\\text{s.c.}\\quad y_1+y_2-y_3\\ge1,\\quad y_1+y_3\\ge3,\\quad y_1\\text{ libre},\\ y_2,y_3\\ge0$$

3. $x_1=1<4$ : la deuxième contrainte n'est pas saturée, donc $y_2=0$. $x_1,x_2>0$ : les deux contraintes duales sont des égalités.

$y_1-y_3=1$ et $y_1+y_3=3$ donnent $y^*=(2,0,1)$. Valeur : $12+4=16=z^*$.`,
          criteria: [
            { text: 'Objectif et contraintes du dual', points: 0.5 },
            { text: '$y_1$ libre, $y_2,y_3\\ge0$', points: 0.5 },
            { text: 'Écarts complémentaires', points: 0.5 },
            { text: '$y^*=(2,0,1)$ et valeur 16', points: 0.5 },
          ],
          explain: 'La matrice du dual est la **transposée** : lis les colonnes de $(P)$. La colonne de $x_1$ est $(1,1,-1)$, d\'où $y_1+y_2-y_3$.',
        },
      ],
    ),
    exercise(
      'Coupe de Gomory',
      `On veut résoudre en **nombres entiers** : $\\max\\ 5x_1+4x_2$ s.c. $x_1+2x_2\\le14$, $3x_1+2x_2\\le15$, $x_1,x_2\\in\\mathbb N$.

Le simplexe appliqué à la relaxation continue se termine par ce tableau :

| Base | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $b$ |
| --- | --- | --- | --- | --- | --- |
| $x_2$ | 0 | 1 | 3/4 | −1/4 | 27/4 |
| $x_1$ | 1 | 0 | −1/2 | 1/2 | 1/2 |
| $c-z$ | 0 | 0 | −1/2 | −3/2 | $z=59/2$ |`,
      [
        {
          id: 'ro-ex2-3',
          type: 'open',
          prompt: `1. Écris la coupe de Gomory sur la ligne de plus grande partie fractionnaire.
2. Exprime cette coupe avec $x_1$ et $x_2$.
3. Termine la résolution par le simplexe dual.`,
          solution: `1. $\\langle\\frac{27}4\\rangle=\\frac34$ et $\\langle\\frac12\\rangle=\\frac12$ : on choisit la ligne de $x_2$. $\\langle\\frac34\\rangle=\\frac34$ et $\\langle-\\frac14\\rangle=\\frac34$ :

$$\\frac34s_1+\\frac34s_2\\ge\\frac34\\quad\\text{soit}\\quad s_1+s_2\\ge1$$

2. $s_1=14-x_1-2x_2$ et $s_2=15-3x_1-2x_2$, donc $29-4x_1-4x_2\\ge1$, c'est-à-dire $x_1+x_2\\le7$.

3. On ajoute $-\\frac34s_1-\\frac34s_2+t=-\\frac34$. $t$ sort. Rapports : $\\frac{1/2}{3/4}=\\frac23$ pour $s_1$, $\\frac{3/2}{3/4}=2$ pour $s_2$. $s_1$ entre.

| Base | $x_1$ | $x_2$ | $s_1$ | $s_2$ | $t$ | $b$ |
| --- | --- | --- | --- | --- | --- | --- |
| $x_2$ | 0 | 1 | 0 | −1 | 1 | 6 |
| $x_1$ | 1 | 0 | 0 | 1 | −2/3 | 1 |
| $s_1$ | 0 | 0 | 1 | 1 | −4/3 | 1 |
| $c-z$ | 0 | 0 | 0 | −1 | −2/3 | $z=29$ |

Solution entière : $x^*=(1,6)$, $z^*=29$.`,
          criteria: [
            { text: 'Bonne ligne et parties fractionnaires justes', points: 1 },
            { text: 'Coupe écrite', points: 0.5 },
            { text: 'Coupe en $x$ : $x_1+x_2\\le7$', points: 0.75 },
            { text: 'Simplexe dual : $t$ sort, $s_1$ entre', points: 0.75 },
            { text: 'Tableau final et conclusion $(1,6)$, $z=29$', points: 1 },
          ],
          explain: 'La forme en $x$ montre ce que fait la coupe : la solution relaxée a $x_1+x_2=\\frac12+\\frac{27}4=7{,}25$, elle est donc éliminée. Aucun point entier admissible ne l\'est.',
        },
      ],
    ),
    exercise(
      'Programmation non linéaire',
      `On considère $f(x,y)=x^2+2y^2-8x-12y$ et le problème $\\min f(x,y)$ sous les contraintes $x+y\\le6$ et $x\\le2$.`,
      [
        {
          id: 'ro-ex2-4',
          type: 'open',
          prompt: `1. Étudie la convexité de $f$ et trouve son minimum sans contrainte.
2. Écris les conditions de KKT.
3. Résous le problème en étudiant les cas.`,
          solution: `1. $\\nabla^2f=\\begin{pmatrix}2&0\\\\0&4\\end{pmatrix}$ est défini positif : $f$ est strictement convexe. $\\nabla f=(2x-8,\\ 4y-12)=0$ donne $(4,3)$, $f=-34$. Ce point viole les deux contraintes.

2. Avec $\\mu_1$ pour $x+y\\le6$ et $\\mu_2$ pour $x\\le2$ :

$$2x-8+\\mu_1+\\mu_2=0,\\quad 4y-12+\\mu_1=0,\\quad \\mu_1(x+y-6)=0,\\quad \\mu_2(x-2)=0,\\quad \\mu_1,\\mu_2\\ge0$$

3. Selon les contraintes actives :

- $\\mu_1=\\mu_2=0$ : $(4,3)$, rejeté.
- $\\mu_2=0$, $x+y=6$ : $x=4-\\frac{\\mu_1}2$, $y=3-\\frac{\\mu_1}4$, d'où $\\mu_1=\\frac43$ et $x=\\frac{10}3>2$, rejeté.
- $\\mu_1=0$, $x=2$ : $y=3$ et $\\mu_2=4\\ge0$. De plus $2+3=5\\le6$ : **accepté**.

Solution : $(2,3)$ avec $f=-30$. Le problème est convexe : minimum global.`,
          criteria: [
            { text: 'Convexité et point critique $(4,3)$', points: 1 },
            { text: 'KKT avec deux multiplicateurs', points: 1 },
            { text: 'Cas rejetés avec une raison', points: 1 },
            { text: 'Solution $(2,3)$, $\\mu=(0,4)$ et conclusion', points: 1 },
          ],
          explain: 'Deux contraintes donnent quatre cas. Le dernier, les deux actives, donne $(2,4)$ et $\\mu_1=-4<0$ : rejeté. Comme le problème est strictement convexe, tu peux t\'arrêter dès qu\'un cas vérifie tout.',
        },
      ],
    ),
    exercise(
      'Flots',
      'Sur chaque arc sont notés le **flot / la capacité**, puis le **coût unitaire** entre parenthèses.',
      [
        {
          id: 'ro-ex2-5',
          type: 'open',
          prompt: `1. Donne la valeur du flot représenté et vérifie la conservation en $b$ et en $c$.
2. Trouve un flot maximal avec Ford-Fulkerson.
3. Donne une coupe minimale.`,
          solution: `1. Valeur : $0+5=5$. En $b$ : $5+0=2+3$. En $c$ : $0+2+2=4$.

2. **Première chaîne** $e\\to a\\to c\\to s$ : $\\delta=\\min(8,3,1)=1$. Valeur 6, l'arc $(c,s)$ est saturé.

**Deuxième chaîne** $e\\to a\\to c\\leftarrow d\\to s$, avec $(d,c)$ à l'envers : $\\delta=\\min(7,2,2,5)=2$. Valeur 8.

Flot obtenu : $ea=3$, $eb=5$, $ab=0$, $ac=3$, $bc=2$, $bd=3$, $dc=0$, $cs=5$, $ds=3$.

Marquage : $e$ marque $a$, $a$ marque $b$, $b$ marque $c$. $d$ et $s$ ne sont pas marqués : le flot est maximal.

3. $W=\\{e,a,b,c\\}$, arcs sortants $(c,s)$ et $(b,d)$ : $5+3=8$.`,
          criteria: [
            { text: 'Valeur 5 et conservation', points: 0.5 },
            { text: 'Première chaîne avec son $\\delta$', points: 0.5 },
            { text: 'Utilisation d\'un arc **arrière**', points: 0.75 },
            { text: 'Flot maximal 8 justifié par le marquage', points: 0.5 },
            { text: 'Coupe de capacité 8', points: 0.75 },
          ],
          explain: 'Sur un arc arrière, on **retire** du flot : les 2 unités qui allaient de $d$ à $c$ partent maintenant directement vers $s$, et $a$ les remplace en $c$.',
        },
        {
          id: 'ro-ex2-6',
          type: 'open',
          prompt: `4. On considère le flot : $ea=3$, $eb=5$, $ab=0$, $ac=3$, $bc=2$, $bd=3$, $dc=0$, $cs=5$, $ds=3$. Calcule son coût.
5. Avec l'algorithme de **Klein**, trouve le flot de même valeur et de coût minimal.`,
          solution: `4. Coût : $3\\cdot6+5\\cdot6+0+3\\cdot4+2\\cdot1+3\\cdot6+0+5\\cdot2+3\\cdot1=93$.

5. Dans le graphe d'écart, le circuit $a\\to b\\to c\\to a$ utilise :

| Arc | Type | Capacité résiduelle | Coût |
| --- | --- | --- | --- |
| $a\\to b$ | avant | 7 − 0 = 7 | +1 |
| $b\\to c$ | avant | 7 − 2 = 5 | +1 |
| $c\\to a$ | inverse de $(a,c)$ | 3 | −4 |

Coût du circuit : $-2<0$, $\\delta=3$. On obtient $ab=3$, $bc=5$, $ac=0$ et un coût de $93-3\\times2=87$.

Il n'y a plus de circuit de coût négatif : c'est le coût minimal.`,
          criteria: [
            { text: 'Coût initial 93', points: 0.5 },
            { text: 'Graphe d\'écart avec arcs inverses de coût opposé', points: 1 },
            { text: 'Circuit de coût $-2$ et $\\delta=3$', points: 0.75 },
            { text: 'Nouveau flot, coût 87 et conclusion', points: 0.75 },
          ],
          explain: 'Le détour $a\\to b\\to c$ coûte 2, l\'arc direct $a\\to c$ coûte 4 : on y déplace tout ce qu\'on peut. $\\delta$ est limité par le flot présent sur l\'arc qu\'on vide.',
        },
      ],
      { src: s2Flot, alt: 'Réseau de six sommets e, a, b, c, d, s avec flot, capacité et coût sur chaque arc' },
    ),
  ],
}

export const papers: Paper[] = [sujet1, sujet2]
