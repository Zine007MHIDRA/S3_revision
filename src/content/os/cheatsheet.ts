export const cheatsheet = `### Linux et distributions
- Unix réécrit en **C** (portable). Linux = **noyau** (Torvalds, 1991, GPL) ; Red Hat vend du support, pas le noyau.
- Distribution = noyau + outils + paquets. **Même noyau** partout. Debian (Ubuntu, Kali) : \`.deb\`, \`apt\`. Red Hat (Fedora, CentOS) : \`.rpm\`, \`dnf\`. Un \`.deb\` ne s'installe pas sur Fedora.
- Couches : matériel, **noyau**, shell et applis. Appels système ; mode noyau / mode utilisateur. Multi-utilisateur, multitâche. Bash n'est pas le seul shell.

### Fichiers et liens
- \`.\` courant, \`..\` parent, \`~\` home, \`cd -\`. \`mkdir -p\`, \`cp -r\`, \`mv\`, \`rm -r\`, \`ls -lai\`, \`wc -l\`.
- **Inode** = métadonnées + pointeurs vers blocs, **pas le nom**. Répertoire : nom vers inode.
- **Lien physique** (\`ln\`) : même inode, survit à \`rm\` de l'original, même partition. **Symbolique** (\`ln -s\`) : stocke un chemin, **cassé** si la cible disparaît.
- \`/etc\` config, \`/home\`, \`/root\`, \`/tmp\`, \`/dev\`, \`/proc\` (virtuel), \`/var\`, \`/bin\`, \`/sbin\`.

### Utilisateurs
- \`/etc/passwd\` : \`nom:x:UID:GID:comm:home:shell\`. \`x\` : mot de passe haché dans \`/etc/shadow\` (root seul).
- **root = UID 0**. UID < 1000 : comptes système (\`nologin\`). \`/etc/group\` : 4ᵉ champ = groupes secondaires. \`id\`, \`groups\`, \`su\`, \`sudo\`.

### Droits
- \`ls -l\` : type, puis u g o. On s'arrête à la **première** catégorie qui correspond (pas de cumul).
- r=4 w=2 x=1. \`754\` = rwxr-xr-- ; \`750\` = rwxr-x--- ; \`640\` = rw-r----- ; \`chmod u+x f\`.
- Répertoire : **r** lister, **x** traverser, supprimer un fichier = **w+x sur le répertoire**.
- **umask** = masque retiré de 666 (fichiers) / 777 (dossiers) : 022 donne 644 / 755 ; 027 donne 640 / 750.

### Redirections et tubes
- 0 stdin, 1 stdout, 2 stderr. \`>\` écrase, \`>>\` ajoute, \`<\`, \`2>\`, \`/dev/null\`, \`tee\`.
- \`cmd > f 2>&1\` : tout dans f. \`cmd 2>&1 > f\` : erreurs **à l'écran**. Le tube \`|\` ne transporte que **stdout**.
- \`wc -l < f\` : nombre seul ; \`wc -l f\` : avec le nom.

### Filtres et regex
- \`sort\` lexicographique (10 avant 9) ; \`-n\` \`-r\` \`-k\` \`-t\` \`-u\`. \`uniq\` : doublons **consécutifs**.
- \`head -n 3\`, \`tail -n 3\`, \`tail -n +2\` (sauf 1ʳᵉ ligne), lignes 3 à 5 : \`head -5 f | tail -3\`. \`cut -d: -f1,3\`.
- \`grep -i -v -c -n -E\`. Regex : \`^\` \`$\` \`.\` \`*\` \`+\` \`?\` \`[0-9]\` \`[^a]\` \`( )\` \`\\1\`.
- Lignes vides \`^$\` ; chiffres seuls \`^[0-9]+$\` ; bloc répété \`^([0-9]+)\\1$\`.

### Processus et scripts
- PID, \`echo $$\`. \`fork\` (copie), \`exec\`, \`wait\`. L'enfant **ne modifie pas** le parent ; \`export\` pour transmettre. \`cmd &\` arrière-plan.
- \`#!/bin/bash\`, \`chmod u+x\`. \`$0\` \`$1\` \`$#\` \`$@\` \`$?\` (0 = succès) ; \`exit n\`.
- \`$(cmd)\` capture la sortie ; \`$((7/2))\` = 3, \`$((7%3))\` = 1 (entiers). \`'$x'\` littéral, \`"$x"\` développé. \`x=5\` sans espaces.

### Tests et boucles
- \`[ "$a" = "$b" ]\` (espaces, guillemets). Nombres : \`-eq -ne -lt -le -gt -ge\`. Chaînes : \`= != -z -n\`. Fichiers : \`-f -d -e -r -w -x\`.
- \`&&\` si succès, \`||\` si échec, de gauche à droite : \`true || echo A && echo B\` affiche **B**.
- \`if/elif/else/fi\` ; \`case "$1" in a) ... ;; *) ... ;; esac\` ; \`for x in ...; do ...; done\` ; \`while\`, \`until\`, \`break\`, \`continue\`.
- \`while read l; do ...; done < f\`.

### Fonctions et tableaux
- \`f() { ...; }\` ; arguments \`$1\`… ; variables **globales** par défaut, \`local\` sinon.
- \`return\` = code **0 à 255** (300 donne 44). Valeur : \`echo\` puis \`x=$(f)\`. Dans \`$( )\` (sous-shell) les modifications de globales sont **perdues**.
- \`t=(a b c)\` ; \`\${t[1]}\` = b ; \`\${#t[@]}\` = 3 ; \`\${t[@]}\`. Associatif : \`declare -A\`, \`\${!t[@]}\` = clés.
`
