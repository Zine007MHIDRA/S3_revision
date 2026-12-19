import type { Paper } from '../../types'
import { exercise } from '../../engine/paper'
import s1Seq from './img/ex/s1-seq.svg'
import s1SeqEnonce from './img/ex/s1-seq-enonce.svg'
import s1Classes from './img/ex/s1-classes.svg'
import s1Activites from './img/ex/s1-activites.svg'
import s2Seq from './img/ex/s2-seq.svg'
import s2SeqEnonce from './img/ex/s2-seq-enonce.svg'
import s2Classes from './img/ex/s2-classes.svg'
import s2Activites from './img/ex/s2-activites.svg'

/*
 * Original papers with the structure of the real one: a sequence diagram, a class
 * diagram from a specification, an activity diagram with partitions.
 * The diagrams are drawn by scripts/draw_figures.py.
 */

const sujet1: Paper = {
  id: 'uml-s1',
  title: 'Sujet 1',
  summary: 'Trois diagrammes à dessiner : maintenance, club de sport, demande de réparation.',
  minutes: 90,
  exercises: [
    exercise(
      'Diagramme de séquence',
      `Une entreprise suit la maintenance de ses équipements. Voici un extrait de son diagramme de classes.`,
      [
        {
          id: 'uml-ex1-1',
          type: 'open',
          prompt: `Dessine le **diagramme de séquence** du cas d'utilisation « Déclarer une intervention » :

- Le technicien saisit son matricule et son code. Si l'un des deux est incorrect, le système affiche une erreur et l'invite à contacter le responsable.
- Sinon, le système lui demande le numéro de série de l'équipement et le recherche.
- Si le numéro est introuvable, le système affiche que la déclaration est impossible.
- Sinon, le technicien saisit la description et la conclusion. Le système crée l'intervention à la date du jour et la confirme.`,
          solution: `Deux conditions, donc deux cadres \`alt\`. Le second est **à l'intérieur** de la branche « identifiants corrects » : on ne cherche l'équipement que si la connexion a réussi.

L'objet \`:Intervention\` n'existe pas au départ. Sa ligne de vie commence donc en bas, au niveau du message \`«create»\`.`,
          solutionFigure: { src: s1Seq, alt: 'Diagramme de séquence de la déclaration d\'une intervention, avec deux cadres alt imbriqués' },
          criteria: [
            { text: 'Acteur Technicien, `:Système`, `:Technicien` et `:Equipement` avec leurs lignes de vie', points: 1 },
            { text: 'Saisie du matricule et du code, puis vérification avec un message de retour', points: 0.75 },
            { text: 'Premier cadre `alt` avec ses deux gardes entre crochets', points: 1 },
            { text: 'Recherche de l\'équipement par numéro de série', points: 0.5 },
            { text: 'Second `alt` (introuvable / trouvé) placé dans la branche de succès', points: 1 },
            { text: 'Création de `:Intervention` au bon moment, puis confirmation', points: 0.75 },
          ],
          explain: `- Flèche **pleine à tête remplie** : message synchrone. Flèche **en pointillés** : retour.
- Une garde s'écrit toujours entre crochets : \`[équipement trouvé]\`.
- Un cas d'erreur dans l'énoncé (« si… sinon… ») donne un \`alt\`. Une étape facultative sans alternative donne un \`opt\`.
- Les classes du diagramme fourni indiquent quels objets mettre en haut de la séquence.`,
        },
      ],
      { src: s1SeqEnonce, alt: 'Classes Technicien et Equipement reliées par une association, avec la classe-association Intervention' },
    ),
    exercise('Diagramme de classes', undefined, [
      {
        id: 'uml-ex1-2',
        type: 'open',
        prompt: `Un **club de sport** (nom, adresse) veut informatiser sa gestion. Dessine le diagramme de classes : attributs, opérations principales, associations, cardinalités, contraintes.

- Le club est composé de plusieurs salles (numéro, superficie). Une salle n'existe pas sans son club.
- Les séances ont une date, une heure de début, une durée et un état (ouverte, complète ou annulée). Une séance est soit **collective** (capacité maximale), soit **individuelle** (objectif).
- Chaque séance se déroule dans une salle et est animée par un coach (nom, prénom, spécialité).
- Un adhérent (numéro, nom, prénom, téléphone) peut réserver plusieurs séances. Une réservation a une date et un statut : en attente, confirmée ou annulée. Elle peut être confirmée ou annulée. Seule une séance ouverte peut être réservée.
- Un adhérent souscrit des abonnements (numéro, dates de début et de fin), mais il n'en a qu'un seul actif à la fois.
- Un abonnement peut inclure des options (libellé, prix mensuel). Le système calcule son montant total.
- Chaque abonnement génère une seule facture : numéro, date d'émission, frais supplémentaires éventuels, montant final.`,
        solution: `Repères pour passer du texte au diagramme :

| Phrase de l'énoncé | Choix UML |
| --- | --- |
| « composé de », « n'existe pas sans » | composition, losange plein côté \`Club\` |
| « soit collective, soit individuelle » | généralisation, \`Seance\` abstraite |
| « ouverte, complète ou annulée » | énumération |
| une réservation a une date et un statut | classe à part entière |
| « seule une séance ouverte… » | contrainte dans une note |
| « le système calcule » | attribut dérivé \`/montantTotal\` et une opération |`,
        solutionFigure: { src: s1Classes, alt: 'Diagramme de classes du club de sport : Club, Salle, Seance, Coach, Reservation, Adherent, Abonnement, Option, Facture' },
        criteria: [
          { text: 'Composition entre Club et Salle, losange plein côté Club, 1 et 1..*', points: 1 },
          { text: 'Séance généralisée en SeanceCollective et SeanceIndividuelle, triangle vide côté Séance', points: 1.5 },
          { text: 'Séance reliée à une seule salle et à un seul coach', points: 1 },
          { text: 'Réservation entre Adhérent et Séance, avec 1 côté Adhérent et côté Séance', points: 1.5 },
          { text: 'États et statuts sous forme d\'énumérations (ou attribut avec valeurs listées)', points: 0.75 },
          { text: 'Adhérent 1 — 0..* Abonnement, avec la contrainte « un seul actif »', points: 1 },
          { text: 'Abonnement relié à Option en plusieurs à plusieurs', points: 0.75 },
          { text: 'Abonnement 1 — 1 Facture', points: 0.5 },
          { text: 'Attributs bien répartis et typés, au moins deux opérations utiles', points: 1 },
        ],
        explain: `- **Nom avec des attributs propres** = classe. **Verbe entre deux noms** = association.
- Réservation peut aussi se dessiner en **classe-association** entre Adhérent et Séance. Mais une classe-association n'autorise qu'un lien par couple : un adhérent ne pourrait pas réserver de nouveau une séance après une annulation. La classe normale est plus sûre.
- Ne mets pas d'identifiant d'une autre classe en attribut (\`numeroAdherent\` dans Reservation) : l'association le remplace.
- Relis les cardinalités dans les deux sens, à voix basse : « une séance a **un** coach, un coach anime **plusieurs** séances ».`,
      },
    ]),
    exercise('Diagramme d\'activités', undefined, [
      {
        id: 'uml-ex1-3',
        type: 'open',
        prompt: `Un atelier traite les demandes de réparation ainsi :

- Le réceptionniste enregistre la demande, puis l'attribue à un technicien.
- Le technicien établit le diagnostic et saisit ses conclusions.
- Si aucune pièce n'est à remplacer, il répare directement l'appareil.
- Sinon, le système envoie un devis au client et attend sa réponse pendant **48 heures** au maximum. Si le client accepte, le technicien remplace la pièce. S'il refuse, il n'y a pas de réparation. Sans réponse à temps, le devis est annulé automatiquement.
- Dans tous les cas, le système génère la facture puis clôture le dossier.

Dessine le **diagramme d'activités avec des partitions** (couloirs) pour le réceptionniste, le technicien et le système.`,
        solution: `L'attente est la partie délicate. Trois choses peuvent arriver : l'accord, le refus ou la fin du délai. On les attend **en parallèle**, et la première qui arrive annule les deux autres.

On le dessine avec une **région interruptible** (cadre en pointillés) : chaque flèche en éclair quitte la région et arrête tout ce qui y reste. Le sablier est un **événement temporel**. Les drapeaux à encoche sont des **réceptions de signal**.`,
        solutionFigure: { src: s1Activites, alt: 'Diagramme d\'activités à trois couloirs, avec une région interruptible pour l\'attente de 48 heures' },
        criteria: [
          { text: 'Trois couloirs nommés, chaque action dans le couloir de celui qui la fait', points: 1 },
          { text: 'Nœud initial, nœud final et enchaînement correct jusqu\'aux conclusions', points: 1 },
          { text: 'Décision avec deux gardes : pièce à remplacer ou non', points: 1 },
          { text: 'Attente de l\'accord et du refus', points: 1 },
          { text: 'Délai de 48 h (sablier), puis annulation du devis', points: 1 },
          { text: 'Toutes les branches se rejoignent avant la facture et la clôture', points: 1 },
        ],
        explain: `- **Losange** : une seule branche est suivie. **Barre épaisse** : toutes les branches partent en même temps.
- Referme un choix par un losange de fusion et un parallélisme par une barre de jonction. Ici la sortie par éclair rend la barre de jonction inutile.
- Si tu n'utilises pas la région interruptible, une action « Attendre la réponse (48 h max) » suivie d'une décision à trois gardes \`[accord]\`, \`[refus]\`, \`[délai dépassé]\` raconte la même chose. Compte alors le point du délai si les 48 h apparaissent.`,
      },
    ]),
  ],
}

const sujet2: Paper = {
  id: 'uml-s2',
  title: 'Sujet 2',
  summary: 'Trois diagrammes à dessiner : salles de travail, clinique vétérinaire, convention de stage.',
  minutes: 90,
  exercises: [
    exercise(
      'Diagramme de séquence',
      `Une bibliothèque universitaire prête des salles de travail. Voici un extrait de son diagramme de classes.`,
      [
        {
          id: 'uml-ex2-1',
          type: 'open',
          prompt: `Dessine le **diagramme de séquence** du cas d'utilisation « Réserver une salle » :

- L'étudiant saisit son numéro et son mot de passe. Il a droit à **trois essais**. Au troisième échec, le système bloque son compte et l'en informe.
- Une fois authentifié, il choisit une salle et un créneau. Le système vérifie que la salle est libre.
- Si elle est occupée, la réservation est refusée.
- Sinon, le système crée la réservation avec le statut « confirmée » et prévient l'étudiant.
- Si l'étudiant a demandé un rappel, le système lui envoie aussi un courriel.`,
          solution: `Trois cadres différents, un par tournure de l'énoncé :

| Tournure | Cadre |
| --- | --- |
| « a droit à trois essais » | \`loop\` avec sa condition de continuation |
| « si elle est occupée… sinon… » | \`alt\` |
| « si l'étudiant a demandé un rappel » | \`opt\` (rien ne se passe sinon) |

Le courriel n'attend pas de réponse : c'est un message **asynchrone**, trait plein et tête ouverte.`,
          solutionFigure: { src: s2Seq, alt: 'Diagramme de séquence de la réservation d\'une salle avec loop, alt et opt' },
          criteria: [
            { text: 'Acteur, `:Système`, `:Etudiant` et `:Salle` avec leurs lignes de vie', points: 1 },
            { text: 'Cadre `loop` limité à trois essais autour de la saisie et de la vérification', points: 1 },
            { text: '`alt` : compte bloqué, ou suite si authentifié', points: 0.75 },
            { text: 'Choix de la salle et test de disponibilité avec retour', points: 0.5 },
            { text: '`alt` imbriqué : salle occupée ou libre', points: 0.75 },
            { text: 'Création de `:Reservation` puis confirmation', points: 0.5 },
            { text: 'Rappel dans un cadre `opt`', points: 0.5 },
          ],
          explain: `- La garde du \`loop\` dit quand **continuer** : on recommence tant que le mot de passe est faux **et** qu'il reste un essai.
- Ne mets pas la suite du scénario dans la boucle : on ne choisit une salle qu'une fois.
- \`opt\` équivaut à un \`alt\` dont la seconde branche est vide.`,
        },
      ],
      { src: s2SeqEnonce, alt: 'Classes Etudiant et Salle reliées par une association, avec la classe-association Reservation' },
    ),
    exercise('Diagramme de classes', undefined, [
      {
        id: 'uml-ex2-2',
        type: 'open',
        prompt: `Une **clinique vétérinaire** veut gérer ses rendez-vous. Dessine le diagramme de classes : attributs, associations, cardinalités, contraintes.

- Les employés (matricule, nom) sont soit des vétérinaires (spécialité), soit des assistants (date d'embauche).
- Un propriétaire (nom, téléphone, courriel) possède un ou plusieurs animaux. Un animal (nom, espèce, date de naissance, poids) a un seul propriétaire.
- Un rendez-vous (date, heure, motif, statut : planifié, honoré ou annulé) concerne un animal. Il est enregistré par un assistant et assuré par un vétérinaire. Un vétérinaire ne peut pas avoir deux rendez-vous sur le même créneau.
- Un rendez-vous honoré donne lieu à une consultation (diagnostic, tarif).
- Une consultation peut contenir une ordonnance (date, durée en jours). L'ordonnance disparaît avec la consultation.
- Une ordonnance prescrit un ou plusieurs médicaments (code, libellé). **Pour chaque médicament prescrit**, on note la posologie et la quantité.
- Chaque consultation donne une facture (numéro, date, montant total, mode de paiement : espèces, carte ou chèque).`,
        solution: `Le piège est la posologie. Elle n'appartient ni au médicament (elle change selon l'ordonnance), ni à l'ordonnance (elle change selon le médicament). Elle appartient au **couple** : c'est une **classe-association** \`Prescription\`.

La cardinalité 0..1 entre RendezVous et Consultation traduit « un rendez-vous **honoré** » : un rendez-vous planifié ou annulé n'a pas de consultation.`,
        solutionFigure: { src: s2Classes, alt: 'Diagramme de classes de la clinique vétérinaire avec la classe-association Prescription' },
        criteria: [
          { text: 'Employé généralisé en Vétérinaire et Assistant', points: 1.25 },
          { text: 'Propriétaire 1 — 1..* Animal', points: 0.75 },
          { text: 'RendezVous relié à un animal, un assistant et un vétérinaire', points: 1.5 },
          { text: 'RendezVous 1 — 0..1 Consultation', points: 1 },
          { text: 'Composition entre Consultation et Ordonnance (0..1), losange plein côté Consultation', points: 1 },
          { text: 'Classe-association avec posologie et quantité entre Ordonnance et Médicament', points: 1.5 },
          { text: 'Consultation 1 — 1 Facture', points: 0.5 },
          { text: 'Statut et mode de paiement en énumérations, contrainte de créneau notée', points: 0.75 },
          { text: 'Attributs bien répartis et typés', points: 0.75 },
        ],
        explain: `- « Pour chaque X de Y, on note… » annonce presque toujours une classe-association.
- « Disparaît avec » annonce une composition. « Regroupe » sans dépendance de vie annonce une agrégation.
- Relie assistant et vétérinaire chacun par leur **propre** association : une seule association vers Employé perdrait l'information « enregistré par » / « assuré par ».`,
      },
    ]),
    exercise('Diagramme d\'activités', undefined, [
      {
        id: 'uml-ex2-3',
        type: 'open',
        prompt: `Une école gère les conventions de stage ainsi :

- L'étudiant dépose sa demande. L'administration vérifie le dossier. S'il est incomplet, l'étudiant le complète et le dossier est vérifié de nouveau.
- Quand le dossier est complet, l'enseignant valide le sujet **pendant que** l'entreprise signe la convention. Les deux sont obligatoires, dans n'importe quel ordre.
- Si tout n'est pas terminé après **10 jours**, l'administration annule la demande et l'étudiant reçoit un avis d'annulation.
- Sinon, l'administration enregistre la convention et l'envoie à l'étudiant, qui la reçoit.

Dessine le **diagramme d'activités avec des partitions** : étudiant, administration, enseignant, entreprise.`,
        solution: `Trois structures à reconnaître :

- « vérifié de nouveau » : une **boucle**. La flèche revient à un losange de fusion placé avant la vérification.
- « pendant que » et « les deux sont obligatoires » : une **bifurcation** puis une **jonction** (barres épaisses).
- « après 10 jours » : un sablier dans une **région interruptible**. Si les deux validations finissent avant, sortir par la jonction abandonne le sablier.`,
        solutionFigure: { src: s2Activites, alt: 'Diagramme d\'activités à quatre couloirs avec boucle, bifurcation, jonction et délai de dix jours' },
        criteria: [
          { text: 'Quatre couloirs nommés, chaque action dans le bon couloir', points: 1 },
          { text: 'Nœud initial, nœud final, dépôt et vérification', points: 0.75 },
          { text: 'Boucle du dossier incomplet avec deux gardes', points: 1 },
          { text: 'Bifurcation : validation et signature en parallèle', points: 1 },
          { text: 'Jonction avant l\'enregistrement', points: 0.75 },
          { text: 'Délai de 10 jours qui interrompt, puis annulation et avis', points: 1 },
          { text: 'Enregistrement, envoi et réception de la convention', points: 0.5 },
        ],
        explain: `- Après une barre de jonction, l'activité attend **toutes** les branches. Après un losange de fusion, elle continue dès la première.
- Ne relie pas le sablier à la jonction : elle attendrait toujours les 10 jours.
- Un couloir représente un **responsable**, pas une étape.`,
      },
    ]),
  ],
}

export const papers: Paper[] = [sujet1, sujet2]
