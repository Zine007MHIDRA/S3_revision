export const cheatsheet = `### TAD, structures, mémoire
- **TAD** : opérations, préconditions, axiomes ; le **quoi**, pas le comment. \`.h\` (types, prototypes, \`#ifndef X_H / #define X_H / #endif\`), \`.c\`, \`main.c\`.
- \`p->champ\` $\\equiv$ \`(*p).champ\`. Structure passée **par valeur** (copie) : pointeur ou retour de la structure modifiée. \`malloc(sizeof(Noeud))\`, \`free\` ; oublier \`free\` = fuite. Tester \`NULL\` avant de déréférencer.

### Listes simples
\`\`\`
typedef struct Cellule { Element valeur; struct Cellule *suivant; } Cellule;
typedef Cellule *Liste;                 /* vide = NULL */
Liste ins_tete(Liste l, Element e) { Cellule *c = malloc(sizeof(Cellule)); c->valeur = e; c->suivant = l; return c; }
Liste sup_tete(Liste l) { if (!l) return NULL; Cellule *t = l; l = l->suivant; free(t); return l; }
\`\`\`
- Tête : insertion / suppression $O(1)$ ; fin : $O(n)$ (sans pointeur de queue) ; recherche, $k$-ième : $O(n)$.
- **Inversion** : \`prec = NULL\` ; boucle : \`suiv = cour->suivant; cour->suivant = prec; prec = cour; cour = suiv;\` ; \`return prec\`.
- Insérer 1, 2, 3 **en tête** donne (3, 2, 1).
- **Doublement chaînée** : \`precedent\` en plus ; supprimer une cellule donnée sans parcours. Insertion après \`c\` : relier \`n\` à ses deux voisins, puis \`c->suivant = n\` en dernier.
- Tableau : accès $O(1)$, insertion au milieu $O(n)$, taille fixe.

### Piles (LIFO), $O(1)$
- \`Pile\` = \`elements[MAX]\` + \`sommet\`. Vide : \`sommet == -1\`. Pleine : \`sommet == MAX-1\`. \`empiler\` : \`sommet++\` puis écrire. \`depiler\` : \`sommet--\`.
- Usages : annuler, **parenthésage** (empiler \`(\`, dépiler sur \`)\`, pile **vide** à la fin), postfixe : 3 4 + 2 * = 14 ; opérande $b$ dépilé **avant** $a$ (\`a - b\`).

### Files (FIFO)
- Linéaire : \`tete\` précède le premier, \`queue\` = dernier, vide si \`tete == queue\`. **Cases libérées non réutilisées** (pleine à \`queue == MAX-1\`).
- **Circulaire** : \`queue = (queue+1) % MAX\`, \`tete = (tete+1) % MAX\`. Pleine : \`(queue+1)%MAX == tete\` : capacité **MAX − 1**. Premier élément : \`tab[(tete+1)%MAX]\`.
- Dynamique : pointeurs tête **et queue** pour \`enfiler\` en $O(1)$. Usages : impression, processus, **parcours en largeur**.

### Arbres binaires
\`\`\`
typedef struct arbre { Element valeur; struct arbre *fg, *fd; } Noeud;  typedef Noeud *Arbre_Binaire;
int taille(Arbre_Binaire a) { return a ? 1 + taille(a->fg) + taille(a->fd) : 0; }
int hauteur(Arbre_Binaire a) { if (!a) return -1; int g = hauteur(a->fg), d = hauteur(a->fd); return 1 + (g > d ? g : d); }
\`\`\`
- Parcours : **préfixe** racine-G-D ; **infixe** G-racine-D ; **postfixe** G-D-racine. Largeur : file.
- Arbre 8 ; 3[1, 6] ; 10[-, 14] : préfixe 8 3 1 6 10 14 ; infixe 1 3 6 8 10 14 ; postfixe 1 6 3 14 10 8 ; taille 6, hauteur 2.
- **Tableau** : racine 0, fils gauche $2i+1$, droit $2i+2$, père $\\lfloor(i-1)/2\\rfloor$. Complet de hauteur $h$ : $2^{h+1}-1$ nœuds.

### ABR
- Gauche $<$ clé $<$ droite ; **infixe = trié**. Recherche / insertion $O(h)$ ($O(\\log n)$ équilibré, $O(n)$ dégénéré : clés déjà triées).
- Insertion aux **feuilles** : \`a->fg = inserer(a->fg, e)\` puis \`return a\`.
- **Suppression** : feuille : on retire ; **un fils** : il prend la place ; **deux fils** : remplacer par le **prédécesseur** (max du sous-arbre gauche) ou le **successeur** (min du droit) puis supprimer celui-ci.

### Tas (max) et tri par tas
- Arbre **parfait**, père $\\ge$ fils, stocké en tableau. **Insertion** : en fin, **remonter** tant que père $<$ fils, $O(\\log n)$. **Extraction** : échanger racine/dernier, **descendre** avec le **plus grand fils**.
- Construction : \`descendre\` de $n/2-1$ à 0. **Tri par tas** : construire, puis échanger \`t[0]\`/\`t[fin]\` et \`descendre(t, fin, 0)\` ; $O(n\\log n)$, en place.
- [4,10,3,5,1] donne [10,5,3,4,1] ; insérer 12 dans [9,7,8,3,5,6] donne [12,7,9,3,5,6,8].
`
