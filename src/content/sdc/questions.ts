import type { Question } from '../../types'

/**
 * Original questions. Every `language: 'c'` question is compiled and run by
 * `python scripts/verify_c.py` (blanks filled with the first accepted answer).
 * Conventions follow the course style: functional stack/queue (struct passed by
 * value), `Cellule`/`Liste` for lists, `Noeud`/`Arbre_Binaire` for trees.
 */
const R = String.raw

export const questions: Question[] = [
  /* ---------- TAD et structures ---------- */
  {
    id: 'sdc-t01',
    type: 'qcm',
    topic: 'TAD',
    prompt: 'Un type abstrait de données (TAD) spécifie',
    choices: [
      'les opérations, leurs préconditions et leurs axiomes, sans imposer l\'implémentation',
      'la manière exacte dont les données sont stockées en mémoire',
      'seulement le code C de chaque fonction',
      'uniquement les types des variables',
    ],
    answer: [0],
    explain: 'Un TAD dit **ce que** fait la structure, pas **comment**. On peut changer d\'implémentation (tableau, liste chaînée) sans modifier le code client.',
  },
  {
    id: 'sdc-t02',
    type: 'qcm',
    topic: 'TAD',
    prompt: 'Que contient le fichier d\'en-tête `pile.h` d\'un TAD ?',
    choices: [
      'Les définitions des types et les prototypes des opérations (avec une garde d\'inclusion)',
      'Le corps complet de toutes les fonctions',
      'La fonction `main`',
      'Les résultats des tests',
    ],
    answer: [0],
    explain: '`.h` = interface (types + prototypes). `.c` = implémentation. `main.c` = utilisation. La garde `#ifndef ... #define ... #endif` évite les doubles inclusions.',
  },
  {
    id: 'sdc-t03',
    type: 'code',
    topic: 'TAD',
    language: 'c',
    prompt: 'Complète la garde d\'inclusion de `pile.h`.',
    code: R`#___ PILE_H
#define PILE_H
/* types et prototypes */
#endif`,
    blanks: [['ifndef']],
    explain: '`#ifndef PILE_H` : si la macro n\'est pas encore définie, on inclut le contenu ; `#define PILE_H` la définit pour éviter une seconde inclusion.',
  },
  {
    id: 'sdc-s01',
    type: 'qcm',
    topic: 'Structures et pointeurs',
    prompt: 'Soit `Contact *p = &c;`. Quelle écriture est équivalente à `p->age = 21;` ?',
    choices: ['`(*p).age = 21;`', '`*p.age = 21;`', '`p.age = 21;`', '`&p->age = 21;`'],
    answer: [0],
    explain: '`p->champ` est un raccourci de `(*p).champ`. Sans parenthèses, `*p.age` signifie `*(p.age)` : erreur.',
  },
  {
    id: 'sdc-s02',
    type: 'qcm',
    topic: 'Structures et pointeurs',
    prompt: '`void f(Pile p) { p.sommet = -1; }` est appelée avec `f(ma_pile);`. Que devient `ma_pile.sommet` ?',
    choices: [
      'Il vaut -1',
      'Il est inchangé : `f` modifie une copie (passage par valeur)',
      'Erreur de compilation',
      'Il vaut 0',
    ],
    answer: [1],
    explain: 'Les structures sont passées **par valeur**. Pour modifier l\'original : passer un pointeur (`Pile *p`) ou renvoyer la pile modifiée (style du cours : `Pile empiler(Pile p, Element e)`).',
  },
  {
    id: 'sdc-s03',
    type: 'qcm',
    topic: 'Structures et pointeurs',
    prompt: 'Un programme alloue des cellules avec `malloc` mais n\'appelle jamais `free`. Quel est le problème ?',
    choices: [
      'Une fuite mémoire : la mémoire reste réservée jusqu\'à la fin du programme',
      'Une erreur de syntaxe',
      'Les valeurs sont perdues',
      'Aucun, la mémoire est libérée automatiquement à chaque fonction',
    ],
    answer: [0],
    explain: 'La mémoire du **tas** n\'est pas libérée automatiquement : chaque `malloc` doit correspondre à un `free`.',
  },
  {
    id: 'sdc-s04',
    type: 'code',
    topic: 'Structures et pointeurs',
    language: 'c',
    prompt: 'Réserve la mémoire pour un nœud.',
    code: R`typedef struct Noeud { int val; struct Noeud *suiv; } Noeud;
Noeud *n = (Noeud *) malloc(sizeof(___));`,
    blanks: [['Noeud', 'struct Noeud']],
    explain: '`sizeof(Noeud)` donne la taille d\'un nœud, pas celle d\'un pointeur. (Piège : `sizeof(Noeud *)` ne réserve que la taille d\'un pointeur.)',
  },
  /* ---------- Listes ---------- */
  {
    id: 'sdc-l01',
    type: 'code',
    topic: 'Listes',
    language: 'c',
    prompt: 'Insertion en tête d\'une liste simple.',
    code: R`typedef int Element;
typedef struct Cellule { Element valeur; struct Cellule *suivant; } Cellule;
typedef Cellule *Liste;

Liste inserer_tete(Liste l, Element e) {
    Cellule *c = (Cellule *) ___(sizeof(Cellule));
    c->valeur = e;
    c->suivant = ___;
    return ___;
}`,
    blanks: [['malloc'], ['l'], ['c']],
    explain: 'On alloue, on chaîne la nouvelle cellule vers l\'ancienne tête (`c->suivant = l`) et la nouvelle cellule devient la tête (`return c`). Coût $O(1)$.',
  },
  {
    id: 'sdc-l02',
    type: 'code',
    topic: 'Listes',
    language: 'c',
    prompt: 'Supprime la cellule de tête (et libère-la).',
    code: R`Liste supprimer_tete(Liste l) {
    if (l == NULL) return NULL;
    Cellule *tmp = l;
    l = l->___;
    free(___);
    return l;
}`,
    blanks: [['suivant'], ['tmp']],
    explain: 'On garde la cellule dans `tmp`, on avance la tête, puis on libère `tmp`. Libérer `l` après l\'avoir avancé libérerait la mauvaise cellule.',
  },
  {
    id: 'sdc-l03',
    type: 'code',
    topic: 'Listes',
    language: 'c',
    prompt: 'Teste si `e` appartient à la liste.',
    code: R`int appartient(Liste l, Element e) {
    Cellule *p;
    for (p = l; p != ___; p = p->___)
        if (p->valeur == e) return 1;
    return 0;
}`,
    blanks: [['NULL'], ['suivant']],
    explain: 'Parcours classique : on avance tant que `p != NULL`. Coût $O(n)$.',
  },
  {
    id: 'sdc-l04',
    type: 'code',
    topic: 'Listes',
    language: 'c',
    prompt: 'Longueur d\'une liste (récursif).',
    code: R`int longueur(Liste l) {
    if (l == NULL) return ___;
    return 1 + longueur(l->___);
}`,
    blanks: [['0'], ['suivant']],
    explain: 'Cas de base : liste vide = 0. Cas général : 1 + longueur du reste.',
  },
  {
    id: 'sdc-l05',
    type: 'code',
    topic: 'Listes',
    language: 'c',
    prompt: 'Insertion en **fin** de liste.',
    code: R`Liste inserer_fin(Liste l, Element e) {
    Cellule *n = (Cellule *) malloc(sizeof(Cellule));
    n->valeur = e;
    n->suivant = NULL;
    if (l == NULL) return n;
    Cellule *p = l;
    while (p->suivant != ___) p = p->suivant;
    p->suivant = ___;
    return l;
}`,
    blanks: [['NULL'], ['n']],
    explain: 'On s\'arrête sur la **dernière** cellule (`p->suivant == NULL`), pas après. Coût $O(n)$ sans pointeur de queue. Le cas liste vide est traité à part.',
  },
  {
    id: 'sdc-l06',
    type: 'code',
    topic: 'Listes',
    language: 'c',
    prompt: 'Inverse une liste en retournant chaque lien.',
    code: R`Liste inverser(Liste l) {
    Cellule *prec = NULL, *cour = l, *suiv;
    while (cour != NULL) {
        suiv = cour->suivant;
        cour->suivant = ___;
        prec = ___;
        cour = suiv;
    }
    return ___;
}`,
    blanks: [['prec'], ['cour'], ['prec']],
    explain: 'On sauvegarde le suivant, on retourne le lien vers `prec`, puis on avance. À la fin `cour == NULL` et `prec` est la nouvelle tête.',
  },
  {
    id: 'sdc-l07',
    type: 'qcm',
    topic: 'Listes',
    prompt: 'On insère successivement 1, 2, 3 **en tête** d\'une liste initialement vide. Quel est le contenu de la liste, de la tête à la fin ?',
    choices: ['1, 2, 3', '3, 2, 1', '2, 1, 3', '1, 3, 2'],
    answer: [1],
    explain: 'Chaque nouvel élément devient la tête : après 1 → (1) ; après 2 → (2, 1) ; après 3 → (3, 2, 1).',
  },
  {
    id: 'sdc-l08',
    type: 'qcm',
    topic: 'Complexité',
    prompt: 'Complexité de l\'insertion **en fin** d\'une liste simple dont on ne garde que le pointeur de tête ?',
    choices: ['$O(1)$', '$O(\\log n)$', '$O(n)$', '$O(n^2)$'],
    answer: [2],
    explain: 'Il faut parcourir toute la liste pour atteindre la dernière cellule. Avec un pointeur de queue ce serait $O(1)$.',
  },
  {
    id: 'sdc-l09',
    type: 'qcm',
    topic: 'Complexité',
    prompt: 'Quelle opération est $O(1)$ sur une liste simplement chaînée (pointeur de tête seul) ?',
    choices: ['Accéder au $k$-ième élément', 'Rechercher un élément', 'Supprimer la tête', 'Insérer en fin'],
    answer: [2],
    explain: 'Supprimer la tête ne demande aucun parcours. Les trois autres sont en $O(n)$.',
  },
  {
    id: 'sdc-l10',
    type: 'qcm',
    topic: 'Listes',
    prompt: 'Que se passe-t-il avec `Liste l = NULL; printf("%d", l->valeur);` ?',
    choices: [
      'Il affiche 0',
      'Comportement indéfini (en pratique, plantage) : on déréférence NULL',
      'Erreur de compilation',
      'Il affiche NULL',
    ],
    answer: [1],
    explain: 'Il faut **toujours** tester `l != NULL` avant d\'accéder à un champ. La liste vide est représentée par `NULL`.',
  },
  {
    id: 'sdc-l11',
    type: 'qcm',
    topic: 'Listes',
    prompt: 'Quel est l\'avantage principal d\'une liste **doublement** chaînée ?',
    choices: [
      'On parcourt dans les deux sens et on supprime une cellule donnée sans parcours depuis la tête',
      'Elle utilise moins de mémoire',
      'L\'accès par indice devient $O(1)$',
      'Elle est toujours triée',
    ],
    answer: [0],
    explain: 'Chaque cellule connaît son prédécesseur. Prix : un pointeur de plus par cellule et plus de liens à maintenir.',
  },
  {
    id: 'sdc-l12',
    type: 'code',
    topic: 'Listes',
    language: 'c',
    prompt: 'Insère la cellule `n` **après** la cellule `c` dans une liste doublement chaînée.',
    code: R`typedef struct DCell { int val; struct DCell *precedent, *suivant; } DCell;

void inserer_apres(DCell *c, DCell *n) {
    n->suivant = c->suivant;
    n->precedent = ___;
    if (c->suivant != NULL) c->suivant->precedent = ___;
    c->suivant = ___;
}`,
    blanks: [['c'], ['n'], ['n']],
    explain: 'Ordre important : on relie d\'abord `n` à ses deux voisins, puis on met à jour le voisin de droite (s\'il existe), et seulement à la fin `c->suivant`, sinon on perd l\'ancien suivant.',
  },
  {
    id: 'sdc-l13',
    type: 'qcm',
    topic: 'Listes',
    prompt: 'Tableau ou liste chaînée : quel est l\'avantage du **tableau** ?',
    choices: [
      'Accès direct à un élément par son indice en $O(1)$',
      'Insertion au milieu en $O(1)$',
      'Taille variable sans copie',
      'Pas de gaspillage de mémoire par élément',
    ],
    answer: [0],
    explain: 'Le tableau gagne sur l\'accès par indice (et la localité mémoire). La liste gagne sur l\'insertion en tête et la taille dynamique.',
  },
  /* ---------- Piles ---------- */
  {
    id: 'sdc-p01',
    type: 'math',
    topic: 'Piles',
    prompt: 'Sur une pile vide : `empiler(1)`, `empiler(2)`, `empiler(3)`, `depiler`. Que vaut ensuite `sommet` ?',
    answer: '2',
    explain: 'Après 3 empilements la pile est (1, 2, 3) avec 3 au sommet. `depiler` retire 3. Le sommet est 2.',
  },
  {
    id: 'sdc-p02',
    type: 'math',
    topic: 'Piles',
    prompt: 'Sur une pile vide : `empiler(1)`, `empiler(2)`, `depiler`, `empiler(3)`, `depiler`, `depiler`. Combien d\'éléments reste-t-il ?',
    answer: '0',
    explain: 'Contenus successifs : (1) ; (1,2) ; (1) ; (1,3) ; (1) ; (). La pile est vide.',
  },
  {
    id: 'sdc-p03',
    type: 'code',
    topic: 'Piles',
    language: 'c',
    prompt: 'Empiler sur une pile statique (style du cours, pile passée par valeur).',
    code: R`#define MAX_PILE 8
typedef int Element;
typedef struct { Element elements[MAX_PILE]; int sommet; } Pile;

Pile empiler(Pile p, Element e) {
    if (p.sommet == ___) { printf("pile pleine\n"); return p; }
    p.sommet___;
    p.elements[p.sommet] = e;
    return p;
}`,
    blanks: [['MAX_PILE-1', 'MAX_PILE - 1'], ['++']],
    explain: 'Une pile de capacité `MAX_PILE` est pleine quand `sommet == MAX_PILE - 1` (indices 0 à `MAX_PILE-1`). On incrémente le sommet **avant** d\'écrire.',
  },
  {
    id: 'sdc-p04',
    type: 'code',
    topic: 'Piles',
    language: 'c',
    prompt: 'Test de pile vide et accès au sommet (pile initialisée avec `sommet = -1`).',
    code: R`int est_vide(Pile p) {
    return p.sommet == ___;
}
Element sommet(Pile p) {
    return p.elements[p.___];
}`,
    blanks: [['-1'], ['sommet']],
    explain: 'La pile vide est codée par `sommet == -1`. Le sommet est l\'élément d\'indice `sommet` (précondition : pile non vide).',
  },
  {
    id: 'sdc-p05',
    type: 'code',
    topic: 'Piles',
    language: 'c',
    prompt: 'Vérifie le **parenthésage** d\'une expression avec une pile de caractères.',
    code: R`int parenthesage(const char *s) {
    char pile[100];
    int sommet = -1;
    for (int i = 0; s[i] != '\0'; i++) {
        if (s[i] == '(') pile[++sommet] = '(';
        else if (s[i] == ')') {
            if (sommet == ___) return 0;   /* ')' sans '(' */
            sommet___;
        }
    }
    return sommet == ___;                  /* toutes fermées ? */
}`,
    blanks: [['-1'], ['--'], ['-1']],
    explain: 'On empile chaque `(`. Sur `)`, si la pile est vide : erreur ; sinon on dépile. À la fin, la pile doit être **vide** (sinon il reste des `(` non fermées).',
  },
  {
    id: 'sdc-p06',
    type: 'code',
    topic: 'Piles',
    language: 'c',
    prompt: 'Évalue une expression **postfixée** à chiffres simples (opérandes empilées, opérateurs binaires).',
    code: R`int evaluer(const char *expr) {
    int pile[50], sommet = -1;
    for (int i = 0; expr[i] != '\0'; i++) {
        char c = expr[i];
        if (c >= '0' && c <= '9') pile[++sommet] = c - '0';
        else if (c != ' ') {
            int b = pile[sommet--];
            int a = pile[___];
            switch (c) {
                case '+': pile[sommet] = a + b; break;
                case '-': pile[sommet] = a ___ b; break;
                case '*': pile[sommet] = a * b; break;
            }
        }
    }
    return pile[___];
}`,
    blanks: [['sommet'], ['-'], ['sommet', '0']],
    explain: 'Le **deuxième** opérande `b` est dépilé en premier, puis `a` (sommet actuel) ; le résultat remplace `a`. Pour `-`, l\'ordre compte : `a - b`. À la fin il reste une seule valeur au sommet (indice 0).',
  },
  {
    id: 'sdc-p07',
    type: 'math',
    topic: 'Piles',
    prompt: 'Évalue l\'expression postfixée `3 4 + 2 *`.',
    answer: '14',
    explain: '`3 4 +` donne 7 ; `7 2 *` donne 14. Avec une pile : empiler 3, 4 ; `+` dépile 4 puis 3, empile 7 ; empiler 2 ; `*` donne 14.',
  },
  {
    id: 'sdc-p08',
    type: 'math',
    topic: 'Piles',
    prompt: 'Évalue l\'expression postfixée `5 1 2 + 4 * + 3 -`.',
    answer: '14',
    explain: '`1 2 +` = 3 ; `3 4 *` = 12 ; `5 12 +` = 17 ; `17 3 -` = 14. (Infixe : $5+(1+2)\\times4-3$.)',
  },
  {
    id: 'sdc-p09',
    type: 'qcm',
    topic: 'Piles',
    prompt: 'L\'expression `((3+6) / (5+9)` est-elle bien parenthésée, et pourquoi ?',
    choices: [
      'Oui, il y a deux parenthèses ouvrantes de chaque côté',
      'Non : il reste une parenthèse ouvrante non fermée (la pile n\'est pas vide à la fin)',
      'Non : il y a une fermante sans ouvrante',
      'Oui, car les opérateurs sont corrects',
    ],
    answer: [1],
    explain: 'Ouvrantes : 3 ; fermantes : 2. À la fin, une `(` reste dans la pile : mal parenthésée.',
  },
  {
    id: 'sdc-p10',
    type: 'qcm',
    topic: 'Piles',
    prompt: 'Quelle structure convient pour « annuler la dernière action » (Ctrl+Z) ?',
    choices: ['Une pile (LIFO)', 'Une file (FIFO)', 'Un arbre binaire de recherche', 'Un tas'],
    answer: [0],
    explain: 'On veut défaire d\'abord la **dernière** action : dernier entré, premier sorti. Une file servirait pour une attente (impression).',
  },
  /* ---------- Files ---------- */
  {
    id: 'sdc-f01',
    type: 'qcm',
    topic: 'Files',
    prompt: 'On enfile A, B, C dans une file vide, puis on défile une fois. Que renvoie `tete` ?',
    choices: ['A', 'B', 'C', 'La file est vide'],
    answer: [1],
    explain: 'FIFO : A sort en premier. Il reste (B, C), la tête est B.',
  },
  {
    id: 'sdc-f02',
    type: 'qcm',
    topic: 'Files',
    prompt: 'File statique **linéaire** (`MAX_FILE = 7`, `tete = queue = -1` au départ). On enfile 7 éléments, puis on en défile 3. Peut-on enfiler un nouvel élément ?',
    choices: [
      'Oui, il reste 3 cases libres',
      'Non : `queue == MAX_FILE - 1`, les cases libérées au début ne sont pas réutilisées',
      'Oui, après un décalage automatique',
      'Seulement si on fait `free`',
    ],
    answer: [1],
    explain: 'C\'est le défaut de la file linéaire. La **file circulaire** (modulo) réutilise ces cases.',
  },
  {
    id: 'sdc-f03',
    type: 'math',
    topic: 'Files',
    prompt: 'File circulaire (convention : `tete` précède le premier élément, pleine quand `(queue+1)%MAX == tete`) avec `MAX_FILE = 8`. Combien d\'éléments au maximum peut-elle contenir ?',
    answer: '7',
    explain: 'Une case reste inutilisée pour distinguer « pleine » de « vide » (`tete == queue`). Capacité : `MAX_FILE - 1 = 7`.',
  },
  {
    id: 'sdc-f04',
    type: 'math',
    topic: 'Files',
    prompt: 'File circulaire, `MAX_FILE = 5`, `queue = 4`. Quelle est la valeur de `queue` après `enfiler` (si la file n\'est pas pleine) ?',
    answer: '0',
    explain: '`queue = (4 + 1) % 5 = 0` : on revient au début du tableau.',
  },
  {
    id: 'sdc-f05',
    type: 'code',
    topic: 'Files',
    language: 'c',
    prompt: 'Enfiler dans une file circulaire.',
    code: R`#define MAX_FILE 5
typedef int Element;
typedef struct { Element tab[MAX_FILE]; int tete; int queue; } File;

File enfiler(File f, Element e) {
    if ((f.queue + 1) % MAX_FILE == f.___) { printf("file pleine\n"); return f; }
    f.queue = (f.queue + 1) ___ MAX_FILE;
    f.tab[f.___] = e;
    return f;
}`,
    blanks: [['tete'], ['%'], ['queue']],
    explain: 'Pleine si l\'avance de `queue` la ferait rejoindre `tete`. Le modulo ramène l\'indice à 0 après `MAX_FILE-1`. On écrit à la **nouvelle** position de la queue.',
  },
  {
    id: 'sdc-f06',
    type: 'code',
    topic: 'Files',
    language: 'c',
    prompt: 'Défiler dans la même file circulaire.',
    code: R`File defiler(File f) {
    if (f.tete == f.___) return f;          /* file vide */
    f.tete = (f.tete + 1) % ___;
    return f;
}`,
    blanks: [['queue'], ['MAX_FILE']],
    explain: 'Vide : `tete == queue`. Défiler avance `tete` (circulairement) ; l\'élément « sorti » est celui qui était juste après `tete`.',
  },
  {
    id: 'sdc-f07',
    type: 'code',
    topic: 'Files',
    language: 'c',
    prompt: 'Lire la tête d\'une file circulaire (précondition : non vide).',
    code: R`Element tete(File f) {
    return f.tab[(f.tete + ___) % MAX_FILE];
}`,
    blanks: [['1']],
    explain: 'Avec cette convention `tete` est la position qui **précède** le premier élément : le premier est en `(tete + 1) % MAX_FILE`.',
  },
  {
    id: 'sdc-f08',
    type: 'qcm',
    topic: 'Files',
    prompt: 'Associe : impression de documents, parenthésage, parcours en largeur d\'un arbre. Quelles structures ?',
    choices: ['file, pile, file', 'pile, pile, file', 'file, file, pile', 'pile, file, pile'],
    answer: [0],
    explain: 'Impression : on traite dans l\'ordre d\'arrivée (**file**). Parenthésage : dernier `(` ouvert, premier fermé (**pile**). Largeur : niveau par niveau (**file**).',
  },
  {
    id: 'sdc-f09',
    type: 'qcm',
    topic: 'Files',
    prompt: 'File dynamique (liste chaînée) : que faut-il garder pour que `enfiler` soit en $O(1)$ ?',
    choices: [
      'Un pointeur sur la tête uniquement',
      'Un pointeur sur la tête et un pointeur sur la queue',
      'Un compteur seulement',
      'Un tableau auxiliaire',
    ],
    answer: [1],
    explain: 'Sans pointeur de queue, enfiler en fin demanderait un parcours $O(n)$.',
  },
  /* ---------- Arbres ---------- */
  {
    id: 'sdc-a01',
    type: 'qcm',
    topic: 'Arbres',
    prompt:
      'Arbre binaire : racine 8 ; fils gauche 3 (qui a pour fils 1 à gauche et 6 à droite) ; fils droit 10 (qui n\'a qu\'un fils droit, 14). Quel est son parcours **préfixe** ?',
    choices: ['8 3 1 6 10 14', '1 3 6 8 10 14', '1 6 3 14 10 8', '8 3 10 1 6 14'],
    answer: [0],
    explain: 'Préfixe : racine, sous-arbre gauche, sous-arbre droit : 8, puis (3 1 6), puis (10 14).',
  },
  {
    id: 'sdc-a02',
    type: 'qcm',
    topic: 'Arbres',
    prompt: 'Même arbre (8 ; 3[1, 6] ; 10[-, 14]). Quel est son parcours **infixe** ?',
    choices: ['8 3 1 6 10 14', '1 3 6 8 10 14', '1 6 3 14 10 8', '14 10 8 6 3 1'],
    answer: [1],
    explain: 'Infixe : gauche, racine, droite : (1 3 6), 8, (10 14). C\'est aussi un ABR : l\'infixe est trié.',
  },
  {
    id: 'sdc-a03',
    type: 'qcm',
    topic: 'Arbres',
    prompt: 'Même arbre. Quel est son parcours **postfixe** ?',
    choices: ['8 3 1 6 10 14', '1 3 6 8 10 14', '1 6 3 14 10 8', '6 1 3 14 10 8'],
    answer: [2],
    explain: 'Postfixe : gauche, droite, racine : (1 6 3), (14 10), 8.',
  },
  {
    id: 'sdc-a04',
    type: 'math',
    topic: 'Arbres',
    prompt: 'Même arbre : quelle est sa **taille** (nombre de nœuds) ?',
    answer: '6',
    explain: 'Nœuds : 8, 3, 10, 1, 6, 14.',
  },
  {
    id: 'sdc-a05',
    type: 'math',
    topic: 'Arbres',
    prompt: 'Même arbre : quelle est sa **hauteur** (en arcs, arbre réduit à la racine = 0) ?',
    answer: '2',
    explain: 'Plus long chemin : 8 → 3 → 1 (2 arcs), ou 8 → 10 → 14 (2 arcs).',
  },
  {
    id: 'sdc-a06',
    type: 'math',
    topic: 'Arbres',
    prompt: 'Même arbre stocké dans un tableau (racine à l\'indice 0, fils gauche en $2i+1$, fils droit en $2i+2$). À quel indice se trouve 14 ?',
    answer: '6',
    hint: '10 est à l\'indice 2 et 14 est son fils **droit**.',
    explain: '10 est le fils droit de la racine : indice 2. Son fils droit : $2\\times2+2=6$. La case 5 (fils gauche de 10) reste vide.',
  },
  {
    id: 'sdc-a07',
    type: 'math',
    topic: 'Arbres',
    prompt: 'Dans la représentation par tableau, quel est l\'indice du **fils gauche** du nœud d\'indice 5 ?',
    answer: '11',
    explain: '$2i+1=2\\times5+1=11$ (le fils droit est en 12).',
  },
  {
    id: 'sdc-a08',
    type: 'math',
    topic: 'Arbres',
    prompt: 'Dans la représentation par tableau, quel est l\'indice du **père** du nœud d\'indice 9 ?',
    answer: '4',
    explain: 'Père de $i$ : $\\lfloor(i-1)/2\\rfloor=\\lfloor8/2\\rfloor=4$.',
  },
  {
    id: 'sdc-a09',
    type: 'math',
    topic: 'Arbres',
    prompt: 'Combien de nœuds a un arbre binaire **complet** de hauteur 4 (en arcs) ?',
    answer: '31',
    explain: '$2^{h+1}-1=2^5-1=31$.',
  },
  {
    id: 'sdc-a10',
    type: 'code',
    topic: 'Arbres',
    language: 'c',
    prompt: 'Taille d\'un arbre binaire (nombre de nœuds).',
    code: R`typedef int Element;
typedef struct arbre { Element valeur; struct arbre *fg, *fd; } Noeud;
typedef Noeud *Arbre_Binaire;

int taille(Arbre_Binaire a) {
    if (a == NULL) return ___;
    return 1 + taille(a->___) + taille(a->fd);
}`,
    blanks: [['0'], ['fg']],
    explain: 'Arbre vide : 0. Sinon : la racine (1) + les tailles des deux sous-arbres.',
  },
  {
    id: 'sdc-a11',
    type: 'code',
    topic: 'Arbres',
    language: 'c',
    prompt: 'Hauteur d\'un arbre binaire (arbre vide : $-1$, feuille : 0).',
    code: R`int hauteur(Arbre_Binaire a) {
    if (a == NULL) return ___;
    int hg = hauteur(a->fg), hd = hauteur(a->fd);
    return 1 + (hg > hd ? ___ : hd);
}`,
    blanks: [['-1'], ['hg']],
    explain: '`1 + max(hauteur(fg), hauteur(fd))`. Avec la convention arbre vide = -1, une feuille donne `1 + max(-1,-1) = 0`.',
  },
  {
    id: 'sdc-a12',
    type: 'code',
    topic: 'Arbres',
    language: 'c',
    prompt: 'Une feuille est un nœud sans fils.',
    code: R`int feuille(Arbre_Binaire a) {
    return a != NULL && a->fg == ___ && a->fd == ___;
}`,
    blanks: [['NULL'], ['NULL']],
    explain: 'Il faut aussi vérifier `a != NULL` avant d\'accéder aux champs.',
  },
  {
    id: 'sdc-a13',
    type: 'code',
    topic: 'Arbres',
    language: 'c',
    prompt: 'Parcours **infixe**.',
    code: R`void infixe(Arbre_Binaire a) {
    if (a != NULL) {
        infixe(a->___);
        printf("%d ", a->valeur);
        infixe(a->___);
    }
}`,
    blanks: [['fg'], ['fd']],
    explain: 'Infixe : sous-arbre gauche, racine (affichage), sous-arbre droit.',
  },
  /* ---------- ABR ---------- */
  {
    id: 'sdc-b01',
    type: 'qcm',
    topic: 'ABR',
    prompt: 'Que donne le parcours **infixe** d\'un arbre binaire de recherche ?',
    choices: [
      'Les clés triées par ordre croissant',
      'Les clés triées par ordre décroissant',
      'Les clés dans l\'ordre d\'insertion',
      'Les feuilles uniquement',
    ],
    answer: [0],
    explain: 'Gauche (plus petites) puis racine puis droite (plus grandes) : ordre **croissant**. C\'est ce qui rend un ABR utile pour trier.',
  },
  {
    id: 'sdc-b02',
    type: 'math',
    topic: 'ABR',
    prompt: 'On insère aux feuilles 10, 20, 30, 40 dans cet ordre dans un ABR vide. Quelle est la hauteur de l\'arbre obtenu (en arcs) ?',
    answer: '3',
    explain: 'Chaque clé est plus grande que la précédente : tout va à droite, on obtient une « liste » 10 → 20 → 30 → 40, de hauteur 3. La recherche y est $O(n)$.',
  },
  {
    id: 'sdc-b03',
    type: 'qcm',
    topic: 'ABR',
    prompt: 'ABR obtenu par insertion de 8, 3, 10, 1, 6, 14. On insère 4. Où est placée la nouvelle feuille ?',
    choices: ['Fils gauche de 6', 'Fils droit de 6', 'Fils droit de 3', 'Fils gauche de 10'],
    answer: [0],
    explain: '4 < 8 : à gauche ; 4 > 3 : à droite (vers 6) ; 4 < 6 : à gauche de 6, vide : on crée la feuille.',
  },
  {
    id: 'sdc-b04',
    type: 'math',
    topic: 'ABR',
    prompt:
      'Dans l\'ABR (8 ; 3[1, 6] ; 10[-, 14]) on supprime 3 (deux fils) en le remplaçant par son **prédécesseur** (maximum du sous-arbre gauche). Quelle est la nouvelle valeur du fils gauche de la racine ?',
    answer: '1',
    explain: 'Le sous-arbre gauche de 3 est $\\{1\\}$ : son maximum est 1. On met 1 à la place de 3, puis on supprime l\'ancien nœud 1 (une feuille). Avec le successeur (minimum du sous-arbre droit, ici 6) on obtiendrait 6.',
  },
  {
    id: 'sdc-b05',
    type: 'qcm',
    topic: 'ABR',
    prompt: 'On supprime dans un ABR un nœud qui n\'a **qu\'un seul fils**. Que fait-on ?',
    choices: [
      'Le fils prend la place du nœud supprimé',
      'On remplace le nœud par le maximum de l\'arbre entier',
      'On supprime aussi le fils',
      'On reconstruit tout l\'arbre',
    ],
    answer: [0],
    explain: 'Cas 2 : un seul fils, on « court-circuite » le nœud. Cas 1 : feuille, on la retire. Cas 3 : deux fils, on utilise le prédécesseur ou le successeur.',
  },
  {
    id: 'sdc-b06',
    type: 'code',
    topic: 'ABR',
    language: 'c',
    prompt: 'Recherche **itérative** dans un ABR.',
    code: R`int chercher_iterative(Arbre_Binaire a, Element e) {
    while (a != NULL) {
        if (e == a->valeur) return 1;
        if (e < a->valeur) a = a->___;
        else a = a->___;
    }
    return 0;
}`,
    blanks: [['fg'], ['fd']],
    explain: 'Plus petit : sous-arbre gauche ; plus grand : sous-arbre droit. On s\'arrête sur l\'égalité ou sur un arbre vide. Coût $O(h)$.',
  },
  {
    id: 'sdc-b07',
    type: 'code',
    topic: 'ABR',
    language: 'c',
    prompt: 'Insertion aux feuilles (récursive) dans un ABR, sans doublons.',
    code: R`Arbre_Binaire inserer(Arbre_Binaire a, Element e) {
    if (a == NULL) {
        Noeud *n = (Noeud *) malloc(sizeof(Noeud));
        n->valeur = e;
        n->fg = n->fd = NULL;
        return ___;
    }
    if (e < a->valeur) a->fg = inserer(a->___, e);
    else if (e > a->valeur) a->fd = inserer(a->fd, e);
    return ___;
}`,
    blanks: [['n'], ['fg'], ['a']],
    explain: 'Arbre vide : on renvoie le nouveau nœud. Sinon on descend et on **raccroche** le résultat (`a->fg = inserer(a->fg, e)`), puis on renvoie la racine inchangée `a`.',
  },
  {
    id: 'sdc-b08',
    type: 'qcm',
    topic: 'ABR',
    prompt: 'Complexité de la recherche dans un ABR de hauteur $h$ ?',
    choices: ['$O(1)$', '$O(h)$', '$O(n\\log n)$', '$O(h^2)$'],
    answer: [1],
    explain: 'On suit un chemin racine-feuille. $h\\approx\\log n$ si l\'arbre est équilibré, $h=n-1$ s\'il est dégénéré.',
  },
  /* ---------- Tas ---------- */
  {
    id: 'sdc-h01',
    type: 'qcm',
    topic: 'Tas',
    prompt: 'Lequel de ces tableaux représente un **tas max** (fils de $i$ en $2i+1$ et $2i+2$) ?',
    choices: ['[9, 7, 8, 3, 5, 6]', '[9, 3, 8, 5, 4, 7, 6]', '[3, 5, 8, 9, 7, 6]', '[5, 9, 8, 7, 6, 3]'],
    answer: [0],
    explain: '[9,7,8,3,5,6] : 9≥7,8 ; 7≥3,5 ; 8≥6 ✔. Dans le 2ᵉ, 3 a pour fils 5 et 4 (3 < 5) ✘.',
  },
  {
    id: 'sdc-h02',
    type: 'qcm',
    topic: 'Tas',
    prompt: 'On construit un tas max à partir du tableau [4, 10, 3, 5, 1] (descente des nœuds internes de bas en haut). Quel tableau obtient-on ?',
    choices: ['[10, 5, 3, 4, 1]', '[10, 4, 3, 5, 1]', '[10, 5, 4, 3, 1]', '[5, 10, 3, 4, 1]'],
    answer: [0],
    explain: 'Nœud 1 (10) : fils 5 et 1, déjà bon. Nœud 0 (4) : fils 10 et 3, on échange avec 10 : [10,4,3,5,1] ; 4 est maintenant à l\'indice 1 avec pour fils 5 et 1 : échange avec 5 : [10,5,3,4,1].',
  },
  {
    id: 'sdc-h03',
    type: 'qcm',
    topic: 'Tas',
    prompt: 'On insère 12 dans le tas max [9, 7, 8, 3, 5, 6]. Quel est le tas obtenu ?',
    choices: ['[12, 7, 9, 3, 5, 6, 8]', '[9, 7, 12, 3, 5, 6, 8]', '[12, 9, 8, 7, 3, 5, 6]', '[9, 7, 8, 3, 5, 6, 12]'],
    answer: [0],
    explain: '12 est placé à l\'indice 6 ; son père (indice 2) vaut 8 < 12 : échange ; nouveau père (indice 0) vaut 9 < 12 : échange. Résultat : [12, 7, 9, 3, 5, 6, 8].',
  },
  {
    id: 'sdc-h04',
    type: 'qcm',
    topic: 'Tas',
    prompt: 'On extrait le maximum du tas [10, 5, 3, 4, 1]. Quel tas reste-t-il (4 éléments) ?',
    choices: ['[5, 4, 3, 1]', '[5, 1, 3, 4]', '[4, 5, 3, 1]', '[5, 4, 1, 3]'],
    answer: [0],
    explain: 'On échange racine et dernier : [1,5,3,4 | 10]. On descend 1 : avec le plus grand fils (5) → [5,1,3,4] ; 1 est à l\'indice 1, son fils (indice 3) vaut 4 : échange → [5,4,3,1].',
  },
  {
    id: 'sdc-h05',
    type: 'code',
    topic: 'Tas',
    language: 'c',
    prompt: 'Remonter un élément dans un tas max stocké dans `t`.',
    code: R`void remonter(int t[], int i) {
    while (i > 0 && t[(i - 1) / 2] ___ t[i]) {
        int tmp = t[i]; t[i] = t[(i - 1) / 2]; t[(i - 1) / 2] = tmp;
        i = ___;
    }
}`,
    blanks: [['<'], ['(i-1)/2']],
    explain: 'Tant que le père est **plus petit** que le fils, on échange et on continue depuis la position du père.',
  },
  {
    id: 'sdc-h06',
    type: 'code',
    topic: 'Tas',
    language: 'c',
    prompt: 'Descendre l\'élément `t[i]` dans un tas max de taille `n`.',
    code: R`void descendre(int t[], int n, int i) {
    while (2 * i + 1 < n) {
        int j = 2 * i + 1;                      /* fils gauche */
        if (j + 1 < n && t[j + 1] > t[___]) j++;  /* le plus grand fils */
        if (t[i] >= t[j]) break;
        int tmp = t[i]; t[i] = t[j]; t[j] = tmp;
        i = ___;
    }
}`,
    blanks: [['j'], ['j']],
    explain: 'On compare au **plus grand** des deux fils (`j`), on échange si besoin et on continue depuis `j`.',
  },
  {
    id: 'sdc-h07',
    type: 'code',
    topic: 'Tas',
    language: 'c',
    prompt: 'Tri par tas (utilise `descendre`).',
    code: R`void tri_par_tas(int t[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) descendre(t, n, i);
    for (int fin = n - 1; fin > 0; fin--) {
        int tmp = t[0]; t[0] = t[fin]; t[fin] = tmp;
        descendre(t, ___, 0);
    }
}`,
    blanks: [['fin']],
    explain: 'Après chaque échange, le maximum est à sa place définitive en `t[fin]` : le tas ne contient plus que `fin` éléments (indices 0 à `fin-1`).',
  },
  {
    id: 'sdc-h08',
    type: 'qcm',
    topic: 'Complexité',
    prompt: 'Complexité du tri par tas sur $n$ éléments ?',
    choices: ['$O(n)$', '$O(n\\log n)$', '$O(n^2)$', '$O(\\log n)$'],
    answer: [1],
    explain: 'Construction $O(n)$ puis $n$ extractions de coût $O(\\log n)$ : $O(n\\log n)$ dans tous les cas, en place.',
  },
]
