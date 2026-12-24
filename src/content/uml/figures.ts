import type { SheetFigures } from '../../types'
import activitesMousse from './img/activites-mousse.png'
import activitesNotation from './img/activites-notation.png'
import casNotation from './img/cas-notation.png'
import casReservation from './img/cas-reservation.png'
import classesNotation from './img/classes-notation.png'
import classesVols from './img/classes-vols.png'
import etatsDistributeur from './img/etats-distributeur.png'
import etatsNotation from './img/etats-notation.png'
import sequenceAlt from './img/sequence-alt.png'
import sequenceLoopOpt from './img/sequence-loop-opt.png'
import sequenceNotation from './img/sequence-notation.png'
import activitesLaboratoire from './img/td/activites-laboratoire.svg'
import casCabinet from './img/td/cas-cabinet.svg'
import classesBibliotheque from './img/td/classes-bibliotheque.svg'
import classesLocation from './img/td/classes-location.svg'
import etatsCommande from './img/td/etats-commande.svg'
import sequenceRapport from './img/td/sequence-rapport.svg'
import troisCadres from './img/td/trois-cadres.svg'
import zoneInterruptible from './img/td/zone-interruptible.svg'

/** The PNGs are third-party (see the exception in README.md); img/td/*.svg are original worked examples. */
export const figures: SheetFigures = {
  title: 'UML en images',
  credit:
    'Images : O. Dibakidi Luzolo, « Recueil d\'exercices sur UML », ISTA, édition 2025, et les sources qu\'il cite (notation de séquence : uml-diagrams.org). Grands exemples et légendes : ce site.',
  items: [
    {
      section: 'Cas d\'utilisation',
      lessonId: 'uml-usecase',
      src: casNotation,
      alt: 'Acteurs, cas d\'utilisation, include, extend et généralisation dans un système',
      caption: '**include** : A vers C (A exécute toujours C). **extend** : B vers A (B est optionnel). Triangle vide : vers le parent, pour les acteurs comme pour les cas.',
    },
    {
      section: 'Cas d\'utilisation',
      lessonId: 'uml-usecase',
      src: casReservation,
      alt: 'Cas d\'utilisation de la réservation de salles et de matériel par des enseignants',
      caption: '**Exemple, réservation.** Le responsable hérite de l\'enseignant, donc de tous ses cas. Toute réservation **inclut** la vérification de disponibilité.',
    },
    {
      section: 'Cas d\'utilisation',
      lessonId: 'uml-usecase',
      src: casCabinet,
      large: true,
      alt: 'Cas d\'utilisation d\'un cabinet médical avec include, extend et héritage entre acteurs',
      caption: '**Exemple, cabinet médical.** « doit » donne **include**, « s\'il le souhaite » donne **extend**. Le médecin-chef hérite du médecin. La règle des 24 h avant annulation n\'est **pas** un cas : elle va dans la description textuelle.',
    },
    {
      section: 'Classes',
      lessonId: 'uml-classes',
      src: classesNotation,
      alt: 'Association annotée entre deux classes : rôle, cardinalité, composition, classe associative, navigation',
      caption: 'Tout ce qui se place sur une association. Le losange est du côté du **tout** : plein = composition, vide = agrégation.',
    },
    {
      section: 'Classes',
      lessonId: 'uml-classes',
      src: classesVols,
      alt: 'Diagramme de classes d\'une réservation de vols : client, réservation, passager, vol, aéroport, escale',
      caption: '**Exemple, vols.** Un client a `0..*` réservations, une réservation a `1` client. **InfosEscale** est une classe-association : les heures dépendent du vol **et** de l\'aéroport.',
    },
    {
      section: 'Classes',
      lessonId: 'uml-classes',
      src: classesLocation,
      large: true,
      alt: 'Diagramme de classes d\'une agence de location de véhicules',
      caption: '**Exemple, location de véhicules.** Chaîne centrale : Client, Réservation, Contrat, Facture. En notes : véhicule disponible sur toute la période, pas de location en maintenance, une seule location active par client et par véhicule.',
    },
    {
      section: 'Classes',
      lessonId: 'uml-classes',
      src: classesBibliotheque,
      large: true,
      alt: 'Diagramme de classes d\'une bibliothèque : auteur, ouvrage, exemplaire, emprunt, adhérent, pénalité',
      caption: '**Exemple, bibliothèque.** On emprunte un **exemplaire**, pas un ouvrage. « Au plus 3 emprunts en cours » est une contrainte en note, pas une multiplicité `0..3`.',
    },
    {
      section: 'Séquence',
      lessonId: 'uml-sequence',
      src: sequenceNotation,
      alt: 'Diagramme de séquence annoté : lignes de vie, messages synchrones et asynchrones, retour, création, destruction, ref',
      caption: '**synchronous** : pointe pleine. **asynchronous** : pointe ouverte. **return** : pointillé. ✕ : destruction. **ref** : renvoi à un autre diagramme.',
    },
    {
      section: 'Séquence',
      lessonId: 'uml-sequence',
      src: sequenceAlt,
      alt: 'Séquence d\'emprunt d\'un exemplaire avec un fragment alt et une branche else',
      caption: '**Exemple, alt.** Une seule branche s\'exécute : `[nombreExemplaires > 0]` ou `[else]`. `: Prêt` est placé plus bas car il est **créé** en cours de route.',
    },
    {
      section: 'Séquence',
      lessonId: 'uml-sequence',
      src: sequenceLoopOpt,
      alt: 'Séquence de vérification des retards avec un fragment opt dans un fragment loop',
      caption: '**Exemple, loop + opt.** Pour chaque prêt (**loop**), on change le statut seulement si la date est dépassée (**opt**, sans else).',
    },
    {
      section: 'Séquence',
      lessonId: 'uml-sequence',
      src: sequenceRapport,
      large: true,
      alt: 'Séquence d\'ajout d\'un rapport d\'analyse avec deux fragments alt imbriqués',
      caption: '**Exemple, ajouter un rapport.** Deux **alt** imbriqués : authentification, puis référence. Le rapport est **créé** en cours de route, et le système fournit lui-même la date.',
    },
    {
      section: 'États-transitions',
      lessonId: 'uml-etats',
      src: etatsNotation,
      alt: 'Deux états avec entry, do, exit et des transitions événement, condition, action',
      caption: 'Sur la flèche : **événement [garde] / action**. Dans l\'état : `entry`, `do`, `exit` et les transitions internes.',
    },
    {
      section: 'États-transitions',
      lessonId: 'uml-etats',
      src: etatsDistributeur,
      alt: 'États d\'un distributeur de billets : inactif, carte validée, code validé, transaction',
      caption: '**Exemple, distributeur.** Même événement `insérerCarte`, deux gardes **exclusives**. `when(nbEssais = 3)` est un événement de changement.',
    },
    {
      section: 'États-transitions',
      lessonId: 'uml-etats',
      src: etatsCommande,
      large: true,
      alt: 'États d\'une commande en ligne, de l\'attente de paiement à la livraison ou à l\'annulation',
      caption: '**Exemple, commande.** Un état se nomme « Expédiée », pas « Expédier ». Même événement `paiementRefusé`, deux gardes **exclusives**. Aucune annulation dès que la préparation commence.',
    },
    {
      section: 'Activités',
      lessonId: 'uml-activite',
      src: activitesNotation,
      alt: 'Diagramme d\'activités annoté : décision, fusion, bifurcation, union, fin d\'activité et fin de flot',
      caption: 'Barre = parallèle (bifurcation = **fork**, union = **join**). Losange = choix. ◉ arrête tout, ⊗ arrête une seule branche.',
    },
    {
      section: 'Activités',
      lessonId: 'uml-activite',
      src: activitesMousse,
      alt: 'Recette de mousse au chocolat répartie entre assistant et chef, avec travail en parallèle',
      caption: '**Exemple, mousse au chocolat.** Un couloir par personne. On ne mélange que lorsque les **deux** branches sont finies (**join**). Sablier : attente de 3 h.',
    },
    {
      section: 'Activités',
      lessonId: 'uml-activite',
      src: activitesLaboratoire,
      large: true,
      alt: 'Activités d\'une analyse médicale : partitions, attente de réponse et délai de 24 heures',
      caption: '**Exemple, laboratoire.** Accord, refus et délai sont attendus **en même temps** : le premier arrivé interrompt les autres. Pas de **join** après ce fork, sinon le processus bloque.',
    },
    {
      section: 'Activités',
      lessonId: 'uml-activite',
      src: troisCadres,
      large: true,
      alt: 'Comparaison entre zone interruptible, zone d\'expansion et partitions',
      caption: '**Trois cadres.** Interruptible : « à tout moment », « si le délai expire ». Expansion : « pour chaque ». Partitions : qui fait quoi.',
    },
    {
      section: 'Activités',
      lessonId: 'uml-activite',
      src: zoneInterruptible,
      large: true,
      alt: 'Deux façons de dessiner la sortie d\'une zone interruptible',
      caption: '**Sortie d\'une zone interruptible.** Flèche en éclair, ou flèche droite avec un petit éclair à côté : les deux notations sont valables.',
    },
  ],
}
