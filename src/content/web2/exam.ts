import type { Paper } from '../../types'
import { exercise } from '../../engine/paper'
import s2Zones from './img/ex/s2-zones.svg'

/*
 * Original papers with the structure of the real one: course questions, an interface with
 * its processing, an animation or a layout, a longer DOM exercise.
 * The ``` blocks of the solutions are the page body, the CSS and the script, in that
 * order; scripts/verify_exams.py loads them in headless Chrome and drives the page.
 */

const sujet1: Paper = {
  id: 'w2-s1',
  title: 'Sujet 1',
  summary: 'Questions de cours, traitement de texte, balle animée, minuterie.',
  minutes: 90,
  exercises: [
    exercise('Questions de cours', undefined, [
      {
        id: 'w2-ex1-1',
        type: 'open',
        prompt: `1. Quelle est la différence entre **Internet** et le **Web** ?
2. Qu'est-ce qu'un **protocole** ? Donne le rôle de HTTP et ce que HTTPS ajoute.`,
        solution: `1. **Internet** est le réseau mondial qui relie les ordinateurs. Le **Web** est un service qui l'utilise : des pages reliées par des liens. Le courriel est un autre service d'Internet.
2. Un **protocole** est un ensemble de règles que deux machines suivent pour communiquer. **HTTP** règle l'échange entre le navigateur (requête) et le serveur (réponse). **HTTPS** ajoute le **chiffrement** des échanges et la vérification de l'identité du serveur.`,
        criteria: [
          { text: 'Internet = réseau, Web = service', points: 0.5 },
          { text: 'Définition d\'un protocole', points: 0.5 },
          { text: 'HTTP : requête et réponse', points: 0.5 },
          { text: 'HTTPS : chiffrement', points: 0.5 },
        ],
        explain: 'Une requête contient une méthode (GET, POST) et une adresse. Une réponse contient un code (200 = trouvé, 404 = introuvable, 500 = erreur du serveur) et le contenu. Internet naît d\'ARPANET en 1969, le Web est proposé par Tim Berners-Lee en 1989.',
      },
      {
        id: 'w2-ex1-2',
        type: 'open',
        prompt: `3. Pourquoi place-t-on souvent \`<script>\` à la fin de \`<body>\` ?
4. Quelle différence entre \`textContent\` et \`innerHTML\` ? Lequel choisir pour afficher un texte saisi par l'utilisateur, et pourquoi ?`,
        solution: `3. Le navigateur lit la page de haut en bas. Un script placé en haut s'exécute avant que les éléments existent : \`getElementById\` renvoie \`null\`. À la fin, tout est déjà construit. L'attribut \`defer\` donne le même résultat.
4. \`textContent\` écrit du texte brut. \`innerHTML\` interprète les balises. Pour une saisie, on choisit \`textContent\` : sinon l'utilisateur pourrait injecter du code dans la page (faille XSS).`,
        criteria: [
          { text: 'Les éléments doivent exister avant d\'être sélectionnés', points: 1 },
          { text: 'Texte brut contre HTML interprété', points: 0.5 },
          { text: '`textContent`, avec la raison de sécurité', points: 0.5 },
        ],
        explain: 'Une autre solution est d\'attendre l\'événement `DOMContentLoaded`.',
      },
    ]),
    exercise('Interface et traitement', undefined, [
      {
        id: 'w2-ex1-3',
        type: 'open',
        prompt: `Écris une page qui contient un champ de texte, un bouton **Inverser**, un bouton **Compter** et une zone de résultat.

- **Inverser** affiche le texte à l'envers : \`bonjour\` donne \`ruojnob\`.
- **Compter** affiche \`Voyelles : n\`, sans tenir compte des majuscules (voyelles : a, e, i, o, u, y).
- Si le champ est vide ou ne contient que des espaces, les deux boutons affichent \`Saisis un texte.\``,
        solution: `Interface :

\`\`\`
<label for="texte">Texte :</label>
<input type="text" id="texte">
<button id="inverser">Inverser</button>
<button id="compter">Compter</button>
<p id="resultat"></p>
\`\`\`

Style (facultatif) :

\`\`\`
#resultat { font-weight: bold; }
\`\`\`

Traitement :

\`\`\`
const champ = document.getElementById("texte");
const resultat = document.getElementById("resultat");

function inverser(s) {
  let r = "";
  for (const c of s) r = c + r;
  return r;
}

function voyelles(s) {
  let n = 0;
  for (const c of s.toLowerCase())
    if ("aeiouy".includes(c)) n++;
  return n;
}

function traiter(calcul) {
  if (champ.value.trim() === "") resultat.textContent = "Saisis un texte.";
  else resultat.textContent = calcul(champ.value);
}

document.getElementById("inverser").addEventListener("click", () => traiter(inverser));
document.getElementById("compter").addEventListener("click", () => traiter((s) => "Voyelles : " + voyelles(s)));
\`\`\``,
        criteria: [
          { text: 'Interface complète, avec des `id`', points: 1 },
          { text: 'Lecture de `value` et écouteurs de clic', points: 1 },
          { text: 'Inversion correcte', points: 1 },
          { text: 'Comptage avec `toLowerCase`', points: 1 },
          { text: 'Champ vide détecté avec `trim`', points: 1 },
        ],
        explain: 'Version courte de l\'inversion : `[...s].reverse().join("")`. Sépare le **calcul** (fonctions qui reçoivent et renvoient une valeur) de l\'**affichage** : c\'est plus facile à tester et le correcteur suit mieux.',
      },
    ]),
    exercise('Animation', undefined, [
      {
        id: 'w2-ex1-4',
        type: 'open',
        prompt: `Une zone de 400 px de large et 60 px de haut contient une balle ronde de 40 px. Elle part du bord gauche.

- **Démarrer** : la balle avance de 5 px toutes les 50 ms. Arrivée à un bord, elle repart dans l'autre sens.
- **Arrêter** : elle s'immobilise là où elle est. **Démarrer** la fait repartir.
- Cliquer plusieurs fois sur **Démarrer** ne doit pas l'accélérer.

Écris le HTML, le CSS et le JavaScript.`,
        solution: `\`\`\`
<div id="zone"><div id="balle"></div></div>
<button id="demarrer">Démarrer</button>
<button id="arreter">Arrêter</button>
\`\`\`

\`\`\`
#zone { position: relative; width: 400px; height: 60px; border: 1px solid black; }
#balle { position: absolute; left: 0; top: 10px; width: 40px; height: 40px;
         border-radius: 50%; background-color: crimson; }
\`\`\`

\`\`\`
const balle = document.getElementById("balle");
let x = 0;
let pas = 5;
let minuterie = null;

function avancer() {
  x += pas;
  if (x <= 0 || x >= 360) pas = -pas;      // 360 = 400 - 40
  balle.style.left = x + "px";
}

document.getElementById("demarrer").addEventListener("click", () => {
  if (minuterie === null) minuterie = setInterval(avancer, 50);
});
document.getElementById("arreter").addEventListener("click", () => {
  clearInterval(minuterie);
  minuterie = null;
});
\`\`\``,
        criteria: [
          { text: 'Zone en `relative`, balle en `absolute` et ronde', points: 1.25 },
          { text: 'Déplacement par `style.left` avec l\'unité `px`', points: 1 },
          { text: '`setInterval` de 50 ms et `clearInterval`', points: 1 },
          { text: 'Changement de sens à 0 et à 360', points: 1 },
          { text: 'Une seule minuterie à la fois', points: 0.75 },
        ],
        explain: `- Le bord droit est à 400 − 40 = **360** : \`left\` repère le côté gauche de la balle.
- Sans le test \`minuterie === null\`, chaque clic ajoute une minuterie : la balle accélère et **Arrêter** n'en coupe qu'une.
- Vitesse : 5 px toutes les 50 ms, soit 100 px par seconde.`,
      },
    ]),
    exercise('Minuterie', undefined, [
      {
        id: 'w2-ex1-5',
        type: 'open',
        prompt: `Écris une page de minuterie :

- Un champ numérique donne la durée en minutes (1 à 180) et un bouton **Lancer** démarre le décompte.
- Le temps restant s'affiche dans un \`h2\` au format \`mm:ss\` (par exemple \`05:09\`) et change chaque seconde.
- Pendant les **10 dernières secondes**, le texte est rouge et clignote : visible une seconde, invisible la suivante.
- À zéro, le décompte s'arrête et le \`h2\` affiche \`Terminé\`, visible.
- Une durée invalide affiche un message d'erreur et ne lance rien.`,
        solution: `\`\`\`
<label for="duree">Durée (minutes) :</label>
<input type="number" id="duree" min="1" max="180" value="5">
<button id="lancer">Lancer</button>
<p id="erreur"></p>
<h2 id="temps">00:00</h2>
\`\`\`

\`\`\`
#erreur { color: darkred; }
#temps { width: 200px; padding: 10px; border: 2px solid navy; text-align: center; }
#temps.urgent { color: red; }
\`\`\`

\`\`\`
const duree = document.getElementById("duree");
const temps = document.getElementById("temps");
const erreur = document.getElementById("erreur");
let reste = 0;
let minuterie = null;

function format(s) {
  const mm = String(Math.floor(s / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return mm + ":" + ss;
}

function afficher() {
  if (reste === 0) {
    clearInterval(minuterie);
    temps.textContent = "Terminé";
    temps.style.visibility = "visible";
    return;
  }
  const urgent = reste <= 10;
  temps.textContent = format(reste);
  temps.classList.toggle("urgent", urgent);
  temps.style.visibility = urgent && reste % 2 === 1 ? "hidden" : "visible";
}

document.getElementById("lancer").addEventListener("click", () => {
  const m = Number(duree.value);
  if (!Number.isInteger(m) || m < 1 || m > 180) {
    erreur.textContent = "Entre un nombre entier de 1 à 180.";
    return;
  }
  erreur.textContent = "";
  clearInterval(minuterie);
  reste = m * 60;
  afficher();
  minuterie = setInterval(() => { reste--; afficher(); }, 1000);
});
\`\`\``,
        criteria: [
          { text: 'Interface et style', points: 1 },
          { text: 'Contrôle de la durée avec message', points: 1 },
          { text: 'Conversion en `mm:ss`, avec les zéros', points: 1.25 },
          { text: 'Décompte chaque seconde', points: 1 },
          { text: 'Rouge et clignotement sous 10 secondes', points: 1 },
          { text: 'Arrêt à zéro et relance sans double minuterie', points: 0.75 },
        ],
        explain: `- \`value\` est une **chaîne** : convertis avec \`Number\`. Un champ vide donne 0, refusé par le test.
- \`visibility: hidden\` garde la place du texte ; \`display: none\` ferait bouger la page à chaque clignotement.
- Pour un décompte jusqu'à une **date**, on recalcule à chaque seconde : \`const reste = Math.floor((echeance - new Date()) / 1000);\`.`,
      },
    ]),
  ],
}

const sujet2: Paper = {
  id: 'w2-s2',
  title: 'Sujet 2',
  summary: 'Sélecteurs CSS, zones superposées, liste de tâches, tableau filtré.',
  minutes: 90,
  exercises: [
    exercise('Questions de cours', undefined, [
      {
        id: 'w2-ex2-1',
        type: 'open',
        prompt: `1. Explique ce que cible chaque sélecteur d'**attribut** :

\`\`\`
a[href^="https"]
a[href$=".pdf"]
img[alt*="carte"]
input[type="text"]
\`\`\`

2. Écris la règle qui met en gras les \`li\` enfants directs d'un élément de classe \`menu\`, et celle qui colore une ligne de tableau sur deux.`,
        solution: `1. Les crochets filtrent sur un attribut :

| Sélecteur | Cible |
| --- | --- |
| \`a[href^="https"]\` | liens dont l'adresse **commence** par https |
| \`a[href$=".pdf"]\` | liens dont l'adresse **finit** par .pdf |
| \`img[alt*="carte"]\` | images dont le texte alternatif **contient** carte |
| \`input[type="text"]\` | champs dont le type est **exactement** text |

2. Règles :

\`\`\`
.menu > li { font-weight: bold; }
tr:nth-child(even) { background-color: lightgray; }
\`\`\``,
        criteria: [
          { text: '`^=` et `$=`', points: 0.5 },
          { text: '`*=` et `=`', points: 0.5 },
          { text: 'Enfant direct avec `>`', points: 0.5 },
          { text: '`nth-child(even)` ou `odd`', points: 0.5 },
        ],
        explain: 'Deux autres à connaître : `[class~="actif"]` cible un élément dont la liste de mots contient exactement `actif` ; `[lang|="fr"]` cible `fr` ou ce qui commence par `fr-`, comme `fr-CA`. Un sélecteur d\'attribut a la même spécificité qu\'une classe.',
      },
      {
        id: 'w2-ex2-2',
        type: 'open',
        prompt: `3. Quelle différence entre \`==\` et \`===\` ? Donne un exemple où le résultat change.
4. Un bouton est dans une \`div\`. Les deux ont un écouteur de clic. On clique sur le bouton : dans quel ordre s'exécutent-ils ? Comment empêcher le second ?`,
        solution: `3. \`==\` convertit les types avant de comparer, \`===\` compare aussi le type. \`"5" == 5\` vaut \`true\`, \`"5" === 5\` vaut \`false\`.
4. D'abord celui du bouton, puis celui de la \`div\` : l'événement **remonte** vers les ancêtres (bubbling). \`event.stopPropagation()\` dans l'écouteur du bouton arrête la remontée.`,
        criteria: [
          { text: 'Conversion de type ou non', points: 0.5 },
          { text: 'Exemple correct', points: 0.5 },
          { text: 'Ordre : enfant puis parent', points: 0.5 },
          { text: '`stopPropagation`', points: 0.5 },
        ],
        explain: 'Ne confonds pas avec `preventDefault()`, qui annule l\'action du navigateur (envoi d\'un formulaire, suivi d\'un lien) sans arrêter la remontée.',
      },
    ]),
    exercise('Mise en page', undefined, [
      {
        id: 'w2-ex2-3',
        type: 'open',
        prompt: `Écris le HTML et le CSS qui donnent exactement cette figure. Le cadre mesure 400 × 260 px, les trois disques 140 px de diamètre. L'étiquette passe **devant** les disques.`,
        solution: `\`\`\`
<div class="cadre">
  <div class="disque un"></div>
  <div class="disque deux"></div>
  <div class="disque trois"></div>
  <div class="etiquette">UML</div>
</div>
\`\`\`

\`\`\`
.cadre { position: relative; width: 400px; height: 260px; border: 1px solid black; }
.disque { position: absolute; width: 140px; height: 140px; border-radius: 50%; }
.un { left: 70px; top: 20px; background-color: tomato; z-index: 1; }
.deux { left: 190px; top: 20px; background-color: gold; z-index: 2; }
.trois { left: 130px; top: 100px; background-color: skyblue; z-index: 3; }
.etiquette { position: absolute; left: 160px; top: 100px; width: 80px; line-height: 40px;
             background-color: white; border-radius: 10px; text-align: center; z-index: 4; }
\`\`\``,
        criteria: [
          { text: 'Un conteneur et quatre éléments', points: 0.75 },
          { text: 'Conteneur en `relative`, éléments en `absolute`', points: 1.25 },
          { text: 'Disques avec `border-radius: 50%`', points: 0.75 },
          { text: 'Positions `left` et `top` justes', points: 1.25 },
          { text: 'Ordre de superposition avec `z-index`', points: 1 },
        ],
        explain: '`z-index` n\'agit que sur un élément **positionné**. À défaut, le dernier écrit dans le HTML passe devant. Regroupe ce qui est commun dans `.disque` : moins de lignes à écrire le jour J.',
      },
    ], { src: s2Zones, alt: 'Trois disques qui se chevauchent, rouge, jaune et bleu, avec une étiquette UML blanche au premier plan ; les cotes sont indiquées' }),
    exercise('Liste de tâches', undefined, [
      {
        id: 'w2-ex2-4',
        type: 'open',
        prompt: `Écris une page avec un champ, un bouton **Ajouter**, une liste \`ul\` vide, un compteur et un bouton **Voir le code**.

- **Ajouter** crée un \`li\` avec le texte saisi, vide le champ et met à jour \`Tâches : n\`. Un texte vide est refusé sans message.
- Cliquer sur un \`li\` le supprime et met à jour le compteur.
- **Voir le code** affiche dans un \`textarea\` le code HTML du contenu de la liste.`,
        solution: `\`\`\`
<input type="text" id="tache">
<button id="ajouter">Ajouter</button>
<p id="compteur">Tâches : 0</p>
<ul id="liste"></ul>
<button id="voir">Voir le code</button>
<textarea id="code" rows="6" cols="50"></textarea>
\`\`\`

\`\`\`
#liste li { cursor: pointer; }
\`\`\`

\`\`\`
const tache = document.getElementById("tache");
const liste = document.getElementById("liste");
const compteur = document.getElementById("compteur");

function compter() {
  compteur.textContent = "Tâches : " + liste.children.length;
}

document.getElementById("ajouter").addEventListener("click", () => {
  const texte = tache.value.trim();
  if (texte === "") return;
  const li = document.createElement("li");
  li.textContent = texte;
  li.addEventListener("click", () => {
    li.remove();
    compter();
  });
  liste.appendChild(li);
  tache.value = "";
  compter();
});

document.getElementById("voir").addEventListener("click", () => {
  document.getElementById("code").value = liste.innerHTML;
});
\`\`\``,
        criteria: [
          { text: 'Interface complète', points: 0.75 },
          { text: '`createElement`, `textContent` et `appendChild`', points: 1.5 },
          { text: 'Texte vide refusé, champ vidé', points: 0.75 },
          { text: 'Suppression au clic', points: 1 },
          { text: 'Compteur juste après chaque ajout et suppression', points: 0.5 },
          { text: '`innerHTML` dans la `value` du `textarea`', points: 0.5 },
        ],
        explain: 'N\'ajoute pas avec `liste.innerHTML += …` : la liste entière serait recréée et les écouteurs des anciens `li` perdus. Autre solution correcte : un seul écouteur sur la liste, qui regarde `event.target`.',
      },
    ]),
    exercise('Tableau filtré', undefined, [
      {
        id: 'w2-ex2-5',
        type: 'open',
        prompt: `On donne :

\`\`\`
const etudiants = [
  { nom: "Alaoui", ville: "Fes", note: 14 },
  { nom: "Bennani", ville: "Rabat", note: 8 },
  { nom: "Chraibi", ville: "Fes", note: 17 },
  { nom: "Daoudi", ville: "Meknes", note: 11 }
];
\`\`\`

Écris une page qui :

- affiche les étudiants dans un tableau à trois colonnes, créé en JavaScript
- affiche en rouge la note des étudiants sous 10
- ne garde, pendant la saisie dans un champ, que les noms qui **contiennent** le texte tapé, sans tenir compte des majuscules
- affiche sous le tableau la moyenne des étudiants visibles, avec deux décimales, ou \`Aucun résultat\``,
        solution: `\`\`\`
<label for="recherche">Nom :</label>
<input type="text" id="recherche">
<table>
  <thead><tr><th>Nom</th><th>Ville</th><th>Note</th></tr></thead>
  <tbody id="corps"></tbody>
</table>
<p id="moyenne"></p>
\`\`\`

\`\`\`
table { border-collapse: collapse; }
th, td { border: 1px solid gray; padding: 4px 8px; }
.faible { color: red; }
\`\`\`

Le script, après le tableau \`etudiants\` de l'énoncé :

\`\`\`
const recherche = document.getElementById("recherche");
const corps = document.getElementById("corps");
const moyenne = document.getElementById("moyenne");

function afficher() {
  const motif = recherche.value.trim().toLowerCase();
  const visibles = etudiants.filter((e) => e.nom.toLowerCase().includes(motif));

  corps.textContent = "";
  for (const e of visibles) {
    const tr = document.createElement("tr");
    for (const valeur of [e.nom, e.ville, e.note]) {
      const td = document.createElement("td");
      td.textContent = valeur;
      tr.appendChild(td);
    }
    if (e.note < 10) tr.lastChild.classList.add("faible");
    corps.appendChild(tr);
  }

  if (visibles.length === 0) {
    moyenne.textContent = "Aucun résultat";
  } else {
    const somme = visibles.reduce((s, e) => s + e.note, 0);
    moyenne.textContent = "Moyenne : " + (somme / visibles.length).toFixed(2);
  }
}

recherche.addEventListener("input", afficher);
afficher();
\`\`\``,
        criteria: [
          { text: 'Structure du tableau et champ de recherche', points: 1 },
          { text: 'Lignes créées avec une boucle sur les données', points: 1.5 },
          { text: 'Ancien contenu vidé avant de réafficher', points: 0.5 },
          { text: 'Note sous 10 en rouge', points: 0.75 },
          { text: '`filter` et `includes`, sur l\'événement `input`', points: 1.25 },
          { text: 'Moyenne avec `toFixed(2)` et cas sans résultat', points: 1 },
        ],
        explain: `- \`input\` se déclenche à chaque frappe, \`change\` seulement quand on quitte le champ.
- Sans le test de longueur, la moyenne d'une liste vide serait \`0 / 0\`, donc \`NaN\`.
- L'appel final \`afficher()\` remplit le tableau au chargement : une chaîne vide est contenue dans tous les noms.`,
      },
    ]),
  ],
}

export const papers: Paper[] = [sujet1, sujet2]
