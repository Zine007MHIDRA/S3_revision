export const cheatsheet = `### Formuler et résoudre
- Variables, objectif (max profit / min coût), **une contrainte par ressource** ($\\le$ « au plus », $\\ge$ « au moins »), $x\\ge0$.
- Graphique : optimum en un **sommet**. Optima multiples si l'objectif $\\parallel$ une contrainte active ($40x_1+30x_2$ et $4x_1+3x_2$ : sommets $(0,80)$ et $(30,40)$, valeur 2400). Non borné ; infaisable.

### Simplexe (max)
1. Forme standard : **écart** $+s$ pour $\\le$, **excès** $-e$ pour $\\ge$, $b\\ge0$. Base initiale = les écarts. Base = $m$ variables.
2. **Arrêt** : tous les coûts réduits $c_j-z_j\\le0$. **Entrante** : plus grand coût réduit $>0$. **Sortante** : **rapport minimum** $b_i/a_{ie}$ ($a_{ie}>0$). Pivot.
3. **Non borné** : colonne entrante sans coefficient $>0$. **Dégénérescence** : égalité des rapports. **Optima multiples** : coût réduit **nul** hors base.
- $\\max\\ 3x_1+2x_2$ ; $x_1+x_2\\le4$ ; $x_1+3x_2\\le6$ ; $x_1\\le3$ : $x_1$ entre, $s_3$ sort ; optimum $(3,1)$, $z=11$.

### Deux phases
- Artificielle pour chaque contrainte **$=$ ou $\\ge$** (en plus de l'excès pour $\\ge$). **Phase 1** : $\\min\\sum a_i$ ; optimum $>0$ : **infaisable**. **Phase 2** : vraie fonction objectif.
- $\\min\\ 2x_1+3x_2$ ; $x_1+x_2=4$ ; $x_1-x_2\\ge1$ : 2 artificielles, 5 variables, optimum $(4,0)$, $z=8$.

### Dualité
| Primal $\\max\\ c^Tx$, $Ax\\le b$, $x\\ge0$ | Dual $\\min\\ b^Ty$, $A^Ty\\ge c$, $y\\ge0$ |
|---|---|
| contrainte $i$ | variable $y_i$ |
| variable $x_j$ | contrainte $j$ |
- Égalité du primal : $y$ **libre**. Faible : $c^Tx\\le b^Ty$. **Forte** : mêmes valeurs optimales.
- **Écarts complémentaires** : $x_j^*>0\\Rightarrow$ contrainte duale $j$ **saturée** ; $y_i^*>0\\Rightarrow$ contrainte primale $i$ saturée.
- **Dual sans simplexe** : si $x^*>0$, résoudre les contraintes duales en **égalités**. $\\max\\ 2x_1+3x_2$ ; $x_1+2x_2\\le8$ ; $3x_1+x_2\\le9$ : $x^*=(2,3)$, $z=13$, $y^*=(\\frac75,\\frac15)$.
- $\\min\\ 4x_1+6x_2$ ; $x_1+2x_2\\ge5$ ; $3x_1+x_2\\ge6$ : $z=\\frac{82}5$, $y=(\\frac{14}5,\\frac25)$.

### Gomory (PLNE, seulement les coupes)
- Relaxer, puis sur la ligne dont $\\langle b_r\\rangle$ est **maximal** : $x_r+\\sum a_{rj}x_j=b_r$. **Coupe** : $\\sum\\langle a_{rj}\\rangle x_j\\ge\\langle b_r\\rangle$, ou $-\\sum\\langle a_{rj}\\rangle x_j+x_{new}=-\\langle b_r\\rangle$.
- Partie fractionnaire dans $[0,1[$ : $\\langle-\\frac14\\rangle=\\frac34$, $\\langle-\\frac73\\rangle=\\frac23$. $A$ et $b$ entiers.
- Ligne ajoutée à second membre **négatif** : **simplexe dual** : sortante = rhs le plus négatif ; entrante = $\\min|c_j/a_{rj}|$ sur $a_{rj}<0$.
- $\\max\\ 3x_1+2x_2$ ; $2x_1+2x_2\\le9$ ; $3x_1+x_2\\le10$ : relaxation $(\\frac{11}4,\\frac74)$, $z=\\frac{47}4$ ; coupe $3x_1+2x_2\\le11$ ; entier $(3,1)$, $z=11$.
- Binaire $5x_1+4x_2+3x_3$ ; $2x_1+3x_2+x_3\\le5$ : relaxation $\\frac{32}3$, entier 9.

### PNL
- **Convexe** : hessien semi-défini positif ; défini positif si mineurs principaux successifs $>0$ ($\\Delta_2<0$ : **pas** convexe). Convexe : point critique = minimum **global**.
- **CNPO** $\\nabla f=0$ (nécessaire, pas suffisant) ; hessien défini positif : minimum local ; **indéfini** : selle.
- $x^3-3x+y^2$ : $(1,0)$ min local ($f=-2$), $(-1,0)$ selle, pas de min global.
- **Égalité** : $L=f+\\sum\\lambda h$, $\\nabla L=0$. **KKT** ($\\min f$, $g\\le0$) : $\\nabla f+\\mu\\nabla g=0$, $\\mu\\ge0$, $\\mu g=0$, $g\\le0$. $\\min(x-3)^2+(y-2)^2$ s.c. $x+y\\le4$ : $\\mu=1$, $(\\frac52,\\frac32)$, valeur $\\frac12$.

### Flots
- Conservation en chaque sommet sauf $e,s$. $|f|\\le c(W)$ ; **flot max = coupe min**. Coupe : capacité des arcs de $W$ vers $\\bar W$.
- **Ford-Fulkerson** : marquer $e$ ; **avant** si $f<b$, **arrière** si $f>0$ ; $s$ marqué : $\\delta=\\min$ (résiduels), ajuster ; $s$ non marqué : maximal, coupe = (marqués, non marqués).
- **Klein** (coût min, valeur $v_0$) : flot de valeur $v_0$ ; graphe d'écart : $(i,j)$ si $f<b$ coût $+c$, **inverse** $(j,i)$ si $f>0$ coût $-c$ ; **circuit de coût négatif** : $\\delta$ = capacité résiduelle min, coût $-\\delta\\times|\\text{coût du circuit}|$ ; plus de circuit négatif : optimal.
`
