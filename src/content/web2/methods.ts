import type { Method } from '../../types'

/*
 * Question types of the past Web papers, with original exercises.
 * The code of the answers is run by scripts/verify_methods_code.py.
 */
export const methodsIntro = `Les sujets demandent presque toujours « écrire les codes HTML, CSS et JavaScript » **sur papier**. Le correcteur cherche des morceaux précis : rends-les faciles à trouver.

1. **Trois blocs séparés**, avec un titre : HTML, CSS, JavaScript. Dessine l'interface en petit avant de coder.
2. **HTML d'abord** : un \`id\` sur chaque élément que le script lit ou modifie.
3. **Script en trois temps** : récupérer les éléments, écrire les fonctions, brancher les événements.
4. **Une phrase par bloc** pour dire ce qu'il fait. Un code presque juste mais expliqué garde des points.
5. **Question de cours** : une définition, un exemple, et la différence demandée.

**Squelette à écrire sans réfléchir**

\`\`\`
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Exercice</title>
  <style> /* CSS ici */ </style>
</head>
<body>
  <!-- HTML ici -->
  <script> /* JavaScript ici, à la fin du body */ </script>
</body>
</html>
\`\`\`

Dans les cartes, ce squelette n'est pas répété : le HTML va dans \`body\`, le CSS dans \`style\`, le JavaScript dans \`script\`.

**Relecture (2 minutes)** : balises fermées, \`id\` identiques dans le HTML et le script, unités \`px\` présentes, \`Number(...)\` sur les valeurs saisies, \`f\` et non \`f()\` dans \`addEventListener\`.`

export const methods: Method[] = [
  {
    id: 'w2-m-cours',
    title: `Question de cours : Internet, Web, protocole, HTTP, W3C`,
    spot: `« Comment s'est développé Internet ? », « Qu'est-ce qu'un protocole ? », « Qu'est-ce que HTTP ? », « C'est quoi le W3C ? », « Quels sont les avantages du CSS ? ».`,
    formulas: `- **Internet** : réseau mondial de réseaux d'ordinateurs. **Web** : service d'Internet, des pages reliées par des liens.
- **Protocole** : règles communes que deux machines suivent pour communiquer.
- **HTTP** : protocole du Web, requête puis réponse. **HTTPS** : HTTP chiffré.
- **W3C** : organisme qui publie les standards du Web.
- **CSS** : sépare la présentation du contenu.`,
    steps: `1. **Définis** le mot en une phrase.
2. **Explique** son rôle.
3. Donne **un exemple** concret.
4. Pour une question d'histoire : 3 ou 4 dates dans l'ordre suffisent.`,
    statement: `1. Donner les grandes étapes de la naissance d'Internet et du Web.
2. Décrire ce qui se passe quand on tape l'adresse d'une page dans un navigateur.
3. Qu'est-ce que le W3C ? Citer deux de ses standards.
4. Donner trois avantages du CSS.`,
    answer: `**1.** Internet naît du réseau **ARPANET**, financé par la défense américaine en **1969**, qui relie quelques universités. En **1983**, il adopte les protocoles **TCP/IP**, qui permettent de relier des réseaux différents. En **1989**, au CERN, Tim Berners-Lee propose le **Web**, fondé sur HTML, HTTP et les URL. Le Web s'ouvre au grand public dans les années 1990.

**2.** Le navigateur est le **client**.
- Il demande à un serveur **DNS** l'adresse IP qui correspond au nom du site.
- Il envoie une **requête HTTP** (souvent \`GET\`) au serveur Web.
- Le serveur renvoie une **réponse** : un code (200 si tout va bien, 404 si la page n'existe pas) et le contenu.
- Le navigateur lit le HTML, demande les fichiers liés (CSS, images, scripts) et affiche la page.

**3.** Le **W3C** (World Wide Web Consortium) est un organisme international fondé en 1994 par Tim Berners-Lee. Ses membres sont des entreprises, des universités et des organismes publics. Son rôle est de publier des **standards** pour que les pages fonctionnent dans tous les navigateurs. Exemples : **CSS** et **SVG**.

**4.** Avantages du CSS :
- le contenu (HTML) est séparé de la présentation ;
- un seul fichier \`.css\` met en forme toutes les pages, donc une modification se fait à un seul endroit ;
- la même page s'adapte à plusieurs supports (écran, téléphone, impression).`,
    traps: `- Confondre **Internet** (le réseau) et le **Web** (un service).
- Dire que HTTP est un langage : c'est un **protocole**. Le langage est HTML.
- Répondre par un seul mot : il y a souvent un point par idée.`,
  },
  {
    id: 'w2-m-selecteurs',
    title: `Expliquer ou écrire un sélecteur CSS`,
    spot: `« Expliquer les codes CSS suivants », « décrire le résultat de… », « soient S1 et S2 deux sélecteurs, expliquer \`S1+S2\`, \`S1 S2\`, \`S1,S2\`, \`S1>S2\` ». C'est l'exercice 1 de presque tous les sujets.`,
    formulas: `| Sélecteur | Cible |
|---|---|
| \`S1, S2\` | tous les S1 **et** tous les S2 |
| \`S1 S2\` | les S2 **à l'intérieur** d'un S1, à n'importe quel niveau |
| \`S1 > S2\` | les S2 **enfants directs** d'un S1 |
| \`S1 + S2\` | le S2 placé **juste après** un S1, même parent |
| \`[a]\` | l'attribut \`a\` existe |
| \`[a="v"]\` | l'attribut vaut **exactement** v |
| \`[a~="v"]\` | v est un des **mots** séparés par des espaces |
| \`[a\\|="v"]\` | vaut v, ou commence par **v-** |
| \`[a^="v"]\` | **commence** par v |
| \`[a$="v"]\` | **finit** par v |
| \`[a*="v"]\` | **contient** v |

\`:hover\` survol, \`:nth-child(even)\` rang pair, \`::first-letter\` première lettre, \`!important\` passe devant les autres règles.`,
    steps: `1. Dis **quels éléments** sont ciblés.
2. Dis **quel effet** a chaque propriété.
3. Donne un **exemple HTML** qui marche, et si possible un qui ne marche pas.`,
    statement: `Expliquer chaque règle et donner un exemple.

\`\`\`
input[name="ville"] { color: navy; }
p[class~="note"] { font-style: italic; }
div[id|="menu"] { background-color: gray; }
a[href$=".zip"] { font-weight: bold; }
h2 + p { text-indent: 1cm; }
\`\`\``,
    answer: `**1.** Tous les \`input\` dont l'attribut \`name\` vaut **exactement** \`ville\` ont un texte bleu marine. Exemple : \`<input name="ville">\`.

**2.** Tous les \`p\` dont la classe contient le **mot entier** \`note\` sont en italique. \`<p class="grande note">\` est concerné, \`<p class="notes">\` ne l'est pas.

**3.** Tous les \`div\` dont l'\`id\` vaut \`menu\` ou commence par \`menu-\` ont un arrière-plan gris. \`<div id="menu-haut">\` est concerné, \`<div id="menuhaut">\` ne l'est pas.

**4.** Tous les liens dont l'adresse **finit** par \`.zip\` sont en gras. Exemple : \`<a href="cours.zip">Télécharger</a>\`.

**5.** Le paragraphe placé **immédiatement après** un \`h2\`, avec le même parent, a sa première ligne décalée de 1 cm. Dans \`<h2>T</h2><p>A</p><p>B</p>\`, seul A est concerné.`,
    traps: `- \`~=\` cherche un **mot entier**, \`*=\` cherche n'importe quel **morceau**.
- \`|=\` exige le **tiret** ; \`^=\` accepte n'importe quelle suite.
- \`S1 S2\` et \`S1 > S2\` : le second refuse les petits-enfants.
- Expliquer la couleur et oublier de dire **quels** éléments sont touchés.`,
  },
  {
    id: 'w2-m-zones',
    title: `Zones superposées et mise en page`,
    spot: `« Écrire les codes HTML5 et CSS pour obtenir l'interface ci-contre », zones numérotées, « partiellement superposées », bordures arrondies, texte devant une image.`,
    formulas: `\`\`\`
.parent { position: relative; }
.enfant { position: absolute; left: 40px; top: 20px; z-index: 2; }
\`\`\`
- Bordure : \`border: 3px solid black;\` Coins : \`border-radius: 10px;\` Disque : \`border-radius: 50%;\`
- Centrer un texte sur une ligne : \`text-align: center;\` et \`line-height\` égal à la hauteur.
- Centrer un bloc : \`margin: 0 auto;\` avec une largeur.`,
    steps: `1. Un conteneur en \`position: relative\`, avec largeur et hauteur.
2. Une classe **commune** : taille, bordure, \`position: absolute\`, centrage.
3. Un \`id\` par zone : \`left\`, \`top\`, couleur, \`z-index\`.
4. Décale chaque zone de **moins** que sa taille pour qu'elles se chevauchent.`,
    statement: `Trois zones de 120 × 80 px, numérotées 1, 2, 3, descendent en escalier : chacune est décalée de 80 px vers la droite et de 50 px vers le bas. Bordure noire de 3 px, coins arrondis, numéro centré, couleurs différentes. La zone 1 est **devant** la zone 2, elle-même devant la zone 3.`,
    answer: `**HTML.** Un conteneur et trois zones.

\`\`\`
<div id="cadre">
  <div class="zone" id="z1">1</div>
  <div class="zone" id="z2">2</div>
  <div class="zone" id="z3">3</div>
</div>
\`\`\`

**CSS.** Le conteneur sert de repère. Les zones partagent la classe \`zone\`, seuls la place, la couleur et l'ordre changent.

\`\`\`
#cadre { position: relative; width: 300px; height: 200px; }
.zone {
  position: absolute; width: 120px; height: 80px;
  border: 3px solid black; border-radius: 12px;
  text-align: center; line-height: 80px;
}
#z1 { left: 0;     top: 0;     background-color: orange;    z-index: 3; }
#z2 { left: 80px;  top: 50px;  background-color: lightblue; z-index: 2; }
#z3 { left: 160px; top: 100px; background-color: pink;      z-index: 1; }
\`\`\`

**Superposition :** la zone de plus grand \`z-index\` passe devant. Sans \`z-index\`, la dernière écrite dans le HTML serait devant : l'ordre serait inversé.`,
    traps: `- Oublier \`position: relative\` sur le conteneur : les zones se placent par rapport à la page.
- Mettre un \`z-index\` sur un élément non positionné : il n'a aucun effet.
- Écrire \`left: 80\` sans \`px\` : la règle est ignorée.`,
  },
  {
    id: 'w2-m-tableau',
    title: `Tableau HTML : cellules fusionnées et couleurs au survol`,
    spot: `« Écrire le code HTML pour obtenir le tableau ci-contre », « lorsque la souris survole les lignes paires… ».`,
    formulas: `- \`tr\` ligne, \`th\` cellule d'en-tête (gras et centré d'office), \`td\` cellule.
- \`colspan="2"\` : occupe 2 **colonnes**. \`rowspan="2"\` : occupe 2 **lignes**.
- \`tr:nth-child(odd):hover\` : ligne impaire survolée.`,
    steps: `1. Compte le nombre de colonnes réelles.
2. Écris les lignes une par une. Une cellule fusionnée n'est écrite **qu'une fois**, à sa première place.
3. Vérifie : la somme des cellules et des \`colspan\` donne le même total à chaque ligne.
4. Ajoute le CSS : bordures, puis survol.`,
    statement: `Réaliser ce tableau. « Jour » occupe deux lignes, « Horaires » deux colonnes. Au survol, une ligne impaire du corps devient jaune et une ligne paire devient verte.

| Jour | Horaires |  |
|---|---|---|
|  | Matin | Soir |
| Lundi | Web | RO |
| Mardi | SD | Proba |`,
    answer: `**HTML.** Trois colonnes. « Jour » a un \`rowspan\`, « Horaires » un \`colspan\` ; la deuxième ligne n'a donc que deux cellules.

\`\`\`
<table>
  <thead>
    <tr><th rowspan="2">Jour</th><th colspan="2">Horaires</th></tr>
    <tr><th>Matin</th><th>Soir</th></tr>
  </thead>
  <tbody>
    <tr><td>Lundi</td><td>Web</td><td>RO</td></tr>
    <tr><td>Mardi</td><td>SD</td><td>Proba</td></tr>
  </tbody>
</table>
\`\`\`

**CSS.** \`border-collapse\` évite les doubles traits. Le survol est limité au corps avec \`tbody\`.

\`\`\`
table { border-collapse: collapse; }
th, td { border: 1px solid black; padding: 6px 12px; }
tbody tr:nth-child(odd):hover { background-color: yellow; }
tbody tr:nth-child(even):hover { background-color: lightgreen; }
\`\`\``,
    traps: `- Réécrire la cellule déjà couverte par un \`rowspan\` : le tableau se décale.
- Confondre \`colspan\` (colonnes) et \`rowspan\` (lignes).
- Utiliser \`<b>\` pour les titres : \`th\` est déjà en gras.`,
  },
  {
    id: 'w2-m-formulaire',
    title: `Formulaire : vérifier, afficher, réinitialiser`,
    spot: `« Vérifier que tous les champs sont remplis avant d'afficher », boutons « Soumettre » et « Réinitialiser », calcul à partir de réponses. Présent à l'examen de TP.`,
    formulas: `\`\`\`
form.addEventListener("submit", (e) => { e.preventDefault(); /* ... */ });
champ.value.trim() === ""                                  // champ vide
document.querySelector('input[name="genre"]:checked')      // radio coché, ou null
caseACocher.checked                                        // true ou false
\`\`\`
- Événement \`reset\` : les champs sont vidés par le navigateur, à toi d'effacer l'affichage.`,
    steps: `1. HTML : un \`label\` par champ, le **même \`name\`** pour les boutons radio d'un groupe.
2. \`submit\` puis \`preventDefault()\`, sinon la page se recharge.
3. **Teste** les champs, affiche une erreur et sors avec \`return\`.
4. Affiche le résultat avec \`textContent\`.`,
    statement: `Formulaire d'inscription à un club : nom, âge, niveau (Débutant ou Confirmé, boutons radio).
- **Envoyer** : si un champ manque, afficher « Remplis tous les champs. ». Sinon afficher par exemple « Salma, 20 ans, Confirmé ».
- **Effacer** vide les champs et le message.`,
    answer: `**HTML**

\`\`\`
<form id="club">
  <label for="nom">Nom :</label> <input type="text" id="nom"><br>
  <label for="age">Âge :</label> <input type="number" id="age" min="1"><br>
  <input type="radio" name="niveau" id="deb" value="Débutant"> <label for="deb">Débutant</label>
  <input type="radio" name="niveau" id="conf" value="Confirmé"> <label for="conf">Confirmé</label><br>
  <button type="submit">Envoyer</button>
  <button type="reset">Effacer</button>
</form>
<p id="message"></p>
\`\`\`

**JavaScript.** On bloque l'envoi, on vérifie, puis on affiche.

\`\`\`
const club = document.getElementById("club");
const message = document.getElementById("message");

club.addEventListener("submit", (e) => {
  e.preventDefault();                       // la page ne se recharge pas
  const nom = document.getElementById("nom").value.trim();
  const age = document.getElementById("age").value;
  const niveau = document.querySelector('input[name="niveau"]:checked');

  if (nom === "" || age === "" || niveau === null) {
    message.textContent = "Remplis tous les champs.";
    return;
  }
  message.textContent = nom + ", " + age + " ans, " + niveau.value;
});

club.addEventListener("reset", () => {
  message.textContent = "";                 // les champs sont vidés par le navigateur
});
\`\`\``,
    traps: `- Oublier \`preventDefault()\` : le message apparaît puis disparaît avec le rechargement.
- Lire \`.value\` d'un radio **avant** de tester \`null\` : erreur si rien n'est coché.
- Donner un \`name\` différent à chaque radio : on peut alors tout cocher.
- Additionner deux \`value\` sans \`Number\` : \`"2" + "3"\` donne \`"23"\`.`,
  },
  {
    id: 'w2-m-texte',
    title: `Traiter un texte lettre par lettre (chiffrement, comptage)`,
    spot: `« Chiffrer toutes les lettres par décalage », « le code ASCII de la lettre a est 97 », inverser, compter les voyelles.`,
    formulas: `\`\`\`
s.charCodeAt(i)              // code du caractère i : "a" donne 97, "A" donne 65
String.fromCharCode(97)      // "a"
(x + cle) % 26               // on revient au début après la dernière lettre
\`\`\`
- Position d'une minuscule dans l'alphabet : code − 97, de 0 à 25.
- Reste toujours positif : \`((x + cle) % 26 + 26) % 26\`.`,
    steps: `1. Écris une **fonction** qui reçoit le texte et la clé, et renvoie le résultat.
2. Boucle sur les caractères, avec une chaîne résultat vide au départ.
3. Lettre concernée : code, position, décalage, modulo, retour en lettre. Sinon : recopie.
4. Déchiffrer, c'est chiffrer avec la clé **opposée**.`,
    statement: `Page avec une zone de texte, une clé, les boutons **Chiffrer** et **Déchiffrer** et une zone de résultat. Seules les **majuscules** A à Z sont décalées, le reste est recopié. Avec la clé 3, \`ZOE 7\` devient \`CRH 7\`.`,
    answer: `**HTML**

\`\`\`
<label for="source">Texte :</label><br>
<textarea id="source" rows="3" cols="40"></textarea><br>
<label for="cle">Clé :</label> <input type="number" id="cle" value="3">
<button id="chiffrer">Chiffrer</button>
<button id="dechiffrer">Déchiffrer</button><br>
<textarea id="resultat" rows="3" cols="40" readonly></textarea>
\`\`\`

**JavaScript.** La fonction \`decaler\` fait le calcul ; les deux boutons l'appellent avec la clé ou son opposé.

\`\`\`
function decaler(texte, cle) {
  let r = "";
  for (let i = 0; i < texte.length; i++) {
    const code = texte.charCodeAt(i);
    if (code >= 65 && code <= 90) {                          // A à Z
      const position = ((code - 65 + cle) % 26 + 26) % 26;   // toujours de 0 à 25
      r += String.fromCharCode(65 + position);
    } else {
      r += texte[i];                                         // recopié sans changement
    }
  }
  return r;
}

function traiter(signe) {
  const texte = document.getElementById("source").value;
  const cle = Number(document.getElementById("cle").value);
  document.getElementById("resultat").value = decaler(texte, signe * cle);
}

document.getElementById("chiffrer").addEventListener("click", () => traiter(1));
document.getElementById("dechiffrer").addEventListener("click", () => traiter(-1));
\`\`\`

**Vérification à la main :** Z est en position 25, 25 + 3 = 28, 28 modulo 26 = 2, donc C.`,
    traps: `- Oublier le modulo : après Z on obtient un symbole.
- En JavaScript, \`-1 % 26\` vaut **−1** : sans le \`+ 26\`, le déchiffrement est faux.
- Un \`textarea\` se lit et s'écrit avec \`value\`, pas \`textContent\`.
- Clé non convertie : \`5 + "3"\` donne \`"53"\`.`,
  },
  {
    id: 'w2-m-liste',
    title: `Ajouter des éléments à une liste et générer le code HTML`,
    spot: `« Écrire les éléments d'une liste un par un dans un champ texte », bouton **Ajouter**, « générer le code source dans une zone \`textarea\` ». Tombé en 2020, 2024 et 2025.`,
    formulas: `\`\`\`
const li = document.createElement("li");   // créer
li.textContent = texte;                    // remplir
liste.appendChild(li);                     // insérer
liste.children[n - 1]                      // n-ième élément
liste.outerHTML                            // code HTML, balise de la liste comprise
\`\`\``,
    steps: `1. HTML : champ, bouton, liste **vide**, \`textarea\`.
2. Au clic : lire, vérifier, créer, remplir, insérer.
3. Vider le champ et y remettre le curseur.
4. Reconstruire le code source et l'écrire dans la \`value\` du \`textarea\`.`,
    statement: `Liste de courses : un champ, un bouton **Ajouter**, une liste à puces. À chaque ajout, le champ se vide et un \`textarea\` affiche le code HTML de la liste, avec **un élément par ligne**. Un champ vide n'ajoute rien.`,
    answer: `**HTML**

\`\`\`
<input type="text" id="article">
<button id="ajouter">Ajouter</button>
<ul id="courses"></ul>
<textarea id="code" rows="8" cols="40" readonly></textarea>
\`\`\`

**JavaScript.** Le code source est reconstruit à partir de la liste après chaque ajout.

\`\`\`
const article = document.getElementById("article");
const courses = document.getElementById("courses");
const code = document.getElementById("code");

function genererCode() {
  let source = "<ul>\\n";
  for (const li of courses.children) source += "  " + li.outerHTML + "\\n";
  code.value = source + "</ul>";
}

document.getElementById("ajouter").addEventListener("click", () => {
  const texte = article.value.trim();
  if (texte === "") return;
  const li = document.createElement("li");
  li.textContent = texte;
  courses.appendChild(li);
  article.value = "";
  article.focus();
  genererCode();
});
\`\`\`

Après avoir ajouté \`Pain\` puis \`Lait\`, le \`textarea\` contient \`<ul>\`, les deux lignes \`<li>Pain</li>\` et \`<li>Lait</li>\`, puis \`</ul>\`.`,
    traps: `- Oublier \`appendChild\` : l'élément existe mais n'est pas dans la page.
- Oublier de vider le champ alors que c'est demandé.
- Liste **ordonnée** : \`ol\`, liste à puces : \`ul\`. Relis l'énoncé.
- Si on demande le code « complet », ajoute autour \`<!DOCTYPE html>\`, \`html\`, \`head\` et \`body\`.`,
  },
  {
    id: 'w2-m-diaporama',
    title: `Images qui changent toutes les n secondes`,
    spot: `« Afficher alternativement des images toutes les 3 secondes », « une image au hasard parmi 10 », boutons arrêter et reprendre, bande publicitaire, couleur de fond qui change. **Le type le plus fréquent.**`,
    formulas: `\`\`\`
i = (i + 1) % n;                          // suivante, puis retour à 0
i = (i - 1 + n) % n;                      // précédente
i = Math.floor(Math.random() * n);        // au hasard, de 0 à n - 1
minuterie = setInterval(suivante, 3000);  // 3 secondes = 3000 ms
clearInterval(minuterie);
\`\`\``,
    steps: `1. Range les données (images, textes, couleurs) dans un **tableau**.
2. Une variable \`i\` pour l'indice, une fonction \`afficher()\`.
3. Une fonction \`suivante()\` qui change \`i\` avec le modulo puis affiche.
4. \`setInterval(suivante, …)\`, et \`clearInterval\` pour arrêter.`,
    statement: `Une bande de 600 × 100 px montre une annonce : une image et un texte vert centré devant. Il y a trois annonces, on passe à la suivante toutes les 4 secondes, en boucle. Un bouton **Pause** arrête, **Reprendre** relance.`,
    answer: `**HTML**

\`\`\`
<div id="bande">
  <img id="image" src="promo1.png" alt="">
  <p id="texte">Livres à moitié prix</p>
</div>
<button id="pause">Pause</button>
<button id="reprendre">Reprendre</button>
\`\`\`

**CSS.** Le texte est placé en \`absolute\` devant l'image.

\`\`\`
#bande { position: relative; width: 600px; height: 100px; }
#image { width: 600px; height: 100px; }
#texte {
  position: absolute; left: 0; top: 0; width: 600px; margin: 0;
  line-height: 100px; text-align: center; color: green; font-size: 24pt;
}
\`\`\`

**JavaScript.** Chaque annonce est un objet du tableau. Le modulo ramène à la première après la dernière.

\`\`\`
const annonces = [
  { image: "promo1.png", texte: "Livres à moitié prix" },
  { image: "promo2.png", texte: "Cahiers : 3 pour 2" },
  { image: "promo3.png", texte: "Livraison gratuite" }
];
let i = 0;
let minuterie = null;

function suivante() {
  i = (i + 1) % annonces.length;
  document.getElementById("image").src = annonces[i].image;
  document.getElementById("texte").textContent = annonces[i].texte;
}

function demarrer() {
  if (minuterie === null) minuterie = setInterval(suivante, 4000);
}

function arreter() {
  clearInterval(minuterie);
  minuterie = null;
}

document.getElementById("pause").addEventListener("click", arreter);
document.getElementById("reprendre").addEventListener("click", demarrer);
demarrer();
\`\`\`

**Variante au hasard :** remplacer la ligne du modulo par \`i = Math.floor(Math.random() * annonces.length);\`.`,
    traps: `- Écrire \`setInterval(suivante(), 4000)\` : la fonction s'exécute une seule fois.
- \`Math.random() * 10\` sans \`Math.floor\` : l'indice n'est pas entier.
- Mettre 4 au lieu de 4000 : le délai est en **millisecondes**.
- Relancer sans vérifier \`minuterie === null\` : deux minuteries tournent ensemble.`,
  },
  {
    id: 'w2-m-hasard',
    title: `Tirage de nombres aléatoires, tous distincts`,
    spot: `« 6 nombres aléatoires entre 1 et 49, tous distincts », loto, dés, bouton « Nouveau tirage ».`,
    formulas: `\`\`\`
Math.floor(Math.random() * (max - min + 1)) + min   // entier de min à max inclus
tableau.includes(x)                                 // x est-il déjà tiré ?
\`\`\``,
    steps: `1. Une fonction \`tirer(nombre, min, max)\` qui renvoie un tableau.
2. Une boucle \`while\` : tant qu'il manque des nombres, on tire ; on garde seulement les **nouveaux**.
3. Une fonction d'affichage qui remplit les zones.
4. Le clic appelle les deux.`,
    statement: `Une tombola : le bouton **Tirer** affiche 4 numéros **distincts** entre 10 et 30, dans l'ordre croissant, dans quatre zones de même taille, grises et arrondies.`,
    answer: `**HTML**

\`\`\`
<div id="zones">
  <span class="zone"></span><span class="zone"></span><span class="zone"></span><span class="zone"></span>
</div>
<button id="tirer">Tirer</button>
\`\`\`

**CSS**

\`\`\`
#zones { display: flex; }
.zone {
  width: 60px; height: 60px; margin: 5px; line-height: 60px;
  text-align: center; border: 2px solid black; border-radius: 10px;
  background-color: lightgray;
}
\`\`\`

**JavaScript.** La boucle continue tant que le tableau n'est pas plein, un nombre déjà tiré est ignoré.

\`\`\`
function tirage(nombre, min, max) {
  const t = [];
  while (t.length < nombre) {
    const x = Math.floor(Math.random() * (max - min + 1)) + min;
    if (!t.includes(x)) t.push(x);
  }
  return t.sort((a, b) => a - b);
}

document.getElementById("tirer").addEventListener("click", () => {
  const numeros = tirage(4, 10, 30);
  const zones = document.querySelectorAll(".zone");
  for (let i = 0; i < zones.length; i++) zones[i].textContent = numeros[i];
});
\`\`\``,
    traps: `- Une boucle \`for\` de 4 tours : si un nombre est refusé, il en manque un. Il faut \`while\`.
- Oublier le \`+ 1\` : le maximum ne sort jamais.
- \`sort()\` sans fonction trie comme du **texte** : 100 passerait avant 20.`,
  },
  {
    id: 'w2-m-animation',
    title: `Déplacer un objet avec des boutons`,
    spot: `« Une voiture qui se déplace de 10 pixels par seconde vers la droite si on clique sur Avancer… », balle, texte défilant.`,
    formulas: `\`\`\`
objet.style.left = x + "px";      // l'objet est en position: absolute
\`\`\`
- Vitesse = pas ÷ délai. 10 px par seconde : 10 px toutes les 1000 ms, ou 1 px toutes les **100 ms** (plus fluide).`,
    steps: `1. CSS : zone en \`relative\`, objet en \`absolute\`.
2. Variables : position \`x\`, sens (\`1\`, \`-1\`), minuterie.
3. Une fonction \`bouger()\` : change \`x\`, contrôle les bords, met à jour \`style\`.
4. Chaque bouton fixe le **sens**, une seule minuterie tourne.`,
    statement: `Un ascenseur (un carré bleu de 40 px) est en bas d'une cage de 60 × 300 px. **Monter** le fait monter de 20 px par seconde, **Descendre** le fait descendre à la même vitesse. Il s'arrête aux deux bouts.`,
    answer: `**HTML**

\`\`\`
<div id="cage"><div id="cabine"></div></div>
<button id="monter">Monter</button>
<button id="descendre">Descendre</button>
\`\`\`

**CSS.** La cabine est placée à partir du bas de la cage.

\`\`\`
#cage { position: relative; width: 60px; height: 300px; border: 1px solid black; }
#cabine { position: absolute; left: 10px; bottom: 0; width: 40px; height: 40px; background-color: blue; }
\`\`\`

**JavaScript.** 20 px par seconde, soit 1 px toutes les 50 ms. La hauteur maximale est 300 − 40 = 260.

\`\`\`
const cabine = document.getElementById("cabine");
let hauteur = 0;
let minuterie = null;

function lancer(sens) {
  clearInterval(minuterie);              // une seule minuterie à la fois
  minuterie = setInterval(() => {
    const h = hauteur + sens;
    if (h < 0 || h > 260) {              // arrivée à un bout
      clearInterval(minuterie);
      return;
    }
    hauteur = h;
    cabine.style.bottom = hauteur + "px";
  }, 50);
}

document.getElementById("monter").addEventListener("click", () => lancer(1));
document.getElementById("descendre").addEventListener("click", () => lancer(-1));
\`\`\`

**Vers la droite ou la gauche :** même code avec \`style.left\`, pour une voiture par exemple.`,
    traps: `- Oublier \`position: absolute\` : \`left\` et \`bottom\` n'ont aucun effet.
- Oublier \`"px"\` : la valeur est ignorée.
- Ne pas appeler \`clearInterval\` avant de repartir : l'objet accélère à chaque clic.
- Oublier la taille de l'objet dans la limite (260, pas 300).`,
  },
  {
    id: 'w2-m-date',
    title: `Date en français, horloge et compte à rebours`,
    spot: `« Afficher la date sous la forme Jeudi 14 Janvier », « l'heure courante », « le nombre de jours, d'heures et de minutes qui restent », message qui clignote. Tombé presque chaque année.`,
    formulas: `\`\`\`
const d = new Date();                    // maintenant
new Date(2027, 0, 31, 23, 59)            // 31 janvier 2027 à 23 h 59 : janvier = 0
d.getDay()       // 0 = dimanche ... 6 = samedi
d.getDate()      // jour du mois       d.getMonth()    // 0 à 11
d.getFullYear()  d.getHours()  d.getMinutes()  d.getSeconds()
date2 - date1                            // différence en millisecondes
\`\`\`
- 1 minute = 60 s, 1 heure = 3600 s, 1 jour = 86 400 s.`,
    steps: `1. Deux tableaux : \`jours\` (commence par **dimanche**) et \`mois\`.
2. Compte à rebours : différence en secondes, puis jours, heures, minutes avec \`Math.floor\` et \`%\`.
3. Une fonction \`afficher()\`, appelée tout de suite puis par \`setInterval\`.
4. Clignotement : \`visibility\` change toutes les 500 ms.`,
    statement: `Une page affiche la date du jour en toutes lettres (\`vendredi 1 janvier 2027\`) et le temps qui reste avant la rentrée du 1 septembre 2027 à 8 h, sous la forme \`12 jours, 3 h et 5 mn\`, mis à jour chaque seconde. Le titre **Rentrée dans** est rouge et clignote : visible une demi-seconde, invisible une demi-seconde.`,
    answer: `**HTML**

\`\`\`
<p id="date"></p>
<h3 id="titre">Rentrée dans</h3>
<div id="reste"></div>
\`\`\`

**CSS**

\`\`\`
#titre { color: red; }
#reste {
  width: 400px; padding: 5px; text-align: center;
  border: 3mm solid red; border-radius: 10px;
  background-color: lightgreen; font-size: 28pt; font-style: italic;
}
\`\`\`

**JavaScript.** Deux fonctions de calcul, puis l'affichage.

\`\`\`
const jours = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const mois = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet",
              "août", "septembre", "octobre", "novembre", "décembre"];
const rentree = new Date(2027, 8, 1, 8, 0);        // septembre = 8

function enLettres(d) {
  return jours[d.getDay()] + " " + d.getDate() + " " + mois[d.getMonth()] + " " + d.getFullYear();
}

function restant(maintenant) {
  const s = Math.floor((rentree - maintenant) / 1000);     // en secondes
  if (s <= 0) return "C'est la rentrée";
  const j = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  return j + " jours, " + h + " h et " + m + " mn";
}

function afficher() {
  const d = new Date();
  document.getElementById("date").textContent = enLettres(d);
  document.getElementById("reste").textContent = restant(d);
}

function clignoter() {
  const t = document.getElementById("titre");
  t.style.visibility = t.style.visibility === "hidden" ? "visible" : "hidden";
}

afficher();
setInterval(afficher, 1000);
setInterval(clignoter, 500);
\`\`\`

**Horloge seule :** \`d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0")\`, avec le même \`setInterval\`.`,
    traps: `- Les mois vont de **0 à 11** : septembre est 8.
- Le tableau des jours commence par **dimanche**.
- \`getDay()\` donne le jour de la **semaine**, \`getDate()\` le jour du **mois**.
- Oublier l'appel direct \`afficher()\` : la page reste vide pendant une seconde.`,
  },
  {
    id: 'w2-m-couleur',
    title: `Couleur ou image choisie dans une liste déroulante`,
    spot: `« Visualiser la couleur choisie à l'aide des 3 listes déroulantes sous la forme #XXYYZZ », « choisir l'image de l'arrière-plan dans une liste », « modifier la couleur en cliquant sur un lien ».`,
    formulas: `\`\`\`
select.addEventListener("change", f);
select.value                                        // valeur de l'option choisie
zone.style.backgroundColor = "#33CC00";
document.body.style.backgroundImage = "url(mer.jpg)";
n.toString(16)                                      // nombre en hexadécimal
\`\`\`
- Couleur : \`#RRVVBB\`, chaque paire de \`00\` à \`FF\`.`,
    steps: `1. HTML : la zone et les listes, chacune avec un \`id\`.
2. Si les options sont nombreuses et régulières, crée-les avec une **boucle**.
3. Une fonction qui lit les trois \`value\` et construit la chaîne.
4. Branche-la sur l'événement \`change\` des trois listes.`,
    statement: `Une zone de 5 × 3 cm, blanche à bordure noire, et trois listes (rouge, vert, bleu) qui contiennent chacune \`FF\`, \`CC\`, \`99\`, \`66\`, \`33\`, \`00\`. À chaque choix, la zone prend la couleur et le code s'affiche dessous.`,
    answer: `**HTML**

\`\`\`
<div id="zone"></div>
<select class="teinte" id="rouge"></select>
<select class="teinte" id="vert"></select>
<select class="teinte" id="bleu"></select>
<p id="code">#FFFFFF</p>
\`\`\`

**CSS**

\`\`\`
#zone { width: 5cm; height: 3cm; border: 1px solid black; background-color: white; }
\`\`\`

**JavaScript.** Les trois listes sont identiques, on les remplit avec une boucle.

\`\`\`
const valeurs = ["FF", "CC", "99", "66", "33", "00"];
const listes = document.querySelectorAll(".teinte");

function colorer() {
  let couleur = "#";
  for (const liste of listes) couleur += liste.value;      // ordre : rouge, vert, bleu
  document.getElementById("zone").style.backgroundColor = couleur;
  document.getElementById("code").textContent = couleur;
}

for (const liste of listes) {
  for (const v of valeurs) {
    const option = document.createElement("option");
    option.value = v;
    option.textContent = v;
    liste.appendChild(option);
  }
  liste.addEventListener("change", colorer);
}
\`\`\`

La première option est \`FF\` dans les trois listes : la zone est donc bien blanche au départ.`,
    traps: `- Écrire \`style.background-color\` : en JavaScript c'est \`backgroundColor\`.
- Oublier le \`#\`.
- Les listes de tous les \`XX\` possibles : une boucle de 0 à 255 avec \`n.toString(16).padStart(2, "0").toUpperCase()\`.
- Lien cliquable : ajoute \`preventDefault()\` pour ne pas quitter la page.`,
  },
  {
    id: 'w2-m-qcm',
    title: `Corriger un QCM ou calculer un score`,
    spot: `« Afficher, après un clic sur Évaluer, le score, les numéros des questions justes, fausses et sans réponse », calcul d'un niveau de risque.`,
    formulas: `\`\`\`
document.querySelector('input[name="q1"]:checked')     // réponse cochée, ou null
tableau.push(n);   tableau.join(", ")
\`\`\``,
    steps: `1. Un \`name\` par question (\`q1\`, \`q2\`…), une \`value\` par réponse.
2. Les bonnes réponses dans un **tableau**.
3. Une boucle sur les questions, avec **trois cas** : rien, juste, faux.
4. Affiche le score et les trois listes.`,
    statement: `QCM de 3 questions à 3 choix. Réponse juste : +3, fausse : −1, sans réponse : 0. Le bouton **Évaluer** affiche le score et les numéros des questions justes, fausses et sans réponse.`,
    answer: `**HTML**

\`\`\`
<p>1. Balise d'un lien ?
  <input type="radio" name="q1" value="a"> a
  <input type="radio" name="q1" value="b"> link
  <input type="radio" name="q1" value="c"> href</p>
<p>2. Propriété de la couleur du texte ?
  <input type="radio" name="q2" value="a"> font
  <input type="radio" name="q2" value="b"> text
  <input type="radio" name="q2" value="c"> color</p>
<p>3. Valeur de typeof "5" ?
  <input type="radio" name="q3" value="a"> number
  <input type="radio" name="q3" value="b"> string
  <input type="radio" name="q3" value="c"> char</p>
<button id="evaluer">Évaluer</button>
<p id="score"></p>
<p id="detail"></p>
\`\`\`

**JavaScript.** Le tableau \`bonnes\` contient les réponses dans l'ordre. Le \`name\` se construit avec le numéro.

\`\`\`
const bonnes = ["a", "c", "b"];

document.getElementById("evaluer").addEventListener("click", () => {
  let score = 0;
  const justes = [], fausses = [], vides = [];

  for (let i = 0; i < bonnes.length; i++) {
    const choix = document.querySelector('input[name="q' + (i + 1) + '"]:checked');
    if (choix === null) {
      vides.push(i + 1);
    } else if (choix.value === bonnes[i]) {
      justes.push(i + 1);
      score += 3;
    } else {
      fausses.push(i + 1);
      score -= 1;
    }
  }

  document.getElementById("score").textContent = "Score : " + score + " / " + 3 * bonnes.length;
  document.getElementById("detail").textContent =
    "Justes : " + justes.join(", ") + " | Fausses : " + fausses.join(", ") + " | Sans réponse : " + vides.join(", ");
});
\`\`\``,
    traps: `- Tester \`choix.value\` avant \`choix === null\` : erreur sur une question sans réponse.
- Déclarer \`score\` **hors** de la fonction : il s'accumule d'un clic à l'autre.
- Donner le même \`name\` aux boutons de **toutes** les questions : une seule réponse possible pour tout le QCM.`,
  },
  {
    id: 'w2-m-sommaire',
    title: `Parcourir la page : compter, numéroter, faire un sommaire`,
    spot: `« Réaliser la table des matières : tous les titres sont regroupés au début et numérotés », « afficher le nombre de liens et d'images d'un document ».`,
    formulas: `\`\`\`
document.querySelectorAll("h2")                 // tous les h2, dans l'ordre de la page
document.querySelectorAll("a").length           // nombre de liens
parent.insertBefore(nouveau, parent.firstChild) // insérer au début
\`\`\``,
    steps: `1. Sélectionne tous les éléments avec \`querySelectorAll\`.
2. Boucle avec un indice \`i\` : le numéro est \`i + 1\`.
3. Pour chaque titre : donne-lui un \`id\`, crée un lien vers \`#id\`.
4. Insère le tout au début de la page.`,
    statement: `Une page contient plusieurs \`h2\`. Au chargement, chaque titre est numéroté (\`1. Introduction\`) et un sommaire cliquable apparaît en haut de la page. Afficher aussi le nombre d'images.`,
    answer: `**HTML.** Un exemple de document. Le \`nav\` vide reçoit le sommaire.

\`\`\`
<nav id="sommaire"></nav>
<h2>Introduction</h2> <p>Texte...</p>
<h2>Méthode</h2> <p>Texte...</p> <img src="schema.png" alt="Schéma">
<h2>Conclusion</h2> <p>Texte...</p>
<p id="images"></p>
\`\`\`

**JavaScript.** Le script est à la fin du \`body\` : les titres existent déjà quand il s'exécute.

\`\`\`
const titres = document.querySelectorAll("h2");
const liste = document.createElement("ul");

for (let i = 0; i < titres.length; i++) {
  titres[i].textContent = (i + 1) + ". " + titres[i].textContent;
  titres[i].id = "titre" + (i + 1);

  const lien = document.createElement("a");
  lien.href = "#titre" + (i + 1);
  lien.textContent = titres[i].textContent;

  const li = document.createElement("li");
  li.appendChild(lien);
  liste.appendChild(li);
}

document.getElementById("sommaire").appendChild(liste);
document.getElementById("images").textContent =
  "Images : " + document.querySelectorAll("img").length;
\`\`\`

La liste est un \`ul\` : les numéros sont déjà dans le texte. Avec un \`ol\`, ils apparaîtraient deux fois.`,
    traps: `- Placer le script dans \`head\` sans \`defer\` : la liste des titres est vide.
- Écrire \`i + 1 + ". "\` : ici le calcul est juste, mais \`". " + i + 1\` donnerait \`. 01\`. Garde les parenthèses.
- Oublier le \`#\` dans \`href\`.`,
  },
  {
    id: 'w2-m-sortie',
    title: `Donner l'affichage d'un code ou écrire une fonction`,
    spot: `« Qu'affiche ce code ? », « écrire une fonction qui prend… et retourne… » (matrice, tableau, date).`,
    formulas: `- \`var\` : portée de la **fonction** ; \`let\` et \`const\` : portée du **bloc**.
- \`+\` avec une chaîne **concatène** ; \`-\`, \`*\`, \`/\` convertissent en nombre.
- \`map\` transforme, \`filter\` garde, \`reduce\` résume. \`sort()\` trie comme du texte.
- \`setTimeout(f, 0)\` s'exécute **après** le code en cours.`,
    steps: `1. Fais un tableau des variables et avance **ligne par ligne**.
2. À chaque \`+\`, regarde les **types** des deux côtés.
3. Garde les \`setTimeout\` pour la fin.
4. Fonction à écrire : le \`return\` d'abord dans ta tête (nombre, tableau, chaîne ?), puis la boucle.`,
    statement: `**1.** Donner l'affichage :

\`\`\`
console.log("4" + 2, "4" - 2);
const t = [5, 12, 8, 20];
console.log(t.filter((x) => x > 6).map((x) => x / 2));
console.log([10, 9, 100].sort());
setTimeout(() => console.log("fin"), 0);
function creer() { let n = 10; return () => { n--; return n; }; }
const f = creer();
f();
console.log(f());
\`\`\`

**2.** Écrire une fonction \`damier(n)\` qui renvoie une matrice n × n avec 1 si la somme ligne + colonne est paire, 0 sinon.`,
    answer: `**1.** Affichage, dans l'ordre :

| Ligne | Affichage | Raison |
|---|---|---|
| 1 | \`42 2\` | \`+\` concatène, \`-\` convertit en nombre |
| 2 | \`[6, 4, 10]\` | on garde 12, 8, 20, puis on divise par 2 |
| 3 | \`[10, 100, 9]\` | tri par ordre alphabétique |
| 4 | \`8\` | fermeture : \`n\` est conservé, 9 puis 8 |
| 5 | \`fin\` | \`setTimeout\` passe après tout le reste |

**2.** Une matrice est un tableau de lignes. On crée chaque ligne, puis on l'ajoute.

\`\`\`
function damier(n) {
  const m = [];
  for (let i = 0; i < n; i++) {
    const ligne = [];
    for (let j = 0; j < n; j++) ligne.push((i + j) % 2 === 0 ? 1 : 0);
    m.push(ligne);
  }
  return m;
}
\`\`\`

\`damier(3)\` renvoie \`[[1, 0, 1], [0, 1, 0], [1, 0, 1]]\`.`,
    traps: `- Placer « fin » avant \`8\` : même avec 0 ms, \`setTimeout\` attend.
- Créer \`ligne\` **hors** de la première boucle : toutes les lignes seraient le même tableau.
- Confondre **renvoyer** (\`return\`) et **afficher** (\`console.log\`).`,
  },
]
