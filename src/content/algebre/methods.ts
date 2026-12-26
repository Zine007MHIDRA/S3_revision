import type { Method } from '../../types'

/*
 * Original exercises, one per question type of Algèbre 1.
 * Every result is recomputed by scripts/verify_methods.py.
 */
const t = String.raw

export const methodsIntro = t`En algèbre, chaque réponse suit le même schéma : **définition ou théorème, calcul, conclusion**.

1. **Traduire** la question avec la définition : « $(u,v,w)$ est libre si et seulement si… ».
2. **Calculer** en gardant les équivalences ($\Leftrightarrow$) quand tu résous un système.
3. **Conclure** avec les mots de l'énoncé : « donc $(u,v,w)$ est une base de $\mathbb R^3$ ».

**Vérifie toujours, c'est gratuit**
- Projeté : remets ses coordonnées dans l'équation de l'hyperplan.
- Division : $\deg R<\deg B$, et teste $A(x)=B(x)Q(x)+R(x)$ en une valeur, par ex. $x=0$.
- Éléments simples : teste l'égalité en une valeur de $x$ non utilisée.
- Base d'une direction : chaque vecteur doit vérifier $n\cdot u=0$.

**À ne jamais faire**
- Confondre un point et un vecteur : $A\in H$ mais $\vec u\in\vec H$.
- Parler de « la » normale : dis « **un** vecteur normal ».
- Oublier de préciser si tu factorises dans $\mathbb R[x]$ ou dans $\mathbb C[x]$.`

export const methods: Method[] = [
  {
    id: 'alg-m-libre',
    title: 'Famille libre, base, coordonnées',
    spot: t`« La famille est-elle libre ? », « montrer que $(u,v,w)$ est une base de $\mathbb R^3$ », « coordonnées de $X$ dans cette base ».`,
    formulas: t`- **Libre** : $\lambda_1u_1+\dots+\lambda_ku_k=0\Rightarrow\lambda_1=\dots=\lambda_k=0$.
- Dans $\mathbb R^n$ : $n$ vecteurs libres forment une base ; plus de $n$ vecteurs sont toujours liés.`,
    steps: t`1. Écris « Soient $a,b,c\in\mathbb R$ tels que $au+bv+cw=0$ ».
2. Transforme en système, une équation par coordonnée.
3. Résous : si la seule solution est $a=b=c=0$, la famille est libre.
4. Base : libre **et** nombre de vecteurs = dimension.
5. Coordonnées : même système avec $X$ au second membre.`,
    statement: t`Dans $\mathbb R^3$ : $u=(1,1,0)$, $v=(0,1,1)$, $w=(1,0,1)$. Montrer que $(u,v,w)$ est une base de $\mathbb R^3$ et donner les coordonnées de $X=(2,3,3)$ dans cette base.`,
    answer: t`**Liberté.** Soient $a,b,c\in\mathbb R$ tels que $au+bv+cw=0$. Alors :

$$\begin{cases}a+c=0\\a+b=0\\b+c=0\end{cases}\iff\begin{cases}c=-a\\b=-a\\-2a=0\end{cases}\iff a=b=c=0$$

La famille $(u,v,w)$ est donc libre.

**Base.** C'est une famille libre de 3 vecteurs de $\mathbb R^3$, qui est de dimension 3. C'est donc une **base** de $\mathbb R^3$.

**Coordonnées.** On cherche $a,b,c$ tels que $X=au+bv+cw$ :

$$\begin{cases}a+c=2\\a+b=3\\b+c=3\end{cases}$$

En additionnant les trois lignes, $2(a+b+c)=8$, donc $a+b+c=4$. On en déduit $b=4-2=2$, $c=4-3=1$ et $a=4-3=1$.

**Conclusion :** $X=u+2v+w$, ses coordonnées dans la base $(u,v,w)$ sont $(1,2,1)$.`,
    traps: t`- Écrire « $a=b=c=0$ donc $au+bv+cw=0$ » : c'est le **mauvais sens**, toujours vrai.
- Oublier l'argument de dimension pour passer de « libre » à « base ».
- Pour montrer qu'une famille est **liée**, il suffit d'une relation : $w=u+v$.`,
  },
  {
    id: 'alg-m-grassmann',
    title: t`Dimension, intersection et somme (Grassmann)`,
    spot: t`« Déterminer $F\cap G$ », « calculer $\dim(F+G)$ », « a-t-on $F\oplus G=\mathbb R^4$ ? ».`,
    formulas: t`- $\dim(F+G)=\dim F+\dim G-\dim(F\cap G)$.
- Une équation non nulle dans $\mathbb R^n$ définit un hyperplan vectoriel, de dimension $n-1$.
- Somme directe $\iff F\cap G=\{0\}$.`,
    steps: t`1. Dimension de $F$ et de $G$, avec justification.
2. $F\cap G$ : prends un élément **général** de l'un et impose les équations de l'autre.
3. Donne une base de $F\cap G$, puis sa dimension.
4. Applique Grassmann et conclus.`,
    statement: t`Dans $\mathbb R^4$ : $F=\{(x,y,z,t):x+y+z+t=0\}$ et $G=\operatorname{Vect}(u,v)$ avec $u=(1,1,0,0)$, $v=(0,0,1,1)$. Déterminer $F\cap G$ et $F+G$. La somme est-elle directe ?`,
    answer: t`**Dimensions.** $F$ est défini par une seule équation linéaire non nulle : c'est un hyperplan vectoriel de $\mathbb R^4$, donc $\dim F=3$. Les vecteurs $u$ et $v$ ne sont pas colinéaires, donc $(u,v)$ est une base de $G$ et $\dim G=2$.

**Intersection.** Soit $X\in G$ : il existe $a,b\in\mathbb R$ tels que $X=au+bv=(a,a,b,b)$. Alors :

$$X\in F\iff a+a+b+b=0\iff b=-a\iff X=a(1,1,-1,-1)$$

Donc $F\cap G=\operatorname{Vect}\big((1,1,-1,-1)\big)$ et $\dim(F\cap G)=1$.

**Somme.** D'après la formule de Grassmann : $\dim(F+G)=3+2-1=4$. Or $F+G\subset\mathbb R^4$ et $\dim\mathbb R^4=4$, donc $F+G=\mathbb R^4$.

**Conclusion :** $F+G=\mathbb R^4$, mais la somme n'est **pas directe** car $F\cap G\ne\{0\}$.`,
    traps: t`- « $F+G=\mathbb R^4$ » ne suffit pas pour $F\oplus G$ : il faut aussi $F\cap G=\{0\}$.
- Donner $\dim G=2$ sans dire que $u$ et $v$ ne sont pas colinéaires.
- Confondre $F+G$ (somme) et $F\cup G$ (union).`,
  },
  {
    id: 'alg-m-hyperplan',
    title: t`Hyperplan : équation, vecteur normal, direction, base`,
    spot: t`« Donner un vecteur normal, un point et une base de la direction », « équation du plan passant par $A$, $B$, $C$ », « écrire $H=A+\operatorname{Vect}(\dots)$ ».`,
    formulas: t`- $H:a_1x_1+\dots+a_nx_n=b$ : vecteur normal $n=(a_1,\dots,a_n)$.
- Direction $\vec H$ : même équation avec second membre **0**, $\dim\vec H=n-1$.
- Plan par $A$ de normale $n$ : $n\cdot\overrightarrow{AM}=0$.`,
    steps: t`**De l'équation vers la description**

1. Normale : lis les coefficients.
2. Point : mets des 0 et résous la dernière coordonnée.
3. Base : exprime une variable avec les autres dans l'équation $=0$, puis sépare les paramètres.

**Des points vers l'équation**

1. Calcule $\overrightarrow{AB}$ et $\overrightarrow{AC}$, vérifie qu'ils ne sont pas colinéaires.
2. Cherche $n$ orthogonal aux deux.
3. Trouve le second membre avec $A$, vérifie avec $B$ et $C$.`,
    statement: t`1. Dans $\mathbb R^4$, soit $H:x-2y+3z-t=4$. Donner un vecteur normal, un point $A$ de $H$ et une base de $\vec H$.
2. Dans $\mathbb R^3$, donner une équation du plan $P$ passant par $A(1,0,1)$, $B(2,1,1)$ et $C(0,1,2)$.`,
    answer: t`**1.** Un vecteur normal à $H$ est $n=(1,-2,3,-1)$. Avec $y=z=t=0$ on obtient $x=4$, donc $A=(4,0,0,0)\in H$.

La direction $\vec H$ a pour équation $x-2y+3z-t=0$, c'est-à-dire $x=2y-3z+t$. Donc :

$$(x,y,z,t)\in\vec H\iff(x,y,z,t)=y(2,1,0,0)+z(-3,0,1,0)+t(1,0,0,1)$$

Les vecteurs $u_1=(2,1,0,0)$, $u_2=(-3,0,1,0)$, $u_3=(1,0,0,1)$ engendrent $\vec H$. Comme $\dim\vec H=4-1=3$, la famille génératrice $(u_1,u_2,u_3)$ est une **base** de $\vec H$, et $H=A+\operatorname{Vect}(u_1,u_2,u_3)$.

**2.** $\overrightarrow{AB}=(1,1,0)$ et $\overrightarrow{AC}=(-1,1,1)$ ne sont pas colinéaires, donc $A,B,C$ définissent bien un plan. On cherche $n=(a,b,c)$ orthogonal à ces deux vecteurs :

$$\begin{cases}a+b=0\\-a+b+c=0\end{cases}\iff\begin{cases}b=-a\\c=2a\end{cases}$$

Avec $a=1$ : $n=(1,-1,2)$. Le plan a donc une équation de la forme $x-y+2z=d$, et $A\in P$ donne $d=1-0+2=3$.

**Conclusion :** $P:x-y+2z=3$. Vérification : $B$ donne $2-1+2=3$ et $C$ donne $0-1+4=3$.`,
    traps: t`- Garder le second membre dans la direction : $\vec H$ a toujours $=0$.
- Donner la normale comme vecteur de la direction : elle lui est **orthogonale**.
- Il faut exactement $n-1$ vecteurs dans la base.`,
  },
  {
    id: 'alg-m-droite-plan',
    title: 'Position relative d\'une droite et d\'un plan',
    spot: t`« Déterminer l'intersection de $D$ et $P$ », « montrer que la droite est parallèle au plan », ou un problème concret (trajectoire et zone).`,
    formulas: t`- $D=A+\operatorname{Vect}(u)$ : $M=A+\lambda u$, $\lambda\in\mathbb R$.
- $n\cdot u\ne0$ : un unique point d'intersection.
- $n\cdot u=0$ : $D$ parallèle à $P$. Alors $D\subset P$ si $A\in P$, sinon $D\cap P=\varnothing$.`,
    steps: t`1. Écris $D$ en paramétrique.
2. Calcule $n\cdot u$ : il décide du cas.
3. Si $n\cdot u\ne0$ : remplace dans l'équation de $P$, trouve $\lambda$, puis le point.
4. Si $n\cdot u=0$ : teste si $A\in P$.`,
    statement: t`Soit $P:x+y+3z=8$ et $A(1,2,-1)$. Étudier la position par rapport à $P$ de la droite $D$ passant par $A$ dirigée par $u=(2,-1,1)$, puis de la droite $D'$ passant par $A$ dirigée par $u'=(1,2,-1)$.`,
    answer: t`Un vecteur normal à $P$ est $n=(1,1,3)$.

**Droite $D$.** $n\cdot u=2-1+3=4\ne0$, donc $D$ et $P$ sont sécants en un unique point. Un point de $D$ s'écrit $M=(1+2\lambda,\ 2-\lambda,\ -1+\lambda)$ avec $\lambda\in\mathbb R$, et :

$$M\in P\iff(1+2\lambda)+(2-\lambda)+3(-1+\lambda)=8\iff4\lambda=8\iff\lambda=2$$

Donc $D\cap P=\{(5,0,1)\}$. Vérification : $5+0+3=8$.

**Droite $D'$.** $n\cdot u'=1+2-3=0$, donc $u'\in\vec P$ et $D'$ est parallèle à $P$. De plus, pour $A$ : $1+2-3=0\ne8$, donc $A\notin P$.

**Conclusion :** $D$ coupe $P$ au point $(5,0,1)$ ; $D'$ est strictement parallèle à $P$, $D'\cap P=\varnothing$.`,
    traps: t`- Conclure « parallèle » sans tester si la droite est **incluse** dans le plan.
- Croire que $n\cdot u=0$ veut dire « perpendiculaire au plan » : c'est l'inverse, $u$ est dans la direction du plan.
- Donner $\lambda$ sans donner le point.`,
  },
  {
    id: 'alg-m-projection',
    title: 'Distance à un hyperplan et projeté orthogonal',
    spot: t`« Calculer la distance de $M$ à $H$ », « déterminer le projeté orthogonal », « le point de $H$ le plus proche de $M$ », « le symétrique de $M$ ».`,
    formulas: t`Pour $H:n\cdot X=b$ :

$$d(M,H)=\frac{|n\cdot M-b|}{\|n\|}\qquad M_H=M-\frac{n\cdot M-b}{\|n\|^2}\,n$$

Symétrique : $M'=2M_H-M$.`,
    steps: t`1. $n$, $\|n\|^2$ et $n\cdot M-b$.
2. Projeté : cherche $M_H=M+\lambda n$ et impose $M_H\in H$. Cette méthode redémontre la formule, elle est toujours acceptée.
3. Distance : formule, ou $\|\overrightarrow{MM_H}\|$.
4. Vérifie que $M_H\in H$.`,
    statement: t`Dans $\mathbb R^3$, soit $H:2x-y+2z=4$ et $M(3,1,4)$. Déterminer le projeté orthogonal $M_H$ de $M$ sur $H$, la distance $d(M,H)$ et justifier que $M_H$ est le point de $H$ le plus proche de $M$.`,
    answer: t`Un vecteur normal à $H$ est $n=(2,-1,2)$, avec $\|n\|^2=4+1+4=9$.

**Projeté.** Le vecteur $\overrightarrow{MM_H}$ est orthogonal à $H$, donc colinéaire à $n$ : il existe $\lambda\in\mathbb R$ tel que $M_H=M+\lambda n=(3+2\lambda,\ 1-\lambda,\ 4+2\lambda)$. Or $M_H\in H$ :

$$2(3+2\lambda)-(1-\lambda)+2(4+2\lambda)=4\iff13+9\lambda=4\iff\lambda=-1$$

Donc $M_H=(1,2,2)$. Vérification : $2-2+4=4$.

**Distance.** $d(M,H)=\|\overrightarrow{MM_H}\|=|\lambda|\,\|n\|=3$. On retrouve la formule : $\dfrac{|6-1+8-4|}{\sqrt9}=\dfrac93=3$.

**Point le plus proche.** Soit $P\in H$. Le vecteur $\overrightarrow{M_HP}$ appartient à $\vec H$, il est donc orthogonal à $\overrightarrow{MM_H}$. D'après le théorème de Pythagore :

$$MP^2=MM_H^2+M_HP^2\ge MM_H^2$$

avec égalité si et seulement si $P=M_H$. Donc $M_H$ est l'unique point de $H$ le plus proche de $M$.`,
    traps: t`- Diviser par $\|n\|$ dans le projeté : c'est $\|n\|^{2}$. Par $\|n\|$, c'est la distance.
- Oublier $-b$ : passe tout du même côté avant de calculer.
- Une distance est positive : garde la valeur absolue.`,
  },
  {
    id: 'alg-m-barycentre',
    title: 'Barycentre',
    spot: t`« Déterminer le barycentre de $(A,\alpha)$, $(B,\beta)$, $(C,\gamma)$ », « montrer que $G$ est le milieu de… », « montrer que des points sont alignés ».`,
    formulas: t`- Si $S=\sum\lambda_i\ne0$ : $\displaystyle\sum\lambda_i\overrightarrow{GA_i}=\vec0$ et $G=\frac1S\sum\lambda_iA_i$.
- **Associativité** : on peut remplacer un groupe de points par son barycentre, affecté de la somme de ses poids (si elle est non nulle).
- $G$ barycentre de $(A,\alpha),(B,\beta)$ $\Rightarrow$ $A,B,G$ alignés.`,
    steps: t`1. Vérifie que la somme des poids est non nulle : c'est l'**existence**.
2. Calcule les coordonnées, une par une.
3. Pour une propriété géométrique : regroupe les points par associativité.`,
    statement: t`Soit $A(1,0,2)$, $B(3,1,-1)$, $C(0,5,1)$ et $G$ le barycentre de $(A,2)$, $(B,1)$, $(C,1)$. Calculer $G$ et montrer que $G$ est le milieu de $[AI]$, où $I$ est le milieu de $[BC]$.`,
    answer: t`**Existence.** La somme des poids est $2+1+1=4\ne0$, donc $G$ existe et est unique.

**Coordonnées.**

$$G=\frac{2A+B+C}4=\left(\frac{2+3+0}4,\ \frac{0+1+5}4,\ \frac{4-1+1}4\right)=\left(\frac54,\frac32,1\right)$$

**Propriété.** $I$ est le milieu de $[BC]$, donc le barycentre de $(B,1)$ et $(C,1)$, de somme des poids $2\ne0$. Par associativité, $G$ est le barycentre de $(A,2)$ et $(I,2)$. Les poids sont égaux, donc $G$ est le **milieu de $[AI]$**.

Vérification : $I=\left(\frac32,3,0\right)$ et $\dfrac{A+I}2=\left(\frac54,\frac32,1\right)=G$.`,
    traps: t`- Ne pas vérifier que la somme des poids est non nulle.
- Diviser par le **nombre** de points au lieu de la somme des poids.
- Dans l'associativité, donner au point $I$ le poids 1 au lieu de 2.`,
  },
  {
    id: 'alg-m-division',
    title: 'Division euclidienne et reste',
    spot: t`« Effectuer la division euclidienne de $A$ par $B$ », « déterminer le reste de la division de $x^n$ par… » (quand $n$ est grand ou quelconque, ne pose jamais la division).`,
    formulas: t`- $A=BQ+R$ avec $\deg R<\deg B$, couple $(Q,R)$ **unique**.
- Reste par $x-a$ : $P(a)$.
- Reste par $(x-a)^2$ : $P(a)+P'(a)(x-a)$.`,
    steps: t`**Division posée** : ordonne, mets des $0x^k$ pour les termes absents, arrête-toi quand le degré du reste est inférieur à $\deg B$.

**Reste sans diviser**

1. Écris $A=BQ+R$ avec la forme de $R$ : $\deg B=2$ donne $R=ax+b$.
2. Remplace $x$ par les **racines** de $B$ : $BQ$ disparaît.
3. Racine double : dérive aussi l'égalité, puis remplace.
4. Résous le système en $a$ et $b$.`,
    statement: t`1. Diviser $A=x^4-3x^2+2x+1$ par $B=x^2-x+1$.
2. Soit $n\ge2$. Déterminer le reste de la division euclidienne de $x^n$ par $(x-1)(x-2)$.`,
    answer: t`**1.** On élimine à chaque étape le terme de plus haut degré :

| On retire | Il reste |
|---|---|
| $x^2\cdot B=x^4-x^3+x^2$ | $x^3-4x^2+2x+1$ |
| $x\cdot B=x^3-x^2+x$ | $-3x^2+x+1$ |
| $-3\cdot B=-3x^2+3x-3$ | $-2x+4$ |

Le degré de $-2x+4$ est strictement inférieur à $2$, on s'arrête. Donc $Q=x^2+x-3$ et $R=-2x+4$ :

$$x^4-3x^2+2x+1=(x^2-x+1)(x^2+x-3)-2x+4$$

**2.** Le diviseur est de degré 2, donc il existe un unique couple $(Q,R)$ avec $\deg R\le1$. On écrit $R=ax+b$ :

$$x^n=(x-1)(x-2)Q(x)+ax+b$$

Pour $x=1$ : $1=a+b$. Pour $x=2$ : $2^n=2a+b$. Par différence, $a=2^n-1$, puis $b=1-a=2-2^n$.

**Conclusion :** le reste est $R=(2^n-1)x+2-2^n$.`,
    traps: t`- Oublier la ligne $0x^3$ : tout se décale.
- Poser $R=$ constante quand $\deg B=2$ : il faut $ax+b$.
- Avec $(x-1)^2$, remplacer $x=1$ ne donne qu'**une** équation : la deuxième vient de la dérivée.
- Contrôle rapide : en $x=0$, $A(0)=B(0)Q(0)+R(0)$, ici $1=1\cdot(-3)+4$.`,
  },
  {
    id: 'alg-m-multiplicite',
    title: 'Racine multiple et ordre de multiplicité',
    spot: t`« Déterminer l'ordre de multiplicité de la racine $a$ », « trouver $a$ et $b$ pour que 1 soit racine double », « en déduire la factorisation ».`,
    formulas: t`$a$ est racine d'ordre $m$ de $P$ $\iff$ $P(a)=P'(a)=\dots=P^{(m-1)}(a)=0$ et $P^{(m)}(a)\ne0$ $\iff$ $P=(x-a)^mQ$ avec $Q(a)\ne0$.`,
    steps: t`1. Calcule $P(a)$, puis $P'(a)$, $P''(a)$… jusqu'à la première valeur **non nulle**.
2. L'ordre de cette dérivée est la multiplicité.
3. Factorise par $(x-a)^m$ : le facteur restant se trouve avec le coefficient dominant et le terme constant.`,
    statement: t`Soit $P=x^4-5x^3+9x^2-7x+2$. Déterminer l'ordre de multiplicité de la racine 1 et factoriser $P$.`,
    answer: t`On calcule les dérivées successives en 1 :

- $P(1)=1-5+9-7+2=0$ ;
- $P'(x)=4x^3-15x^2+18x-7$, donc $P'(1)=4-15+18-7=0$ ;
- $P''(x)=12x^2-30x+18$, donc $P''(1)=12-30+18=0$ ;
- $P'''(x)=24x-30$, donc $P'''(1)=-6\ne0$.

Donc 1 est racine de $P$ d'ordre de multiplicité **3**, et $(x-1)^3$ divise $P$.

Comme $\deg P=4$ et que $P$ est unitaire, il existe $c\in\mathbb R$ tel que $P=(x-1)^3(x-c)$. En $x=0$ : $P(0)=2=(-1)^3(-c)=c$, donc $c=2$.

**Conclusion :** $P=(x-1)^3(x-2)$.`,
    traps: t`- S'arrêter à $P'(1)=0$ et dire « racine double » : il faut vérifier que la dérivée suivante est **non nulle**.
- Pour « 1 est racine double, trouver $a$ et $b$ » : écris $P(1)=0$ et $P'(1)=0$, puis contrôle $P''(1)\ne0$.`,
  },
  {
    id: 'alg-m-factorisation',
    title: t`Factoriser dans $\mathbb C[x]$ et dans $\mathbb R[x]$`,
    spot: t`« Vérifier que $1+i$ est racine de $P$, en déduire la factorisation de $P$ dans $\mathbb C[x]$ puis dans $\mathbb R[x]$ ».`,
    formulas: t`- $P$ à coefficients **réels** : si $z$ est racine, $\bar z$ aussi, avec la même multiplicité.
- $(x-z)(x-\bar z)=x^2-2\operatorname{Re}(z)\,x+|z|^2$.
- $\mathbb C[x]$ : facteurs de degré 1. $\mathbb R[x]$ : degré 1, ou degré 2 avec $\Delta<0$.
- Sans racine évidente : $x^4+4=(x^2+2)^2-(2x)^2$, puis $a^2-b^2$.`,
    steps: t`1. Vérifie que $z$ est racine (calcule $z^2$, $z^3$, $z^4$ à part).
2. $P$ réel $\Rightarrow$ $\bar z$ racine.
3. Regroupe $(x-z)(x-\bar z)$ en facteur réel de degré 2.
4. Divise $P$ par ce facteur.
5. Factorise le quotient avec $\Delta$.
6. Écris les **deux** factorisations.`,
    statement: t`Soit $P=x^4-3x^3+2x^2+2x-4$. Vérifier que $1+i$ est racine de $P$, puis factoriser $P$ dans $\mathbb C[x]$ et dans $\mathbb R[x]$.`,
    answer: t`Posons $z=1+i$. On a $z^2=2i$, $z^3=2i(1+i)=-2+2i$ et $z^4=(2i)^2=-4$. Donc :

$$P(z)=-4-3(-2+2i)+2(2i)+2(1+i)-4=(-4+6+2-4)+(-6+4+2)i=0$$

Ainsi $1+i$ est racine de $P$. Comme $P$ est à coefficients réels, son conjugué $1-i$ est aussi racine. Donc $P$ est divisible par :

$$(x-1-i)(x-1+i)=(x-1)^2+1=x^2-2x+2$$

La division euclidienne donne $P=(x^2-2x+2)(x^2-x-2)$. Le trinôme $x^2-x-2$ a pour discriminant $9$ et pour racines $2$ et $-1$, donc $x^2-x-2=(x-2)(x+1)$.

**Conclusion :**

- dans $\mathbb C[x]$ : $P=(x-1-i)(x-1+i)(x-2)(x+1)$ ;
- dans $\mathbb R[x]$ : $P=(x^2-2x+2)(x-2)(x+1)$, où $x^2-2x+2$ est irréductible car son discriminant vaut $-4<0$.`,
    traps: t`- Utiliser $\bar z$ sans écrire « **car $P$ est à coefficients réels** ».
- Laisser dans $\mathbb R[x]$ un trinôme avec $\Delta\ge0$ : il se factorise encore.
- Dire qu'un polynôme sans racine réelle est irréductible : faux en degré 4 ($x^4+4$).
- Oublier le coefficient dominant devant le produit.`,
  },
  {
    id: 'alg-m-elements-simples',
    title: t`Décomposition en éléments simples sur $\mathbb R$`,
    spot: t`« Décomposer en éléments simples dans $\mathbb R(x)$ la fraction $F=\dots$ ».`,
    formulas: t`- $(x-a)^k$ au dénominateur : $\dfrac{c_1}{x-a}+\dots+\dfrac{c_k}{(x-a)^k}$.
- $x^2+px+q$ avec $\Delta<0$ : $\dfrac{\alpha x+\beta}{x^2+px+q}$.
- Pôle simple : $c=\big[(x-a)F(x)\big]_{x=a}$. Pôle d'ordre $k$ : la même formule avec $(x-a)^k$ donne $c_k$.`,
    steps: t`1. Compare les degrés : si $\deg P\ge\deg Q$, fais la division (partie entière).
2. Factorise le dénominateur dans $\mathbb R[x]$.
3. Écris la **forme** complète avec des lettres.
4. Coefficients directs : pôles simples et plus haut degré des pôles multiples.
5. Le reste : limite de $xF(x)$ en $+\infty$, valeur en 0, parité.
6. Vérifie avec une valeur de $x$ non utilisée.`,
    statement: t`Décomposer dans $\mathbb R(x)$ :

$$F=\frac{3x^2-x+2}{(x-1)(x^2+1)}\qquad G=\frac{x^3+1}{x(x-1)^2}$$`,
    answer: t`**Fraction $F$.** Le degré du numérateur (2) est strictement inférieur à celui du dénominateur (3) : la partie entière est nulle. $x^2+1$ est irréductible dans $\mathbb R[x]$. Il existe donc $a,b,c\in\mathbb R$ tels que :

$$F=\frac a{x-1}+\frac{bx+c}{x^2+1}$$

- On multiplie par $x-1$ et on prend $x=1$ : $a=\dfrac{3-1+2}{2}=2$.
- $\displaystyle\lim_{x\to+\infty}xF(x)=3=a+b$, donc $b=1$.
- Pour $x=0$ : $F(0)=-2=-a+c$, donc $c=0$.

**Conclusion :** $F=\dfrac2{x-1}+\dfrac x{x^2+1}$.

**Fraction $G$.** Les degrés sont égaux (3 et 3). Comme $x(x-1)^2=x^3-2x^2+x$, la division donne une partie entière égale à 1 :

$$G=1+\frac{2x^2-x+1}{x(x-1)^2}=1+\frac ax+\frac b{x-1}+\frac c{(x-1)^2}$$

Notons $G_1=\dfrac{2x^2-x+1}{x(x-1)^2}$.

- $a=\big[xG_1\big]_{x=0}=\dfrac11=1$.
- $c=\big[(x-1)^2G_1\big]_{x=1}=\dfrac{2-1+1}1=2$.
- $\displaystyle\lim_{x\to+\infty}xG_1(x)=2=a+b$, donc $b=1$.

**Conclusion :** $G=1+\dfrac1x+\dfrac1{x-1}+\dfrac2{(x-1)^2}$. Vérification en $x=-1$ : $G(-1)=0$ et $1-1-\dfrac12+\dfrac24=0$.`,
    traps: t`- Oublier la **partie entière** quand les degrés sont égaux.
- Mettre une constante au-dessus de $x^2+1$ : il faut $bx+c$.
- Avec $(x-1)^2$, oublier le terme en $\frac1{x-1}$.
- La méthode directe en $x=a$ ne donne que le coefficient de la **plus grande** puissance.`,
  },
]
