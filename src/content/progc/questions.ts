import type { Question } from '../../types'

/**
 * Original questions. `python scripts/verify_c.py` compiles and runs every
 * language:'c' question, and re-runs the C snippets behind each trace question
 * (math / qcm whose id appears in TRACES) and compares with the stored answer.
 */
const R = String.raw

export const questions: Question[] = [
  /* ---------- Bases, types, formats ---------- */
  {
    id: 'pc-b01',
    type: 'math',
    topic: 'Opérateurs',
    prompt: 'Que vaut `c` à la fin ?\n```\nint a = 2, b = 3;\nint c = a++ * b;\nc = a * b;\na = a + 1;\n```',
    answer: '9',
    explain: '`a++ * b` : on utilise 2 puis `a` devient 3 (`c = 6`). Ensuite `c = a * b = 3 * 3 = 9`. Enfin `a` devient 4.',
  },
  {
    id: 'pc-b02',
    type: 'math',
    topic: 'Opérateurs',
    prompt: 'Que vaut `c` à la fin ?\n```\nint a = 2, b = 3;\nint c = ++a * b;\na = a + 1;\nc = a * b;\n```',
    answer: '12',
    explain: '`++a` incrémente **avant** : `a = 3`, `c = 9`. Puis `a = 4`, `c = 4 * 3 = 12`.',
  },
  {
    id: 'pc-b03',
    type: 'math',
    topic: 'Opérateurs',
    prompt: 'Que vaut `c` ?\n```\nint a = 7, b = 2;\ndouble c = a / b;\n```',
    answer: '3',
    explain: '`a / b` est une division **entière** (3) convertie ensuite en double : `c = 3.0`. Pour 3.5 il faut `(double) a / b`.',
  },
  {
    id: 'pc-b04',
    type: 'math',
    topic: 'Opérateurs',
    prompt: 'Que vaut `d` ?\n```\ndouble d = 7 / 2 * 2.0;\n```',
    answer: '6',
    hint: 'Les opérateurs `/` et `*` s\'évaluent de gauche à droite.',
    explain: '`7 / 2` (deux entiers) = 3, puis `3 * 2.0 = 6.0`.',
  },
  {
    id: 'pc-b05',
    type: 'math',
    topic: 'Opérateurs',
    prompt: 'Que affiche `printf("%d", 7 % 3 + 10 / 4);` ?',
    answer: '3',
    explain: '`7 % 3 = 1` et `10 / 4 = 2` (entière) : 1 + 2 = 3.',
  },
  {
    id: 'pc-b06',
    type: 'qcm',
    topic: 'Types',
    prompt: 'Que affiche `char c = \'A\'; c = c + 2; printf("%c", c);` ?',
    choices: ['`A`', '`C`', '`67`', 'Erreur de compilation'],
    answer: [1],
    explain: 'Un `char` est un petit entier : `\'A\'` = 65, plus 2 donne 67 = `\'C\'`. Avec `%c` on affiche le caractère (avec `%d`, on afficherait 67).',
  },
  {
    id: 'pc-b07',
    type: 'qcm',
    topic: 'Types',
    prompt: 'Quels identificateurs sont **valides** en C ? (plusieurs réponses)',
    choices: ['`prix`', '`PRIX_01`', '`0prix`', '`_prix`', '`pr-ix`'],
    answer: [0, 1, 3],
    explain: 'Un identificateur ne commence pas par un chiffre et ne contient que lettres, chiffres et `_`. `0prix` et `pr-ix` sont invalides.',
  },
  {
    id: 'pc-b08',
    type: 'qcm',
    topic: 'Entrées-sorties',
    prompt: 'Quelle instruction lit correctement un `double x` au clavier ?',
    choices: ['`scanf("%d", x);`', '`scanf("%f", x);`', '`scanf("%lf", &x);`', '`scanf("%lf", x);`'],
    answer: [2],
    explain: 'Pour un `double`, `scanf` utilise `%lf` (et non `%f`, réservé à `float`), et il faut passer l\'**adresse** `&x`.',
  },
  {
    id: 'pc-b09',
    type: 'qcm',
    topic: 'Entrées-sorties',
    prompt: '`int age; scanf("%d", age);` : quel est le problème ?',
    choices: [
      'Il manque le `&` : `scanf` doit recevoir l\'adresse de `age`',
      'Le format devrait être `%i`',
      'Il manque un `\\n`',
      'Aucun problème',
    ],
    answer: [0],
    explain: '`scanf("%d", &age);`. Sans `&`, `scanf` interprète la valeur de `age` comme une adresse : comportement indéfini.',
  },
  {
    id: 'pc-b10',
    type: 'qcm',
    topic: 'Entrées-sorties',
    prompt: 'Que affiche `printf("%5.2f|", 3.14159);` ?',
    choices: ['`3.14|`', '` 3.14|`', '`3.14159|`', '`00003.14|`'],
    answer: [1],
    explain: '`%5.2f` : 2 décimales, largeur totale 5. « 3.14 » fait 4 caractères : un espace est ajouté à gauche.',
  },
  {
    id: 'pc-b11',
    type: 'qcm',
    topic: 'Entrées-sorties',
    prompt: 'Que affiche `printf("%d %c", \'A\', 66);` ?',
    choices: ['`A B`', '`65 B`', '`65 66`', '`A 66`'],
    answer: [1],
    explain: '`%d` affiche le code du caractère `\'A\'` (65) ; `%c` affiche le caractère de code 66, soit `B`.',
  },
  {
    id: 'pc-b12',
    type: 'code',
    topic: 'Entrées-sorties',
    language: 'c',
    prompt: 'Affiche la moyenne avec 2 décimales.',
    code: R`double moy = 3.5;
printf("La moyenne est %___\n", moy);`,
    blanks: [['.2f']],
    explain: '`%.2f` affiche un réel avec 2 chiffres après la virgule : `3.50`.',
  },
  /* ---------- Conditions et boucles ---------- */
  {
    id: 'pc-c01',
    type: 'qcm',
    topic: 'Conditions',
    prompt: '`int x = 3; if (x = 5) printf("oui"); else printf("non");` affiche',
    choices: ['`oui` : `x = 5` est une affectation, de valeur 5 (vraie)', '`non`', 'Erreur de compilation', 'Rien'],
    answer: [0],
    explain: '`=` affecte, `==` compare. `if (x = 5)` met 5 dans `x` et teste cette valeur (non nulle = vraie). Il fallait `x == 5`.',
  },
  {
    id: 'pc-c02',
    type: 'qcm',
    topic: 'Conditions',
    prompt: 'Que affiche ce programme pour `n = 2` ?\n```\nswitch (n) {\n  case 1: printf("A");\n  case 2: printf("B");\n  case 3: printf("C"); break;\n  default: printf("D");\n}\n```',
    choices: ['`B`', '`BC`', '`BCD`', '`ABC`'],
    answer: [1],
    explain: 'Sans `break`, l\'exécution **continue** dans les cas suivants jusqu\'au prochain `break` : `B` puis `C`, puis `break`.',
  },
  {
    id: 'pc-c03',
    type: 'qcm',
    topic: 'Conditions',
    prompt: '`int a = 0; if (a != 0 && 10 / a > 1) printf("x");` : que se passe-t-il ?',
    choices: [
      'Rien n\'est affiché et pas d\'erreur : `&&` ne calcule pas `10 / a` quand `a != 0` est faux',
      'Division par zéro à l\'exécution',
      'Erreur de compilation',
      'Il affiche `x`',
    ],
    answer: [0],
    explain: 'Court-circuit : dans `A && B`, si `A` est faux, `B` n\'est **pas évalué**.',
  },
  {
    id: 'pc-c04',
    type: 'math',
    topic: 'Boucles',
    prompt: 'Que vaut `s` ?\n```\nint s = 0;\nfor (int i = 0; i < 5; i++) s += i;\n```',
    answer: '10',
    explain: '0 + 1 + 2 + 3 + 4 = 10 (la boucle s\'arrête avant `i = 5`).',
  },
  {
    id: 'pc-c05',
    type: 'math',
    topic: 'Boucles',
    prompt: 'Que vaut `i` à la fin ?\n```\nint i = 0;\nwhile (i < 5) { i += 2; }\n```',
    answer: '6',
    explain: 'i : 0 → 2 → 4 → 6. À 6 la condition `i < 5` est fausse.',
  },
  {
    id: 'pc-c06',
    type: 'math',
    topic: 'Boucles',
    prompt: 'Que vaut `i` à la fin ?\n```\nint i = 10;\ndo { i++; } while (i < 5);\n```',
    answer: '11',
    explain: '`do-while` exécute le corps **au moins une fois** : `i` passe à 11, puis la condition `i < 5` est fausse.',
  },
  {
    id: 'pc-c07',
    type: 'math',
    topic: 'Boucles',
    prompt: 'Combien de fois `count++` est-il exécuté ?\n```\nint count = 0;\nfor (int i = 0; i < 3; i++)\n  for (int j = 0; j < 4; j++) count++;\n```',
    answer: '12',
    explain: '$3\\times4=12$ passages.',
  },
  {
    id: 'pc-c08',
    type: 'math',
    topic: 'Boucles',
    prompt: 'Que vaut `s` ?\n```\nint s = 0;\nfor (int i = 1; i <= 6; i++) {\n  if (i % 2 == 0) continue;\n  if (i == 5) break;\n  s += i;\n}\n```',
    answer: '4',
    explain: 'i = 1 : s = 1 ; i = 2 : `continue` ; i = 3 : s = 4 ; i = 4 : `continue` ; i = 5 : `break`. Résultat 4.',
  },
  {
    id: 'pc-c09',
    type: 'math',
    topic: 'Conditions',
    prompt: 'Que vaut `x` ? `int x = (5 > 3) ? 10 : 20;`',
    answer: '10',
    explain: 'Opérateur ternaire : la condition `5 > 3` est vraie, on prend la première valeur.',
  },
  {
    id: 'pc-c10',
    type: 'code',
    topic: 'Boucles',
    language: 'c',
    prompt: 'Somme des entiers **pairs** strictement inférieurs à `n`.',
    code: R`int somme_pairs(int n) {
    int s = 0;
    for (int i = 0; i < n; ___)
        s += i;
    return s;
}`,
    blanks: [['i+=2', 'i = i + 2', 'i=i+2']],
    explain: 'On part de 0 et on avance de 2 en 2 : 0, 2, 4, … Pour `n = 10` : 0+2+4+6+8 = 20.',
  },
  /* ---------- Fonctions ---------- */
  {
    id: 'pc-f01',
    type: 'math',
    topic: 'Fonctions',
    prompt: 'Que affiche `printf("%d", a);` ?\n```\nvoid inc(int x) { x++; }\nint main(void) {\n  int a = 5;\n  inc(a);\n  printf("%d", a);\n}\n```',
    answer: '5',
    explain: 'Passage **par valeur** : `inc` incrémente une copie. `a` reste 5.',
  },
  {
    id: 'pc-f02',
    type: 'code',
    topic: 'Fonctions',
    language: 'c',
    prompt: 'Échange deux entiers par adresse.',
    code: R`void echanger(int *a, int *b) {
    int t = *a;
    *a = ___;
    *b = t;
}`,
    blanks: [['*b']],
    explain: 'On sauvegarde `*a`, on y copie `*b`, puis on met l\'ancienne valeur de `a` dans `*b`. L\'appel est `echanger(&x, &y)`.',
  },
  {
    id: 'pc-f03',
    type: 'code',
    topic: 'Récursivité',
    language: 'c',
    prompt: 'Factorielle récursive.',
    code: R`int factorielle(int n) {
    if (n <= 1) return ___;
    return n * factorielle(n - ___);
}`,
    blanks: [['1'], ['1']],
    explain: 'Cas de base : 0! = 1! = 1. Appel récursif sur $n-1$ pour se rapprocher du cas de base.',
  },
  {
    id: 'pc-f04',
    type: 'math',
    topic: 'Récursivité',
    prompt: 'Avec `fib(0)=0`, `fib(1)=1`, `fib(n)=fib(n-1)+fib(n-2)`, que vaut `fib(6)` ?',
    answer: '8',
    explain: '0, 1, 1, 2, 3, 5, 8 : `fib(6) = 8`.',
  },
  {
    id: 'pc-f05',
    type: 'math',
    topic: 'Portée',
    prompt: 'Que affiche ce programme ?\n```\nint x = 10;\nint main(void) {\n  int x = 5;\n  { int x = 1; }\n  printf("%d", x);\n}\n```',
    answer: '5',
    explain: 'Chaque `x` local **masque** le précédent dans son bloc. Le bloc intérieur est fini quand on affiche : il reste le `x` de `main`, soit 5.',
  },
  {
    id: 'pc-f06',
    type: 'math',
    topic: 'Portée',
    prompt: 'Que affiche le dernier `printf` ?\n```\nint cpt(void) { static int n = 0; n++; return n; }\n...\ncpt(); cpt();\nprintf("%d", cpt());\n```',
    answer: '3',
    explain: 'Une variable `static` locale est initialisée **une seule fois** et **conserve** sa valeur entre les appels : 1, 2, puis 3.',
  },
  {
    id: 'pc-f07',
    type: 'qcm',
    topic: 'Fonctions',
    prompt: 'Pourquoi écrire le prototype `double aire_cercle(double R);` avant `main` ?',
    choices: [
      'Pour que le compilateur connaisse la fonction quand `main` l\'appelle, même si elle est définie plus bas',
      'Pour réserver de la mémoire',
      'Il est toujours obligatoire',
      'Pour rendre la fonction plus rapide',
    ],
    answer: [0],
    explain: 'Le compilateur lit le fichier de haut en bas : il doit connaître la signature avant l\'appel.',
  },
  {
    id: 'pc-f08',
    type: 'code',
    topic: 'Fonctions',
    language: 'c',
    prompt: 'Aire d\'un cercle de rayon `R`, avec $\\pi\\approx3.14$.',
    code: R`double aire_cercle(double R) {
    return ___ * R * R;
}`,
    blanks: [['3.14', '3.14159', '3.1415', '3.141592653589793']],
    explain: 'L\'aire est $\\pi R^2$. Attention : ne pas écrire `R^2` : `^` est le XOR bit à bit en C.',
  },
  {
    id: 'pc-f09',
    type: 'code',
    topic: 'Récursivité',
    language: 'c',
    prompt: 'PGCD par l\'algorithme d\'Euclide (récursif).',
    code: R`int pgcd(int a, int b) {
    if (b == 0) return ___;
    return pgcd(b, a ___ b);
}`,
    blanks: [['a'], ['%']],
    explain: '`pgcd(a,0) = a` ; sinon `pgcd(a,b) = pgcd(b, a mod b)`.',
  },
  /* ---------- Tableaux ---------- */
  {
    id: 'pc-t01',
    type: 'qcm',
    topic: 'Tableaux',
    prompt: '`int t[5] = {1, 2, 3};` Que contient `t[4]` ?',
    choices: ['0', 'Une valeur indéterminée', 'Erreur de compilation', '3'],
    answer: [0],
    explain: 'Quand un tableau est partiellement initialisé, les éléments restants sont mis à **0**.',
  },
  {
    id: 'pc-t02',
    type: 'math',
    topic: 'Tableaux',
    prompt: 'Que vaut `sizeof(t) / sizeof(t[0])` pour `int t[5]` (dans la fonction qui le déclare) ?',
    answer: '5',
    explain: 'Taille totale divisée par la taille d\'un élément : le **nombre d\'éléments**. Ça ne marche plus si `t` a été passé à une fonction (il devient un pointeur).',
  },
  {
    id: 'pc-t03',
    type: 'qcm',
    topic: 'Tableaux',
    prompt: 'Une fonction `void doubler(int tab[], int N)` double chaque case. Après `doubler(t, 3);`, que contient `t` ?',
    choices: [
      'Les valeurs doublées : le tableau est passé par adresse',
      'Les valeurs inchangées : le tableau est copié',
      'Une erreur de compilation',
      'Seulement la première case est modifiée',
    ],
    answer: [0],
    explain: 'Un tableau passé en paramètre est converti en **pointeur** sur sa première case : la fonction travaille sur l\'original. C\'est pourquoi on passe aussi la taille `N`.',
  },
  {
    id: 'pc-t04',
    type: 'code',
    topic: 'Tableaux',
    language: 'c',
    prompt: 'Moyenne des `N` notes avec une boucle `while`.',
    code: R`double calcul_moyenne(int tab_notes[], int N) {
    int i = 0, somme = 0;
    while (i < ___) {
        somme += tab_notes[i];
        i++;
    }
    return (double) somme / ___;
}`,
    blanks: [['N'], ['N']],
    explain: 'On parcourt les indices 0 à N-1. Le cast `(double)` évite la division entière.',
  },
  {
    id: 'pc-t05',
    type: 'code',
    topic: 'Tableaux',
    language: 'c',
    prompt: 'Maximum d\'un tableau.',
    code: R`int max_tab(int *tab, int N) {
    int max = tab[0], i = 1;
    while (i < N) {
        if (tab[i] ___ max) max = tab[i];
        i++;
    }
    return max;
}`,
    blanks: [['>']],
    explain: 'On initialise avec `tab[0]` puis on garde le plus grand rencontré.',
  },
  {
    id: 'pc-t06',
    type: 'code',
    topic: 'Tableaux',
    language: 'c',
    prompt: 'Miroir d\'un tableau en place.',
    code: R`void miroir(int tab[], int N) {
    for (int i = 0; i < N / ___; i++) {
        int tmp = tab[i];
        tab[i] = tab[N - 1 - i];
        tab[N - 1 - i] = ___;
    }
}`,
    blanks: [['2'], ['tmp']],
    explain: 'Il suffit de parcourir la **moitié** du tableau (sinon on re-échangerait et on reviendrait à l\'original).',
  },
  {
    id: 'pc-t07',
    type: 'code',
    topic: 'Tableaux',
    language: 'c',
    prompt: 'Remplace toutes les occurrences de `N1` par `N2` et renvoie leur nombre.',
    code: R`int remplacer(int tab[], int N, int N1, int N2) {
    int nb = 0;
    for (int i = 0; i < N; i++) {
        if (tab[i] == N1) {
            tab[i] = ___;
            nb___;
        }
    }
    return nb;
}`,
    blanks: [['N2'], ['++']],
    explain: 'On remplace par `N2` et on compte avec `nb++`.',
  },
  {
    id: 'pc-t08',
    type: 'code',
    topic: 'Tableaux',
    language: 'c',
    prompt: 'Rotation circulaire vers la droite : `[1,2,3,4]` devient `[4,1,2,3]`.',
    code: R`void rotationDroite(int tab[], int N) {
    int dernier = tab[N - 1];
    for (int i = N - 1; i > 0; i--)
        tab[i] = tab[___];
    tab[0] = ___;
}`,
    blanks: [['i-1', 'i - 1'], ['dernier']],
    explain: 'On sauvegarde le dernier, on décale chaque case vers la droite **en partant de la fin** (sinon on écraserait des valeurs), puis le dernier passe en tête.',
  },
  {
    id: 'pc-t09',
    type: 'qcm',
    topic: 'Tableaux',
    prompt: '`int t[5];` puis `t[5] = 0;` : que se passe-t-il ?',
    choices: [
      'Comportement indéfini : indice hors limites (valides : 0 à 4), pas d\'erreur de compilation',
      'Erreur de compilation',
      'Le tableau s\'agrandit',
      'C\'est correct',
    ],
    answer: [0],
    explain: 'C ne vérifie pas les bornes. Écrire hors du tableau peut corrompre d\'autres variables ou faire planter le programme.',
  },
  {
    id: 'pc-t10',
    type: 'math',
    topic: 'Chaînes',
    prompt: 'Combien d\'octets occupe `char s[] = "abc";` ?',
    answer: '4',
    explain: 'Trois caractères plus le terminateur `\'\\0\'` : 4 octets. `strlen(s)` vaut 3.',
  },
  /* ---------- Pointeurs ---------- */
  {
    id: 'pc-p01',
    type: 'math',
    topic: 'Pointeurs',
    prompt: 'Que vaut `a` ?\n```\nint a = 5;\nint *p = &a;\n*p = *p + 2;\n```',
    answer: '7',
    explain: '`p` pointe sur `a` : `*p = *p + 2` modifie `a`.',
  },
  {
    id: 'pc-p02',
    type: 'math',
    topic: 'Pointeurs',
    prompt: 'Que affiche ce programme ?\n```\nint t[] = {10, 20, 30, 40};\nint *p = t;\nprintf("%d", *(p + 2));\n```',
    answer: '30',
    explain: '`p + 2` avance de **2 éléments** (pas de 2 octets) : `*(p + 2)` = `t[2]` = 30.',
  },
  {
    id: 'pc-p03',
    type: 'math',
    topic: 'Pointeurs',
    prompt: 'Que vaut `x + *p` à la fin ?\n```\nint t[] = {1, 2, 3};\nint *p = t;\nint x = *p++;\n```',
    answer: '3',
    hint: '`*p++` lit `*p` puis avance `p`.',
    explain: '`x = *p++` : `x` reçoit `t[0] = 1`, puis `p` avance sur `t[1]`. Donc `*p = 2` et `x + *p = 3`.',
  },
  {
    id: 'pc-p04',
    type: 'qcm',
    topic: 'Pointeurs',
    prompt: '`int *p = NULL; *p = 3;` : que se passe-t-il ?',
    choices: [
      'Plantage à l\'exécution (déréférencement de NULL)',
      '`p` pointe maintenant sur 3',
      'Erreur de compilation',
      'Rien',
    ],
    answer: [0],
    explain: '`NULL` n\'est pas une adresse valide : on ne peut ni lire ni écrire à travers.',
  },
  {
    id: 'pc-p05',
    type: 'code',
    topic: 'Allocation dynamique',
    language: 'c',
    prompt: 'Alloue dynamiquement un tableau de `N` entiers.',
    code: R`int *tab = (int *) malloc(N * ___(int));`,
    blanks: [['sizeof']],
    explain: '`malloc` prend un nombre d\'**octets** : $N\\times\\texttt{sizeof(int)}$. Écrire `malloc(N)` ne réserverait que $N$ octets.',
  },
  {
    id: 'pc-p06',
    type: 'qcm',
    topic: 'Allocation dynamique',
    prompt: 'Après `free(p);`, quelle bonne pratique ?',
    choices: [
      'Remettre `p = NULL;` pour ne pas réutiliser un pointeur invalide',
      'Rappeler `free(p);` pour être sûr',
      'Utiliser `*p` une dernière fois',
      'Rien, `p` est automatiquement NULL',
    ],
    answer: [0],
    explain: 'Après `free`, `p` pointe sur une mémoire libérée (pointeur « pendant »). `free(NULL)` est sans danger ; un double `free` ou un usage après `free` est une erreur.',
  },
  {
    id: 'pc-p07',
    type: 'code',
    topic: 'Pointeurs de fonctions',
    language: 'c',
    prompt: 'Appelle la 2ᵉ fonction du tableau de pointeurs de fonctions.',
    code: R`double carre(double x)  { return x * x; }
double triple(double x) { return 3 * x; }

double (*tab[2])(double) = { carre, triple };
printf("%.1f\n", tab[___](2.0));`,
    blanks: [['1']],
    explain: 'Indices à partir de 0 : `tab[0]` = `carre`, `tab[1]` = `triple`, donc `tab[1](2.0)` = 6.0.',
  },
  {
    id: 'pc-p08',
    type: 'code',
    topic: 'Pointeurs de fonctions',
    language: 'c',
    prompt: '`mapcar` applique la fonction `f` à chaque case et renvoie un **nouveau** tableau alloué.',
    code: R`double *mapcar(double (*f)(double), double tab1[], int N) {
    double *res = (double *) malloc(N * sizeof(double));
    for (int i = 0; i < N; i++)
        res[i] = ___(tab1[i]);
    return res;
}`,
    blanks: [['f']],
    explain: '`f` est un pointeur de fonction : on l\'appelle comme une fonction, `f(x)`. Le tableau est alloué avec `malloc` pour pouvoir être renvoyé (un tableau local serait détruit).',
  },
  {
    id: 'pc-p09',
    type: 'code',
    topic: 'Pointeurs',
    language: 'c',
    prompt: 'Statistiques avec des paramètres de sortie : calcule le minimum.',
    code: R`void min_tab(int tab[], int N, int *min) {
    *min = tab[0];
    for (int i = 1; i < N; i++)
        if (tab[i] < ___) *min = tab[i];
}`,
    blanks: [['*min']],
    explain: 'On compare à la **valeur** pointée (`*min`), pas à l\'adresse `min`. L\'appel : `min_tab(t, 5, &m);`.',
  },
  {
    id: 'pc-p10',
    type: 'qcm',
    topic: 'Pointeurs de fonctions',
    prompt: 'Pourquoi regroupe-t-on dans un même tableau de pointeurs de fonctions seulement les fonctions de même **signature** ?',
    choices: [
      'Parce que le type du pointeur dépend du type de retour et des types des paramètres',
      'Parce que C interdit plus d\'une fonction par tableau',
      'Pour économiser de la mémoire',
      'Par simple convention de nommage',
    ],
    answer: [0],
    explain: '`double (*)(double)` et `double (*)(double, double)` sont deux types différents : un tableau ne contient qu\'un seul type d\'élément.',
  },
  /* ---------- Structures et énumérations ---------- */
  {
    id: 'pc-s01',
    type: 'qcm',
    topic: 'Structures',
    prompt: '`Etudiant e; Etudiant *p = &e;` Comment accéder à l\'âge via `p` ?',
    choices: ['`p.age`', '`p->age`', '`*p.age`', '`&p->age`'],
    answer: [1],
    explain: '`p->age` équivaut à `(*p).age`. Le point `.` s\'utilise sur une **variable** structure, la flèche `->` sur un **pointeur**.',
  },
  {
    id: 'pc-s02',
    type: 'math',
    topic: 'Énumérations',
    prompt: 'Avec `enum { A, B = 5, C };`, que vaut `C` ?',
    answer: '6',
    explain: 'Sans valeur explicite, un enum prend la valeur précédente + 1 : `A = 0`, `B = 5`, `C = 6`.',
  },
  {
    id: 'pc-s03',
    type: 'code',
    topic: 'Structures',
    language: 'c',
    prompt: 'Affiche l\'âge d\'un étudiant.',
    code: R`typedef struct { char nom[20]; int age; } Etudiant;

Etudiant e = {"Sara", 20};
printf("%s a %d ans\n", e.nom, e.___);`,
    blanks: [['age']],
    explain: 'Accès à un champ : `variable.champ`.',
  },
  {
    id: 'pc-s04',
    type: 'qcm',
    topic: 'Structures',
    prompt: '`void vieillir(Etudiant e) { e.age++; }` est appelée avec `vieillir(sara);`. L\'âge de `sara` change-t-il ?',
    choices: [
      'Non : la structure est copiée (passage par valeur)',
      'Oui, comme pour un tableau',
      'Oui, seulement si `age` est un `int`',
      'Erreur de compilation',
    ],
    answer: [0],
    explain: 'Les structures sont copiées. Il faut passer un pointeur `Etudiant *e` et écrire `e->age++`, ou renvoyer la structure modifiée.',
  },
]
