import type { Lesson, Question } from '../../types'

export const lessons: Lesson[] = [
  {
    id: 'droits',
    title: 'Droits d\'accès (aperçu Wave 0)',
    body: `Un fichier a trois classes d'utilisateurs : **u** (propriétaire), **g** (groupe), **o** (autres). Chaque classe a trois droits : **r** (4), **w** (2), **x** (1).

- \`chmod 754 f\` donne $7=4+2+1$ (rwx) au propriétaire, $5=4+1$ (r-x) au groupe, $4$ (r--) aux autres.
- \`chmod u+x f\` ajoute le droit d'exécution au propriétaire sans toucher au reste.

*Le cours complet OS arrive dans la Wave 1.*`,
  },
]

export const questions: Question[] = [
  {
    id: 'os-demo-01',
    type: 'qcm',
    topic: 'Droits',
    prompt: 'Que donne `chmod 754 fichier` ?',
    choices: ['`rwxr-xr--`', '`rwxr-xr-x`', '`rwxrw-r--`', '`rw-r-xr--`'],
    answer: [0],
    explain: '$7=rwx$, $5=r\\text{-}x$, $4=r\\text{-}\\text{-}$ : `rwxr-xr--`.',
  },
  {
    id: 'os-demo-02',
    type: 'code',
    topic: 'Scripts shell',
    language: 'bash',
    prompt: 'Complète ce script : il doit refuser un nombre d\'arguments différent de 1, puis tester si l\'argument est un fichier ordinaire.',
    code: `#!/bin/bash
if [ $# -ne ___ ]; then
  echo "usage: $0 fichier"
  exit 1
fi
if [ ___ "$1" ]; then
  echo "$1 est un fichier ordinaire"
fi`,
    blanks: [['1'], ['-f']],
    explain: '`$#` est le nombre d\'arguments ; `-f` teste un fichier ordinaire (`-d` un répertoire, `-r` lisible).',
  },
  {
    id: 'os-demo-03',
    type: 'code',
    topic: 'Droits',
    language: 'bash',
    prompt: 'Donne le droit d\'exécution **au propriétaire uniquement**, sans changer les autres droits.',
    code: 'chmod ___ script.sh',
    blanks: [['u+x']],
    explain: '`u+x` = ajouter (`+`) le droit `x` à la classe `u` (propriétaire).',
  },
]
