import type { Paper, QCM } from '../../types'
import { exercise } from '../../engine/paper'

/*
 * Original papers with the structure of the real one: 15 QCM, two functions to write,
 * heap construction and heap sort. No graph question (out of scope).
 * The C blocks are compiled and run by scripts/verify_exams.py, which also recomputes
 * the traces.
 */

const DOUBLE = `Type utilisé :

\`\`\`
typedef struct Cellule {
    int valeur;
    struct Cellule *precedent;
    struct Cellule *suivant;
} Cellule;
typedef Cellule *Liste;      /* liste vide = NULL */
\`\`\``

const FILE_CIRC = `Type utilisé, une file **circulaire** :

\`\`\`
#define MAX_FILE 8
typedef struct {
    int tab[MAX_FILE];
    int tete;       /* case qui PRECEDE le premier element */
    int queue;      /* case du dernier element */
} File;             /* vide si tete == queue */
\`\`\``

const PILE = `Type et fonctions disponibles :

\`\`\`
#define MAX_PILE 100
typedef struct { char elements[MAX_PILE]; int sommet; } Pile;

Pile pile_vide(void);
int  est_vide(Pile p);
Pile empiler(Pile p, char e);
Pile depiler(Pile p);
char sommet(Pile p);
\`\`\``

const ARBRE = `Type utilisé :

\`\`\`
typedef struct Noeud {
    int valeur;
    struct Noeud *fg, *fd;
} Noeud;
typedef Noeud *Arbre;        /* arbre vide = NULL */
\`\`\``

type Q = [string, string[], number[], string]
const qcm = (prefix: string, rows: Q[]) =>
  rows.map(([prompt, choices, answer, explain], i): [number, Omit<QCM, 'topic'>] => [
    0.5,
    { id: `${prefix}-${i + 1}`, type: 'qcm', prompt, choices, answer, explain },
  ])

const sujet1: Paper = {
  id: 'sdc-s1',
  title: 'Sujet 1',
  summary: 'QCM sur toutes les structures, liste doublement chaînée, file circulaire, tri par tas.',
  minutes: 90,
  exercises: [
    exercise('QCM', undefined, qcm('sdc-ex1', [
      ['On insère 45 dans le tas max `[50, 30, 40, 10, 20]`. Quel tableau obtient-on ?',
        ['`[50, 30, 45, 10, 20, 40]`', '`[50, 45, 40, 10, 20, 30]`', '`[50, 30, 40, 10, 20, 45]`', '`[45, 50, 40, 10, 20, 30]`'], [0],
        '45 est placé à l\'indice 5. Son père est à l\'indice (5−1)/2 = 2 (valeur 40), plus petit : on échange. Nouveau père 50, plus grand : on s\'arrête.'],
      ['On retire le maximum du tas `[50, 30, 45, 10, 20, 40]`. Quel tas reste-t-il ?',
        ['`[45, 30, 40, 10, 20]`', '`[40, 30, 45, 10, 20]`', '`[45, 40, 30, 10, 20]`', '`[30, 45, 40, 10, 20]`'], [0],
        'Le dernier (40) prend la racine, puis descend : le plus grand fils est 45, on échange. 40 n\'a alors plus de fils dans le tas.'],
      ['Sur une pile vide : empiler 1, 2, 3, dépiler, empiler 4, dépiler, dépiler. Quel est le sommet ?',
        ['1', '2', '3', '4'], [0],
        'Pile 1 2 3, puis 1 2, puis 1 2 4, puis 1 2, puis 1.'],
      ['File circulaire avec `MAX_FILE = 5`, `tete = 3` (précède le premier), `queue = 1`. Combien d\'éléments contient-elle ?',
        ['2', '3', '4', '5'], [1],
        'Nombre = (queue − tete + MAX) % MAX = (1 − 3 + 5) % 5 = 3. Ce sont les cases 4, 0 et 1.'],
      ['Même convention. Quel test dit que la file est **pleine** ?',
        ['`tete == queue`', '`(queue + 1) % MAX_FILE == tete`', '`queue == MAX_FILE - 1`', '`(tete + 1) % MAX_FILE == queue`'], [1],
        'On sacrifie une case pour distinguer pleine de vide. `tete == queue` est le test de la file **vide**.'],
      ['Dans le TAD pile, quelles opérations ont une **précondition** ?',
        ['`empiler`', '`depiler`', '`sommet`', '`est_vide`'], [1, 2],
        'On ne peut ni retirer ni lire dans une pile vide : `depiler` et `sommet` sont définies seulement si la pile n\'est pas vide. La limite de taille est un choix d\'implémentation, pas du TAD.'],
      ['On insère 40, 20, 60, 10, 30, 50 dans un ABR vide. Que donne le parcours **postfixe** ?',
        ['10 30 20 50 60 40', '10 20 30 40 50 60', '40 20 10 30 60 50', '10 30 50 20 60 40'], [0],
        'Postfixe : gauche, droite, racine. La deuxième réponse est l\'infixe, la troisième le préfixe.'],
      ['On insère **en tête** 1, puis 2, puis 3, puis 4 dans une liste vide. Que donne le parcours ?',
        ['1 2 3 4', '4 3 2 1', '1 4 3 2', '4 1 2 3'], [1],
        'Chaque nouvelle cellule passe devant : l\'ordre est inversé. Pour garder l\'ordre, il faut insérer en fin.'],
      ['Que calcule `int f(Liste l) { return l == NULL ? 0 : 1 + f(l->suivant); }` ?',
        ['La somme des valeurs', 'Le nombre de cellules', 'La dernière valeur', 'Toujours 1'], [1],
        'Chaque cellule ajoute 1, la liste vide donne 0. Pour la somme, on écrirait `l->valeur + f(l->suivant)`.'],
      ['ABR obtenu par 45, 25, 60, 15, 30, 50, 70. On supprime 45 en le remplaçant par son **prédécesseur**. Nouvelle racine ?',
        ['25', '30', '50', '60'], [1],
        'Le prédécesseur est le maximum du sous-arbre gauche : on va à gauche (25), puis tout à droite (30). Avec le successeur, ce serait 50.'],
      ['On insère 1, 2, 3, 4, 5 dans cet ordre dans un ABR. Hauteur obtenue (racine seule = 0) ?',
        ['2', '3', '4', '5'], [2],
        'Chaque valeur est plus grande que les précédentes : l\'arbre dégénère en liste. 5 nœuds, 4 arcs.'],
      ['On insère 10, 20, 30 dans un arbre **AVL** vide. Quelle est la racine après rééquilibrage ?',
        ['10', '20', '30', 'L\'arbre n\'a pas besoin de rééquilibrage'], [1],
        'Un AVL est un ABR où, en chaque nœud, les hauteurs gauche et droite diffèrent d\'au plus 1. Ici 10 penche à droite de 2 : une **rotation gauche** fait monter 20, avec 10 et 30 pour fils.'],
      ['Liste doublement chaînée : quelle instruction manque pour insérer `n` après `c` ? `n->suivant = c->suivant; n->precedent = c; if (c->suivant) … ; c->suivant = n;`',
        ['`c->suivant->precedent = n`', '`c->precedent = n`', '`n->suivant->suivant = c`', '`c->suivant = n->precedent`'], [0],
        'Le suivant actuel de `c` doit pointer en arrière vers `n`. Il faut le faire **avant** d\'écraser `c->suivant`.'],
      ['Un arbre est rangé dans un tableau, racine à l\'indice 0. Où sont le père et le fils gauche du nœud d\'indice 4 ?',
        ['Père 1, fils gauche 9', 'Père 2, fils gauche 8', 'Père 1, fils gauche 8', 'Père 2, fils gauche 9'], [0],
        'Père : (4 − 1) / 2 = 1 en division entière. Fils gauche : 2 × 4 + 1 = 9. Fils droit : 10.'],
      ['Quelles opérations se font en $O(1)$ ?',
        ['Insérer en tête d\'une liste chaînée', 'Lire le $k$-ième élément d\'une liste chaînée', 'Lire `t[k]` dans un tableau', 'Retirer le maximum d\'un tas'], [0, 2],
        'Lire le $k$-ième d\'une liste oblige à la parcourir : $O(n)$. Retirer le maximum d\'un tas demande une descente : $O(\\log n)$.'],
    ])),
    exercise('Liste doublement chaînée', DOUBLE, [
      {
        id: 'sdc-ex1-16',
        type: 'open',
        prompt: `Écris la fonction \`Liste supprimer(Liste l, int x)\` qui supprime la **première** cellule de valeur \`x\`, libère sa mémoire et renvoie la tête de la liste. Si \`x\` est absent, la liste ne change pas.`,
        solution: `\`\`\`
Liste supprimer(Liste l, int x) {
    Cellule *c = l;
    while (c != NULL && c->valeur != x)
        c = c->suivant;
    if (c == NULL)
        return l;                              /* absent ou liste vide */
    if (c->precedent != NULL)
        c->precedent->suivant = c->suivant;
    else
        l = c->suivant;                        /* on supprime la tete */
    if (c->suivant != NULL)
        c->suivant->precedent = c->precedent;
    free(c);
    return l;
}
\`\`\`

Les quatre cas à vérifier à la main : liste vide, cellule en tête, au milieu, en fin.`,
        criteria: [
          { text: 'Parcours qui teste `c != NULL` **avant** `c->valeur`', points: 1 },
          { text: 'Valeur absente ou liste vide : la liste est renvoyée telle quelle', points: 0.5 },
          { text: 'Cellule en tête : la tête change', points: 0.75 },
          { text: 'Les deux chaînages sont réparés, avec les tests de `NULL`', points: 1.25 },
          { text: '`free(c)` après la réparation, puis `return l`', points: 0.5 },
        ],
        explain: `- Dans \`c != NULL && c->valeur != x\`, l'ordre compte : \`&&\` s'arrête dès que la gauche est fausse.
- La fonction renvoie la tête, donc l'appel s'écrit \`l = supprimer(l, 5);\`. Sinon la tête supprimée resterait utilisée.
- Dessine trois cellules et barre les flèches une à une : c'est plus sûr que d'apprendre le code.`,
      },
    ]),
    exercise('File circulaire', FILE_CIRC, [
      {
        id: 'sdc-ex1-17',
        type: 'open',
        prompt: `Écris la fonction \`int maximum(File f)\` qui renvoie le plus grand élément de la file, **sans la modifier**. On suppose la file non vide. Quelle est sa complexité ?`,
        solution: `\`\`\`
int maximum(File f) {
    int i = (f.tete + 1) % MAX_FILE;      /* premier element */
    int max = f.tab[i];
    while (i != f.queue) {
        i = (i + 1) % MAX_FILE;
        if (f.tab[i] > max)
            max = f.tab[i];
    }
    return max;
}
\`\`\`

On visite chaque élément une fois : $O(n)$.`,
        criteria: [
          { text: 'Départ à `(tete + 1) % MAX_FILE`, pas à `tete` ni à 0', points: 1 },
          { text: 'Maximum initialisé avec un élément de la file', points: 0.5 },
          { text: 'Avance avec le modulo', points: 1 },
          { text: 'Arrêt sur `queue`, dernier élément compris', points: 0.5 },
          { text: 'Complexité $O(n)$', points: 0.5 },
        ],
        explain: `- \`for (i = tete + 1; i <= queue; i++)\` échoue dès que la file a fait le tour du tableau (\`queue < tete\`).
- Initialiser \`max\` à 0 donne un résultat faux si tous les éléments sont négatifs.
- \`f\` est passé par valeur : même en modifiant \`f.tete\`, la file de l'appelant resterait intacte.`,
      },
    ]),
    exercise('Tas et tri par tas', 'On donne le tableau `[12, 7, 25, 9, 30]`, racine à l\'indice 0.', [
      {
        id: 'sdc-ex1-18',
        type: 'open',
        prompt: `1. Transforme-le en **tas max** par la méthode de descente. Donne le tableau après chaque étape.
2. Dessine l'arbre obtenu.`,
        solution: `Les nœuds internes vont de l'indice $\\lfloor 5/2\\rfloor-1=1$ à 0.

| Étape | Tableau |
| --- | --- |
| départ | 12, 7, 25, 9, 30 |
| descendre(1) : 7 échangé avec 30 | 12, **30**, 25, 9, **7** |
| descendre(0) : 12 échangé avec 30 | **30**, **12**, 25, 9, 7 |

12 s'arrête à l'indice 1, car ses fils 9 et 7 sont plus petits.

\`\`\`
        30
       /  \\
     12    25
    /  \\
   9    7
\`\`\``,
        criteria: [
          { text: 'On commence à l\'indice 1, pas à la racine', points: 0.5 },
          { text: 'Première étape juste', points: 0.75 },
          { text: 'Tas final `30, 12, 25, 9, 7`', points: 0.75 },
          { text: 'Arbre dessiné correctement', points: 0.5 },
        ],
        explain: 'On échange toujours avec le **plus grand** des deux fils. Insérer les éléments un par un donne aussi un tas valide, mais pas forcément le même.',
      },
      {
        id: 'sdc-ex1-19',
        type: 'open',
        prompt: `3. À partir de ce tas, déroule le **tri par tas**. Donne le tableau après chaque extraction, en séparant par une barre le tas et la partie triée.
4. Quelle est la complexité du tri ?`,
        solution: `À chaque tour : échanger la racine avec le dernier du tas, réduire le tas, faire descendre la racine.

| Tour | Tas | Partie triée |
| --- | --- | --- |
| 1 | 25, 12, 7, 9 | 30 |
| 2 | 12, 9, 7 | 25, 30 |
| 3 | 9, 7 | 12, 25, 30 |
| 4 | 7 | 9, 12, 25, 30 |

Tableau trié : 7, 9, 12, 25, 30. Complexité : $O(n\\log n)$ dans tous les cas, sans tableau supplémentaire.`,
        criteria: [
          { text: 'Tour 1 juste', points: 0.5 },
          { text: 'Tour 2 juste', points: 0.5 },
          { text: 'Tours 3 et 4 justes', points: 0.75 },
          { text: 'Complexité $O(n\\log n)$', points: 0.75 },
        ],
        explain: 'Un tas **max** donne un tri **croissant**, car le maximum part à la fin à chaque tour. La case libérée n\'appartient plus au tas : ne compare plus avec elle pendant la descente.',
      },
    ]),
  ],
}

const sujet2: Paper = {
  id: 'sdc-s2',
  title: 'Sujet 2',
  summary: 'QCM sur toutes les structures, parenthésage avec une pile, ABR, tri par tas.',
  minutes: 90,
  exercises: [
    exercise('QCM', undefined, qcm('sdc-ex2', [
      ['Quels tableaux représentent un **tas max** ?',
        ['`[90, 70, 80, 40, 60]`', '`[90, 80, 70, 85, 10]`', '`[50, 50, 20]`', '`[10, 20, 30]`'], [0, 2],
        'Vérifie chaque père : indice 0 avec 1 et 2, indice 1 avec 3 et 4. Dans le deuxième, 85 (indice 3) dépasse son père 80. L\'égalité est permise.'],
      ['On évalue avec une pile l\'expression postfixée `6 2 3 * + 4 -`. Résultat ?',
        ['8', '20', '16', '2'], [0],
        '2 × 3 = 6, puis 6 + 6 = 12, puis 12 − 4 = 8. Le premier dépilé est l\'opérande de **droite**.'],
      ['On enfile A, B, C, on défile deux fois, on enfile D, on défile une fois. Que reste-t-il ?',
        ['D', 'A', 'C et D', 'C'], [0],
        'File A B C, puis C, puis C D, puis D. Premier entré, premier sorti.'],
      ['Préfixe : `50 30 20 40 70 60`. C\'est un ABR. Que donne son parcours **infixe** ?',
        ['20 30 40 50 60 70', '20 40 30 60 70 50', '50 70 60 30 40 20', 'On ne peut pas savoir'], [0],
        'L\'infixe d\'un ABR est toujours trié : pas besoin de dessiner l\'arbre.'],
      ['Que fait cette fonction sur un arbre ? `int f(Arbre a) { if (!a) return 0; if (!a->fg && !a->fd) return 1; return f(a->fg) + f(a->fd); }`',
        ['Elle compte les nœuds', 'Elle compte les feuilles', 'Elle calcule la hauteur', 'Elle compte les nœuds à deux fils'], [1],
        'Seul un nœud sans fils renvoie 1. Les nœuds internes ne font qu\'additionner.'],
      ['Combien de nœuds au maximum dans un arbre binaire de hauteur 3 (racine seule = 0) ?',
        ['7', '8', '15', '16'], [2],
        'Niveaux 0 à 3 : 1 + 2 + 4 + 8 = 15, soit $2^{h+1}-1$.'],
      ['Après `p = malloc(sizeof(Cellule)); free(p);`, que peut-on faire ?',
        ['Lire `p->valeur`', 'Affecter `p = NULL`', 'Appeler encore `free(p)`', 'Réutiliser `p` pour un nouveau `malloc`'], [1, 3],
        'Après `free`, la zone ne t\'appartient plus : la lire ou la libérer deux fois est un comportement indéfini. La **variable** `p`, elle, reste utilisable.'],
      ['Une fonction `void ajouter(Liste l, int x)` insère en tête, sans rien renvoyer. Que voit l\'appelant ?',
        ['La nouvelle cellule en tête', 'Sa liste inchangée', 'Une liste vide', 'Une erreur de compilation'], [1],
        '`l` est une **copie** du pointeur de tête. Il faut renvoyer la nouvelle tête ou recevoir un `Liste *`.'],
      ['ABR obtenu par 50, 30, 80, 20, 40, 70, 90, 35. On supprime 30 en le remplaçant par son **successeur**. Qui prend sa place ?',
        ['20', '35', '40', '50'], [1],
        'Le successeur est le minimum du sous-arbre droit : à droite 40, puis à gauche 35.'],
      ['Combien de comparaisons de clés pour chercher 35 dans l\'ABR précédent (avant suppression) ?',
        ['3', '4', '5', '8'], [1],
        'On compare avec 50, 30, 40 puis 35 : une par niveau traversé.'],
      ['Dans quels cas un parcours en **largeur** est-il programmé naturellement ?',
        ['Avec une pile', 'Avec une file', 'Avec un tas', 'Avec une liste triée'], [1],
        'On défile un nœud, on l\'affiche, on enfile ses fils : les niveaux sortent dans l\'ordre. Une pile donne un parcours en profondeur.'],
      ['On insère 30, 20, 10 dans un arbre **AVL** vide. Quelle rotation est nécessaire ?',
        ['Rotation droite autour de 30', 'Rotation gauche autour de 30', 'Double rotation', 'Aucune'], [0],
        'Les trois nœuds penchent à gauche. Une rotation **droite** fait monter 20, avec 10 et 30 pour fils. Les AVL gardent une hauteur en $O(\\log n)$.'],
      ['File circulaire, `MAX_FILE = 6`, `tete = queue = 4`. On enfile deux éléments. Où sont-ils ?',
        ['Cases 4 et 5', 'Cases 5 et 0', 'Cases 5 et 6', 'Cases 0 et 1'], [1],
        '`queue` avance **avant** l\'écriture : (4+1) % 6 = 5, puis (5+1) % 6 = 0.'],
      ['Que contient le fichier `pile.h` dans l\'organisation en modules ?',
        ['Les prototypes', 'Le corps des fonctions', 'La définition du type', 'La fonction `main`'], [0, 2],
        'Le `.h` montre l\'interface, le `.c` contient l\'implémentation, `main.c` l\'utilise.'],
      ['Quelle est la complexité de la construction d\'un ABR en insérant $n$ valeurs **déjà triées** ?',
        ['$O(n)$', '$O(n\\log n)$', '$O(n^2)$', '$O(\\log n)$'], [2],
        'L\'arbre dégénère : la $k$-ième insertion descend $k-1$ niveaux. Total : $1+2+\\dots+(n-1)$, de l\'ordre de $n^2$.'],
    ])),
    exercise('Application des piles', PILE, [
      {
        id: 'sdc-ex2-16',
        type: 'open',
        prompt: `Écris la fonction \`int bien_parenthesee(const char *s)\` qui renvoie 1 si les parenthèses \`( )\` et les crochets \`[ ]\` de la chaîne sont bien ouverts et fermés, 0 sinon. Les autres caractères sont ignorés.

Exemples : \`"(a[i]+2)"\` donne 1. \`"(a[i)]"\`, \`"(("\` et \`")("\` donnent 0.`,
        solution: `\`\`\`
int bien_parenthesee(const char *s) {
    Pile p = pile_vide();
    int i;
    for (i = 0; s[i] != '\\0'; i++) {
        if (s[i] == '(' || s[i] == '[') {
            p = empiler(p, s[i]);
        } else if (s[i] == ')' || s[i] == ']') {
            if (est_vide(p))
                return 0;                          /* rien a fermer */
            if (s[i] == ')' && sommet(p) != '(')
                return 0;
            if (s[i] == ']' && sommet(p) != '[')
                return 0;
            p = depiler(p);
        }
    }
    return est_vide(p);                            /* tout est ferme ? */
}
\`\`\``,
        criteria: [
          { text: 'Parcours de la chaîne jusqu\'à `\'\\0\'`', points: 0.5 },
          { text: 'Empiler chaque ouvrante', points: 0.75 },
          { text: 'Tester la pile vide **avant** de lire le sommet', points: 1 },
          { text: 'Vérifier que la fermante correspond au sommet, puis dépiler', points: 1 },
          { text: 'À la fin, renvoyer `est_vide(p)`', points: 0.75 },
        ],
        explain: `- Compter les ouvrantes et les fermantes ne suffit pas : \`)(\` et \`(a[i)]\` ont le bon compte mais sont faux.
- \`empiler\` et \`depiler\` **renvoient** la pile : sans \`p = …\`, rien ne change.`,
      },
    ]),
    exercise('Arbre binaire de recherche', ARBRE, [
      {
        id: 'sdc-ex2-17',
        type: 'open',
        prompt: `Écris la fonction récursive \`int compter_superieurs(Arbre a, int x)\` qui renvoie le nombre de valeurs **strictement supérieures** à \`x\` dans un ABR. Elle doit utiliser la propriété des ABR pour ne pas visiter les parties inutiles.`,
        solution: `\`\`\`
int compter_superieurs(Arbre a, int x) {
    if (a == NULL)
        return 0;
    if (a->valeur <= x)
        return compter_superieurs(a->fd, x);
    return 1 + compter_superieurs(a->fg, x) + compter_superieurs(a->fd, x);
}
\`\`\`

Si la racine est $\\le x$, tout son sous-arbre gauche l'est aussi : on ne le visite pas.`,
        criteria: [
          { text: 'Cas de base `a == NULL` qui renvoie 0', points: 0.75 },
          { text: 'Racine ≤ x : appel seulement à droite', points: 1 },
          { text: 'Racine > x : 1 + gauche + droite', points: 1 },
          { text: 'Les résultats des appels sont renvoyés', points: 0.75 },
        ],
        explain: 'Quand la racine est > x, il faut **quand même** aller à gauche : elle peut contenir des valeurs entre x et la racine. Sans la propriété des ABR, on visiterait tous les nœuds : même résultat, mais toujours $O(n)$.',
      },
    ]),
    exercise('Tas et tri par tas', 'On donne le tableau `[8, 21, 5, 17, 30, 11]`, racine à l\'indice 0.', [
      {
        id: 'sdc-ex2-18',
        type: 'open',
        prompt: `1. Construis le **tas max** par descentes successives. Donne le tableau après chaque étape.
2. Écris la condition que doit vérifier chaque indice \`i\` pour que \`t\` soit un tas max de taille \`n\`.`,
        solution: `Nœuds internes : de l'indice $\\lfloor 6/2\\rfloor-1=2$ à 0.

| Étape | Tableau |
| --- | --- |
| départ | 8, 21, 5, 17, 30, 11 |
| descendre(2) : 5 et 11 | 8, 21, **11**, 17, 30, **5** |
| descendre(1) : 21 et 30 | 8, **30**, 11, 17, **21**, 5 |
| descendre(0) : 8 et 30, puis 8 et 21 | **30**, **21**, 11, 17, **8**, 5 |

Condition : \`t[i] >= t[2*i+1]\` si \`2*i+1 < n\`, et \`t[i] >= t[2*i+2]\` si \`2*i+2 < n\`.`,
        criteria: [
          { text: 'Ordre des descentes : indices 2, 1, 0', points: 0.5 },
          { text: 'Deux premières étapes justes', points: 0.75 },
          { text: 'Double échange de 8 et tas final `30, 21, 11, 17, 8, 5`', points: 0.75 },
          { text: 'Condition du tas avec les bornes', points: 0.75 },
        ],
        explain: 'La descente ne s\'arrête pas au premier échange : continue tant qu\'un fils est plus grand.',
      },
      {
        id: 'sdc-ex2-19',
        type: 'open',
        prompt: '3. Déroule le **tri par tas** à partir de ce tas : donne le tas et la partie triée après chaque extraction.',
        solution: `| Tour | Tas | Partie triée |
| --- | --- | --- |
| 1 | 21, 17, 11, 5, 8 | 30 |
| 2 | 17, 8, 11, 5 | 21, 30 |
| 3 | 11, 8, 5 | 17, 21, 30 |
| 4 | 8, 5 | 11, 17, 21, 30 |
| 5 | 5 | 8, 11, 17, 21, 30 |`,
        criteria: [
          { text: 'Tour 1 juste', points: 0.75 },
          { text: 'Tour 2 juste', points: 0.75 },
          { text: 'Tours 3 à 5 justes', points: 0.75 },
        ],
        explain: 'Au tour 1, 5 monte à la racine, descend à gauche (21), puis encore à gauche (17). Contrôle rapide : à chaque tour, la racine du tas doit être le plus grand nombre restant.',
      },
    ]),
  ],
}

export const papers: Paper[] = [sujet1, sujet2]
