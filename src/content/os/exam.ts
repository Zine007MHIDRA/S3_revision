import type { Paper } from '../../types'
import { exercise } from '../../engine/paper'

/*
 * Original papers: sujet 1 follows the normal session (QCM, cours, fonctions bash),
 * sujet 2 the rattrapage (QCM, arborescence, lecture de script, script, commandes).
 * Every ``` block of a solution is run by scripts/verify_exams.py.
 */

const LIVRAISONS = `Le fichier \`livraisons.txt\` contient une livraison par ligne, avec un seul espace entre les champs : livreur, ville, nombre de colis, prix par colis (entier).

\`\`\`
Amina Fes 12 15
Karim Rabat 5 20
Amina Meknes 8 10
Salma Fes 20 12
Karim Fes 3 25
Salma Rabat 7 18
\`\`\`

Tu écris les fonctions d'un script bash. Chaque fonction reçoit le nom du fichier dans \`$1\`.`

const ETUDIANTS = `Le fichier \`etudiants.txt\` contient une ligne par étudiant : code, nom, ville et note, séparés par \`:\`.

\`\`\`
101:Alaoui:Fes:14
102:Bennani:Rabat:9
103:Chraibi:Fes:17
104:Daoudi:Meknes:11
105:Alaoui:Rabat:12
106:Fassi:Fes:8
\`\`\``

const sujet1: Paper = {
  id: 'os-s1',
  title: 'Sujet 1',
  summary: 'Forme de la session normale : QCM, questions de cours, fonctions bash sur un fichier.',
  minutes: 90,
  exercises: [
    exercise('QCM (une ou plusieurs bonnes réponses)', undefined, [
      [0.5, {
        id: 'os-ex1-1',
        type: 'qcm',
        prompt: 'Quelles tâches reviennent au noyau ?',
        choices: ['Partager le processeur entre les processus', 'Gérer la mémoire', 'Interpréter les commandes tapées', 'Piloter les périphériques'],
        answer: [0, 1, 3],
        explain: 'Interpréter les commandes est le travail du **shell**, un programme ordinaire qui demande ses services au noyau.',
      }],
      [0.5, {
        id: 'os-ex1-2',
        type: 'qcm',
        prompt: 'Quel répertoire contient les fichiers de configuration du système ?',
        choices: ['`/bin`', '`/etc`', '`/home`', '`/tmp`'],
        answer: [1],
        explain: '`/etc` : configuration. `/bin` : commandes de base. `/home` : répertoires personnels. `/tmp` : fichiers temporaires.',
      }],
      [0.5, {
        id: 'os-ex1-3',
        type: 'qcm',
        prompt: 'Dans `/etc/passwd`, que trouve-t-on sur la ligne d\'un utilisateur ?',
        choices: ['Son UID', 'Son shell de connexion', 'Son mot de passe en clair', 'Son répertoire personnel'],
        answer: [0, 1, 3],
        explain: 'Les champs sont `login:x:UID:GID:commentaire:home:shell`. Le `x` indique que le mot de passe chiffré est dans `/etc/shadow`, lisible par root seulement.',
      }],
      [0.5, {
        id: 'os-ex1-4',
        type: 'qcm',
        prompt: 'On exécute `ln -s rapport.txt lien`, puis `rm rapport.txt`. Que donne `cat lien` ?',
        choices: ['Le contenu du rapport', 'Une erreur : fichier introuvable', 'Rien, le fichier est vide', 'Le texte `rapport.txt`'],
        answer: [1],
        explain: 'Un lien symbolique ne contient qu\'un **chemin**. La cible supprimée, il est cassé. Avec un lien physique (`ln` sans `-s`), le contenu serait resté lisible.',
      }],
      [0.5, {
        id: 'os-ex1-5',
        type: 'qcm',
        prompt: 'Le fichier `f` a 5 lignes. Qu\'affiche `echo "f : $(wc -l < f)"` ?',
        choices: ['`f : 5`', '`f : 5 f`', '`f : $(wc -l < f)`', '`f : wc -l < f`'],
        answer: [0],
        explain: 'Les guillemets doubles laissent agir `$( )`. Avec `<`, `wc` ne connaît pas le nom du fichier et n\'affiche que le nombre.',
      }],
      [0.5, {
        id: 'os-ex1-6',
        type: 'qcm',
        prompt: 'Le fichier `f` contient les lignes `b`, `a`, `b`, `b`, `a`. Combien de lignes affiche `uniq f` ?',
        choices: ['2', '3', '4', '5'],
        answer: [2],
        explain: '`uniq` ne retire que les doublons **consécutifs** : b, a, b, a. Pour obtenir 2 lignes : `sort f | uniq`.',
      }],
      [0.5, {
        id: 'os-ex1-7',
        type: 'qcm',
        prompt: 'Que fait `grep -oE \'[a-z]+@[a-z]+\' mails.txt` ?',
        choices: ['Affiche les lignes entières qui contiennent le motif', 'Affiche seulement les parties qui correspondent au motif', 'Compte les lignes qui correspondent', 'Affiche les lignes sans le motif'],
        answer: [1],
        explain: '`-o` (only) n\'affiche que le texte reconnu, une occurrence par ligne. `-E` active les expressions étendues, dont `+`. Compter : `-c`. Inverser : `-v`.',
      }],
      [0.5, {
        id: 'os-ex1-8',
        type: 'qcm',
        prompt: 'Quelles expressions reconnaissent une ligne formée **uniquement** d\'au moins 4 chiffres (avec `grep -E`) ?',
        choices: ['`^[0-9]{4,}$`', '`[0-9]{4,}`', '`^[0-9][0-9][0-9][0-9]+$`', '`^[0-9]{4}$`'],
        answer: [0, 2],
        explain: 'Sans `^` et `$`, le motif peut être au milieu d\'un texte. `{4}` veut dire exactement 4. Dans la troisième, trois chiffres sont suivis d\'un ou plusieurs autres : au moins 4.',
      }],
      [0.5, {
        id: 'os-ex1-9',
        type: 'qcm',
        prompt: 'Après `n=1 ; echo 8 | read n ; echo $n` dans bash, que voit-on ?',
        choices: ['8', '1', 'Une ligne vide', 'Une erreur'],
        answer: [1],
        explain: 'Chaque partie d\'un tube tourne dans un **sous-shell**. `read` change la copie de `n`, pas celle du shell principal. Si `n` n\'avait pas de valeur avant, on verrait une ligne vide.',
      }],
      [0.5, {
        id: 'os-ex1-10',
        type: 'qcm',
        prompt: 'Quelles commandes écrivent la sortie **et** les erreurs de `cmd` dans `log` ?',
        choices: ['`cmd > log 2>&1`', '`cmd 2>&1 > log`', '`cmd &> log`', '`cmd > log`'],
        answer: [0, 2],
        explain: 'L\'ordre compte : dans `2>&1 > log`, les erreurs sont copiées vers l\'écran **avant** que la sortie parte dans le fichier.',
      }],
      [0.5, {
        id: 'os-ex1-11',
        type: 'qcm',
        prompt: 'Que contient un répertoire Unix ?',
        choices: ['Le contenu des fichiers', 'Une table qui associe des noms à des numéros d\'inode', 'Les droits de chaque fichier', 'La taille de chaque fichier'],
        answer: [1],
        explain: 'Droits, taille, propriétaire et adresses des blocs sont dans l\'**inode**. Le nom, lui, n\'est que dans le répertoire : c\'est ce qui permet plusieurs liens physiques.',
      }],
      [0.5, {
        id: 'os-ex1-12',
        type: 'qcm',
        prompt: 'Un logiciel est open source. Qu\'est-ce que cela garantit ?',
        choices: ['Son code source est accessible', 'On peut le modifier selon sa licence', 'Il est toujours gratuit', 'Il ne tourne que sous Linux'],
        answer: [0, 1],
        explain: 'Ouvert ne veut pas dire gratuit : une entreprise peut vendre une distribution ou son support. Et beaucoup de logiciels ouverts tournent aussi sous Windows.',
      }],
    ]),
    exercise('Questions de cours', undefined, [
      {
        id: 'os-ex1-13',
        type: 'open',
        prompt: 'Compare un **lien physique** et un **lien symbolique** : inode, effet de la suppression du fichier d\'origine, limites. Donne la commande pour créer chacun.',
        solution: `| | Physique | Symbolique |
| --- | --- | --- |
| Commande | \`ln f lien\` | \`ln -s f lien\` |
| Inode | le **même** que f | un inode à lui, qui contient un chemin |
| Si on supprime f | le contenu reste accessible | le lien est cassé |
| Limites | même système de fichiers, pas sur un répertoire | aucune des deux |`,
        criteria: [
          { text: 'Les deux commandes', points: 0.25 },
          { text: 'Même inode contre inode propre contenant un chemin', points: 0.25 },
          { text: 'Effet de la suppression dans les deux cas', points: 0.25 },
          { text: 'Au moins une limite du lien physique', points: 0.25 },
        ],
        explain: 'Le contenu n\'est vraiment effacé que lorsque le **compteur de liens** de l\'inode tombe à 0. `ls -li` affiche l\'inode et ce compteur.',
      },
      {
        id: 'os-ex1-14',
        type: 'open',
        prompt: 'Définis un chemin **absolu** et un chemin **relatif**. Tu es dans `/home/sara/cours` : donne les deux chemins vers `/home/sara/tp/tp1.sh`.',
        solution: `- **Absolu** : part de la racine \`/\`, valable depuis n'importe où. Ici \`/home/sara/tp/tp1.sh\`.
- **Relatif** : part du répertoire courant. Ici \`../tp/tp1.sh\`.`,
        criteria: [
          { text: 'Les deux définitions', points: 0.5 },
          { text: 'Les deux chemins corrects', points: 0.5 },
        ],
        explain: '`.` est le répertoire courant, `..` son parent, `~` le répertoire personnel. Un chemin relatif ne commence jamais par `/`.',
      },
      {
        id: 'os-ex1-15',
        type: 'open',
        prompt: `Le fichier \`a\` existe, le fichier \`b\` n'existe pas. Pour chaque commande, dis ce qui arrive à l'écran et ce qui va dans \`s\` :

1. \`cat a b > s\`
2. \`cat a b 2> s\`
3. \`cat a b >> s 2>&1\`
4. \`cat < a > s\``,
        solution: `1. Écran : l'erreur sur \`b\`. Dans \`s\` (écrasé) : le contenu de \`a\`.
2. Écran : le contenu de \`a\`. Dans \`s\` (écrasé) : l'erreur.
3. Écran : rien. À la **fin** de \`s\` : le contenu de \`a\` et l'erreur.
4. Écran : rien. Dans \`s\` (écrasé) : le contenu de \`a\`.`,
        criteria: [
          { text: 'Commande 1', points: 0.25 },
          { text: 'Commande 2', points: 0.25 },
          { text: 'Commande 3, avec l\'ajout à la fin', points: 0.25 },
          { text: 'Commande 4', points: 0.25 },
        ],
        explain: 'Trois flux : 0 entrée, 1 sortie, 2 erreurs. `>` agit sur 1 et écrase, `>>` ajoute, `2>` agit sur 2, `<` remplace le clavier.',
      },
      {
        id: 'os-ex1-16',
        type: 'open',
        prompt: 'Le fichier `sauve.sh` a les droits `rw-r--r--`. Donne les **deux façons** d\'utiliser `chmod` pour obtenir `rwxr-x---`. Explique le calcul.',
        solution: `- **Octal** : \`chmod 750 sauve.sh\`. Propriétaire 4+2+1 = 7, groupe 4+1 = 5, autres 0.
- **Symbolique** : \`chmod u+x,g+x,o-r sauve.sh\`, ou \`chmod u=rwx,g=rx,o= sauve.sh\`.`,
        criteria: [
          { text: 'Forme octale `750`', points: 0.25 },
          { text: 'Calcul avec r=4, w=2, x=1', points: 0.25 },
          { text: 'Forme symbolique correcte', points: 0.5 },
        ],
        explain: '`+` ajoute, `-` retire, `=` fixe exactement. La forme octale remplace tout ; la forme symbolique modifie à partir des droits présents.',
      },
      {
        id: 'os-ex1-17',
        type: 'open',
        prompt: 'Quelle différence entre une variable **locale** du shell, une variable **d\'environnement** et une variable **spéciale** ? Donne un exemple de chaque.',
        solution: `- **Locale** : connue du shell courant seulement. \`note=15\`
- **D'environnement** : copiée dans les processus enfants. \`PATH\`, \`HOME\`, ou \`export note\`.
- **Spéciale** : remplie par le shell, en lecture seule. \`$#\` (nombre d'arguments), \`$?\` (code de retour), \`$1\`.`,
        criteria: [
          { text: 'Locale : définition et exemple', points: 0.25 },
          { text: 'Environnement : transmise aux enfants, avec `export`', points: 0.5 },
          { text: 'Spéciale : définition et exemple', points: 0.25 },
        ],
        explain: 'L\'enfant reçoit une **copie** : s\'il modifie la variable, le parent ne voit rien.',
      },
      {
        id: 'os-ex1-18',
        type: 'open',
        prompt: 'Tu tapes `ls` dans un terminal. Explique ce qui se passe entre le shell et le nouveau processus, en nommant les trois étapes.',
        solution: `1. **fork** : le shell crée un processus enfant, copie de lui-même.
2. **exec** : l'enfant remplace son programme par \`/bin/ls\`.
3. **wait** : le shell attend la fin de l'enfant, récupère son code de retour dans \`$?\` et réaffiche l'invite.`,
        criteria: [
          { text: '`fork` : création de l\'enfant', points: 0.25 },
          { text: '`exec` : remplacement du programme', points: 0.5 },
          { text: '`wait` : attente et code de retour', points: 0.25 },
        ],
        explain: 'Avec `ls &`, le shell ne fait pas l\'attente : la commande tourne en arrière-plan. `cd` est une commande **interne** : elle ne crée pas d\'enfant, sinon le shell ne changerait pas de répertoire.',
      },
      {
        id: 'os-ex1-19',
        type: 'open',
        prompt: 'Définis **noyau**, **shell** et **distribution Linux**. Cite deux distributions et deux shells.',
        solution: `- **Noyau** : programme central qui gère processeur, mémoire, fichiers et périphériques.
- **Shell** : interpréteur de commandes entre l'utilisateur et le noyau. Exemples : \`bash\`, \`zsh\`, \`sh\`.
- **Distribution** : le noyau Linux plus des logiciels et un gestionnaire de paquets. Exemples : Ubuntu, Debian, Fedora.`,
        criteria: [
          { text: 'Définition du noyau', points: 0.25 },
          { text: 'Définition du shell et deux exemples', points: 0.25 },
          { text: 'Définition d\'une distribution et deux exemples', points: 0.5 },
        ],
        explain: 'Linux désigne à l\'origine le **noyau** seul. Les distributions partagent ce noyau et diffèrent par les paquets, l\'installation et le public visé.',
      },
    ]),
    exercise('Fonctions bash', LIVRAISONS, [
      {
        id: 'os-ex1-20',
        type: 'open',
        prompt: `1. \`verifier\` : si le fichier n'existe pas ou n'est pas lisible, affiche un message **sur la sortie d'erreur** et termine le script avec le code 1.
2. \`compter\` : affiche seulement le nombre de livraisons.`,
        solution: `\`\`\`
verifier() {
  if [ ! -f "$1" ] || [ ! -r "$1" ]; then
    echo "Erreur : $1 introuvable ou illisible" >&2
    exit 1
  fi
}
compter() {
  wc -l < "$1"
}
\`\`\``,
        criteria: [
          { text: 'Test `-f` et `-r` (ou `-e` et `-r`) avec une condition correcte', points: 0.5 },
          { text: 'Message vers `>&2` et `exit 1`', points: 0.5 },
          { text: '`wc -l` avec `<` pour ne pas afficher le nom', points: 0.5 },
        ],
        explain: '`exit` arrête tout le script ; `return` ne quitte que la fonction. Cite `"$1"` : sans guillemets, un nom avec une espace casse le test.',
      },
      {
        id: 'os-ex1-21',
        type: 'open',
        prompt: `3. \`plus_gros\` : écrit dans \`top.txt\` les **trois** livraisons avec le plus de colis, de la plus grosse à la plus petite.
4. \`livreurs\` : affiche la liste des livreurs, triée et sans doublon.`,
        solution: `\`\`\`
plus_gros() {
  sort -k3,3nr "$1" | head -n 3 > top.txt
}
livreurs() {
  cut -d' ' -f1 "$1" | sort -u
}
\`\`\`

Avec le fichier donné, \`top.txt\` contient les livraisons de 20, 12 et 8 colis. \`livreurs\` affiche Amina, Karim et Salma.`,
        criteria: [
          { text: 'Tri sur le champ 3, numérique et décroissant', points: 0.5 },
          { text: '`head -n 3` redirigé dans `top.txt`', points: 0.5 },
          { text: '`cut` sur le premier champ avec l\'espace comme séparateur', points: 0.5 },
          { text: '`sort -u` ou `sort | uniq`', points: 0.5 },
        ],
        explain: 'Oublier `n` trie comme du texte : 8 passerait devant 20. `cut` utilise la tabulation par défaut, d\'où `-d\' \'`.',
      },
      {
        id: 'os-ex1-22',
        type: 'open',
        prompt: `5. \`montants\` : pour chaque livraison, écrit dans \`montants.txt\` une ligne \`livreur ville montant\`, avec montant = colis × prix. Le fichier est recréé à chaque appel.`,
        solution: `\`\`\`
montants() {
  while read nom ville colis prix; do
    echo "$nom $ville $((colis * prix))"
  done < "$1" > montants.txt
}
\`\`\`

La première ligne écrite est \`Amina Fes 180\`.`,
        criteria: [
          { text: 'Boucle `while read` avec quatre variables, alimentée par `< "$1"`', points: 0.75 },
          { text: 'Calcul avec `$(( ))`', points: 0.5 },
          { text: 'Sortie dans `montants.txt`, recréé une seule fois', points: 0.25 },
        ],
        explain: 'Avec `>` **dans** la boucle, chaque tour écraserait la ligne précédente. Redirige la boucle entière, ou vide le fichier avant puis utilise `>>`.',
      },
      {
        id: 'os-ex1-23',
        type: 'open',
        prompt: `6. \`total_livreur\` : reçoit le fichier dans \`$1\` et un nom dans \`$2\`, puis affiche le montant total des livraisons de ce livreur (0 s'il n'apparaît pas).
7. Écris les lignes du script qui vérifient le fichier reçu en argument, puis affichent le nombre de livraisons et le total d'Amina.`,
        solution: `\`\`\`
total_livreur() {
  local total=0
  while read nom ville colis prix; do
    if [ "$nom" = "$2" ]; then
      total=$((total + colis * prix))
    fi
  done < "$1"
  echo "$total"
}
\`\`\`

Programme principal :

\`\`\`
verifier "$1"
echo "Livraisons : $(compter "$1")"
echo "Total Amina : $(total_livreur "$1" Amina)"
\`\`\`

Pour Amina : $12 \\times 15 + 8 \\times 10 = 260$.`,
        criteria: [
          { text: 'Compteur initialisé à 0 et affiché après la boucle', points: 0.5 },
          { text: 'Comparaison de chaînes avec `=` et accumulation', points: 0.75 },
          { text: 'Appels dans le bon ordre, avec `"$1"` transmis', points: 0.75 },
        ],
        explain: 'N\'écris pas `cat "$1" | while read…` : la boucle tournerait dans un sous-shell et `total` reviendrait à 0. Une fonction « renvoie » une valeur avec `echo`, pas avec `return` (limité à 0–255).',
      },
    ]),
  ],
}

const sujet2: Paper = {
  id: 'os-s2',
  title: 'Sujet 2',
  summary: 'Forme du rattrapage : arborescence et droits, lecture de script, script, commandes de filtrage.',
  minutes: 90,
  exercises: [
    exercise('QCM (une ou plusieurs bonnes réponses)', undefined, [
      [0.5, {
        id: 'os-ex2-1',
        type: 'qcm',
        prompt: 'Le fichier `f` contient `3 a`, `5 b` et `2 c`, une par ligne. Qu\'affiche `awk \'{ s += $1 } END { print s }\' f` ?',
        choices: ['`10`', '`3 5 2`', '`abc`', '`3`'],
        answer: [0],
        explain: '`awk` exécute le bloc `{ }` pour chaque ligne ; `$1` est le premier champ. Le bloc `END` s\'exécute une fois, après la dernière ligne : 3 + 5 + 2 = 10. Séparateur différent : `awk -F: …`.',
      }],
      [0.5, {
        id: 'os-ex2-2',
        type: 'qcm',
        prompt: 'Quelles commandes affichent les lignes 2 à 4 de `f` ?',
        choices: ['`head -n 4 f | tail -n 3`', '`tail -n +2 f | head -n 3`', '`head -n 2 f | tail -n 4`', '`tail -n 4 f | head -n 2`'],
        answer: [0, 1],
        explain: 'Les lignes 2 à 4 sont 3 lignes. On prend les 4 premières puis les 3 dernières, ou on part de la ligne 2 (`+2`) et on garde 3 lignes.',
      }],
      [0.5, {
        id: 'os-ex2-3',
        type: 'qcm',
        prompt: 'Un répertoire a les droits `r--` pour toi. Que peux-tu faire ?',
        choices: ['Lister les noms qu\'il contient', 'Y entrer avec `cd`', 'Y créer un fichier', 'Lire le contenu de ses fichiers'],
        answer: [0],
        explain: 'Sur un répertoire : `r` = lister les noms, `w` = ajouter ou supprimer des noms, `x` = traverser. Sans `x`, on n\'atteint pas les fichiers eux-mêmes.',
      }],
      [0.5, {
        id: 'os-ex2-4',
        type: 'qcm',
        prompt: 'Qu\'affiche `false || echo A && echo B` ?',
        choices: ['`A` puis `B`', '`A` seulement', '`B` seulement', 'Rien'],
        answer: [0],
        explain: 'Lecture de gauche à droite. `false` échoue, donc `echo A` s\'exécute. Il réussit, donc `echo B` s\'exécute aussi.',
      }],
      [0.5, {
        id: 'os-ex2-5',
        type: 'qcm',
        prompt: 'Le script est lancé par `./s.sh un "deux trois" quatre`. Que valent `$#` et `$2` ?',
        choices: ['4 et `deux`', '3 et `deux trois`', '3 et `deux`', '4 et `trois`'],
        answer: [1],
        explain: 'Les guillemets forment un seul argument. `$0` (le nom du script) n\'est pas compté dans `$#`.',
      }],
      [0.5, {
        id: 'os-ex2-6',
        type: 'qcm',
        prompt: 'Quelle commande crée `a`, `a/b` et `a/b/c` en une fois ?',
        choices: ['`mkdir a/b/c`', '`mkdir -p a/b/c`', '`touch a/b/c`', '`mkdir -r a/b/c`'],
        answer: [1],
        explain: '`-p` (parents) crée les répertoires manquants du chemin. Sans lui, `mkdir a/b/c` échoue si `a/b` n\'existe pas.',
      }],
    ]),
    exercise('Arborescence et droits', undefined, [
      {
        id: 'os-ex2-7',
        type: 'open',
        prompt: `Tu pars d'un répertoire vide. Dessine l'arborescence obtenue après ces commandes :

\`\`\`
mkdir -p projet/src projet/doc
cd projet
touch src/main.c doc/notes.txt
cp src/main.c src/test.c
cd doc
mv notes.txt ../LISEZMOI
mkdir ../bin images
cd ..
mv src/test.c bin
rm -r doc/images
\`\`\``,
        solution: `\`\`\`
projet
projet/LISEZMOI
projet/bin
projet/bin/test.c
projet/doc
projet/src
projet/src/main.c
\`\`\`

\`doc\` existe toujours, mais il est **vide**. Dans \`mv notes.txt ../LISEZMOI\`, aucun répertoire \`LISEZMOI\` n'existe : c'est donc un déplacement avec un nouveau nom. Dans \`mv src/test.c bin\`, \`bin\` est un répertoire : le fichier y entre sans changer de nom.`,
        criteria: [
          { text: '`projet` contient `src`, `doc` et `bin`', points: 0.5 },
          { text: '`LISEZMOI` est un fichier, directement dans `projet`', points: 0.5 },
          { text: '`main.c` dans `src` et `test.c` dans `bin`', points: 0.5 },
          { text: '`doc` est présent et vide', points: 0.5 },
        ],
        explain: 'Suis le répertoire courant à chaque `cd` et note-le dans la marge. La plupart des erreurs viennent d\'un chemin relatif lu depuis le mauvais endroit.',
      },
      {
        id: 'os-ex2-8',
        type: 'open',
        prompt: `On exécute \`umask 0026\`, puis :

1. \`touch f\`
2. \`mkdir d\`
3. \`chmod g+w,o+r f\`
4. \`chmod u-w,g=rx d\`

Donne les droits obtenus après chaque commande, en lettres et en octal.`,
        solution: `1. \`f\` : 666 sans les bits de 026, soit **640**, \`rw-r-----\`.
2. \`d\` : 777 sans les bits de 026, soit **751**, \`rwxr-x--x\`.
3. \`f\` : on ajoute w au groupe et r aux autres, soit **664**, \`rw-rw-r--\`.
4. \`d\` : on retire w au propriétaire, le groupe reste \`r-x\`, soit **551**, \`r-xr-x--x\`.`,
        criteria: [
          { text: '`f` : 640', points: 0.5 },
          { text: '`d` : 751', points: 0.5 },
          { text: '`f` après chmod : 664', points: 0.5 },
          { text: '`d` après chmod : 551', points: 0.5 },
        ],
        explain: 'Le umask **retire** des bits, il ne se soustrait pas toujours. Avec 026, le fichier donne 666 − 026 = 640, mais avec un umask 027 la soustraction donnerait 637, ce qui est faux : la réponse est 640.',
      },
    ]),
    exercise(
      'Lecture de script',
      `\`\`\`
#!/bin/bash
t=()
while read n; do
  [ "$n" -eq 0 ] && break
  if [ $((n % 2)) -eq 0 ]; then
    t+=("$n")
  else
    t+=($((n * 2)))
  fi
done
max=\${t[0]}
for x in "\${t[@]}"; do
  if [ "$x" -gt "$max" ]; then max=$x; fi
done
echo "\${#t[@]} : \${t[@]}"
echo "max=$max"
\`\`\``,
      [
        {
          id: 'os-ex2-9',
          type: 'open',
          prompt: `L'utilisateur tape, une valeur par ligne : \`4\`, \`7\`, \`10\`, \`3\`, \`0\`, \`9\`.

1. Donne le contenu du tableau après la boucle \`while\`.
2. Écris exactement ce qu'affiche le script.
3. Que devient la valeur 9 ?`,
          solution: `1. 4 est pair, gardé. 7 est impair, doublé : 14. 10 est gardé. 3 devient 6. Le 0 arrête la boucle. Tableau : 4, 14, 10, 6.
2. Affichage :

\`\`\`
4 : 4 14 10 6
max=14
\`\`\`

3. Le 9 n'est jamais lu : \`break\` a déjà quitté la boucle.`,
          criteria: [
            { text: 'Tableau 4, 14, 10, 6', points: 1 },
            { text: 'Première ligne affichée, avec le nombre d\'éléments', points: 0.75 },
            { text: '`max=14`', points: 0.5 },
            { text: '9 n\'est pas lu', points: 0.25 },
          ],
          explain: '`${#t[@]}` = nombre d\'éléments, `${t[@]}` = tous les éléments. Fais un tableau de suivi : une ligne par tour, une colonne par variable.',
        },
        {
          id: 'os-ex2-10',
          type: 'open',
          prompt: `4. Qu'affiche le script si la première valeur tapée est \`0\` ?
5. Explique le rôle de la ligne \`#!/bin/bash\` et donne les commandes pour rendre le script \`s.sh\` exécutable puis le lancer.`,
          solution: `4. Le tableau est vide, donc \`\${t[0]}\` aussi, et la boucle \`for\` ne tourne pas :

\`\`\`
0 :
max=
\`\`\`

5. Cette ligne indique au système quel interpréteur doit lire le script.

\`\`\`
chmod u+x s.sh
./s.sh
\`\`\``,
          criteria: [
            { text: '`0 :` puis `max=` sans valeur', points: 0.75 },
            { text: 'Rôle de la ligne `#!/bin/bash`', points: 0.25 },
            { text: '`chmod u+x s.sh` et `./s.sh`', points: 0.5 },
          ],
          explain: 'On écrit `./s.sh` parce que le répertoire courant n\'est normalement pas dans `PATH`. `bash s.sh` marche aussi, même sans le droit `x`.',
        },
      ],
    ),
    exercise('Écriture de script', undefined, [
      {
        id: 'os-ex2-11',
        type: 'open',
        prompt: `Écris le script \`inventaire.sh\` qui reçoit un répertoire en argument :

- Sans argument unique, il affiche \`Usage : inventaire.sh repertoire\` et termine avec le code 1.
- Si l'argument n'est pas un répertoire, il affiche une erreur et termine avec le code 2.
- Sinon, il affiche le nombre de sous-répertoires, obtenu **avec un tube de commandes**, puis le nombre de fichiers ordinaires, obtenu **avec une boucle**.`,
        solution: `\`\`\`
#!/bin/bash
if [ $# -ne 1 ]; then
  echo "Usage : inventaire.sh repertoire" >&2
  exit 1
fi
if [ ! -d "$1" ]; then
  echo "Erreur : $1 n'est pas un répertoire" >&2
  exit 2
fi
nbrep=$(ls -l "$1" | grep '^d' | wc -l)
nbfic=0
for e in "$1"/*; do
  if [ -f "$e" ]; then
    nbfic=$((nbfic + 1))
  fi
done
echo "Sous-répertoires : $nbrep"
echo "Fichiers : $nbfic"
\`\`\``,
        criteria: [
          { text: 'Test de `$#` avec message d\'usage et `exit 1`', points: 0.75 },
          { text: 'Test `-d` avec message et `exit 2`', points: 0.75 },
          { text: '`ls -l | grep \'^d\' | wc -l` (ou `grep -c`)', points: 1 },
          { text: 'Boucle sur `"$1"/*` avec test `-f` et compteur', points: 1 },
          { text: 'Affichage final correct', points: 0.5 },
        ],
        explain: 'Dans `ls -l`, la première lettre donne le type : `d` répertoire, `-` fichier, `l` lien. Le test `-f` évite aussi le piège du répertoire vide, où `"$1"/*` reste tel quel.',
      },
    ]),
    exercise('Commandes de filtrage', ETUDIANTS, [
      {
        id: 'os-ex2-12',
        type: 'open',
        prompt: `Donne **une seule ligne de commande** pour afficher :

1. les noms et les notes
2. les lignes 3 et 4
3. le fichier trié par note décroissante
4. le nombre d'étudiants de Fes`,
        solution: `\`\`\`
cut -d: -f2,4 etudiants.txt
head -n 4 etudiants.txt | tail -n 2
sort -t: -k4,4nr etudiants.txt
grep -c ':Fes:' etudiants.txt
\`\`\`

La dernière affiche 3.`,
        criteria: [
          { text: '`cut` avec `-d:` et les champs 2 et 4', points: 0.5 },
          { text: 'Lignes 3 et 4 avec `head` et `tail`', points: 0.5 },
          { text: '`sort` avec séparateur, champ 4, numérique, inverse', points: 0.75 },
          { text: '`grep -c` avec un motif qui ne vise que la ville', points: 0.5 },
        ],
        explain: 'Entourer `Fes` de `:` évite de compter un nom qui contiendrait « Fes ». `-k4,4` limite la clé au champ 4 ; `-k4` irait jusqu\'à la fin de la ligne.',
      },
      {
        id: 'os-ex2-13',
        type: 'open',
        prompt: `Même consigne :

5. le **nom** de l'étudiant qui a la meilleure note
6. le nombre de villes différentes
7. la somme des notes`,
        solution: `\`\`\`
sort -t: -k4,4nr etudiants.txt | head -n 1 | cut -d: -f2
cut -d: -f3 etudiants.txt | sort -u | wc -l
awk -F: '{ s += $4 } END { print s }' etudiants.txt
\`\`\`

Résultats : Chraibi, 3 et 71.

Sans \`awk\`, la somme peut se faire avec une boucle :

\`\`\`
s=0; while IFS=: read code nom ville note; do s=$((s + note)); done < etudiants.txt; echo $s
\`\`\``,
        criteria: [
          { text: 'Trier, garder la première ligne, extraire le nom', points: 1 },
          { text: 'Extraire la ville, enlever les doublons, compter', points: 0.75 },
          { text: 'Somme avec `awk` ou une boucle', points: 1 },
        ],
        explain: 'Construis le tube étape par étape : que me donne la première commande, que reste-t-il à enlever ? `IFS=:` change le séparateur de `read` pour cette boucle seulement.',
      },
    ]),
  ],
}

export const papers: Paper[] = [sujet1, sujet2]
