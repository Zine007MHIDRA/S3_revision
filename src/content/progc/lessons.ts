import type { Lesson } from '../../types'

export const lessons: Lesson[] = [
  {
    id: 'pc-bases',
    title: 'Variables, types, printf et scanf',
    body: `\`\`\`
#include <stdio.h>
int main(void) {
    int age = 20;
    double note = 14.5;
    char lettre = 'E';
    printf("age=%d note=%.1f lettre=%c\\n", age, note, lettre);
    return 0;
}
\`\`\`

- **Identificateur valide** : lettres, chiffres, \`_\`, **ne commence pas par un chiffre**, sans espace ni symbole (\`prix\`, \`_prix\`, \`PRIX_01\` valides ; \`0prix\`, \`&prix\`, \`pr-ix\` invalides). C distingue majuscules et minuscules.
- **Types** : \`int\` (entier), \`float\`/\`double\` (réels), \`char\` (un caractère, en fait un petit entier : \`'A'\` vaut 65).
- **Variables globales** (hors fonction, visibles partout) ou **locales** (dans un bloc, détruites à la sortie). Une locale **masque** une globale du même nom.

| Format | Type | Remarque |
|---|---|---|
| \`%d\` | \`int\` | |
| \`%f\` | \`float\` ou \`double\` (printf) | \`%.2f\` : 2 décimales ; \`%5.2f\` : largeur 5 |
| \`%lf\` | \`double\` | obligatoire dans **scanf** |
| \`%c\` | \`char\` | |
| \`%s\` | chaîne | |

\`scanf("%d", &age);\` : le **\`&\`** (adresse) est obligatoire pour les variables simples (pas pour un tableau de caractères).

**Division** : entre deux entiers, elle est **entière** (\`7/2\` vaut 3, \`7%2\` vaut 1). Pour un réel, un opérande doit être réel : \`7/2.0\` vaut 3.5 ; \`(double) a / b\` (le cast s'applique d'abord à \`a\`).

**Incrémentation** : \`a++\` renvoie **l'ancienne** valeur puis incrémente ; \`++a\` incrémente puis renvoie la **nouvelle**. Ex. \`a=2; c=a++*3;\` donne \`c=6\`, \`a=3\`. Ne jamais modifier deux fois la même variable dans une expression (comportement indéfini).`,
  },
  {
    id: 'pc-conditions',
    title: 'Opérateurs, conditions, switch',
    body: `- Comparaisons : \`== != < <= > >=\`. Logiques : \`&&\` (et), \`||\` (ou), \`!\` (non). **Court-circuit** : dans \`a != 0 && 10/a > 1\`, si \`a == 0\` la 2ᵉ partie n'est **pas** évaluée (pas de division par zéro).
- En C, **0 est faux**, toute autre valeur est vraie.
- **Piège** : \`if (x = 5)\` est une **affectation** (toujours vraie ici) ; on veut \`if (x == 5)\`.
- **Ternaire** : \`(cond) ? a : b\`. Ex. valeur absolue : \`(x >= 0) ? x : -x\`.

\`\`\`
switch (n) {
    case 1: printf("A");
    case 2: printf("B");     /* sans break : on continue dans le cas suivant */
    case 3: printf("C"); break;
    default: printf("D");
}
\`\`\`
Avec \`n = 2\` : affiche \`BC\` (le cas 2 « tombe » dans le cas 3 jusqu'au \`break\`). \`switch\` ne marche que sur des entiers et caractères.`,
  },
  {
    id: 'pc-boucles',
    title: 'Boucles for, while, do-while',
    body: `- \`for (init; condition; pas)\` : nombre d'itérations connu. \`for (int i = 0; i < n; i++)\` fait $n$ tours (\`i\` de 0 à $n-1$).
- \`while (cond)\` : teste **avant** chaque tour (peut ne jamais s'exécuter).
- \`do { ... } while (cond);\` : exécute **au moins une fois**, teste **après**.
- \`break\` sort de la boucle ; \`continue\` passe à l'itération suivante.
- Boucles imbriquées : \`for i<3\` autour de \`for j<4\` fait $3\\times4=12$ passages.

**Trace** : toujours dérouler les valeurs. Exemple : \`s=0; for (i=1;i<=6;i++){ if(i%2==0) continue; if(i==5) break; s+=i; }\` ajoute 1 et 3, puis \`break\` à 5 : \`s=4\`.

Somme des pairs inférieurs à $n$ : \`for (i = 0; i < n; i += 2) s += i;\`.`,
  },
  {
    id: 'pc-fonctions',
    title: 'Fonctions, portée, récursivité',
    body: `\`\`\`
double aire_cercle(double R);            /* prototype */
double aire_cercle(double R) { return 3.14 * R * R; }
\`\`\`

- Une fonction a un **type de retour**, un nom, des **paramètres typés**. \`void\` : rien à renvoyer. Le **prototype** (déclaration) doit précéder l'appel si la définition est plus bas.
- **Passage par valeur** : la fonction reçoit une **copie** ; \`void inc(int x){ x++; }\` ne modifie pas la variable de l'appelant. Pour modifier, on passe l'**adresse** : \`void echanger(int *a, int *b)\`, appelée avec \`echanger(&x, &y)\`.
- **Portée** : une variable locale n'existe que dans son bloc. \`static int n = 0;\` dans une fonction **garde sa valeur** entre les appels (initialisée une seule fois).
- **Récursivité** : une fonction qui s'appelle elle-même, avec un **cas de base** et un appel qui se rapproche du cas de base.

\`\`\`
int factorielle(int n) { if (n <= 1) return 1; return n * factorielle(n - 1); }
int pgcd(int a, int b) { if (b == 0) return a; return pgcd(b, a % b); }
int fib(int n) { if (n < 2) return n; return fib(n - 1) + fib(n - 2); }   /* fib(6) = 8 */
\`\`\``,
  },
  {
    id: 'pc-tableaux',
    title: 'Tableaux et chaînes',
    body: `- Déclaration : \`int t[5];\`. Initialisation : \`int t[5] = {1, 2, 3};\` : les cases non précisées valent **0** (\`{1,2,3,0,0}\`). Indices de **0 à N-1** ; \`t[5]\` pour \`int t[5]\` est **hors limites** : comportement indéfini (pas d'erreur de compilation).
- \`sizeof(t) / sizeof(t[0])\` donne le nombre d'éléments (dans la fonction qui a déclaré le tableau).
- **Passage à une fonction** : \`void f(int tab[], int N)\` est équivalent à \`int *tab\`. Le tableau est passé par **adresse** : la fonction **modifie** le tableau original. Il faut passer la **taille** \`N\` en paramètre.
- **Moyenne** : \`(double) somme / N\` (sans le cast, division entière).
- **Maximum** : initialiser avec \`tab[0]\`, puis comparer.
- **Miroir en place** : \`for (i = 0; i < N/2; i++)\` échanger \`tab[i]\` et \`tab[N-1-i]\`.
- **Rotation à droite** : sauvegarder le dernier, décaler tout d'une case vers la droite en partant de la fin, mettre le dernier en \`tab[0]\`.

**Chaînes** : tableau de \`char\` terminé par \`'\\0'\`. \`char s[] = "abc";\` occupe **4** octets (\`strlen(s)\` vaut 3). Fonctions de \`<string.h>\` : \`strlen\`, \`strcpy\`, \`strcmp\`.`,
  },
  {
    id: 'pc-pointeurs',
    title: 'Pointeurs, malloc, pointeurs de fonctions',
    body: `- \`int *p = &a;\` : \`p\` contient l'**adresse** de \`a\`. \`*p\` est la valeur pointée : \`*p = *p + 2;\` modifie \`a\`.
- **Tableaux et pointeurs** : \`int *p = t;\` pointe sur \`t[0]\`. \`*(p + i)\` $\\equiv$ \`t[i]\`. \`p + 1\` avance d'**un élément**, pas d'un octet. \`*p++\` lit \`*p\` **puis** avance \`p\` ; \`(*p)++\` incrémente la **valeur**.
- **\`NULL\`** : pointeur sur rien. Déréférencer \`NULL\` provoque un plantage. Initialiser ou remettre à \`NULL\` après \`free\`.
- **Allocation dynamique** (\`<stdlib.h>\`) : \`int *tab = (int *) malloc(N * sizeof(int));\` (tester \`tab != NULL\`), \`free(tab);\`. Taille $=N\\times\\texttt{sizeof(int)}$, pas juste $N$.
- **Retourner un tableau** : une fonction ne doit pas renvoyer l'adresse d'un tableau **local** ; elle renvoie un tableau alloué avec \`malloc\`.
- **Paramètres de sortie** : \`void stats(int tab[], int N, int *min, int *max, double *moy)\` écrit dans \`*min\`, \`*max\`, \`*moy\`.

**Pointeurs de fonctions**

\`\`\`
double carre(double x)  { return x * x; }
double triple(double x) { return 3 * x; }
double (*f)(double) = carre;                 /* pointeur de fonction */
double (*tab[2])(double) = { carre, triple }; /* tableau de pointeurs de fonctions */
printf("%.1f", tab[1](2.0));                  /* 6.0 */
double *mapcar(double (*g)(double), double t[], int N);  /* applique g à chaque case */
\`\`\`
Le **type** d'un pointeur de fonction dépend de la **signature** (type de retour et types des paramètres) : on regroupe dans un même tableau les fonctions de même signature.`,
  },
  {
    id: 'pc-struct',
    title: 'Structures et énumérations',
    body: `\`\`\`
typedef struct {
    char nom[20];
    int age;
} Etudiant;
Etudiant e = {"Sara", 20};
Etudiant *p = &e;
printf("%s %d", e.nom, p->age);
\`\`\`

- **Accès** : \`e.age\` pour une variable, \`p->age\` pour un pointeur (équivaut à \`(*p).age\`).
- Une structure passée à une fonction est **copiée** (passage par valeur).
- Tableau de structures : \`Etudiant promo[30];\`, accès \`promo[i].age\`.
- **Énumération** : \`enum Boolean { false, true };\` donne \`false = 0\`, \`true = 1\`. Les valeurs continuent à partir de la précédente : \`enum { A, B = 5, C };\` donne \`A=0\`, \`B=5\`, \`C=6\`.`,
  },
]
