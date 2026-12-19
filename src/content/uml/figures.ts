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

/** Third-party images: see the exception to the original-content rule in README.md. */
export const figures: SheetFigures = {
  title: 'UML en images',
  credit:
    'Images : O. Dibakidi Luzolo, « Recueil d\'exercices sur UML », ISTA, édition 2025, et les sources qu\'il cite (notation de séquence : uml-diagrams.org). Légendes : ce site.',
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
  ],
}
