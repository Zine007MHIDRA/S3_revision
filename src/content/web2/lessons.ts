import type { Lesson } from '../../types'

export const lessons: Lesson[] = [
  {
    id: 'w2-html',
    title: 'HTML5 : structure, tableaux, formulaires',
    body: `\`\`\`
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><title>Page</title></head>
<body>
  <header>...</header><nav>...</nav>
  <main><section><article>...</article></section></main>
  <footer>...</footer>
</body>
</html>
\`\`\`

- **Sémantique** : \`header\`, \`nav\`, \`main\`, \`section\`, \`article\`, \`aside\`, \`footer\` décrivent le **rôle** du contenu (accessibilité, SEO), contrairement à \`div\` neutre.
- **Texte** : \`h1\`…\`h6\`, \`p\`, \`strong\`/\`em\`, \`br\`. **Listes** : \`ul\` (puces), \`ol\` (numérotée), \`li\`. **Lien** : \`<a href="url" target="_blank">\`. **Image** : \`<img src="..." alt="texte alternatif">\` (\`alt\` obligatoire pour l'accessibilité).
- **Tableau** : \`table\` > \`thead\`/\`tbody\` > \`tr\` > \`th\` (en-tête) / \`td\` (cellule). Fusion : \`colspan\` (colonnes), \`rowspan\` (lignes).
- **Formulaire** : \`<form action="url" method="get|post">\`. Champs : \`input\` (\`type\` = \`text\`, \`password\`, \`email\`, \`number\`, \`checkbox\`, \`radio\`, \`submit\`, \`reset\`), \`textarea\`, \`select\` + \`option\`. \`<label for="id">\` est lié au champ d'\`id\` correspondant. Des boutons **radio** d'un même groupe partagent le **même \`name\`** (un seul choix possible). Attributs : \`required\`, \`placeholder\`, \`value\`, \`name\` (nom envoyé au serveur).
- **GET** : données dans l'URL (visibles, limitées), pour des recherches. **POST** : données dans le corps de la requête, pour des mots de passe ou de gros envois.`,
  },
  {
    id: 'w2-css',
    title: 'CSS3 : sélecteurs, boîte, flex, position',
    body: `Une règle : \`sélecteur { propriété: valeur; }\`. Intégration : fichier externe (\`<link rel="stylesheet" href="style.css">\`, recommandé : un changement s'applique à tout le site), balise \`<style>\`, ou attribut \`style\` (le plus prioritaire).

| Sélecteur | Cible |
|---|---|
| \`p\` | tous les \`p\` |
| \`.carte\` | éléments de classe \`carte\` |
| \`#menu\` | l'élément d'\`id\` \`menu\` (unique) |
| \`div p\` | \`p\` **descendants** de \`div\` (à n'importe quel niveau) |
| \`div > p\` | \`p\` **enfants directs** de \`div\` |
| \`h1, h2\` | groupe : h1 **et** h2 |
| \`a:hover\` | pseudo-classe : au survol |
| \`tr:nth-child(even)\` | lignes paires (alterner les couleurs) |

**Spécificité** (du plus fort au plus faible) : \`style\` en ligne, \`#id\`, \`.classe\`/pseudo-classe, balise. À spécificité égale, la **dernière** règle l'emporte.

**Modèle de boîte** : de l'intérieur vers l'extérieur : contenu, \`padding\`, \`border\`, \`margin\`. Avec \`box-sizing: border-box\`, \`width\` inclut padding et bordure. \`margin: 0 auto\` centre un bloc de largeur fixe.

**Flexbox** : sur le conteneur \`display: flex;\`. \`flex-direction: row|column\` (axe principal), \`justify-content\` (alignement sur l'axe principal : \`center\`, \`space-between\`…), \`align-items\` (axe transversal). Pour afficher trois \`div\` côte à côte : conteneur en \`display: flex\`.

**Position** : \`static\` (défaut), \`relative\` (décalé par rapport à sa place normale, et sert de repère), \`absolute\` (par rapport au plus proche ancêtre **positionné**), \`fixed\` (par rapport à la fenêtre). Un carré rouge à 20px du haut et 30px de la gauche d'un conteneur : conteneur \`position: relative\`, carré \`position: absolute; top: 20px; left: 30px;\`.

**Tableaux** : \`border-collapse: collapse;\` fusionne les bordures. **Unités** : \`px\` (fixe), \`%\` (relatif au parent), \`em\` (taille de police du parent), \`rem\` (police racine).`,
  },
  {
    id: 'w2-js-bases',
    title: 'JavaScript : variables, types, opérateurs',
    body: `| | \`var\` | \`let\` | \`const\` |
|---|---|---|---|
| Portée | **fonction** | **bloc** \`{ }\` | **bloc** |
| Redéclaration | permise | **interdite** (même portée) | interdite |
| Réaffectation | oui | oui | **non** |
| Avant la ligne | existe (\`undefined\`, « hoisting ») | zone morte : **ReferenceError** | idem |

\`const\` interdit de **réaffecter** la variable, mais pas de **modifier** un objet ou tableau qu'elle référence (\`const o = {x:1}; o.x = 2;\` est permis).

**Types primitifs** : \`number\` (entiers et réels, plus \`NaN\` et \`Infinity\`), \`string\`, \`boolean\`, \`undefined\`, \`null\`. \`typeof\` : \`typeof 5\` = \`"number"\`, \`typeof "a"\` = \`"string"\`, \`typeof undefined\` = \`"undefined"\`, \`typeof null\` = \`"object"\` (bug historique), \`typeof NaN\` = \`"number"\`, \`typeof function(){}\` = \`"function"\`.

**Comparaison** : \`==\` convertit les types (\`"5" == 5\` est vrai, \`null == undefined\` vrai) ; **\`===\`** compare valeur **et** type (\`"5" === 5\` faux). Préférer \`===\`. \`NaN\` n'est jamais égal à lui-même ; tester avec \`isNaN\`. \`0.1 + 0.2 === 0.3\` est **faux** (flottants).

**Concaténation** : \`+\` avec une chaîne **concatène** : \`"5" + 3\` donne \`"53"\` ; \`1 + 2 + "3"\` donne \`"33"\` ; \`"1" + 2 + 3\` donne \`"123"\`. Les autres opérateurs convertissent en nombre : \`"5" - 3\` donne 2.

**Conversions** : \`Number("42")\` = 42, \`Number("42px")\` = NaN, \`parseInt("42px")\` = 42, \`parseFloat("3.14abc")\` = 3.14.

**Faux (falsy)** : \`false\`, \`0\`, \`""\`, \`null\`, \`undefined\`, \`NaN\`. Tout le reste est vrai (y compris \`"0"\`, \`[]\`, \`{}\`).

**Interactions** : \`alert(msg)\`, \`prompt(msg)\` (renvoie une **chaîne**, ou \`null\` si annulé), \`confirm(msg)\` (booléen), \`document.write(html)\`, \`console.log\`.

**Structures** : \`if / else if / else\`, \`switch\` (avec \`break\`), \`for\`, \`while\`, \`do...while\`, \`break\`, \`continue\`. Année bissextile : multiple de 4 sauf multiple de 100, sauf multiple de 400.`,
  },
  {
    id: 'w2-fonctions',
    title: 'Fonctions, portée, fermetures, temporisation',
    body: `\`\`\`
function addition(a, b = 0) { return a + b; }        /* paramètre par défaut */
const carre = function (n) { return n * n; };        /* fonction anonyme */
const triple = (n) => n * 3;                         /* fonction fléchée */
\`\`\`

- Une fonction **sans \`return\`** renvoie \`undefined\`. Un paramètre manquant vaut \`undefined\` ; la **valeur par défaut** s'applique pour \`undefined\` (pas pour \`null\`) : \`addition(1)\` donne 1 ; \`addition(1, null)\` donne 1 aussi (\`1 + null\`).
- Les fonctions sont des **valeurs** : on peut les passer en argument (**callbacks**), les retourner, les stocker.
- **Fermeture (closure)** : une fonction interne **garde l'accès** aux variables de la fonction qui l'a créée, même après sa fin.
\`\`\`
function compteur() { let n = 0; return function () { n++; return n; }; }
const c = compteur(); c(); c();
c();            /* 3 : chaque compteur a son propre n */
\`\`\`
- **Asynchrone** : \`setTimeout(f, ms)\` exécute \`f\` **une fois** après \`ms\` ; \`setInterval(f, ms)\` la répète ; \`clearInterval(id)\` / \`clearTimeout(id)\` arrêtent. Même avec \`0 ms\`, \`setTimeout\` s'exécute **après** le code en cours : \`console.log("A"); setTimeout(() => console.log("B"), 0); console.log("C");\` affiche A, C, B.
- **Récursivité** : \`function fac(n) { return n <= 1 ? 1 : n * fac(n - 1); }\`.`,
  },
  {
    id: 'w2-tableaux',
    title: 'Tableaux et programmation fonctionnelle',
    body: `Méthodes de tableau (indices à partir de 0, \`length\`) :

| Méthode | Effet |
|---|---|
| \`push(x)\` / \`pop()\` | ajoute à la fin (renvoie la **nouvelle longueur**) / retire la fin (renvoie l'élément) |
| \`shift()\` / \`unshift(x)\` | retire / ajoute au **début** |
| \`slice(i, j)\` | **copie** de \`i\` à \`j-1\`, **ne modifie pas** |
| \`splice(i, n)\` | **supprime** \`n\` éléments à partir de \`i\` (modifie le tableau, renvoie les éléments retirés) |
| \`indexOf(x)\` | indice, ou \`-1\` |
| \`sort()\` | tri **lexicographique par défaut** : \`[10, 9, 1].sort()\` donne \`[1, 10, 9]\` ; numérique : \`sort((a, b) => a - b)\` |

**Programmation fonctionnelle** : on privilégie les **fonctions pures** (même entrée donne toujours la même sortie, **sans effet de bord**) et l'**immutabilité** (on crée de nouvelles valeurs au lieu de modifier).

- \`map(f)\` : **nouveau** tableau de \`f(x)\` pour chaque élément (même longueur).
- \`filter(p)\` : **nouveau** tableau des éléments pour lesquels \`p(x)\` est vrai.
- \`reduce((acc, x) => ..., init)\` : **réduit** le tableau à une seule valeur.
- \`forEach(f)\` : parcourt sans rien renvoyer.

Exemple : \`[1,2,3,4].filter(x => x % 2 === 0).map(x => x * x).reduce((a, b) => a + b, 0)\` donne 20.`,
  },
  {
    id: 'w2-objets',
    title: 'Objets, classes et objets prédéfinis',
    body: `**Objet littéral** et ajout dynamique de membres :
\`\`\`
let voiture = { marque: "Dacia", afficher: function () { return this.marque; } };
voiture.couleur = "rouge";                       /* propriété ajoutée */
voiture.demarrer = function () { ... };          /* méthode ajoutée */
\`\`\`

**Classe** (ES6) :
\`\`\`
class Etudiant {
  constructor(nom, note) { this.nom = nom; this.note = note; }
  estAdmis() { return this.note >= 10; }
}
const e = new Etudiant("Sara", 16);   /* new obligatoire */
\`\`\`
\`constructor\` initialise l'objet ; \`this\` désigne l'**objet courant** ; les méthodes se définissent sans le mot \`function\`. Appeler \`Etudiant("Sara", 16)\` **sans \`new\`** provoque une erreur (TypeError).

**Objets prédéfinis**
- **String** : \`length\`, \`toUpperCase()\`, \`charAt(i)\`, \`indexOf(s)\`, \`substring(i, j)\`, \`split(sep)\`. \`"Bonjour".indexOf("jour")\` donne 3.
- **Math** : \`Math.floor\`, \`ceil\`, \`round\` (**\`Math.round(2.5)\` = 3**, \`Math.round(-2.5)\` = -2), \`max\`, \`min\`, \`pow\`, \`sqrt\`, \`random()\` (dans $[0,1[$), \`Math.PI\`.
- **Date** : \`new Date()\` (maintenant) ; \`getFullYear()\`, \`getMonth()\` (**de 0 à 11**), \`getDate()\` (jour du mois), \`getDay()\` (0 = dimanche … 6 = samedi), \`getHours()\`… ; \`new Date(2026, 11, 25)\` est le **25 décembre 2026** (mois 11).
- **window** (fenêtre), **document** (page), **location** (URL), **history**, **navigator**.`,
  },
  {
    id: 'w2-dom',
    title: 'DOM et événements',
    body: `**Sélection** : \`document.getElementById("id")\` (renvoie \`null\` si absent : accéder à une propriété de \`null\` provoque une erreur), \`document.querySelector("#id" ou ".classe" ou "p")\` (premier élément), \`querySelectorAll\` (tous).

**Modification** : \`el.textContent = "texte"\` (texte brut, **sûr**), \`el.innerHTML = "<b>x</b>"\` (interprète le HTML), \`el.style.backgroundColor = "red"\` (propriétés CSS en **camelCase** : \`background-color\` devient \`backgroundColor\`), \`el.classList.add("actif")\`, \`el.setAttribute("src", "a.png")\`. Pour un champ de formulaire : \`input.value\` (toujours une **chaîne**).

**Événements** : \`cible.addEventListener("click", fonction)\`. Types : \`click\`, \`dblclick\`, \`input\`, \`change\`, \`submit\`, \`keydown\`, \`mouseover\`, \`load\`. Le **callback** reçoit l'objet \`event\` (\`event.target\` = élément visé).

\`\`\`
let count = 0;
const btn = document.querySelector("#plus");
btn.addEventListener("click", () => { count++; afficheur.textContent = count; });
\`\`\`

**Propagation** (lorsqu'on clique sur un enfant) : 1. **capture** (des ancêtres vers la cible), 2. **cible**, 3. **bubbling** (remontée vers les ancêtres). Par défaut les écouteurs sont déclenchés pendant le **bubbling** : le gestionnaire de l'enfant s'exécute **avant** celui du parent. \`event.stopPropagation()\` arrête la propagation.

**Comportement par défaut** : \`event.preventDefault()\` l'annule (par exemple empêcher l'envoi d'un formulaire non valide, ou le suivi d'un lien).

**Minuterie** : \`const id = setInterval(changerImage, 2000); ... clearInterval(id);\` pour alterner deux images toutes les 2 secondes, avec des boutons qui arrêtent ou reprennent.

\`document.write()\` écrit dans la page pendant le chargement ; appelé **après** le chargement il **remplace** tout le document.`,
  },
]
