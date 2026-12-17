import type { Lesson } from '../../types'

export const lessons: Lesson[] = [
  {
    id: 'os-archi',
    title: 'Rôle de l\'OS, Unix, Linux et distributions',
    body: `Un système d'exploitation est un logiciel système qui **gère les ressources** (processeur, mémoire, fichiers, périphériques) et sert d'**intermédiaire** entre le matériel et les applications.

**Unix** (Bell Labs, fin des années 1960) a été **réécrit en C** : c'est ce qui l'a rendu **portable**. Java n'existait pas encore.

**Linux** (Linus Torvalds, 1991) est un **noyau** (kernel). Les outils (shell, compilateur, commandes) viennent surtout du projet GNU : on parle de GNU/Linux. Il est sous licence libre **GPL** : libre ne veut pas dire non commercial (Red Hat vend du support, des abonnements, des formations).

**Distribution** = noyau + outils + gestionnaire de paquets. Toutes les distributions partagent **le même noyau Linux** (en versions différentes) ; ce qui change : paquets, outils, politique de mises à jour.

| Famille | Exemples | Format / outil |
|---|---|---|
| Debian | Debian, Ubuntu, Kali | \`.deb\`, \`apt\`, \`dpkg\` |
| Red Hat | RHEL, Fedora, CentOS | \`.rpm\`, \`dnf\` (ou \`yum\`) |

Un paquet \`.deb\` ne s'installe donc pas directement sur Fedora. Solaris n'est **pas** une distribution Linux (c'est un Unix).

**Architecture en couches** : matériel, **noyau** (processus, mémoire, fichiers, pilotes), puis shell et applications. Les applications passent par le noyau via les **appels système** : le noyau tourne en **mode noyau**, les applications en **mode utilisateur** (protection).

Linux est **multi-utilisateur** (plusieurs comptes en même temps) et **multitâche** (plusieurs processus). Le **shell** est un interpréteur de commandes entre l'utilisateur et le noyau ; Bash est le plus courant mais pas le seul (sh, dash, zsh, ksh).`,
  },
  {
    id: 'os-navigation',
    title: 'Chemins et commandes de base',
    body: `- **Chemin absolu** : commence par \`/\` (racine). **Relatif** : part du répertoire courant.
- \`.\` = répertoire courant, \`..\` = parent, \`~\` = répertoire personnel, \`cd -\` = répertoire précédent, \`pwd\` = où suis-je.
- Exemple : depuis \`/home/lo/Documents\`, \`cd ../../user1\` mène à \`/home/user1\` (le premier \`..\` remonte à \`/home/lo\`, le second à \`/home\`).

| Commande | Rôle |
|---|---|
| \`ls -l\`, \`ls -a\`, \`ls -R\`, \`ls -S\` | liste détaillée, fichiers cachés, récursif, tri par taille |
| \`mkdir -p a/b/c\` | crée tous les répertoires manquants |
| \`cp -r src dst\`, \`mv a b\`, \`rm -r d\` | copier un répertoire, déplacer ou renommer, supprimer récursivement |
| \`touch f\` | crée un fichier vide (ou met à jour sa date) |
| \`cat\`, \`less\`, \`head\`, \`tail\` | afficher un fichier |
| \`wc -l\` / \`-w\` / \`-c\` | compter lignes, mots, octets |

**Hiérarchie** : \`/bin\` commandes essentielles, \`/etc\` configuration, \`/home\` utilisateurs, \`/root\` home de root, \`/tmp\` temporaires, \`/dev\` périphériques, \`/proc\` infos noyau et processus (système de fichiers virtuel), \`/var\` données variables (logs), \`/sbin\` administration.`,
  },
  {
    id: 'os-fichiers',
    title: 'Système de fichiers : inode, bloc, liens',
    body: `- Un **inode** contient les **métadonnées** d'un fichier (propriétaire, droits, taille, dates, pointeurs vers les blocs). **Il ne contient pas le nom.**
- Les **blocs** contiennent les données.
- Un **répertoire** est une table qui associe des **noms** à des **numéros d'inode**.
- **Lien physique** (\`ln f lien\`) : un second nom pour le **même inode**. Le compteur de liens augmente ; les données ne sont supprimées que quand le compteur tombe à 0. Impossible entre deux partitions, et sur les répertoires.
- **Lien symbolique** (\`ln -s f lien\`) : un petit fichier qui contient un **chemin**. Il a son propre inode. Si la cible est supprimée, le lien devient **cassé**.

Exemple : \`ln file1 file1ln\`, \`ln -s file1 file1symb\`, puis \`rm file1\` : \`file1ln\` reste accessible (même inode, compteur passé de 2 à 1) ; \`file1symb\` est cassé.

\`ls -i\` affiche les numéros d'inode, \`ls -l\` le compteur de liens (2e colonne).`,
  },
  {
    id: 'os-users',
    title: 'Utilisateurs et groupes',
    body: `\`/etc/passwd\` (lisible par tous) : \`nom:mdp:UID:GID:commentaire:home:shell\`.

Exemple : \`sara:x:1001:1002:Sara Alami:/home/sara:/bin/bash\` donne UID = 1001, GID du groupe principal = 1002.

- Le \`x\` signifie : le mot de passe haché est dans \`/etc/shadow\` (lisible par root uniquement).
- **root** a l'**UID 0** : c'est l'UID qui compte, pas le nom.
- Comptes **standards** : UID $\\ge1000$, home dans \`/home\`. Comptes **système** : UID $<1000$, shell \`nologin\` (ex. \`www-data\`, qui sert le web sans pouvoir se connecter).
- \`/etc/group\` : \`nom:mdp:GID:membres\`. Le 4ᵉ champ liste les **groupes secondaires**. Le groupe principal vient de \`passwd\`.
- Commandes : \`id\`, \`groups\`, \`whoami\`, \`su user\`, \`sudo cmd\`.`,
  },
  {
    id: 'os-droits',
    title: 'Droits d\'accès : lire ls -l, chmod, umask',
    body: `\`-rwxr-x--- sara etudiants tp1.sh\` : type (\`-\` fichier, \`d\` répertoire, \`l\` lien), puis 3 triplets **u** (propriétaire), **g** (groupe), **o** (autres), puis propriétaire et groupe.

**Méthode** : root (UID 0) a tout. Sinon : propriétaire ? alors triplet **u** et **seulement lui**. Sinon membre du groupe ? triplet **g**. Sinon triplet **o**. Les droits **ne se cumulent pas** : \`----rw-r-- sara etudiants\` : sara est propriétaire, donc \`---\` s'applique, elle ne peut pas lire (mais peut faire \`chmod\`).

| Droit | Fichier | Répertoire |
|---|---|---|
| r (4) | lire le contenu | lister les noms (\`ls\`) |
| w (2) | modifier le contenu | créer, renommer, supprimer des entrées (avec x) |
| x (1) | exécuter | traverser (\`cd\`, accéder à rep/fichier) |

Supprimer un fichier exige **w + x sur le répertoire**, pas de droit sur le fichier lui-même. Un script lancé avec \`bash s.sh\` a besoin de r ; lancé avec \`./s.sh\` il a besoin de r et x.

**chmod** : symbolique (\`u+x\`, \`g-w\`, \`o=r\`, \`a+r\`) ou octal ($r=4,w=2,x=1$) : \`rwxr-x---\` = 750, \`rw-r-----\` = 640.

**umask** : masque **retiré** des droits par défaut (666 pour un fichier, 777 pour un répertoire). \`umask 022\` : fichiers 644, répertoires 755. \`umask 027\` : fichiers 640, répertoires 750.`,
  },
  {
    id: 'os-redir',
    title: 'Redirections et tubes',
    body: `Trois flux ouverts par défaut : **0 stdin** (clavier), **1 stdout** (écran), **2 stderr** (écran). Une redirection change seulement la cible d'un descripteur.

| Syntaxe | Effet |
|---|---|
| \`cmd > f\` | stdout vers f (**écrase**) |
| \`cmd >> f\` | stdout vers f (**ajoute**) |
| \`cmd < f\` | stdin depuis f |
| \`cmd 2> f\` | stderr vers f |
| \`cmd > f 2>&1\` | stdout **et** stderr vers f |
| \`cmd &> f\` | idem (bash) |
| \`cmd 2> /dev/null\` | jette les erreurs |
| \`cmd1 \\| cmd2\` | stdout de cmd1 devient stdin de cmd2 |
| \`cmd \\| tee f\` | affiche **et** enregistre |

**L'ordre compte** : \`cmd > f 2>&1\` envoie tout dans f. \`cmd 2>&1 > f\` copie d'abord la cible actuelle de 1 (l'écran) dans 2, puis redirige 1 vers f : les erreurs restent à l'écran.

\`/dev/null\` avale tout ce qu'on y écrit. Le tube ne transporte que **stdout**.

\`wc -l < f\` affiche seulement le nombre ; \`wc -l f\` affiche aussi le nom du fichier.`,
  },
  {
    id: 'os-filtres',
    title: 'Filtres : sort, head, tail, cut, grep et regex',
    body: `- \`sort\` : tri **lexicographique** par défaut (10 passe avant 9). \`-n\` numérique, \`-r\` inverse, \`-k2\` clé = champ 2, \`-t:\` séparateur, \`-u\` unique.
- \`head -n 3\` : 3 premières lignes. \`tail -n 3\` : 3 dernières. \`tail -n +2\` : tout **sauf** la 1ʳᵉ ligne. Lignes 3 à 5 : \`head -n 5 f | tail -n 3\`.
- \`cut -d: -f1,3\` : champs 1 et 3 avec séparateur \`:\`.
- \`uniq\` supprime les doublons **consécutifs** (donc \`sort | uniq\`). \`tr a-z A-Z\` change la casse.

**grep** \`motif fichier\` : \`-i\` ignore la casse, \`-v\` inverse, \`-c\` compte, \`-n\` numéros de ligne, \`-E\` regex étendue.

| Regex | Sens |
|---|---|
| \`^\` / \`$\` | début / fin de ligne |
| \`.\` | un caractère quelconque |
| \`*\` \`+\` \`?\` | 0 ou plus, 1 ou plus, 0 ou 1 (+ et ? avec \`-E\`) |
| \`[abc]\`, \`[0-9]\`, \`[^0-9]\` | ensemble, intervalle, complément |
| \`a\\|b\` avec \`-E\` | alternative (a ou b) |
| \`( )\` et \`\\1\` | groupe et rétro-référence |

Exemples : lignes vides : \`grep -c '^$' f\`. Lignes de chiffres seulement : \`grep -E '^[0-9]+$' f\`. Login commençant par s : \`grep '^s' /etc/passwd\`. Un bloc répété (1212) : \`grep -E '^([0-9]+)\\1$' f\`.`,
  },
  {
    id: 'os-processus',
    title: 'Processus, variables et paramètres de script',
    body: `Tout programme en cours est un **processus** avec un **PID** (\`echo $$\` = PID du shell, \`ps\`, \`kill\`). Le PID 1 est \`systemd\`/\`init\`.

**Création** : \`fork\` (le shell crée un enfant), \`exec\` (l'enfant devient la commande), \`wait\` (le parent attend). L'enfant reçoit une **copie** de l'environnement : ce qu'il change **ne remonte pas** au parent. Une variable locale du shell n'est visible par l'enfant que si elle est **exportée** (\`export VAR\`).

\`cmd &\` lance en arrière-plan.

**Script** : première ligne \`#!/bin/bash\`, puis \`chmod u+x s.sh\`, \`./s.sh\`.

| Variable | Contenu |
|---|---|
| \`$0\` | nom du script |
| \`$1\` … \`$9\` | arguments |
| \`$#\` | nombre d'arguments |
| \`$@\` | tous les arguments (chacun séparé, entre guillemets) |
| \`$?\` | **code de retour** de la dernière commande (0 = succès) |
| \`$$\` | PID du shell |

\`exit 7\` termine avec le code 7. \`$(cmd)\` capture la sortie de cmd. \`$((expr))\` calcule en **entiers** : \`$((7/2))\` vaut 3, \`$((7%3))\` vaut 1, \`$((2**3))\` vaut 8.

**Guillemets** : \`"$x"\` développe la variable ; \`'$x'\` est littéral. Pas d'espaces autour de \`=\` dans une affectation (\`x=5\`).`,
  },
  {
    id: 'os-controle',
    title: 'Structures de contrôle',
    body: `**test** : \`[ expr ]\` (espaces obligatoires autour des crochets). Toujours citer \`"$x"\`.

- Nombres : \`-eq -ne -lt -le -gt -ge\`. Chaînes : \`=\`, \`!=\`, \`-z\` (vide), \`-n\` (non vide).
- Fichiers : \`-f\` fichier ordinaire, \`-d\` répertoire, \`-e\` existe, \`-r\` \`-w\` \`-x\` droits.
- \`&&\` : exécute la suite si **succès**. \`||\` : si **échec**. Évaluation de gauche à droite.

\`\`\`
if [ "$n" -gt 0 ]; then echo positif
elif [ "$n" -eq 0 ]; then echo nul
else echo negatif
fi
case "$1" in
  start) echo go ;;
  stop|halt) echo stop ;;
  *) echo usage ;;
esac
for i in 1 2 3; do echo $i; done
while [ "$i" -lt 5 ]; do i=$((i+1)); done
\`\`\`

\`until\` boucle tant que la condition est **fausse**. \`break\` sort de la boucle, \`continue\` passe à l'itération suivante. \`while read ligne; do ...; done < fichier\` lit un fichier ligne par ligne.`,
  },
  {
    id: 'os-fonctions',
    title: 'Fonctions et tableaux',
    body: `**Fonction** : \`nom() { ...; }\`. Arguments : \`$1 $2 ... $#\` (ceux de la fonction). Appel : \`nom a b\`.

- Les variables sont **globales par défaut** ; \`local x\` limite à la fonction.
- \`return n\` ne renvoie qu'un **code** 0 à 255 (lu dans \`$?\`). Pour renvoyer une **valeur**, on l'écrit avec \`echo\` et on la capture avec \`x=$(fonction args)\`.
- Piège : \`$( )\` exécute la fonction dans un **sous-shell** : les modifications de variables globales y sont **perdues**.

**Tableaux indicés** : \`t=(a b c)\`, \`\${t[1]}\` = b (indices à partir de 0), \`\${t[@]}\` = tous, \`\${#t[@]}\` = nombre d'éléments, \`t+=(d)\` ajoute.

**Tableaux associatifs** (bash $\\ge4$) : \`declare -A prix\`, \`prix[pomme]=3\`, \`\${prix[pomme]}\`, \`\${!prix[@]}\` = les clés.`,
  },
]
