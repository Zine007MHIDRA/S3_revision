import type { Method } from '../../types'

/*
 * Question types of the real final (QCM, two functions, heap sort) and of the exercise sheets,
 * with original exercises. The code of the answers is run by scripts/verify_methods_code.py,
 * which also recomputes the traces.
 */
export const methodsIntro = `Le final 2024-2025 dure 1 h 30 : **15 QCM**, puis **deux fonctions à écrire** (liste doublement chaînée, file circulaire), puis **un tas à construire et à trier**, étape par étape.

1. **Commence par ce que tu sais faire sans réfléchir** : le tas et les parcours sont des calculs, pas de la programmation.
2. **Recopie le type** (\`Cellule\`, \`Pile\`, \`File\`…) avant d'écrire une fonction, avec les noms de champs de l'énoncé.
3. **Annonce l'idée** en une phrase, puis écris le code.
4. **Traite les cas limites en premier** : structure vide, premier élément, dernier élément.
5. **Utilise les fonctions du cours** (\`empiler\`, \`sommet\`, \`est_vide\`…) quand l'énoncé dit que c'est permis.
6. **Fais un dessin** pour les listes et les arbres : il t'évite les erreurs et montre ton raisonnement.

**Le réflexe du cours** : les fonctions **renvoient** la structure modifiée. On écrit donc \`p = empiler(p, 5);\` et \`l = inserer(l, 1, 5);\`. Sans le \`p =\`, rien ne change.

**Relecture (2 minutes)** : \`NULL\` testé avant chaque \`->\`, un \`return\` dans tous les cas, un \`free\` pour chaque cellule retirée, le modulo à chaque avance dans une file circulaire.`

export const methods: Method[] = [
  {
    id: 'sd-m-simuler',
    title: `Simuler une pile, une file ou une liste (QCM)`,
    spot: `« Que retourne le code suivant », « donnez la valeur de la tête de la file », « on insère successivement… en tête de liste, que renvoie \`keme(L, 3)\` ? ».`,
    formulas: `- **Pile (LIFO)** : \`empiler\` et \`depiler\` agissent au **sommet**. Le dernier entré sort en premier.
- **File (FIFO)** : on enfile à la **queue**, on défile à la **tête**. Le premier entré sort en premier.
- **Liste** : insérer en tête **inverse** l'ordre. Les rangs commencent à **1** : \`keme(l, 1)\` est la tête.
- **File circulaire** : \`tete\` est la case **avant** le premier élément. Nombre d'éléments : \`(queue - tete + MAX_FILE) % MAX_FILE\`.`,
    steps: `1. Écris une ligne par instruction, avec l'état complet de la structure.
2. Pile : écris de la base vers le sommet et souligne le sommet.
3. File circulaire : dessine les cases, et note \`tete\` et \`queue\` à chaque ligne.
4. Lis la question : le sommet, la tête, le contenu ou l'indice ?`,
    statement: `1. Pile vide : empiler 8, 3, 5, dépiler, empiler 9, empiler 1, dépiler, dépiler. Que vaut \`sommet(p)\` ?
2. File circulaire vide avec \`MAX_FILE = 5\` et \`tete = queue = 0\` : enfiler 10, 20, 30, défiler deux fois, enfiler 40, 50. Donner \`tete\`, \`queue\`, la tête de la file et le nombre d'éléments.
3. On insère 4, 6, 8, 2 **en tête** d'une liste vide. Que renvoie \`keme(l, 2)\` ?`,
    answer: `**1. Pile** (sommet à droite)

| Instruction | Pile |
|---|---|
| empiler 8, 3, 5 | 8 3 5 |
| dépiler | 8 3 |
| empiler 9, 1 | 8 3 9 1 |
| dépiler deux fois | 8 3 |

\`sommet(p)\` renvoie **3**.

**2. File circulaire**

| Instruction | tete | queue | Contenu |
|---|---|---|---|
| départ | 0 | 0 | vide |
| enfiler 10, 20, 30 | 0 | 3 | 10 20 30 (cases 1, 2, 3) |
| défiler deux fois | 2 | 3 | 30 |
| enfiler 40 | 2 | 4 | 30 40 |
| enfiler 50 | 2 | 0 | 30 40 50 (cases 3, 4, 0) |

La \`queue\` passe de 4 à (4 + 1) % 5 = 0. Donc \`tete = 2\`, \`queue = 0\`, la tête de la file est **30** et il y a (0 − 2 + 5) % 5 = **3** éléments.

**3. Liste** : 4, puis 6 4, puis 8 6 4, puis **2 8 6 4**. Le rang 2 contient **8**.`,
    traps: `- Répondre avec l'élément **retiré** au lieu du sommet qui **reste**.
- Défiler le dernier arrivé : c'est la pile qui fait cela.
- Compter les rangs d'une liste à partir de 0 : dans ce cours, ils commencent à 1.
- Dire que la tête de la file est \`tab[tete]\` : c'est \`tab[(tete + 1) % MAX_FILE]\`.`,
  },
  {
    id: 'sd-m-tad',
    title: `Définir un TAD et ses fichiers .h, .c, main.c`,
    spot: `« Définir en C le contenu du fichier \`carnet.h\` », « déclarer les primitives du TAD », « quel est le type de l'opération… ? ».`,
    formulas: `- **TAD** : Type, Utilise, Opérations, **Préconditions**, Axiomes. Il dit **ce que** fait la structure, pas comment.
- Types d'opérations : **création** (\`pile_vide\`), **transformation** (renvoie la structure modifiée : \`empiler\`), **observation** (renvoie une information : \`sommet\`, \`taille\`, \`est_vide\`).
- \`.h\` : constantes, types, **prototypes**. \`.c\` : le corps des fonctions. \`main.c\` : l'utilisation.
\`\`\`
#ifndef _NOM
#define _NOM
/* types et prototypes */
#endif
\`\`\``,
    steps: `1. Dans le \`.h\` : la garde, les constantes, les \`struct\`, puis un prototype par opération du TAD.
2. Traduis chaque profil : \`Panier x Article → Panier\` devient \`Panier ajouter(Panier p, Article a);\`.
3. Dans le \`.c\` : inclus le \`.h\`, écris chaque fonction, et **teste la précondition** au début.
4. Dans \`main.c\` : crée, transforme avec \`p = …\`, puis observe.`,
    statement: `Un panier contient au plus 50 articles. Un article a un nom et un prix. Le TAD Panier propose \`creer_panier\`, \`est_plein\`, \`taille\`, \`ajouter_article\` (définie si le panier n'est pas plein) et \`ieme_article\` (définie si 0 ≤ i < taille). Écrire \`panier.h\`, \`panier.c\` et un \`main.c\` qui ajoute deux articles et affiche la taille et le deuxième article.`,
    answer: `**panier.h**

\`\`\`
#ifndef _PANIER
#define _PANIER
#define MAX_ARTICLES 50

typedef struct {
    char nom[30];
    double prix;
} Article;

typedef struct {
    Article articles[MAX_ARTICLES];
    int taille;
} Panier;

Panier creer_panier(void);
int est_plein(Panier p);
int taille(Panier p);
Panier ajouter_article(Panier p, Article a);
Article ieme_article(Panier p, int i);
#endif
\`\`\`

**panier.c**

\`\`\`
#include <stdio.h>
#include <stdlib.h>
#include "panier.h"

Panier creer_panier(void) {
    Panier p;
    p.taille = 0;
    return p;
}

int est_plein(Panier p) {
    return p.taille == MAX_ARTICLES;
}

int taille(Panier p) {
    return p.taille;
}

Panier ajouter_article(Panier p, Article a) {
    if (est_plein(p)) {
        printf("Erreur : panier plein\\n");
        exit(-1);
    }
    p.articles[p.taille] = a;
    p.taille++;
    return p;
}

Article ieme_article(Panier p, int i) {
    if (i < 0 || i >= p.taille) {
        printf("Erreur : indice invalide\\n");
        exit(-1);
    }
    return p.articles[i];
}
\`\`\`

**main.c**

\`\`\`
#include <stdio.h>
#include "panier.h"

int main(void) {
    Article a = {"cahier", 12.5};
    Article b = {"stylo", 4};
    Panier p = creer_panier();
    p = ajouter_article(p, a);
    p = ajouter_article(p, b);
    printf("%d articles\\n", taille(p));
    printf("%s : %.2f\\n", ieme_article(p, 1).nom, ieme_article(p, 1).prix);
    return 0;
}
\`\`\`

\`creer_panier\` est une opération de **création**, \`ajouter_article\` de **transformation**, les trois autres d'**observation**. Le programme affiche \`2 articles\` puis \`stylo : 4.00\`.`,
    traps: `- Mettre le corps des fonctions dans le \`.h\`.
- Écrire \`ajouter_article(p, a);\` sans \`p =\` : la fonction a modifié une **copie**.
- Inclure le fichier avec \`<panier.h>\` : pour tes propres fichiers, on écrit \`"panier.h"\`.
- Remplir un tableau de caractères avec \`a.nom = "cahier"\` : il faut \`strcpy(a.nom, "cahier")\`.`,
  },
  {
    id: 'sd-m-liste-rang',
    title: `Liste simple : insérer et supprimer à un rang`,
    spot: `« Écrire la fonction \`supprimer\`, qui permet de supprimer un élément depuis un rang donné », \`inserer(L, i, e)\`, \`keme\`, \`acces\`.`,
    formulas: `\`\`\`
typedef int Element;
typedef struct Cellule {
    Element valeur;
    struct Cellule *suivant;
} Cellule;
typedef Cellule *Liste;          /* liste vide = NULL */
\`\`\`
- Créer : \`Cellule *pc = malloc(sizeof(Cellule));\`
- S'arrêter sur la cellule de rang i − 1 : partir de la tête et avancer **i − 2** fois.
- Brancher : \`pc->suivant = p->suivant;\` **puis** \`p->suivant = pc;\``,
    steps: `1. Écris la **précondition** : 1 ≤ i ≤ longueur + 1 pour insérer, 1 ≤ i ≤ longueur pour supprimer.
2. Cas i = 1 : la **tête change**.
3. Sinon, avance \`p\` jusqu'à la cellule **avant** la position.
4. Refais les liens, \`free\` si tu supprimes, et renvoie la tête.`,
    statement: `Écrire \`Liste inserer(Liste l, int i, Element e)\` et \`Liste supprimer(Liste l, int i)\`. On suppose que le rang \`i\` est valide.`,
    answer: `Dans les deux cas, on se place sur la cellule qui **précède** le rang \`i\`, car c'est son champ \`suivant\` qui change. Pour i = 1, cette cellule n'existe pas : on modifie la tête.

\`\`\`
Liste inserer(Liste l, int i, Element e) {
    int j;
    Cellule *p = l;
    Cellule *pc = malloc(sizeof(Cellule));
    pc->valeur = e;
    if (i == 1) {
        pc->suivant = l;
        return pc;                   /* nouvelle tete */
    }
    for (j = 1; j < i - 1; j++)
        p = p->suivant;
    pc->suivant = p->suivant;
    p->suivant = pc;
    return l;
}

Liste supprimer(Liste l, int i) {
    int j;
    Cellule *p = l, *s;
    if (i == 1) {
        l = l->suivant;
        free(p);
        return l;
    }
    for (j = 1; j < i - 1; j++)
        p = p->suivant;
    s = p->suivant;                  /* cellule a supprimer */
    p->suivant = s->suivant;
    free(s);
    return l;
}
\`\`\`

**Vérification** sur 12 → 23 → 10 : \`inserer(l, 3, 25)\` donne 12 23 25 10, puis \`supprimer(l, 2)\` donne 12 25 10.

En tête : $O(1)$. Ailleurs : $O(n)$ à cause du parcours.`,
    traps: `- Écrire \`p->suivant = pc;\` en premier : la fin de la liste est perdue.
- Faire \`free(s)\` puis lire \`s->suivant\` : la cellule n'existe plus.
- Oublier le cas i = 1, ou oublier de **renvoyer** la nouvelle tête.
- Confondre le **rang** (un entier) et la **place** (l'adresse d'une cellule).`,
  },
  {
    id: 'sd-m-liste-parcours',
    title: `Liste simple : rechercher, inverser, concaténer`,
    spot: `« Écrire la fonction \`appartient\` », « inverser le contenu d'une liste », « concaténer deux listes **sans les modifier** », \`afficher\`.`,
    formulas: `\`\`\`
while (p != NULL) {
    /* traiter p->valeur */
    p = p->suivant;
}
\`\`\`
- Inverser : trois pointeurs \`prec\`, \`cour\`, \`suiv\`.
- Atteindre la **dernière** cellule : \`while (p->suivant != NULL)\`.`,
    steps: `1. Copie la tête dans un pointeur \`p\` : ne déplace pas \`l\` si tu dois la renvoyer.
2. Recherche : \`return 1\` dès que tu trouves, \`return 0\` **après** la boucle.
3. « Sans modifier » veut dire : créer de **nouvelles** cellules.
4. Teste la liste vide et la liste à un seul élément.`,
    statement: `Écrire :
- \`int appartient(Liste l, Element e)\`
- \`Liste inverser(Liste l)\`, qui retourne les liens sans créer de cellule
- \`Liste concatener(Liste a, Liste b)\`, qui renvoie une **nouvelle** liste (les éléments de \`a\`, puis ceux de \`b\`) sans modifier \`a\` ni \`b\``,
    answer: `**Recherche.** On parcourt jusqu'à trouver \`e\` ou la fin.

\`\`\`
int appartient(Liste l, Element e) {
    while (l != NULL) {
        if (l->valeur == e)
            return 1;
        l = l->suivant;
    }
    return 0;
}
\`\`\`

**Inversion.** Pour chaque cellule, on garde la suite dans \`suiv\`, puis on tourne le lien vers \`prec\`.

\`\`\`
Liste inverser(Liste l) {
    Cellule *prec = NULL, *cour = l, *suiv;
    while (cour != NULL) {
        suiv = cour->suivant;
        cour->suivant = prec;
        prec = cour;
        cour = suiv;
    }
    return prec;                     /* l'ancienne derniere cellule */
}
\`\`\`

**Concaténation.** Par récursivité : si \`a\` n'est pas vide, on copie sa tête et on continue. Quand \`a\` est finie, on copie \`b\` de la même façon.

\`\`\`
Liste concatener(Liste a, Liste b) {
    Cellule *c;
    if (a == NULL && b == NULL)
        return NULL;
    if (a == NULL)
        return concatener(b, NULL);  /* il reste b a copier */
    c = malloc(sizeof(Cellule));
    c->valeur = a->valeur;
    c->suivant = concatener(a->suivant, b);
    return c;
}
\`\`\`

Les trois fonctions sont en $O(n)$, où n est le nombre de cellules visitées.`,
    traps: `- Mettre \`return 0\` dans la boucle, dans un \`else\` : la fonction s'arrête à la première cellule.
- Inverser en renvoyant \`l\` : c'est maintenant la **dernière** cellule. Il faut renvoyer \`prec\`.
- Accrocher \`b\` au bout de \`a\` : \`a\` est modifiée, ce que l'énoncé interdit.
- \`while (p->suivant != NULL)\` sur une liste vide : erreur à l'exécution.`,
  },
  {
    id: 'sd-m-double',
    title: `Liste doublement chaînée : insérer ou supprimer à une place`,
    spot: `« Écrire la fonction \`inserer_avant\` qui permet d'insérer un élément avant une place donnée » : c'est l'exercice 2 du final 2024-2025. Aussi \`inserer_apres\`, \`supprimer_debut\`, \`supprimer_fin\`.`,
    formulas: `\`\`\`
typedef struct CelluleD {
    struct CelluleD *precedent;
    Element valeur;
    struct CelluleD *suivant;
} CelluleD;
typedef CelluleD *ListeD;
typedef CelluleD *Place;
\`\`\`
- Insérer touche **4 liens** : deux dans la nouvelle cellule, un chez chaque voisin.
- Supprimer touche **2 liens** : un chez chaque voisin.`,
    steps: `1. Dessine trois cellules et la nouvelle, avec toutes les flèches.
2. Remplis **d'abord** les deux liens de la nouvelle cellule.
3. Répare le voisin de gauche s'il existe. Sinon, la **tête change**.
4. Répare le voisin de droite s'il existe.
5. Renvoie la tête.`,
    statement: `Écrire \`ListeD inserer_avant(ListeD ld, Place p, Element e)\`, qui insère \`e\` avant la cellule \`p\` (non \`NULL\`), et \`ListeD supprimer_place(ListeD ld, Place p)\`, qui retire la cellule \`p\`. Les deux renvoient la tête.`,
    answer: `La cellule \`p\` connaît son précédent : aucun parcours n'est nécessaire. Le cas particulier est \`p\` **en tête** : elle n'a pas de précédent, et la tête de la liste change.

\`\`\`
ListeD inserer_avant(ListeD ld, Place p, Element e) {
    CelluleD *nv = malloc(sizeof(CelluleD));
    nv->valeur = e;
    nv->suivant = p;
    nv->precedent = p->precedent;
    if (p->precedent != NULL)
        p->precedent->suivant = nv;
    else
        ld = nv;                     /* p etait la tete */
    p->precedent = nv;               /* en dernier */
    return ld;
}

ListeD supprimer_place(ListeD ld, Place p) {
    if (p->precedent != NULL)
        p->precedent->suivant = p->suivant;
    else
        ld = p->suivant;             /* on retire la tete */
    if (p->suivant != NULL)
        p->suivant->precedent = p->precedent;
    free(p);
    return ld;
}
\`\`\`

**Vérification** sur 12 ⇄ 23 ⇄ 10 : insérer 33 avant la cellule 23 donne 12 33 23 10. Insérer 5 avant la cellule 12 donne 5 12 33 23 10, et la fonction renvoie la cellule 5.

Complexité : $O(1)$ pour les deux.

**Variante \`inserer_apres\`** : même raisonnement en échangeant les rôles de \`precedent\` et \`suivant\`. La tête ne change jamais.`,
    traps: `- Écrire \`p->precedent = nv;\` trop tôt : on perd l'adresse du voisin de gauche.
- Oublier un des quatre liens : la liste marche dans un sens et pas dans l'autre.
- Lire \`p->suivant->precedent\` sans tester que \`p->suivant\` n'est pas \`NULL\`.
- Parcourir la liste pour trouver le précédent : ici, il est déjà connu.`,
  },
  {
    id: 'sd-m-pile-fonctions',
    title: `Écrire une fonction avec une pile (recherche, copie, inversion)`,
    spot: `« Écrire la fonction \`chercher_element\` qui cherche e dans une pile p », \`creer_copie\`, \`inverser_chaine\`, \`est_palindrome\`, « utilisez une pile pour… ».`,
    formulas: `\`\`\`
#define MAX_PILE 100
typedef int Element;
typedef struct {
    Element elements[MAX_PILE];
    int sommet;                      /* -1 si vide */
} Pile;
\`\`\`
- Fonctions du cours : \`pile_vide()\`, \`est_vide(p)\`, \`empiler(p, e)\`, \`depiler(p)\`, \`sommet(p)\`.
- Vider une pile dans une autre **inverse** l'ordre. Le faire deux fois redonne l'ordre de départ.`,
    steps: `1. Boucle type : \`while (!est_vide(p))\`, on lit \`sommet(p)\`, puis \`p = depiler(p)\`.
2. La pile est reçue **par valeur** : dépiler \`p\` dans la fonction ne touche pas celle de l'appelant.
3. Copie : passe par une pile intermédiaire, pour garder l'ordre.
4. Chaîne : empile tous les caractères, puis dépile.`,
    statement: `Écrire, avec les fonctions du cours :
- \`int compter(Pile p, Element e)\`, le nombre de fois où \`e\` apparaît dans la pile
- \`Pile creer_copie(Pile p)\`, une copie avec les éléments dans le même ordre
- \`int est_palindrome(char *s)\`, qui vaut 1 si le mot se lit pareil dans les deux sens`,
    answer: `**Compter.** On dépile jusqu'à la pile vide en comparant le sommet.

\`\`\`
int compter(Pile p, Element e) {
    int n = 0;
    while (!est_vide(p)) {
        if (sommet(p) == e)
            n++;
        p = depiler(p);
    }
    return n;
}
\`\`\`

**Copie.** Une première pile reçoit les éléments à l'envers, la seconde les remet à l'endroit.

\`\`\`
Pile creer_copie(Pile p) {
    Pile tmp = pile_vide(), copie = pile_vide();
    while (!est_vide(p)) {
        tmp = empiler(tmp, sommet(p));
        p = depiler(p);
    }
    while (!est_vide(tmp)) {
        copie = empiler(copie, sommet(tmp));
        tmp = depiler(tmp);
    }
    return copie;
}
\`\`\`

**Palindrome.** On empile tout le mot. En dépilant, les lettres sortent dans l'ordre inverse : on les compare au mot lu depuis le début.

\`\`\`
int est_palindrome(char *s) {
    Pile p = pile_vide();
    int i;
    for (i = 0; s[i] != '\\0'; i++)
        p = empiler(p, s[i]);
    for (i = 0; s[i] != '\\0'; i++) {
        if (sommet(p) != s[i])
            return 0;
        p = depiler(p);
    }
    return 1;
}
\`\`\`

\`compter\` et \`creer_copie\` sont en $O(n)$. « kayak » donne 1, « pile » donne 0.`,
    traps: `- Lire \`sommet(p)\` sans vérifier que la pile n'est pas vide.
- Écrire \`depiler(p);\` tout seul : boucle infinie, car \`p\` ne change pas.
- Utiliser une seule pile pour la copie : l'ordre est inversé.
- Avec une pile **chaînée**, \`p\` est un pointeur : si \`depiler\` fait un \`free\`, la pile de l'appelant est détruite.`,
  },
  {
    id: 'sd-m-pile-expression',
    title: `Parenthésage et expression postfixée`,
    spot: `« Vérifier si une chaîne de caractères est bien parenthésée », « utiliser une pile pour évaluer une expression arithmétique postfixée ».`,
    formulas: `- **Parenthésage** : ouvrante, on empile. Fermante, on dépile. Correct si on ne dépile jamais une pile vide **et** si la pile est vide à la fin.
- **Postfixe** : opérande, on empile. Opérateur, on dépile **b puis a**, on calcule \`a op b\`, on empile le résultat.
- Caractère vers chiffre : \`s[i] - '0'\`.`,
    steps: `1. Parcours la chaîne jusqu'à \`'\\0'\`.
2. Distingue les cas avec \`if\` / \`else if\` et ignore les autres caractères.
3. Teste \`est_vide(p)\` **avant** de dépiler.
4. À la fin, regarde ce qui reste dans la pile.`,
    statement: `1. Écrire \`int parenthesage(char *s)\`, qui vaut 1 si les \`(\` et \`)\` de \`s\` sont bien placées, et 0 sinon.
2. Écrire \`int evaluer(char *s)\`, qui calcule une expression postfixée correcte faite de **chiffres** et de \`+ - *\`.
3. Dérouler \`evaluer("82-35*+")\`.`,
    answer: `**1.** Chaque \`(\` attend sa \`)\`. Une fermante sans ouvrante arrive quand la pile est vide.

\`\`\`
int parenthesage(char *s) {
    Pile p = pile_vide();
    int i;
    for (i = 0; s[i] != '\\0'; i++) {
        if (s[i] == '(') {
            p = empiler(p, s[i]);
        } else if (s[i] == ')') {
            if (est_vide(p))
                return 0;            /* fermante en trop */
            p = depiler(p);
        }
    }
    return est_vide(p);              /* 0 s'il reste une ouvrante */
}
\`\`\`

**2.** Le premier élément dépilé est l'opérande de **droite**.

\`\`\`
int evaluer(char *s) {
    Pile p = pile_vide();
    int i, a, b;
    for (i = 0; s[i] != '\\0'; i++) {
        if (s[i] >= '0' && s[i] <= '9') {
            p = empiler(p, s[i] - '0');
        } else {
            b = sommet(p);  p = depiler(p);
            a = sommet(p);  p = depiler(p);
            if (s[i] == '+')
                p = empiler(p, a + b);
            else if (s[i] == '-')
                p = empiler(p, a - b);
            else
                p = empiler(p, a * b);
        }
    }
    return sommet(p);
}
\`\`\`

**3.**

| Lu | Action | Pile |
|---|---|---|
| 8, 2 | empiler | 8 2 |
| − | 8 − 2 = 6 | 6 |
| 3, 5 | empiler | 6 3 5 |
| * | 3 × 5 = 15 | 6 15 |
| + | 6 + 15 = 21 | 21 |

Résultat : **21**, soit (8 − 2) + 3 × 5.`,
    traps: `- Compter seulement les ouvrantes et les fermantes : \`)(\` a le bon compte mais est faux.
- Calculer \`b - a\` au lieu de \`a - b\`.
- Empiler \`s[i]\` au lieu de \`s[i] - '0'\` : on empile le code du caractère (56 pour \`'8'\`).
- Oublier le test final \`est_vide(p)\` : \`((\` serait accepté.`,
  },
  {
    id: 'sd-m-file-circulaire',
    title: `Parcourir une file circulaire (occurrences, recherche, moyenne)`,
    spot: `« Écrire la fonction \`nombre_occurrences\` d'un élément e dans la file circulaire statique » : exercice 2 du final 2024-2025. Aussi \`chercher_element\`, \`calcul_moyenne\`.`,
    formulas: `\`\`\`
#define MAX_FILE 100
typedef struct {
    Element tab[MAX_FILE];
    int tete;                        /* case AVANT le premier */
    int queue;                       /* case du dernier */
} File;
\`\`\`
- Avancer : \`i = (i + 1) % MAX_FILE\`.
- Vide : \`tete == queue\`. Pleine : \`(queue + 1) % MAX_FILE == tete\`.
- Au plus \`MAX_FILE - 1\` éléments.`,
    steps: `1. Pars de \`i = f.tete\`.
2. Tant que \`i != f.queue\` : **avance d'abord**, puis traite \`f.tab[i]\`.
3. Mets à jour un compteur ou une somme, ou fais \`return 1\` si tu cherches.
4. Une moyenne : teste la file vide **avant** de diviser.`,
    statement: `Dans une file circulaire statique d'entiers, écrire \`int nombre_occurrences(File fc, Element e)\` et \`double moyenne(File fc)\`, qui renvoie 0 si la file est vide.`,
    answer: `Le premier élément est dans la case qui suit \`tete\`, le dernier dans la case \`queue\`. On avance donc avec le modulo **avant** de lire, et on s'arrête quand \`i\` a atteint \`queue\`. Si la file est vide, \`tete == queue\` et la boucle ne fait aucun tour.

\`\`\`
int nombre_occurrences(File fc, Element e) {
    int n = 0;
    int i = fc.tete;
    while (i != fc.queue) {
        i = (i + 1) % MAX_FILE;
        if (fc.tab[i] == e)
            n++;
    }
    return n;
}

double moyenne(File fc) {
    int n = 0, somme = 0;
    int i = fc.tete;
    while (i != fc.queue) {
        i = (i + 1) % MAX_FILE;
        somme += fc.tab[i];
        n++;
    }
    if (n == 0)
        return 0;
    return (double) somme / n;
}
\`\`\`

Chaque élément est lu une fois : $O(n)$.

**Autre rédaction**, avec les fonctions du cours : la file est reçue par valeur, on peut la défiler sans abîmer celle de l'appelant.

\`\`\`
int nombre_occurrences_v2(File fc, Element e) {
    int n = 0;
    while (!est_vide(fc)) {
        if (tete(fc) == e)
            n++;
        fc = defiler(fc);
    }
    return n;
}
\`\`\``,
    traps: `- \`for (i = tete + 1; i <= queue; i++)\` : faux dès que \`queue < tete\`.
- Parcourir de 0 à \`MAX_FILE - 1\` : tu comptes aussi des cases qui ne sont plus dans la file.
- Lire \`tab[tete]\` : cette case n'appartient pas à la file.
- Oublier \`(double)\` dans la moyenne : division entière.`,
  },
  {
    id: 'sd-m-file-pile',
    title: `Combiner pile et file (inverser une file, comparer)`,
    spot: `« Inverser les éléments d'une file », « comparer le contenu d'une pile et celui d'une file », \`copie_file\`.`,
    formulas: `- File → pile → file : l'ordre est **inversé**.
- File → file : l'ordre est **gardé**, une seule boucle suffit pour copier.
- En C, deux fonctions ne peuvent pas avoir le même nom : écris \`pile_est_vide\` et \`file_est_vide\`, et dis-le sur ta copie.`,
    steps: `1. Dessine ce qui sort en premier de chaque structure.
2. Vide la première structure dans la seconde avec une boucle.
3. Comparaison : avance dans les **deux** en même temps.
4. À la fin d'une comparaison, vérifie que les **deux** sont vides.`,
    statement: `Écrire \`File inverser_file(File f)\`, puis \`int memes_elements(Pile p, File f)\`, qui vaut 1 si la pile lue du sommet vers la base donne la même suite que la file lue de la tête vers la queue.`,
    answer: `On utilise les fonctions du cours. Comme \`est_vide\` existe pour les deux types, on note \`pile_est_vide\` et \`file_est_vide\`.

**Inverser.** On vide la file dans une pile : le premier de la file se retrouve au fond. On dépile ensuite dans une nouvelle file.

\`\`\`
File inverser_file(File f) {
    Pile p = pile_vide();
    File r = file_vide();
    while (!file_est_vide(f)) {
        p = empiler(p, tete(f));
        f = defiler(f);
    }
    while (!pile_est_vide(p)) {
        r = enfiler(r, sommet(p));
        p = depiler(p);
    }
    return r;
}
\`\`\`

**Comparer.** On compare le sommet et la tête, puis on avance dans les deux. Une différence de longueur se voit à la fin.

\`\`\`
int memes_elements(Pile p, File f) {
    while (!pile_est_vide(p) && !file_est_vide(f)) {
        if (sommet(p) != tete(f))
            return 0;
        p = depiler(p);
        f = defiler(f);
    }
    return pile_est_vide(p) && file_est_vide(f);
}
\`\`\`

**Vérification** : la file 1 2 3 passe dans la pile (sommet 3), puis on enfile 3, 2, 1. La file obtenue est 3 2 1.`,
    traps: `- Terminer la comparaison par \`return 1\` : une pile plus longue que la file serait acceptée.
- Utiliser \`||\` dans le \`while\` : on lirait le sommet d'une pile vide.
- Croire que passer d'une file à une autre file inverse l'ordre.`,
  },
  {
    id: 'sd-m-file-chainee',
    title: `Pile ou file dynamique (cellules chaînées)`,
    spot: `« File représentée par une liste chaînée, caractérisée par sa tête et sa queue », historique de navigation, file d'attente de visiteurs.`,
    formulas: `\`\`\`
typedef struct Cellule {
    Element valeur;
    struct Cellule *suivant;
} Cellule;
typedef struct {
    Cellule *tete;
    Cellule *queue;
} File;
\`\`\`
- **Pile** chaînée : le sommet est la **tête** de la liste. Empiler, c'est insérer en tête.
- **File** chaînée : on enfile après \`queue\`, on défile à \`tete\`. Vide : \`tete == NULL\`.`,
    steps: `1. \`malloc\`, remplis la cellule, mets \`suivant\` à \`NULL\`.
2. Enfiler : file vide, la cellule devient aussi la **tête**. Sinon, branche-la après \`queue\`.
3. Défiler : garde l'adresse, avance \`tete\`, puis \`free\`.
4. Si la file devient vide, remets \`queue\` à \`NULL\`.`,
    statement: `Écrire \`file_vide\`, \`enfiler\` et \`defiler\` pour une file chaînée d'entiers avec les pointeurs \`tete\` et \`queue\`. Quel est l'intérêt du pointeur \`queue\` ?`,
    answer: `\`\`\`
File file_vide(void) {
    File f;
    f.tete = NULL;
    f.queue = NULL;
    return f;
}

File enfiler(File f, Element e) {
    Cellule *c = malloc(sizeof(Cellule));
    if (c == NULL) {
        printf("Erreur : pas assez de memoire\\n");
        exit(-1);
    }
    c->valeur = e;
    c->suivant = NULL;
    if (f.tete == NULL)
        f.tete = c;                  /* premiere cellule */
    else
        f.queue->suivant = c;
    f.queue = c;
    return f;
}

File defiler(File f) {
    Cellule *c = f.tete;
    if (c == NULL) {
        printf("Erreur : file vide\\n");
        exit(-1);
    }
    f.tete = c->suivant;
    if (f.tete == NULL)
        f.queue = NULL;              /* la file devient vide */
    free(c);
    return f;
}
\`\`\`

Avec le pointeur \`queue\`, on enfile en $O(1)$. Sans lui, il faudrait parcourir toute la liste pour trouver la dernière cellule, en $O(n)$. Une file chaînée n'a pas de taille maximale, contrairement à la file statique.`,
    traps: `- Enfiler dans une file vide sans mettre à jour \`tete\`.
- Oublier \`queue = NULL\` quand on retire le dernier élément : \`queue\` pointe alors vers une cellule libérée.
- Lire \`c->suivant\` après \`free(c)\`.`,
  },
  {
    id: 'sd-m-arbre-fonctions',
    title: `Fonctions récursives sur un arbre binaire`,
    spot: `« Écrire la fonction \`taille\` / \`hauteur\` / \`feuille\` / \`chercher\` » pour un arbre binaire en représentation chaînée.`,
    formulas: `\`\`\`
typedef struct Noeud {
    Element valeur;
    struct Noeud *fg, *fd;
} Noeud;
typedef Noeud *Arbre_Binaire;        /* arbre vide = NULL */
\`\`\`
- \`taille(vide) = 0\` et taille = 1 + taille gauche + taille droite.
- \`hauteur(vide) = -1\` et hauteur = 1 + la **plus grande** des deux. Une feuille a pour hauteur 0.
- Feuille : non vide, \`fg == NULL\` et \`fd == NULL\`.`,
    steps: `1. **Cas de base** : l'arbre vide. Que doit renvoyer la fonction ?
2. Suppose que la fonction marche déjà sur \`a->fg\` et sur \`a->fd\`.
3. **Combine** les deux résultats avec la racine.
4. Vérifie sur une feuille.`,
    statement: `Écrire \`hauteur\`, \`chercher\` (1 si \`e\` est dans l'arbre, 0 sinon) et \`nb_feuilles\` (nombre de feuilles) pour un arbre binaire **quelconque**.`,
    answer: `Chaque fonction traite d'abord l'arbre vide, puis combine les résultats des deux sous-arbres.

\`\`\`
int hauteur(Arbre_Binaire a) {
    int g, d;
    if (a == NULL)
        return -1;
    g = hauteur(a->fg);
    d = hauteur(a->fd);
    if (g > d)
        return 1 + g;
    return 1 + d;
}

int chercher(Arbre_Binaire a, Element e) {
    if (a == NULL)
        return 0;
    if (a->valeur == e)
        return 1;
    return chercher(a->fg, e) || chercher(a->fd, e);
}

int feuille(Arbre_Binaire a) {
    return a != NULL && a->fg == NULL && a->fd == NULL;
}

int nb_feuilles(Arbre_Binaire a) {
    if (a == NULL)
        return 0;
    if (feuille(a))
        return 1;
    return nb_feuilles(a->fg) + nb_feuilles(a->fd);
}
\`\`\`

**Vérification** sur une feuille : ses deux sous-arbres sont vides, donc \`hauteur\` renvoie 1 + (−1) = 0, comme dans le cours.

L'arbre n'est pas un ABR : \`chercher\` doit visiter les deux côtés, en $O(n)$.`,
    traps: `- Oublier le cas \`a == NULL\` : le programme plante sur \`a->fg\`.
- Renvoyer 0 pour la hauteur de l'arbre vide : ce cours prend **−1**. Si l'énoncé donne une autre convention, suis l'énoncé.
- Appeler \`chercher(a->fg, e);\` sans utiliser le résultat.
- Écrire \`hauteur(a->fg) + hauteur(a->fd)\` : on prend le maximum, pas la somme.`,
  },
  {
    id: 'sd-m-parcours',
    title: `Parcours d'un arbre et représentation en tableau`,
    spot: `« Parcourir l'arbre en préfixe, infixe et postfixe », « quel parcours affiche les éléments dans cet ordre ? », « représentez cet arbre sous forme statique », « il existe … types de nœuds ».`,
    formulas: `- **Préfixe** : racine, gauche, droite.
- **Infixe** : gauche, racine, droite. Sur un ABR, il donne l'ordre **croissant**.
- **Postfixe** : gauche, droite, racine.
- **Largeur** : niveau par niveau, de gauche à droite.
- Tableau : racine en 0, fils gauche de \`i\` en \`2i+1\`, fils droit en \`2i+2\`, père en \`(i-1)/2\`.
- Trois types de nœuds : **racine**, **nœuds internes**, **feuilles**.`,
    steps: `1. Écris l'ordre du parcours en marge (R G D, G R D ou G D R).
2. Remplace chaque sous-arbre par **son** parcours, en commençant par le plus petit.
3. Contrôle : la racine est **première** en préfixe et **dernière** en postfixe.
4. Tableau : calcule l'indice de chaque nœud, et laisse vides les cases sans nœud.`,
    statement: `\`\`\`
          A
        /   \\
       B     C
      / \\     \\
     D   E     F
          \\
           G
\`\`\`
Donner les quatre parcours, la taille, la hauteur et la représentation en tableau. Écrire en C le parcours infixe.`,
    answer: `**Parcours**

| Parcours | Résultat |
|---|---|
| Préfixe | A B D E G C F |
| Infixe | D B E G A C F |
| Postfixe | D G E B F C A |
| Largeur | A B C D E F G |

**Détail de l'infixe** : la gauche (B) donne D B E G, car E n'a pas de fils gauche et vient avant G. Puis la racine A. Puis la droite (C) : C n'a pas de fils gauche, donc C F.

**Taille** : 7 nœuds. **Hauteur** : 3, la longueur du chemin A – B – E – G (3 arcs).

**Tableau** : B est en 1, C en 2, D en 3, E en 4. Le fils droit de C est en 2 × 2 + 2 = 6 et celui de E en 2 × 4 + 2 = 10. Pour une hauteur de 3, il faut $2^{4}-1=15$ cases.

| Indice | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 à 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Nœud | A | B | C | D | E | | F | | | | G | |

**Code**

\`\`\`
void parcours_infixe(Arbre_Binaire a) {
    if (a != NULL) {
        parcours_infixe(a->fg);
        printf("%c ", a->valeur);
        parcours_infixe(a->fd);
    }
}
\`\`\`

Ici, \`Element\` est le type \`char\`. Pour le préfixe, on place le \`printf\` en premier. Pour le postfixe, en dernier.`,
    traps: `- Tasser le tableau : F est à l'indice **6**, la case 5 reste vide.
- Compter les nœuds au lieu des arcs pour la hauteur.
- Écrire G avant E dans l'infixe : G est à **droite** de E.
- Répondre « infixe » dès qu'on voit un arbre : c'est l'ordre croissant qui désigne l'infixe d'un ABR.`,
  },
  {
    id: 'sd-m-abr-trace',
    title: `ABR : construire et supprimer à la main`,
    spot: `« Construire l'arbre binaire de recherche obtenu par ajouts successifs aux feuilles », « représentez l'arbre après chaque suppression, en utilisant l'algorithme vu en cours ».`,
    formulas: `- Règle : à gauche plus petit, à droite plus grand, pour **tout** le sous-arbre.
- Suppression :
  - feuille : on la retire
  - un seul fils : il prend la place
  - deux fils : on remplace par le **prédécesseur**, le plus grand du sous-arbre **gauche** (choix du cours)
- Trouver le prédécesseur : une fois à gauche, puis toujours à droite.`,
    steps: `1. Place la première valeur à la racine.
2. Pour chaque valeur : compare à partir de la racine et descends jusqu'à une place vide.
3. Vérifie avec l'**infixe** : il doit être croissant.
4. Suppression : écris dans quel cas tu es, puis redessine l'arbre.`,
    statement: `Construire l'ABR obtenu en ajoutant 50, 30, 70, 20, 40, 60, 80, 35, 45, 65. Supprimer ensuite 20, puis 60, puis 50 en utilisant l'algorithme du cours.`,
    answer: `**Construction**

\`\`\`
              50
          /        \\
        30          70
       /  \\        /  \\
     20    40    60    80
          /  \\     \\
        35    45    65
\`\`\`

Par exemple, 45 < 50 : à gauche. 45 > 30 : à droite. 45 > 40 : à droite. La place est vide, on ajoute la feuille.

**Contrôle** : l'infixe 20 30 35 40 45 50 60 65 70 80 est croissant.

**Supprimer 20** : c'est une feuille, on la retire.

**Supprimer 60** : il a un seul fils, 65, qui prend sa place.

**Supprimer 50** : il a deux fils. Son prédécesseur est le plus grand du sous-arbre gauche : 30, puis à droite 40, puis à droite **45**. On met 45 à la racine et on retire l'ancien 45, qui était une feuille.

\`\`\`
              45
          /        \\
        30          70
          \\        /  \\
           40    65    80
          /
        35
\`\`\`

**Contrôle** : l'infixe 30 35 40 45 65 70 80 est toujours croissant.`,
    traps: `- Prendre le **successeur** alors que le cours prend le prédécesseur : l'arbre est correct, mais ce n'est pas « l'algorithme vu en cours ».
- Trier les valeurs avant de construire : l'ordre d'ajout change l'arbre.
- Oublier le fils gauche du prédécesseur : s'il en a un, il prend sa place.
- Comparer seulement avec le père : 45 est bien à droite de 40, mais il doit aussi rester à gauche de 50.`,
  },
  {
    id: 'sd-m-abr-code',
    title: `ABR : écrire la recherche et l'ajout en C`,
    spot: `« Écrire la fonction \`chercher_iterative\` », \`Ajouter_feuille\`, le minimum ou le maximum d'un ABR.`,
    formulas: `- Recherche : \`<\` on va à gauche, \`>\` on va à droite, égal on a trouvé.
- Ajout récursif : \`a->fg = ajouter(a->fg, e)\`, puis \`return a\`.
- Minimum : toujours à gauche. Maximum : toujours à droite.
- Coût $O(h)$ : $O(\\log n)$ si l'arbre est équilibré, $O(n)$ s'il est dégénéré.`,
    steps: `1. Itératif : \`while (a != NULL)\`, et \`a\` descend d'un côté à chaque tour.
2. Récursif : traite l'arbre vide, puis un seul des deux côtés.
3. Ajout : c'est dans le cas **vide** qu'on crée le nœud.
4. Vérifie avec une valeur absente et avec un arbre vide.`,
    statement: `Écrire pour un ABR d'entiers \`chercher_iterative\` (1 si trouvé, 0 sinon), \`maximum\` (arbre non vide) et \`ajouter\` (ajout aux feuilles, sans doublon).`,
    answer: `**Recherche.** À chaque nœud, un seul côté peut contenir \`e\`.

\`\`\`
int chercher_iterative(Arbre_Binaire a, Element e) {
    while (a != NULL) {
        if (e == a->valeur)
            return 1;
        if (e < a->valeur)
            a = a->fg;
        else
            a = a->fd;
    }
    return 0;
}
\`\`\`

**Maximum.** Le plus grand élément est le nœud le plus à droite.

\`\`\`
Element maximum(Arbre_Binaire a) {
    while (a->fd != NULL)
        a = a->fd;
    return a->valeur;
}
\`\`\`

**Ajout.** On descend comme pour une recherche. Arrivé à un sous-arbre vide, on crée la feuille et on la renvoie à son père.

\`\`\`
Arbre_Binaire ajouter(Arbre_Binaire a, Element e) {
    if (a == NULL) {
        Noeud *n = malloc(sizeof(Noeud));
        n->valeur = e;
        n->fg = NULL;
        n->fd = NULL;
        return n;
    }
    if (e < a->valeur)
        a->fg = ajouter(a->fg, e);
    else if (e > a->valeur)
        a->fd = ajouter(a->fd, e);
    return a;                        /* e deja present : rien ne change */
}
\`\`\`

Les trois fonctions suivent un seul chemin depuis la racine : $O(h)$.`,
    traps: `- Appeler \`ajouter(a->fg, e);\` sans \`a->fg =\` : la feuille créée n'est jamais accrochée.
- Oublier de mettre \`fg\` et \`fd\` à \`NULL\` dans le nouveau nœud.
- Oublier le \`return a\` final.
- Chercher des deux côtés : la réponse est juste, mais tu n'utilises pas la propriété de l'ABR.`,
  },
  {
    id: 'sd-m-avl',
    title: `AVL : insérer et rééquilibrer`,
    spot: `« Insérer les éléments suivants dans un AVL initialement vide » : QCM du final 2024-2025, avec quatre arbres proposés.`,
    formulas: `- Facteur d'équilibre = hauteur(gauche) − hauteur(droite). Il doit valoir −1, 0 ou 1 partout. Hauteur de l'arbre vide : −1.
- Déséquilibre **+2** (trop lourd à gauche) :
  - ajout à gauche du fils gauche : **rotation droite**
  - ajout à droite du fils gauche : rotation **gauche** sur le fils, puis **droite**
- Déséquilibre **−2** (trop lourd à droite) :
  - ajout à droite du fils droit : **rotation gauche**
  - ajout à gauche du fils droit : rotation **droite** sur le fils, puis **gauche**`,
    steps: `1. Insère comme dans un ABR.
2. Remonte depuis la feuille et calcule les facteurs. Arrête-toi au **premier** nœud à +2 ou −2.
3. Regarde les deux pas vers la feuille ajoutée : même direction, rotation simple. Directions opposées, rotation double.
4. Redessine l'arbre, vérifie l'infixe, puis passe à la valeur suivante.`,
    statement: `Insérer 40, 20, 10, 50, 60, 30 dans un AVL vide. Dessiner l'arbre après chaque rotation.`,
    answer: `**40, 20, 10** : le nœud 40 a pour facteur +2, et l'ajout est à gauche puis à gauche. **Rotation droite** sur 40.

\`\`\`
      20
     /  \\
   10    40
\`\`\`

**50** : pas de déséquilibre. **60** : le nœud 40 a pour facteur −2, et l'ajout est à droite puis à droite. **Rotation gauche** sur 40.

\`\`\`
      20
     /  \\
   10    50
        /  \\
      40    60
\`\`\`

**30** : il se place à gauche de 40. La racine 20 a pour facteur 0 − 2 = −2. De 20 à 30, on va à **droite** (50), puis à **gauche** (40) : rotation double. On fait une **rotation droite** sur 50, puis une **rotation gauche** sur 20. 40 devient la racine, 30 passe à droite de 20.

\`\`\`
         40
       /    \\
     20      50
    /  \\       \\
  10    30      60
\`\`\`

**Contrôle** : l'infixe 10 20 30 40 50 60 est croissant, et tous les facteurs valent 0 ou −1.`,
    traps: `- Rééquilibrer à la fin seulement : il faut le faire **après chaque insertion**.
- Corriger la racine alors qu'un nœud plus bas est déséquilibré : on prend le plus **bas**.
- Perdre un sous-arbre pendant la rotation : ici, 30 change de père.
- Dans un QCM, élimine d'abord les arbres qui ne sont pas des ABR ou qui ont un facteur de ±2.`,
  },
  {
    id: 'sd-m-tas',
    title: `Tas maximier : ajouter un élément, supprimer le maximum`,
    spot: `« Étant donné le tas maximier suivant, quel tas est obtenu après avoir ajouté 30 / après suppression de 35 ? » : deux QCM du final 2024-2025.`,
    formulas: `- **Tas maximier** : arbre **parfait**, et chaque père ≥ ses fils. Le maximum est à la racine.
- Père de \`i\` : \`(i-1)/2\`. Fils : \`2i+1\` et \`2i+2\`.
- **Ajouter** : mettre à la **fin**, puis **remonter** tant que l'élément est plus grand que son père.
- **Supprimer le maximum** : mettre le **dernier** à la racine, réduire la taille, puis **entasser** (descendre en échangeant avec le **plus grand** fils).
- Coût : $O(\\log n)$ dans les deux cas.`,
    steps: `1. Écris les indices au-dessus du tableau.
2. Ajout : compare avec le père **seulement**, échange, recommence.
3. Suppression : compare avec les **deux** fils, échange avec le plus grand, recommence.
4. À la fin, vérifie chaque père.`,
    statement: `Soit le tas maximier \`T = [52, 40, 33, 18, 25, 30]\`.
1. Ajouter 47.
2. À partir du tas **de départ**, supprimer le maximum.
3. Écrire en C la fonction \`ajouter\`.`,
    answer: `**1. Ajouter 47**

| Étape | Tableau |
|---|---|
| 47 à la fin, indice 6 | 52, 40, 33, 18, 25, 30, **47** |
| père : indice 2, valeur 33 < 47, on échange | 52, 40, **47**, 18, 25, 30, **33** |
| père : indice 0, valeur 52 > 47, on s'arrête | 52, 40, 47, 18, 25, 30, 33 |

**2. Supprimer 52**

| Étape | Tableau |
|---|---|
| le dernier (30) va à la racine, taille 5 | **30**, 40, 33, 18, 25 |
| fils 40 et 33 : échange avec 40 | **40**, **30**, 33, 18, 25 |
| fils de l'indice 1 : 18 et 25, plus petits, on s'arrête | 40, 30, 33, 18, 25 |

**3. En C**

\`\`\`
#define MAX_ELEMENTS 100
typedef int Element;
typedef struct {
    int taille;
    Element tableau[MAX_ELEMENTS];
} Tas;

Tas ajouter(Tas t, Element e) {
    int i = t.taille;
    Element tmp;
    if (t.taille == MAX_ELEMENTS) {
        printf("Erreur : le tas est plein\\n");
        exit(-1);
    }
    t.tableau[i] = e;
    t.taille++;
    while (i > 0 && t.tableau[i] > t.tableau[(i - 1) / 2]) {
        tmp = t.tableau[i];
        t.tableau[i] = t.tableau[(i - 1) / 2];
        t.tableau[(i - 1) / 2] = tmp;
        i = (i - 1) / 2;
    }
    return t;
}
\`\`\``,
    traps: `- Descendre en échangeant avec le **plus petit** fils : le père serait plus petit que l'autre fils.
- Supprimer la racine en décalant tout le tableau : c'est le **dernier** qui prend sa place.
- S'arrêter après un seul échange.
- Confondre avec un ABR : dans un tas, il n'y a aucun ordre entre le fils gauche et le fils droit.`,
  },
  {
    id: 'sd-m-tri-tas',
    title: `Construire un tas et dérouler le tri par tas`,
    spot: `« Donnez la représentation de ce tableau sous forme d'arbre parfait », « appliquez l'algorithme de construction d'un tas », « appliquez le tri par tas en affichant 6 états du tas (tableau et arbre) » : c'est tout l'exercice 3 du final 2024-2025.`,
    formulas: `- **Entasser(T, i)** : si le plus grand fils de \`i\` est plus grand que \`T[i]\`, on échange, puis on continue sur ce fils.
- **ConstruireTas** : entasser pour \`i\` de **n/2 − 1** à 0.
- **Tri** : construire le tas, puis répéter n − 1 fois : échanger \`T[0]\` et le dernier du tas, réduire le tas de 1, \`Entasser(T, 0)\`.
- Coût : $O(n\\log n)$. Un tas **maximier** donne un tri **croissant**.`,
    steps: `1. Dessine l'arbre parfait : on remplit niveau par niveau, de gauche à droite.
2. Calcule n/2 − 1 (division entière) et entasse en reculant jusqu'à 0.
3. À chaque tour du tri, sépare par une barre le tas et la partie triée.
4. Donne le **tableau et l'arbre** à chaque état si l'énoncé demande les deux.`,
    statement: `Soit \`T = [18, 42, 27, 60, 35]\`.
1. Le représenter sous forme d'arbre parfait.
2. Appliquer la construction d'un tas maximier.
3. Appliquer le tri par tas en donnant 6 états (tableau et arbre).`,
    answer: `**1. Arbre parfait**

\`\`\`
        18
       /  \\
     42    27
    /  \\
  60    35
\`\`\`

**2. Construction.** n = 5, donc on entasse \`i = 5/2 − 1 = 1\`, puis \`i = 0\`.

| État | Action | Tableau |
|---|---|---|
| (a) | départ | 18, 42, 27, 60, 35 |
| (b) | i = 1 : 42 < 60, on échange | 18, **60**, 27, **42**, 35 |
| (c) | i = 0 : 18 < 60, puis 18 < 42 | **60**, **42**, 27, **18**, 35 |

\`\`\`
  (a)  18           (b)  18           (c)  60
      /  \\              /  \\              /  \\
    42    27          60    27          42    27
   /  \\              /  \\              /  \\
 60    35          42    35          18    35
\`\`\`

**3. Tri par tas.** La barre sépare le tas de la partie triée.

| État | Échange | Tableau après Entasser |
|---|---|---|
| (a) | tas de départ | 60, 42, 27, 18, 35 |
| (b) | 60 et 35 | 42, 35, 27, 18 \\| 60 |
| (c) | 42 et 18 | 35, 18, 27 \\| 42, 60 |
| (d) | 35 et 27 | 27, 18 \\| 35, 42, 60 |
| (e) | 27 et 18 | 18 \\| 27, 35, 42, 60 |
| (f) | tableau trié | 18, 27, 35, 42, 60 |

\`\`\`
  (a)  60           (b)  42           (c)  35
      /  \\              /  \\              /  \\
    42    27          35    27          18    27
   /  \\              /
 18    35          18

  (d)  27           (e)  18           (f)  tas vide
      /
    18
\`\`\`

**Détail de (b)** : après l'échange, le tableau est 35, 42, 27, 18 et 60 est à sa place. On entasse 35 : son plus grand fils est 42, on échange. Son nouveau fils 18 est plus petit, on s'arrête.`,
    traps: `- Commencer la construction par la racine : on part de n/2 − 1 et on **recule**.
- Continuer à comparer avec un élément déjà trié : il ne fait plus partie du tas.
- Donner seulement les tableaux quand l'énoncé demande aussi les arbres.
- S'arrêter après le premier échange : dans (c) de la construction, 18 descend de **deux** niveaux.`,
  },
  {
    id: 'sd-m-graphe',
    title: `Graphes sans code : matrice, degrés, connexité (QCM)`,
    spot: `« Quelle matrice d'adjacence représente ce graphe ? », « ce graphe est connexe / fortement connexe ». Il y avait 3 QCM de ce type au final 2024-2025. Ton prof a retiré le **code** des graphes : demande si ces questions sont aussi retirées.`,
    formulas: `- **Matrice d'adjacence** : \`M[i][j] = 1\` s'il y a un arc de \`i\` **vers** \`j\`. La ligne est le départ, la colonne l'arrivée.
- Non orienté : la matrice est **symétrique**.
- Degré sortant de \`i\` : somme de la **ligne** i. Degré entrant : somme de la **colonne** i.
- **Connexe** (non orienté) : il existe une chaîne entre deux sommets quelconques.
- **Fortement connexe** (orienté) : il existe un chemin de x à y **et** de y à x, pour tous x et y.`,
    steps: `1. Regarde s'il y a des flèches : orienté ou non.
2. Écris la liste des arcs, puis remplis la matrice ligne par ligne.
3. Forte connexité : cherche un sommet d'où rien ne part, ou où rien n'arrive. S'il y en a un, c'est non.
4. QCM : compare une ligne qui diffère entre les réponses, pas toute la matrice.`,
    statement: `Graphe orienté de sommets 0, 1, 2, 3 et d'arcs (0,1), (1,2), (2,0), (2,3). Donner la matrice d'adjacence, la liste d'adjacence et les degrés. Est-il fortement connexe ?`,
    answer: `**Matrice d'adjacence**

| | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **0** | 0 | 1 | 0 | 0 |
| **1** | 0 | 0 | 1 | 0 |
| **2** | 1 | 0 | 0 | 1 |
| **3** | 0 | 0 | 0 | 0 |

**Liste d'adjacence** : 0 → 1 ; 1 → 2 ; 2 → 0, 3 ; 3 → vide.

**Degrés**

| Sommet | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Sortant | 1 | 1 | 2 | 0 |
| Entrant | 1 | 1 | 1 | 1 |

**Connexité** : aucun arc ne part de 3, donc il n'existe pas de chemin de 3 vers 0. Le graphe **n'est pas fortement connexe**.

Les sommets 0, 1 et 2 forment un circuit : {0, 1, 2} et {3} sont les deux composantes fortement connexes.`,
    traps: `- Inverser lignes et colonnes : l'arc (2,3) va en ligne 2, colonne 3.
- Remplir une matrice symétrique pour un graphe **orienté**.
- Dire « fortement connexe » parce que le dessin est d'un seul morceau : il faut suivre le sens des flèches.`,
  },
]
