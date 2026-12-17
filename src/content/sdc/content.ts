import type { Lesson, Question } from '../../types'

export const lessons: Lesson[] = [
  {
    id: 'liste-simple',
    title: 'Liste simple chaînée (aperçu Wave 0)',
    body: `Un nœud contient une valeur et un pointeur vers le suivant. La liste est repérée par un pointeur sur sa **tête**.

- Insertion en tête : $O(1)$ (allouer, chaîner, mettre à jour la tête).
- Insertion en queue sans pointeur de queue : $O(n)$.
- Toujours tester le retour de \`malloc\`, et libérer avec \`free\`.

*Le cours complet (listes, piles, files, tableaux dynamiques) arrive dans la Wave 2. Le code des graphes est hors programme.*`,
  },
]

export const questions: Question[] = [
  {
    id: 'sdc-demo-01',
    type: 'code',
    topic: 'Listes',
    language: 'c',
    prompt: 'Complète l\'insertion en tête d\'une liste simple.',
    code: `typedef struct Noeud {
    int val;
    struct Noeud *suiv;
} Noeud;

Noeud *insererTete(Noeud *tete, int v) {
    Noeud *n = (Noeud *) ___(sizeof(Noeud));
    n->val = v;
    n->suiv = ___;
    return ___;
}`,
    blanks: [['malloc'], ['tete'], ['n']],
    explain:
      'On alloue un nœud (`malloc`), on le fait pointer vers l\'ancienne tête (`n->suiv = tete`) et il devient la nouvelle tête (`return n`).',
  },
  {
    id: 'sdc-demo-02',
    type: 'code',
    topic: 'Files',
    language: 'c',
    prompt: 'File circulaire dans un tableau de taille `MAX`. Complète `enfiler` (`nb` = nombre d\'éléments).',
    code: `void enfiler(File *f, int v) {
    if (f->nb == MAX) return;          /* file pleine */
    f->tab[f->arriere] = v;
    f->arriere = (f->arriere + 1) ___ MAX;
    f->nb___;
}`,
    blanks: [['%'], ['++']],
    explain: 'Le modulo `%` fait revenir l\'indice à 0 après `MAX-1`. Puis on incrémente le compteur `nb++`.',
  },
  {
    id: 'sdc-demo-03',
    type: 'qcm',
    topic: 'Complexité',
    prompt: 'Complexité de l\'insertion **en tête** d\'une liste simple chaînée de $n$ éléments ?',
    choices: ['$O(1)$', '$O(\\log n)$', '$O(n)$', '$O(n^2)$'],
    answer: [0],
    explain: 'Aucun parcours : on crée un nœud et on met à jour la tête. Coût constant.',
  },
]
