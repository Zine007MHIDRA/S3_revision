import type { Lesson } from '../../types'

export const lessons: Lesson[] = [
  {
    id: 'sdc-tad',
    title: 'Types abstraits de données (TAD)',
    body: `Un **TAD** dit **ce que** fait la structure (opérations, préconditions, axiomes), pas **comment** (implémentation). L'utilisateur ne dépend que de l'interface : on peut changer de tableau à liste chaînée sans toucher au code client.

Spécification : **Type**, **Utilise**, **Opérations** (profils), **Préconditions** ("définie ssi"), **Axiomes**.

Exemple pile : \`empiler(p,e)\`, \`depiler(p)\` (définie ssi \`!est_vide(p)\`), \`sommet(p)\`, \`est_vide(p)\`. Axiomes : \`sommet(empiler(p,e)) = e\`, \`depiler(empiler(p,e)) = p\`.

**Organisation en C** : \`structure.h\` (types et **prototypes**, avec garde \`#ifndef ... #define ... #endif\`), \`structure.c\` (implémentation), \`main.c\` (utilisation). On compile les \`.c\` ensemble.

Les structures de données **linéaires** sont les listes, piles et files ; **non linéaires** : arbres et graphes (les graphes sont hors programme du code).`,
  },
  {
    id: 'sdc-struct',
    title: 'Structures, pointeurs et allocation dynamique',
    body: `\`\`\`
typedef struct {
    char nom[30];
    int age;
} Contact;
Contact c = {"Sara", 20};
Contact *p = &c;
p->age = 21;          /* identique à (*p).age = 21 */
\`\`\`

- Accès à un champ : \`c.age\` (variable) ou \`p->age\` (pointeur). \`p->age\` $\\equiv$ \`(*p).age\`.
- **\`malloc(n)\`** réserve $n$ octets sur le **tas** et renvoie un pointeur (\`NULL\` si échec) ; on écrit \`p = malloc(sizeof(Noeud))\` ou \`malloc(sizeof *p)\`. **\`free(p)\`** libère. Oublier \`free\` = fuite mémoire ; utiliser après \`free\` = comportement indéfini.
- **Passage par valeur** : une fonction qui reçoit une structure travaille sur une **copie** ; pour modifier l'original il faut passer un **pointeur** (ou renvoyer la structure modifiée, comme dans le style du cours : \`Pile empiler(Pile p, Element e)\`).
- Tableau statique : taille fixée à la compilation. Tableau dynamique : \`realloc\` ; liste chaînée : taille variable sans copie.`,
  },
  {
    id: 'sdc-liste',
    title: 'Listes simplement chaînées',
    body: `\`\`\`
typedef int Element;
typedef struct Cellule {
    Element valeur;
    struct Cellule *suivant;
} Cellule;
typedef Cellule *Liste;        /* liste vide = NULL */
\`\`\`

Une liste est repérée par un pointeur sur sa **tête**. La liste vide est \`NULL\`.

| Opération | Coût |
|---|---|
| Insertion / suppression **en tête** | $O(1)$ |
| Insertion / suppression **en fin** | $O(n)$ (parcours pour trouver la dernière cellule) |
| Insertion après une place donnée | $O(1)$ (si on a déjà la place) |
| Recherche, accès au $k$-ième | $O(n)$ |

**Insertion en tête** : créer la cellule, \`c->suivant = l\`, renvoyer \`c\`.
**Suppression en tête** : \`tmp = l; l = l->suivant; free(tmp);\`.
**Parcours** : \`for (p = l; p != NULL; p = p->suivant)\`.
**Inversion** : trois pointeurs (\`prec\`, \`cour\`, \`suiv\`), on retourne chaque lien.

Précautions : tester \`NULL\` (liste vide, fin de liste) **avant** de déréférencer ; ne pas perdre la tête ; libérer ce qu'on enlève.`,
  },
  {
    id: 'sdc-liste2',
    title: 'Listes doublement chaînées et listes triées',
    body: `**Doublement chaînée** : chaque cellule a \`precedent\` **et** \`suivant\`. On peut parcourir dans les deux sens et supprimer une cellule donnée **sans parcours** (on connaît son prédécesseur). Coût : un pointeur de plus par cellule et plus de liens à maintenir.

Insertion après la cellule \`c\` (cellule \`n\`) : \`n->suivant = c->suivant; n->precedent = c; if (c->suivant) c->suivant->precedent = n; c->suivant = n;\` (ordre important).

**Liste triée** : les éléments sont gardés dans l'ordre ; l'insertion cherche la bonne place ($O(n)$), ce qui rend la recherche et la fusion plus simples.

**Comparaison tableau / liste** : tableau = accès direct $O(1)$ par indice, insertion au milieu $O(n)$ (décalages), taille fixe ; liste = accès $O(n)$, insertion en tête $O(1)$, taille dynamique.`,
  },
  {
    id: 'sdc-pile',
    title: 'Piles (LIFO)',
    body: `**LIFO** : dernier entré, premier sorti. Opérations : \`pile_vide\`, \`est_vide\`, \`empiler\`, \`depiler\`, \`sommet\`. Toutes en $O(1)$.

Implémentation **statique** (style du cours) :

\`\`\`
#define MAX_PILE 8
typedef int Element;
typedef struct { Element elements[MAX_PILE]; int sommet; } Pile;
Pile pile_vide(void) { Pile p; p.sommet = -1; return p; }
int  est_vide(Pile p) { return p.sommet == -1; }
Pile empiler(Pile p, Element e) { p.sommet++; p.elements[p.sommet] = e; return p; }
Pile depiler(Pile p) { p.sommet--; return p; }
Element sommet(Pile p) { return p.elements[p.sommet]; }
\`\`\`

- Pile vide : \`sommet == -1\`. Pile pleine : \`sommet == MAX_PILE - 1\` (tester avant d'empiler ; tester le vide avant de dépiler).
- Version **dynamique** : liste chaînée dont la tête est le sommet.

**Applications** : factorielle itérative avec pile, inversion d'une chaîne, palindrome, **parenthésage** (empiler \`(\`, dépiler sur \`)\`, vide à la fin), évaluation d'une expression **postfixée** (empiler les opérandes ; sur un opérateur dépiler deux valeurs, calculer, empiler le résultat), historique (annuler), appels de fonctions.`,
  },
  {
    id: 'sdc-file',
    title: 'Files (FIFO), file circulaire',
    body: `**FIFO** : premier entré, premier sorti. Opérations : \`file_vide\`, \`est_vide\`, \`enfiler\`, \`defiler\`, \`tete\`.

**Statique linéaire** (style du cours) : \`tab[MAX_FILE]\`, \`tete\` = position **précédant** le premier élément, \`queue\` = position du dernier. Initialement \`tete = queue = -1\`. File vide : \`tete == queue\`. \`enfiler\` : \`queue++\` puis \`tab[queue] = e\`. \`defiler\` : \`tete++\`. Défaut : les cases libérées en début de tableau ne sont **pas réutilisées** : la file est « pleine » (\`queue == MAX_FILE-1\`) alors qu'elle peut contenir peu d'éléments.

**File circulaire** : on avance avec le **modulo** :
\`\`\`
queue = (queue + 1) % MAX_FILE;   /* enfiler */
tete  = (tete  + 1) % MAX_FILE;   /* defiler */
\`\`\`
Avec la convention « tête précède le premier », la file est **vide** si \`tete == queue\` et **pleine** si \`(queue + 1) % MAX_FILE == tete\` : on sacrifie une case, la file contient au plus \`MAX_FILE - 1\` éléments. (On peut aussi garder un compteur \`nb\`.)

Dynamique : liste chaînée avec pointeurs sur la **tête** et la **queue** (enfiler en queue en $O(1)$, défiler en tête en $O(1)$).

**Applications** : impression, ordonnancement de processus, attente de requêtes, parcours en largeur.`,
  },
  {
    id: 'sdc-arbres',
    title: 'Arbres binaires : vocabulaire, parcours, représentations',
    body: `**Vocabulaire** : racine (unique), nœud, **feuille** (sans enfant), parent, fils gauche/droit. **Taille** = nombre de nœuds. **Niveau** de la racine = 0. **Hauteur** : longueur (en arcs) du plus long chemin racine-feuille (un arbre réduit à la racine a hauteur 0 ; certains cours comptent en nœuds : **vérifier la convention de l'énoncé**). Un arbre binaire a au plus 2 fils par nœud. **Complet** : tous les niveaux sont remplis. **Parfait** : tous remplis sauf le dernier, rempli de gauche à droite.

\`\`\`
typedef int Element;
typedef struct arbre {
    Element valeur;
    struct arbre *fg, *fd;
} Noeud;
typedef Noeud *Arbre_Binaire;     /* arbre vide = NULL */
\`\`\`

**Parcours en profondeur** (récursifs) :

| Parcours | Ordre |
|---|---|
| préfixe | racine, gauche, droite |
| **infixe** | gauche, racine, droite |
| postfixe | gauche, droite, racine |

Parcours en **largeur** : niveau par niveau (avec une file).

**Fonctions récursives classiques** : \`taille(a) = 0\` si vide, sinon \`1 + taille(fg) + taille(fd)\` ; \`hauteur(a)\` (arbre vide : $-1$) $=1+\\max(\\text{hauteur}(fg),\\text{hauteur}(fd))$ ; \`feuille(a)\` : \`a->fg == NULL && a->fd == NULL\`.

**Représentation statique** (tableau) : racine à l'indice 0, fils gauche de $i$ en $2i+1$, fils droit en $2i+2$, père de $i$ en $\\lfloor(i-1)/2\\rfloor$. Pour une hauteur $h$ il faut un tableau de $2^{h+1}-1$ cases (arbre complet). Adaptée aux arbres **parfaits** (aucun trou).`,
  },
  {
    id: 'sdc-abr',
    title: 'Arbres binaires de recherche (ABR)',
    body: `**Propriété** : pour tout nœud de clé $c$, les clés du sous-arbre **gauche** sont $<c$ et celles du sous-arbre **droit** sont $>c$. Le **parcours infixe** d'un ABR donne les clés **triées** par ordre croissant.

**Recherche** : comparer à la racine ; $<$ : aller à gauche ; $>$ : aller à droite ; arrêt sur égalité ou arbre vide. Coût $O(h)$ : $O(\\log n)$ si équilibré, $O(n)$ pour un arbre dégénéré (insertion d'éléments déjà triés).

**Insertion aux feuilles** : on descend comme pour la recherche et on crée une feuille là où la recherche échoue. Exemple : 45, 25, 60, 15, 30, 50, 70 donne la racine 45, fils 25 et 60 ; 25 a 15 et 30 ; 60 a 50 et 70.

**Suppression** d'un nœud $x$ :

1. $x$ **feuille** : on le retire.
2. $x$ avec **un seul fils** : le fils prend la place de $x$.
3. $x$ avec **deux fils** : on remplace sa clé par celle de son **prédécesseur** (maximum du sous-arbre gauche) ou de son **successeur** (minimum du sous-arbre droit), puis on supprime ce nœud (qui a au plus un fils). Utiliser la convention donnée dans l'énoncé.

\`chercher_iterative\` : boucle \`while (a != NULL)\` qui descend à gauche ou à droite.`,
  },
  {
    id: 'sdc-tas',
    title: 'Tas et tri par tas',
    body: `**Tas (max)** : arbre binaire **parfait** où la clé de chaque nœud est $\\ge$ celles de ses fils. La racine est le **maximum**. Stocké dans un tableau (fils de $i$ en $2i+1$ et $2i+2$).

**Insertion** : placer l'élément à la première case libre (fin du tableau), puis le **remonter** tant qu'il est plus grand que son père (échanges). Coût $O(\\log n)$.

**Suppression du maximum** : échanger la racine et le dernier, réduire la taille, puis **descendre** la nouvelle racine en l'échangeant avec le **plus grand** de ses fils tant qu'il est plus petit qu'eux. Coût $O(\\log n)$.

**Construction** d'un tas à partir d'un tableau : appliquer la descente aux nœuds internes, de l'indice $\\lfloor n/2\\rfloor-1$ jusqu'à 0 (de bas en haut).

**Tri par tas** : (1) construire le tas max ; (2) répéter : échanger la racine avec le dernier élément du tas, réduire le tas, restaurer la propriété. Résultat : tableau trié croissant, coût $O(n\\log n)$ dans tous les cas, en place.

**Complexités à retenir** : tableau accès $O(1)$ ; liste insertion tête $O(1)$ ; pile/file $O(1)$ ; ABR recherche $O(h)$ ; tas insertion et extraction $O(\\log n)$ ; tri par tas $O(n\\log n)$.`,
  },
]
