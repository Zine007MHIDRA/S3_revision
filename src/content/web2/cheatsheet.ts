export const cheatsheet = `### HTML5
- Squelette : \`<!DOCTYPE html>\`, \`<html lang>\`, \`<head>\` (\`meta charset\`, \`title\`), \`<body>\`. Sémantique : \`header nav main section article aside footer\`.
- Lien \`<a href target="_blank">\` ; image \`<img src alt>\` (**alt** = accessibilité) ; listes \`ul\` \`ol\` \`li\`.
- Tableau : \`table > thead/tbody > tr > th/td\` ; \`colspan\` (colonnes), \`rowspan\` (lignes).
- Formulaire : \`<form action method>\`. \`input type\` = text, password, email, number, checkbox, radio, submit, reset ; \`textarea\`, \`select > option\`. \`<label for="id">\` lié à l'\`id\`. **Radio d'un groupe : même \`name\`.** \`required\`, \`placeholder\`.
- **GET** : données dans l'URL. **POST** : dans le corps (mots de passe).

### CSS3
- Règle \`sélecteur { propriété: valeur; }\`. Fichier externe : un changement vaut pour tout le site.
- Sélecteurs : \`p\`, \`.classe\`, \`#id\`, \`div p\` (descendants), \`div > p\` (**enfants directs**), \`h1, h2\` (groupe), \`a:hover\`, \`tr:nth-child(even)\`.
- **Spécificité** : \`style\` en ligne > \`#id\` > \`.classe\` > balise ; à égalité, la dernière règle.
- **Boîte** : contenu, \`padding\`, \`border\`, \`margin\`. \`content-box\` : 200 + 2×10 + 2×5 = 230 de large visible. \`border-box\` : \`width\` inclut padding et bordure. \`margin: 0 auto\` centre un bloc de largeur fixe.
- **Flex** : \`display: flex\` sur le **conteneur** ; \`justify-content\` = axe principal, \`align-items\` = axe transversal ; \`flex-direction\`.
- **Position** : \`absolute\` par rapport à l'ancêtre **positionné** le plus proche (\`relative\`) ; \`fixed\` : fenêtre. \`border-collapse: collapse\`.

### JavaScript : types et opérateurs
- \`var\` : portée **fonction**, hissée (\`undefined\`) ; \`let\` / \`const\` : portée **bloc**, accès avant déclaration = **ReferenceError**, redéclaration interdite. \`const\` : pas de réaffectation, mais objet **modifiable**.
- \`typeof null\` = \`"object"\` ; \`typeof NaN\` = \`"number"\` ; \`typeof function(){}\` = \`"function"\`.
- \`==\` convertit, **\`===\`** compare type et valeur ; \`NaN\` jamais égal à lui-même ; \`0.1 + 0.2 === 0.3\` est faux.
- \`"5" + 3\` = \`"53"\` ; \`"5" - 3\` = 2 ; \`1 + 2 + "3"\` = \`"33"\` ; \`"1" + 2 + 3\` = \`"123"\`. \`prompt\` renvoie une **chaîne**.
- Falsy : \`false 0 "" null undefined NaN\` (**\`"0"\` et \`[]\` sont truthy**). \`parseInt("42px")\` = 42 ; \`Number("42px")\` = NaN.
- Bissextile : \`(a%4===0 && a%100!==0) || a%400===0\`.

### Fonctions et asynchrone
- Défaut : \`function f(a, b = 2)\` (s'applique si \`undefined\`, pas \`null\`). Fléchée \`x => x * 2\`. Pas de \`return\` : \`undefined\`.
- **Fermeture** : la fonction interne garde les variables de l'extérieur (compteur). Chaque appel de la fabrique crée son propre état.
- \`setTimeout(f, ms)\` une fois ; \`setInterval(f, ms)\` en boucle ; \`clearInterval(id)\`. \`setTimeout(.., 0)\` s'exécute **après** le code courant (A, C, B).

### Tableaux et style fonctionnel
- \`push\` renvoie la **nouvelle longueur**, \`pop\` l'élément ; \`slice(i,j)\` copie sans modifier ; \`splice(i,n)\` **modifie** et renvoie les retirés ; \`indexOf\` (-1 si absent).
- \`sort()\` : **lexicographique** (\`[10,9,1]\` donne \`[1,10,9]\`) ; numérique : \`sort((a,b) => a-b)\`.
- \`map\` (nouveau tableau), \`filter\`, \`reduce((acc,x) => .., init)\`, \`forEach\` (renvoie \`undefined\`). Fonction **pure** : même entrée, même sortie, sans effet de bord.

### Objets et classes
- \`class A { constructor(x) { this.x = x } m() { .. } }\` ; **\`new\` obligatoire** (sinon TypeError). Membres ajoutables : \`o.p = ..\`.
- \`"Bonjour".indexOf("jour")\` = 3 ; \`Math.round(2.5)\` = 3, \`Math.round(-2.5)\` = -2. \`Date\` : \`getMonth()\` de **0 à 11**, \`getDay()\` 0 = dimanche, \`getDate()\` jour du mois.

### DOM et événements
- \`getElementById\` (null si absent), \`querySelector("#id")\`, \`querySelectorAll\`. \`textContent\` (texte brut), \`innerHTML\` (interprète le HTML). \`el.style.backgroundColor\` (camelCase). \`input.value\` = **chaîne**.
- \`cible.addEventListener("click", f)\` : passer \`f\`, **pas** \`f()\`. Propagation : capture, cible, **bubbling** (l'enfant réagit avant le parent). \`stopPropagation()\` arrête la remontée ; \`preventDefault()\` annule l'action par défaut (envoi, lien).
- \`document.write\` après chargement **remplace** la page.
`
