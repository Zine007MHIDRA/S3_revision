import type { Method } from '../../types'

/*
 * Question types of the S1 exercise sheets, with original exercises.
 * The code of the answers is run by scripts/verify_methods_code.py.
 */
export const methodsIntro = `Tu écris du C **sur papier**, sans compilateur. Le correcteur regarde d'abord si la fonction respecte ce qui est demandé, puis les détails.

1. **Recopie le prototype** de l'énoncé tel quel : type de retour, nom, paramètres.
2. **Fonction ou programme ?** « Écrire une fonction » : pas de \`scanf\` ni de \`printf\` dedans, sauf si on le demande. Elle reçoit par ses paramètres et répond par \`return\`.
3. **Annonce l'idée** en une phrase avant le code : « on garde le plus grand élément vu jusqu'ici ».
4. **Déclare et initialise** toutes les variables en haut : une somme à 0, un maximum à \`tab[0]\`.
5. **Teste sur un petit exemple** en marge, avec un tableau des valeurs.

**Squelette à écrire sans réfléchir**

\`\`\`
#include <stdio.h>
#include <stdlib.h>

/* fonctions ici */

int main(void) {
    /* déclarations, lecture, appel, affichage */
    return 0;
}
\`\`\`

\`stdlib.h\` sert pour \`malloc\` et \`free\`, \`string.h\` pour \`strlen\`, \`strcpy\` et \`strcmp\`.

**Relecture (2 minutes)** : un \`;\` à chaque instruction, \`&\` dans \`scanf\`, \`==\` dans les tests, boucles de \`0\` à \`N-1\`, un \`return\` dans chaque fonction non \`void\`, un \`free\` pour chaque \`malloc\`.`

export const methods: Method[] = [
  {
    id: 'pc-m-trace',
    title: `Donner la valeur finale des variables (a++, ++a, %)`,
    spot: `« Donnez la valeur de a et c dans les cas suivants », \`int c = a++ * b;\`. C'est l'exercice 1 du TD.`,
    formulas: `- \`a++\` : on **utilise** l'ancienne valeur, puis a augmente de 1.
- \`++a\` : a augmente de 1, puis on utilise la **nouvelle** valeur.
- \`int / int\` donne un **entier** : \`7 / 2\` vaut 3. \`%\` est le reste : \`7 % 2\` vaut 1.
- Un \`double\` rangé dans un \`int\` perd sa partie décimale.`,
    steps: `1. Fais un tableau : une colonne par variable, une ligne par instruction.
2. Pour chaque instruction : calcule d'abord la valeur de droite, puis range-la.
3. Applique les \`++\` et \`--\` au bon moment (avant ou après l'utilisation).
4. Regarde les **types** à chaque division.`,
    statement: `Donner les valeurs finales de \`a\`, \`b\` et \`c\`.

\`\`\`
/* Cas 1 */
int a = 4;  int b = 3;
int c = a++ * b;
b = b + a;  c = c % b;

/* Cas 2 */
int a = 7;  int b = 2;
int c = --a / b;
a = a + b--;  c = a - b * c;

/* Cas 3 */
double a = 1.5;  int b = 5;
double c = b / 2 + a;
a = b / 2.0;  b = b + 1;
\`\`\``,
    answer: `**Cas 1**

| Instruction | a | b | c |
|---|---|---|---|
| départ | 4 | 3 | |
| \`c = a++ * b\` | 5 | 3 | 12 |
| \`b = b + a\` | 5 | 8 | 12 |
| \`c = c % b\` | 5 | 8 | 4 |

On utilise l'ancienne valeur de a : 4 × 3 = 12, puis a passe à 5. **a = 5, b = 8, c = 4.**

**Cas 2**

| Instruction | a | b | c |
|---|---|---|---|
| départ | 7 | 2 | |
| \`c = --a / b\` | 6 | 2 | 3 |
| \`a = a + b--\` | 8 | 1 | 3 |
| \`c = a - b * c\` | 8 | 1 | 5 |

La multiplication passe avant la soustraction : 8 − 1 × 3 = 5. **a = 8, b = 1, c = 5.**

**Cas 3**

| Instruction | a | b | c |
|---|---|---|---|
| départ | 1.5 | 5 | |
| \`c = b / 2 + a\` | 1.5 | 5 | 3.5 |
| \`a = b / 2.0\` | 2.5 | 5 | 3.5 |
| \`b = b + 1\` | 2.5 | 6 | 3.5 |

\`b / 2\` est une division **entière** (2), alors que \`b / 2.0\` est réelle (2.5). **a = 2.5, b = 6, c = 3.5.**`,
    traps: `- Donner la nouvelle valeur pour \`a++\` : c'est l'ancienne qui est utilisée.
- Calculer \`5 / 2 = 2.5\` avec deux entiers.
- \`a = ++a;\` (écrit dans le TD) : modifier deux fois \`a\` n'est pas défini par le langage. La réponse attendue est celle de \`++a;\`, mais n'écris jamais cela toi-même.`,
  },
  {
    id: 'pc-m-fonction',
    title: `Traduire une formule mathématique en fonction C`,
    spot: `« Traduire les fonctions mathématiques suivantes en langage C », \`aire_cercle\`, valeur absolue, fonctions définies par morceaux (\`G(x)\` si \`x < 1\`, sinon…).`,
    formulas: `\`\`\`
type_retour nom(type1 p1, type2 p2) {
    return expression;
}
\`\`\`
- x² s'écrit \`x * x\`. 1/x s'écrit \`1.0 / x\`. 2x s'écrit \`2 * x\`.
- Valeur absolue : \`(x >= 0) ? x : -x\`.`,
    steps: `1. Compte les **paramètres** et choisis leurs types.
2. Choisis le **type de retour** : \`double\` dès qu'il y a une division ou un nombre à virgule.
3. Écris tous les \`*\` et les parenthèses.
4. Par morceaux : \`if\` / \`else\`, avec un \`return\` dans chaque cas.`,
    statement: `Écrire en C :
- \`P(x) = 2x² − 3x + 1\`
- \`M(a, b, c)\`, la moyenne de trois entiers
- \`H(x) = P(x) / 2\` si \`x < 0\`, et \`H(x) = P(x)² + 1\` sinon

Puis un \`main\` qui lit \`x\` et affiche \`H(x)\` avec 2 décimales.`,
    answer: `\`P\` et \`H\` travaillent sur des réels : paramètres et résultat en \`double\`. La moyenne d'entiers peut être réelle, donc \`M\` renvoie un \`double\` et divise par \`3.0\`.

\`\`\`
#include <stdio.h>

double P(double x) {
    return 2 * x * x - 3 * x + 1;
}

double M(int a, int b, int c) {
    return (a + b + c) / 3.0;
}

double H(double x) {
    if (x < 0)
        return P(x) / 2;
    else
        return P(x) * P(x) + 1;
}

int main(void) {
    double x;
    printf("x = ");
    scanf("%lf", &x);
    printf("H(x) = %.2f\\n", H(x));
    return 0;
}
\`\`\`

**Vérification :** P(−1) = 2 + 3 + 1 = 6 donc H(−1) = 3. P(2) = 8 − 6 + 1 = 3 donc H(2) = 10.`,
    traps: `- \`x^2\` : en C, \`^\` n'est **pas** la puissance.
- \`(a + b + c) / 3\` avec des entiers : division entière.
- \`scanf("%f", &x)\` pour un \`double\` : il faut \`%lf\`.
- Afficher dans la fonction au lieu de **renvoyer** le résultat.`,
  },
  {
    id: 'pc-m-saisie',
    title: `Saisie contrôlée et boucles`,
    spot: `« La demande est renouvelée tant que l'utilisateur n'a pas tapé une valeur dans [a, b] », « somme des entiers pairs inférieurs ou égaux à n ».`,
    formulas: `\`\`\`
do {
    scanf("%d", &n);
} while (n < a || n > b);        /* on recommence tant que c'est FAUX */

for (i = 1; i <= n; i++)         /* nombre de tours connu */
\`\`\`
- Pair : \`i % 2 == 0\`. Multiple de k : \`i % k == 0\`.`,
    steps: `1. Saisie à contrôler : \`do … while\`, car il faut lire **au moins une fois**.
2. Condition du \`while\` : le cas **invalide**.
3. Somme ou compteur : initialise à 0 **avant** la boucle.
4. Sépare : une fonction pour lire, une pour calculer, le \`main\` pour afficher.`,
    statement: `Écrire une fonction \`lire_entre\` qui demande un entier jusqu'à ce qu'il soit dans \`[a, b]\` et le renvoie, une fonction \`somme_multiples\` qui renvoie la somme des multiples de \`k\` de 1 à \`n\`, puis un \`main\` qui lit \`n\` entre 1 et 100 et affiche la somme des multiples de 3.`,
    answer: `On utilise \`do … while\` pour la saisie, puis une boucle \`for\` avec un test de divisibilité.

\`\`\`
#include <stdio.h>

int lire_entre(int a, int b) {
    int n;
    do {
        printf("Entier entre %d et %d : ", a, b);
        scanf("%d", &n);
    } while (n < a || n > b);
    return n;
}

int somme_multiples(int n, int k) {
    int i, s = 0;
    for (i = 1; i <= n; i++)
        if (i % k == 0)
            s += i;
    return s;
}

int main(void) {
    int n = lire_entre(1, 100);
    printf("Somme = %d\\n", somme_multiples(n, 3));
    return 0;
}
\`\`\`

**Vérification :** pour n = 10, les multiples de 3 sont 3, 6 et 9, la somme est 18.`,
    traps: `- Écrire \`while (n < a && n > b)\` : jamais vrai. Il faut \`||\`.
- Oublier \`s = 0\` : la somme part d'une valeur quelconque.
- Mettre un \`;\` juste après le \`for (...)\` : la boucle ne fait rien.`,
  },
  {
    id: 'pc-m-parcours',
    title: `Tableau : lire, afficher, moyenne, maximum`,
    spot: `« Lire les éléments du tableau », \`calcul_moyenne\`, \`max_tab\`, « à l'aide d'une boucle while », « appelez la fonction à partir du main ».`,
    formulas: `- Paramètre tableau : \`int tab[]\` ou \`int *tab\`, c'est pareil. **La taille se passe toujours à part.**
- Appel : \`f(tab, 5)\`, sans crochets.
- Moyenne réelle : \`(double) somme / N\`.
- \`for\` devient \`while\` : initialisation avant, \`i++\` à la **fin** du corps.`,
    steps: `1. Une boucle \`i\` de \`0\` à \`N-1\`.
2. Moyenne : cumule, puis divise **après** la boucle.
3. Maximum : pars de \`tab[0]\`, compare à partir de l'indice 1.
4. Affichage avec séparateur : la virgule seulement **entre** deux éléments.`,
    statement: `Dans \`main\`, lire 5 températures entières et les afficher sur une ligne, séparées par des virgules. Écrire avec une boucle \`while\` les fonctions \`moyenne\` et \`indice_max\` (indice du plus grand élément), et afficher leurs résultats.`,
    answer: `\`indice_max\` garde l'**indice** du plus grand élément rencontré ; la valeur s'obtient par \`tab[indice]\`.

\`\`\`
#include <stdio.h>

double moyenne(int tab[], int N) {
    int i = 0, somme = 0;
    while (i < N) {
        somme += tab[i];
        i++;
    }
    return (double) somme / N;
}

int indice_max(int tab[], int N) {
    int i = 1, imax = 0;
    while (i < N) {
        if (tab[i] > tab[imax])
            imax = i;
        i++;
    }
    return imax;
}

int main(void) {
    int t[5], i;
    for (i = 0; i < 5; i++) {
        printf("Temperature %d : ", i + 1);
        scanf("%d", &t[i]);
    }
    for (i = 0; i < 5; i++) {
        printf("%d", t[i]);
        if (i < 4) printf(", ");
    }
    printf("\\nMoyenne : %.2f\\n", moyenne(t, 5));
    printf("Maximum : %d (indice %d)\\n", t[indice_max(t, 5)], indice_max(t, 5));
    return 0;
}
\`\`\`

**Vérification :** pour 18, 25, 21, 25, 14, la moyenne est 103 / 5 = 20.60 et le maximum 25 à l'indice 1 (le premier trouvé, car le test est strict).`,
    traps: `- Initialiser le maximum à 0 : faux si tout est négatif.
- Boucler jusqu'à \`i <= N\` : on lit une case hors du tableau.
- Oublier \`i++\` dans un \`while\` : boucle infinie.
- \`somme / N\` sans conversion : 20 au lieu de 20.60.`,
  },
  {
    id: 'pc-m-place',
    title: `Modifier un tableau en place : miroir, rotation, remplacement`,
    spot: `« Inverse le tableau en place », « transforme [1,2,3,4] en [4,1,2,3] », « remplace toutes les occurrences et renvoie le nombre de remplacements ».`,
    formulas: `\`\`\`
tmp = tab[i];  tab[i] = tab[j];  tab[j] = tmp;     /* échange */
\`\`\`
- Miroir : \`i\` avec \`N - 1 - i\`, pour \`i < N / 2\`.
- Rotation à droite : sauver le **dernier**, décaler en partant de la **fin**.
- Rotation à gauche : sauver le **premier**, décaler en partant du **début**.`,
    steps: `1. Dessine le tableau avant et après, avec les indices.
2. Repère la valeur qui serait **écrasée** et sauvegarde-la.
3. Choisis le sens de la boucle : on ne doit jamais lire une case déjà remplacée.
4. Pas de \`return tab\` : le tableau d'origine est directement modifié.`,
    statement: `Écrire :
- \`void rotation_gauche(int tab[], int N)\` : \`[1, 2, 3, 4]\` devient \`[2, 3, 4, 1]\`
- \`void miroir(int tab[], int N)\` : inverse le tableau en place
- \`int plafonner(int tab[], int N, int max)\` : remplace par \`max\` toute valeur plus grande et renvoie le nombre de remplacements`,
    answer: `**Rotation :** le premier élément serait écrasé, on le sauvegarde, puis chaque case reçoit sa voisine de droite.

\`\`\`
void rotation_gauche(int tab[], int N) {
    int i, premier = tab[0];
    for (i = 0; i < N - 1; i++)
        tab[i] = tab[i + 1];
    tab[N - 1] = premier;
}
\`\`\`

**Miroir :** on échange les cases symétriques et on s'arrête au milieu.

\`\`\`
void miroir(int tab[], int N) {
    int i, tmp;
    for (i = 0; i < N / 2; i++) {
        tmp = tab[i];
        tab[i] = tab[N - 1 - i];
        tab[N - 1 - i] = tmp;
    }
}
\`\`\`

**Plafonner :** un compteur augmente à chaque remplacement.

\`\`\`
int plafonner(int tab[], int N, int max) {
    int i, nb = 0;
    for (i = 0; i < N; i++)
        if (tab[i] > max) {
            tab[i] = max;
            nb++;
        }
    return nb;
}
\`\`\`

**Appel :** \`int nb = plafonner(t, 4, 10);\``,
    traps: `- Miroir avec \`i < N\` : chaque échange est fait deux fois, le tableau revient au départ.
- Écrire \`tab[N - i]\` : hors du tableau pour \`i = 0\`.
- Rotation à **droite** en partant du début : la première valeur se recopie partout.
- Tableau vide (\`N = 0\`) : \`tab[0]\` n'existe pas, tu peux ajouter \`if (N == 0) return;\`.`,
  },
  {
    id: 'pc-m-compter',
    title: `Fréquences, doublons, recherche`,
    spot: `« \`freq[x]\` doit contenir le nombre d'occurrences de x », « supprime les doublons et retourne la nouvelle taille », nombre d'occurrences d'une valeur.`,
    formulas: `\`\`\`
freq[tab[i]]++;                                   /* la valeur sert d'indice */
\`\`\`
- Recherche : un indicateur \`trouve = 0\`, qui passe à 1.
- Suppression : un indice de **lecture** \`i\` et un indice d'**écriture** \`k\`, avec \`k <= i\`.`,
    steps: `1. Fréquences : remets d'abord tout \`freq\` à **0**, puis un seul parcours de \`tab\`.
2. Doublons : pour chaque élément, cherche s'il est déjà dans la partie gardée (\`0\` à \`k-1\`).
3. S'il est nouveau, copie-le en \`tab[k]\` et augmente \`k\`.
4. Renvoie \`k\` : c'est la nouvelle taille.`,
    statement: `Les valeurs de \`tab\` sont entre 0 et \`maxval\`. Écrire :
- \`void frequences(int tab[], int N, int freq[], int maxval)\`
- \`int plus_frequent(int freq[], int maxval)\` : la valeur la plus fréquente (la plus petite en cas d'égalité)
- \`int supprimer_doublons(int tab[], int N)\` : garde la première apparition de chaque valeur, renvoie la nouvelle taille`,
    answer: `**Fréquences :** \`freq\` a \`maxval + 1\` cases, une par valeur possible. On les met à zéro, puis on compte.

\`\`\`
void frequences(int tab[], int N, int freq[], int maxval) {
    int i;
    for (i = 0; i <= maxval; i++)
        freq[i] = 0;
    for (i = 0; i < N; i++)
        freq[tab[i]]++;
}

int plus_frequent(int freq[], int maxval) {
    int x, meilleur = 0;
    for (x = 1; x <= maxval; x++)
        if (freq[x] > freq[meilleur])
            meilleur = x;
    return meilleur;
}
\`\`\`

**Doublons :** \`k\` est le nombre d'éléments gardés. On cherche \`tab[i]\` parmi eux avant de le copier.

\`\`\`
int supprimer_doublons(int tab[], int N) {
    int i, j, k = 0, trouve;
    for (i = 0; i < N; i++) {
        trouve = 0;
        for (j = 0; j < k; j++)
            if (tab[j] == tab[i])
                trouve = 1;
        if (!trouve) {
            tab[k] = tab[i];
            k++;
        }
    }
    return k;
}
\`\`\`

**Vérification :** \`[3, 1, 3, 2, 1]\` devient \`[3, 1, 2]\` et la fonction renvoie 3. La valeur la plus fréquente est 1 : à égalité avec 3, c'est la plus petite.`,
    traps: `- Boucle sur \`freq\` jusqu'à \`< maxval\` : la dernière valeur est oubliée. Il faut \`<=\`.
- Oublier de remettre \`trouve = 0\` à chaque tour.
- Afficher l'ancien nombre d'éléments : après suppression, seules les \`k\` premières cases comptent.`,
  },
  {
    id: 'pc-m-pointeurs',
    title: `Lire et utiliser des pointeurs`,
    spot: `« Quelles valeurs fournissent ces expressions : \`*P+2\`, \`*(P+2)\`… », « en utilisant uniquement le pointeur ».`,
    formulas: `| Écriture | Sens |
|---|---|
| \`p = &a\` | p contient l'adresse de a |
| \`*p\` | la valeur pointée |
| \`p = t\` | p pointe sur \`t[0]\` |
| \`*(p + i)\` | \`t[i]\` |
| \`*p + i\` | \`t[0]\` **plus** i |
| \`&t[i] - p\` | i, un nombre de cases |
| \`*p++\` | lit la valeur, puis p avance |
| \`(*p)++\` | la valeur pointée augmente |`,
    steps: `1. Dessine le tableau avec ses indices et une flèche pour \`p\`.
2. Calcule d'abord ce qui est **entre parenthèses**.
3. Demande-toi : le résultat est-il une **valeur** ou une **adresse** ?
4. Si \`p\` a bougé, refais le dessin.`,
    statement: `\`\`\`
int t[] = {5, 8, 2, 9, 4, 7};
int *p = t;
\`\`\`

1. Donner la valeur de \`*p + 3\`, \`*(p + 3)\`, \`&t[4] - p\`, \`*(p + *(p + 2))\`.
2. On exécute \`p = p + 2; (*p)++; p++;\`. Donner \`*p\` et le tableau.
3. Écrire une fonction qui renvoie la somme d'un tableau **sans utiliser de crochets**.`,
    answer: `**1.** \`p\` pointe sur \`t[0]\`, qui vaut 5.

| Expression | Calcul | Valeur |
|---|---|---|
| \`*p + 3\` | \`t[0] + 3\` | 8 |
| \`*(p + 3)\` | \`t[3]\` | 9 |
| \`&t[4] - p\` | 4 cases d'écart | 4 |
| \`*(p + *(p + 2))\` | \`t[2]\` vaut 2, donc \`t[2]\` | 2 |

**2.** \`p = p + 2\` pointe sur \`t[2]\`. \`(*p)++\` change cette case : 2 devient 3. \`p++\` pointe sur \`t[3]\`. Donc \`*p\` vaut **9** et le tableau est \`{5, 8, 3, 9, 4, 7}\`.

**3.** \`tab + i\` est l'adresse de la case i, \`*(tab + i)\` sa valeur.

\`\`\`
int somme(int *tab, int N) {
    int i, s = 0;
    for (i = 0; i < N; i++)
        s += *(tab + i);
    return s;
}
\`\`\``,
    traps: `- Confondre \`*p + 3\` et \`*(p + 3)\` : l'étoile passe **avant** l'addition.
- Utiliser un pointeur sans l'initialiser : \`int *p; *p = 5;\` écrit n'importe où.
- Répondre « adresse » pour \`&t[4] - p\` : la différence de deux pointeurs est un **nombre**.`,
  },
  {
    id: 'pc-m-adresse',
    title: `Passage par adresse : échanger, renvoyer plusieurs résultats`,
    spot: `« Une fonction qui échange deux variables », \`void stats(int tab[], int N, int *min, int *max, double *moyenne)\`, « permuter les valeurs ».`,
    formulas: `- Dans le prototype : \`int *x\`. Dans la fonction : \`*x\`. À l'appel : \`&x\`.
- Une fonction n'a qu'un seul \`return\` : pour plusieurs résultats, on passe des **adresses**.`,
    steps: `1. Un paramètre **pointeur** par résultat.
2. Dans la fonction, écris avec l'étoile : \`*min = …\`.
3. Dans \`main\`, déclare des variables **normales** et passe leurs adresses.
4. Échange : une variable temporaire, trois affectations.`,
    statement: `Écrire \`void trier2(int *a, int *b)\` qui place la plus petite valeur dans \`*a\` et la plus grande dans \`*b\`, et \`void bilan(double notes[], int N, double *moyenne, int *admis)\` qui calcule la moyenne et le nombre de notes supérieures ou égales à 10. Tester dans \`main\`.`,
    answer: `\`trier2\` échange les deux valeurs seulement si elles sont dans le mauvais ordre. \`bilan\` a deux résultats, donc deux paramètres pointeurs.

\`\`\`
#include <stdio.h>

void trier2(int *a, int *b) {
    if (*a > *b) {
        int tmp = *a;
        *a = *b;
        *b = tmp;
    }
}

void bilan(double notes[], int N, double *moyenne, int *admis) {
    int i;
    double somme = 0;
    *admis = 0;
    for (i = 0; i < N; i++) {
        somme += notes[i];
        if (notes[i] >= 10)
            (*admis)++;
    }
    *moyenne = somme / N;
}

int main(void) {
    int x = 9, y = 4, nb;
    double notes[4] = {12, 8.5, 15, 9.5}, m;

    trier2(&x, &y);
    printf("%d %d\\n", x, y);

    bilan(notes, 4, &m, &nb);
    printf("Moyenne %.2f, admis %d\\n", m, nb);
    return 0;
}
\`\`\`

**Affichage :** \`4 9\` puis \`Moyenne 11.25, admis 2\`.`,
    traps: `- \`*admis++\` avance le **pointeur**. Il faut \`(*admis)++\`.
- Échanger \`a = b\` au lieu de \`*a = *b\` : l'appelant ne voit aucun changement.
- Déclarer \`int *nb;\` dans \`main\` et passer \`nb\` : le pointeur ne pointe sur rien.
- Oublier \`*admis = 0\` au début.`,
  },
  {
    id: 'pc-m-malloc',
    title: `Tableau dynamique : créer et renvoyer un tableau`,
    spot: `« Une fonction qui renvoie un tableau alloué dynamiquement », tableau des carrés, \`mapcar\`, « lire N puis allouer ».`,
    formulas: `\`\`\`
int *t = (int *) malloc(N * sizeof(int));
if (t == NULL) { printf("Erreur memoire\\n"); exit(1); }
/* ... */
free(t);
\`\`\``,
    steps: `1. Type de retour : \`int *\` (ou \`double *\`).
2. Alloue \`N * sizeof(type)\`, puis teste \`NULL\`.
3. Remplis avec une boucle, puis \`return\`.
4. Dans \`main\` : lire N, allouer, lire les valeurs, appeler, afficher, **libérer les deux** tableaux.`,
    statement: `Écrire \`int *cumuls(int tab[], int N)\` qui renvoie un nouveau tableau dont la case i contient la somme \`tab[0] + … + tab[i]\`. Dans \`main\` : lire N, allouer le tableau, lire les valeurs, appeler la fonction, afficher le résultat et libérer la mémoire.`,
    answer: `Chaque cumul vaut le précédent plus l'élément courant. Le nouveau tableau est créé avec \`malloc\` pour exister encore après la fin de la fonction.

\`\`\`
#include <stdio.h>
#include <stdlib.h>

int *cumuls(int tab[], int N) {
    int i;
    int *res = (int *) malloc(N * sizeof(int));
    if (res == NULL)
        return NULL;
    res[0] = tab[0];
    for (i = 1; i < N; i++)
        res[i] = res[i - 1] + tab[i];
    return res;
}

int main(void) {
    int N, i;
    int *t, *c;

    do {
        printf("N = ");
        scanf("%d", &N);
    } while (N <= 0);

    t = (int *) malloc(N * sizeof(int));
    if (t == NULL) return 1;
    for (i = 0; i < N; i++)
        scanf("%d", &t[i]);

    c = cumuls(t, N);
    if (c == NULL) { free(t); return 1; }
    for (i = 0; i < N; i++)
        printf("%d ", c[i]);
    printf("\\n");

    free(t);
    free(c);
    return 0;
}
\`\`\`

**Vérification :** pour 2, 5, 1, 4, on obtient \`2 7 8 12\`.`,
    traps: `- Renvoyer un tableau **local** (\`int res[100];\`) : il est détruit à la fin de la fonction.
- \`malloc(N)\` : N octets et non N entiers.
- Utiliser \`sizeof(t) / sizeof(t[0])\` sur un pointeur : ce n'est pas la taille du tableau.
- Lire la mémoire après \`free\`.`,
  },
  {
    id: 'pc-m-fusion',
    title: `Fusionner deux tableaux triés, séparer un tableau en deux`,
    spot: `\`int* fusion(int t1[], int n1, int t2[], int n2)\`, \`separerPairImpair(…, int **pairs, int *np, …)\`.`,
    formulas: `- Fusion : trois indices, \`i\` dans t1, \`j\` dans t2, \`k\` dans le résultat de taille \`n1 + n2\`.
- \`int **p\` : adresse d'un pointeur. La fonction écrit \`*p = malloc(…)\`, l'appelant passe \`&tableau\`.`,
    steps: `1. Fusion : tant que **les deux** tableaux ont des éléments, copie le plus petit et avance son indice.
2. Puis recopie ce qui reste de l'un, et de l'autre.
3. Séparation : **compte** d'abord, alloue ensuite, remplis à la fin.
4. À l'appel : \`&\` devant les pointeurs et les tailles.`,
    statement: `Écrire \`fusion\` pour deux tableaux triés par ordre croissant, puis \`void separer(int tab[], int N, int seuil, int **petits, int *np, int **grands, int *ng)\` qui crée deux tableaux : les valeurs strictement inférieures au seuil, et les autres.`,
    answer: `**Fusion :** le plus petit élément restant est toujours en tête d'un des deux tableaux.

\`\`\`
int *fusion(int t1[], int n1, int t2[], int n2) {
    int i = 0, j = 0, k = 0;
    int *res = (int *) malloc((n1 + n2) * sizeof(int));
    if (res == NULL)
        return NULL;
    while (i < n1 && j < n2) {
        if (t1[i] <= t2[j])
            res[k++] = t1[i++];
        else
            res[k++] = t2[j++];
    }
    while (i < n1)
        res[k++] = t1[i++];
    while (j < n2)
        res[k++] = t2[j++];
    return res;
}
\`\`\`

**Séparation :** un premier parcours compte, un second remplit. Les compteurs repartent de 0 pour servir d'indices.

\`\`\`
void separer(int tab[], int N, int seuil, int **petits, int *np, int **grands, int *ng) {
    int i;
    *np = 0;
    for (i = 0; i < N; i++)
        if (tab[i] < seuil)
            (*np)++;
    *petits = (int *) malloc(*np * sizeof(int));
    *grands = (int *) malloc((N - *np) * sizeof(int));

    *np = 0;
    *ng = 0;
    for (i = 0; i < N; i++) {
        if (tab[i] < seuil) {
            (*petits)[*np] = tab[i];
            (*np)++;
        } else {
            (*grands)[*ng] = tab[i];
            (*ng)++;
        }
    }
}
\`\`\`

**Appel :** avec \`int *p, *g, np, ng;\`, on écrit \`separer(t, 6, 10, &p, &np, &g, &ng);\`, puis \`free(p); free(g);\` à la fin.`,
    traps: `- Oublier les deux dernières boucles de la fusion : il manque la fin d'un tableau.
- Écrire \`while (i < n1 || j < n2)\` : on lit hors d'un des tableaux.
- \`*petits[i]\` au lieu de \`(*petits)[i]\` : les crochets passent avant l'étoile.
- Passer \`p\` au lieu de \`&p\` : le tableau créé est perdu.`,
  },
  {
    id: 'pc-m-fonctions',
    title: `Pointeurs de fonctions, typedef et tableaux de fonctions`,
    spot: `« Définir le type pointeur de fonction », « construire des tableaux regroupant les fonctions par type », « appliquer toutes les fonctions du tableau », \`mapcar\`.`,
    formulas: `\`\`\`
typedef double (*Fonction1)(double);            /* 1 paramètre  */
typedef double (*Fonction2)(double, double);    /* 2 paramètres */
Fonction1 tab[] = { f, g };                     /* sans parenthèses après f */
tab[i](x)                                       /* appel */
\`\`\`
- Même type : même type de retour, même **nombre** et mêmes types de paramètres.`,
    steps: `1. Pour chaque fonction, note sa **signature**.
2. Regroupe celles qui ont la même.
3. Un \`typedef\` et un tableau par groupe.
4. Boucle sur le tableau : appelle, affiche, additionne.`,
    statement: `Soient \`A(x) = 5x − 2\`, \`B(x) = x² + 1\`, \`C(x) = |x|\` et \`D(x, y) = xy + 1\`.
1. Regrouper les fonctions par type et créer le tableau des fonctions à un paramètre.
2. Lire \`x\`, appliquer toutes les fonctions de ce tableau et afficher la somme des résultats.
3. Écrire \`appliquer\`, qui remplace chaque élément d'un tableau par son image par une fonction donnée.`,
    answer: `**1.** A, B et C prennent un \`double\` et renvoient un \`double\` : même type. D prend deux paramètres : un autre type.

| Type | Fonctions |
|---|---|
| \`double (*)(double)\` | A, B, C |
| \`double (*)(double, double)\` | D |

**2 et 3.** Le nombre de fonctions se calcule avec \`sizeof\`. \`appliquer\` reçoit la fonction en paramètre.

\`\`\`
#include <stdio.h>

typedef double (*Fonction1)(double);
typedef double (*Fonction2)(double, double);

double A(double x) { return 5 * x - 2; }
double B(double x) { return x * x + 1; }
double C(double x) { return (x >= 0) ? x : -x; }
double D(double x, double y) { return x * y + 1; }

void appliquer(double t[], int N, Fonction1 f) {
    int i;
    for (i = 0; i < N; i++)
        t[i] = f(t[i]);
}

int main(void) {
    Fonction1 tab1[] = { A, B, C };
    Fonction2 tab2[] = { D };
    int n = sizeof(tab1) / sizeof(tab1[0]);
    int i;
    double x, r, somme = 0;
    double t[3] = {1, 2, 3};

    printf("x = ");
    scanf("%lf", &x);
    for (i = 0; i < n; i++) {
        r = tab1[i](x);
        printf("%.2f\\n", r);
        somme += r;
    }
    printf("Somme = %.2f\\n", somme);
    printf("D(2, 3) = %.2f\\n", tab2[0](2, 3));

    appliquer(t, 3, B);
    printf("%.1f %.1f %.1f\\n", t[0], t[1], t[2]);
    return 0;
}
\`\`\`

**Vérification :** pour x = −2 : A = −12, B = 5, C = 2, la somme est −5.`,
    traps: `- Oublier les parenthèses : \`double *f(double)\` est une fonction qui **renvoie** un pointeur.
- Écrire \`{ A(), B() }\` : ce sont des appels. On met seulement les noms.
- Mélanger dans un tableau des fonctions qui n'ont pas la même signature.`,
  },
  {
    id: 'pc-m-struct',
    title: `Structures et énumérations`,
    spot: `« Définir \`enum Boolean\` et \`struct Elem\` », « construire un tableau de structures », classer selon la moyenne.`,
    formulas: `\`\`\`
typedef struct { char nom[30]; double note; } Etudiant;
Etudiant e;       e.note = 12;
Etudiant *p = &e; p->note = 14;       /* même chose que (*p).note */
enum Couleur { ROUGE, VERT, BLEU };   /* 0, 1, 2 */
\`\`\`
- Lire une chaîne : \`scanf("%s", e.nom)\`, **sans** \`&\`. Copier : \`strcpy(e.nom, "Sara")\`.`,
    steps: `1. Déclare les types **avant** les fonctions qui les utilisent.
2. Lis les champs un par un dans une boucle.
3. **Premier parcours** : calcule la moyenne.
4. **Second parcours** : compare à la moyenne et remplis le champ de classement.`,
    statement: `Un produit a un nom, un prix et un niveau (\`BAS\`, \`MOYEN\` ou \`HAUT\`). Écrire une fonction \`classer\` qui calcule le prix moyen, met \`HAUT\` si le prix dépasse la moyenne, \`BAS\` s'il est en dessous, \`MOYEN\` s'il est égal, et renvoie la moyenne. Dans \`main\`, lire 3 produits, les classer et afficher ceux de niveau \`HAUT\`.`,
    answer: `Il faut deux parcours : la moyenne doit être connue avant de classer.

\`\`\`
#include <stdio.h>

enum Niveau { BAS, MOYEN, HAUT };

typedef struct {
    char nom[30];
    double prix;
    enum Niveau niveau;
} Produit;

double classer(Produit t[], int N) {
    int i;
    double somme = 0, moyenne;
    for (i = 0; i < N; i++)
        somme += t[i].prix;
    moyenne = somme / N;
    for (i = 0; i < N; i++) {
        if (t[i].prix > moyenne)
            t[i].niveau = HAUT;
        else if (t[i].prix < moyenne)
            t[i].niveau = BAS;
        else
            t[i].niveau = MOYEN;
    }
    return moyenne;
}

int main(void) {
    Produit t[3];
    int i;
    for (i = 0; i < 3; i++) {
        printf("Nom et prix : ");
        scanf("%29s %lf", t[i].nom, &t[i].prix);
    }
    printf("\\nMoyenne : %.2f\\n", classer(t, 3));
    for (i = 0; i < 3; i++)
        if (t[i].niveau == HAUT)
            printf("%s\\n", t[i].nom);
    return 0;
}
\`\`\`

**Vérification :** pour 10, 20 et 60, la moyenne est 30 : seul le troisième produit est \`HAUT\`.`,
    traps: `- Oublier le \`;\` après l'accolade fermante d'une structure ou d'une énumération.
- \`t.prix[i]\` au lieu de \`t[i].prix\`.
- \`e.nom = "Sara"\` : interdit, il faut \`strcpy\`.
- Classer dans la même boucle que la somme : la moyenne n'est pas encore connue.`,
  },
  {
    id: 'pc-m-recursif',
    title: `Récursivité et partition en deux sommes égales`,
    spot: `« Fonction récursive », factorielle, pgcd, somme des chiffres, « partitionner en deux sous-ensembles de sommes égales, sinon afficher partition impossible ».`,
    formulas: `\`\`\`
type f(...) {
    if (cas de base) return valeur;
    return ... f(problème plus petit) ...;
}
\`\`\`
- Chiffres d'un nombre : \`n % 10\` est le dernier, \`n / 10\` enlève le dernier.
- Partition : si la somme totale est **impaire**, c'est impossible. Sinon il faut atteindre la moitié.`,
    steps: `1. Écris le **cas de base** en premier.
2. Écris l'appel sur un problème **plus petit**.
3. Vérifie avec un petit exemple que l'on arrive au cas de base.
4. Partition : pour chaque élément, deux choix, **le prendre ou non**.`,
    statement: `1. Écrire une fonction récursive \`nb_chiffres(n)\` qui renvoie le nombre de chiffres d'un entier positif.
2. Un tableau de \`N\` entiers positifs est donné. Remplir \`choix[i]\` avec 1 (premier ensemble) ou 0 (second) pour que les deux ensembles aient la même somme. Afficher \`partition impossible\` si ce n'est pas faisable.`,
    answer: `**1.** Un nombre inférieur à 10 a un seul chiffre. Sinon, on enlève le dernier chiffre et on ajoute 1.

\`\`\`
#include <stdio.h>

int nb_chiffres(int n) {
    if (n < 10)
        return 1;
    return 1 + nb_chiffres(n / 10);
}
\`\`\`

**2.** \`chercher\` essaie d'atteindre \`reste\` avec les éléments à partir de l'indice \`i\`. Cas de base : \`reste\` vaut 0, c'est gagné ; plus d'élément ou \`reste\` négatif, c'est perdu. Sinon on essaie de prendre \`tab[i]\`, puis de ne pas le prendre.

\`\`\`
int chercher(int tab[], int N, int i, int reste, int choix[]) {
    if (reste == 0)
        return 1;
    if (i == N || reste < 0)
        return 0;
    choix[i] = 1;                                              /* on prend tab[i] */
    if (chercher(tab, N, i + 1, reste - tab[i], choix))
        return 1;
    choix[i] = 0;                                              /* on ne le prend pas */
    return chercher(tab, N, i + 1, reste, choix);
}

void partition(int tab[], int N, int choix[]) {
    int i, somme = 0;
    for (i = 0; i < N; i++) {
        somme += tab[i];
        choix[i] = 0;
    }
    if (somme % 2 != 0 || !chercher(tab, N, 0, somme / 2, choix)) {
        printf("partition impossible\\n");
        return;
    }
    for (i = 0; i < N; i++)
        printf("%d : ensemble %d\\n", tab[i], choix[i] ? 1 : 2);
}
\`\`\`

**Vérification :** pour \`{3, 1, 4, 2}\`, la somme est 10 et la moitié 5. On trouve {3, 2} et {1, 4}.`,
    traps: `- Oublier le cas de base : appels sans fin, le programme plante.
- Appeler \`f(n)\` au lieu de \`f(n / 10)\` : le problème ne diminue pas.
- Oublier le \`return\` devant l'appel récursif.
- Croire qu'une somme **paire** suffit : \`{1, 1, 6}\` a une somme de 8 mais n'a pas de solution.`,
  },
]
