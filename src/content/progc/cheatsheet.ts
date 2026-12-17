export const cheatsheet = `### Bases
- Identificateur : lettres, chiffres, \`_\`, **pas de chiffre en tête** (\`0prix\`, \`pr-ix\`, \`&prix\` invalides). Majuscules distinctes.
- Locale **masque** une globale du même nom. \`char\` = petit entier (\`'A'\` = 65 ; \`'A'+2\` = \`'C'\`).
- **Division entière** : \`7/2\` = 3, \`7%3\` = 1, \`7/2.0\` = 3.5, \`(double) a / b\`. \`7 / 2 * 2.0\` = 6.0 (gauche à droite).
- \`a++\` renvoie l'**ancienne** valeur puis incrémente ; \`++a\` incrémente puis renvoie la nouvelle. \`a=2; c=a++*3;\` donne c = 6, a = 3. Jamais deux modifications de la même variable dans une expression.

### printf / scanf
| Type | printf | scanf |
|---|---|---|
| \`int\` | \`%d\` | \`%d\` |
| \`double\` | \`%f\`, \`%.2f\`, \`%5.2f\` | **\`%lf\`** |
| \`char\` | \`%c\` | \`%c\` |
| chaîne | \`%s\` | \`%s\` (sans \`&\`) |
- **\`scanf("%d", &x)\`** : le \`&\` est obligatoire. \`%5.2f\` de 3.14159 donne \`" 3.14"\` (largeur 5). \`printf("%d %c", 'A', 66)\` donne \`65 B\`.

### Conditions et boucles
- 0 = faux, tout le reste vrai. **\`if (x = 5)\` affecte** : écrire \`==\`. \`&&\` et \`||\` **court-circuitent** (\`a != 0 && 10/a > 1\` sans danger). Ternaire \`(c) ? a : b\`.
- \`switch\` : sans \`break\`, on **tombe** dans le cas suivant (\`n = 2\` donne \`B\` puis \`C\`).
- \`for(i=0;i<5;i++) s+=i\` : s = 10. \`do { } while\` : **au moins une fois**. Imbriquées : 3 × 4 = 12 passages. \`continue\` / \`break\`.

### Fonctions
- Prototype avant l'appel. **Passage par valeur** : \`void inc(int x){x++;}\` ne change pas l'appelant ; par adresse : \`void echanger(int *a, int *b){ int t=*a; *a=*b; *b=t; }\`, appel \`echanger(&x,&y)\`.
- \`static int n = 0;\` local : **garde sa valeur** entre appels (cpt() ×3 donne 3).
- Récursivité : cas de base + appel qui s'en rapproche. \`fact(n)= n<=1 ? 1 : n*fact(n-1)\` ; \`pgcd(a,b) = b==0 ? a : pgcd(b, a%b)\` ; \`fib(6)\` = 8.
- Aire du cercle : \`3.14*R*R\` (**pas** \`R^2\` : \`^\` est le XOR).

### Tableaux et chaînes
- \`int t[5]={1,2,3};\` : \`t[3]\` = \`t[4]\` = 0. Indices **0 à N-1** ; \`t[5]\` : comportement indéfini, sans erreur de compilation.
- Tableau passé à une fonction = **pointeur** : modifié sur place ; passer la taille \`N\`. \`sizeof(t)/sizeof(t[0])\` : nombre d'éléments (pas dans une fonction).
- Moyenne : \`(double) somme / N\`. Max : init \`tab[0]\`. **Miroir** : \`i < N/2\`, échanger \`tab[i]\` et \`tab[N-1-i]\`. **Rotation droite** : sauver \`tab[N-1]\`, décaler depuis la fin, \`tab[0]=dernier\`.
- Chaîne = \`char\` + \`'\\0'\` : \`char s[]="abc"\` = **4** octets, \`strlen\` = 3.

### Pointeurs et mémoire
- \`int *p=&a; *p=*p+2;\` modifie \`a\`. \`p+1\` avance d'**un élément**. \`*(p+2)\` = \`t[2]\`. \`*p++\` : lit puis avance ; \`(*p)++\` : incrémente la valeur. Déréférencer \`NULL\` plante.
- \`malloc(N * sizeof(int))\` (**pas** \`malloc(N)\`), tester \`NULL\`, \`free(p); p = NULL;\`. Une fonction ne renvoie pas un tableau **local** : \`malloc\`.
- Paramètres de sortie : \`void min_tab(int t[], int N, int *min)\` écrit \`*min\` ; comparer à \`*min\`.

### Pointeurs de fonctions
- \`double (*f)(double) = carre;\` ; tableau \`double (*tab[2])(double) = { carre, triple };\` puis \`tab[1](2.0)\` = 6.0. Même **signature** dans un même tableau.
- \`double *mapcar(double (*f)(double), double t[], int N)\` : \`malloc\` puis \`res[i] = f(t[i])\`.

### Structures et énumérations
- \`typedef struct { char nom[20]; int age; } Etudiant;\` ; \`e.age\` (variable), \`p->age\` (pointeur). Structure passée **par valeur** (copie).
- \`enum { A, B = 5, C };\` donne A = 0, B = 5, **C = 6**. \`enum Boolean { false, true };\` : false = 0, true = 1.
`
