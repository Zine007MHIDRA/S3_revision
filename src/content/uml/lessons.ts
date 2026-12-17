import type { Lesson } from '../../types'

export const lessons: Lesson[] = [
  {
    id: 'uml-usecase',
    title: 'Diagramme de cas d\'utilisation',
    body: `Il décrit **ce que le système offre aux acteurs** (le « quoi », pas le « comment »).

- **Acteur** : un **rôle** joué par une entité **externe** au système (personne, autre système, matériel). Une même personne peut jouer plusieurs rôles ; un acteur n'est pas un composant interne.
- **Acteur principal** : celui qui **déclenche** le cas et en tire la valeur. **Acteur secondaire** : sollicité par le système pour le réaliser (banque, service de paiement, SMS). Le rôle se définit **cas par cas**.
- **Cas d'utilisation** : une interaction complète qui apporte une **valeur** à un acteur. Nom = verbe à l'infinitif + complément (« Enregistrer un emprunt »). Éviter trop général (« Gérer ») ou trop technique (« Cliquer sur OK »).
- **Frontière du système** : le rectangle ; les acteurs sont dehors.

| Relation | Sens | Notation |
|---|---|---|
| Association | acteur $\\leftrightarrow$ cas | trait plein |
| **include** | le cas de base **exécute toujours** le cas inclus (factorisation) | flèche pointillée **du cas de base vers le cas inclus**, \`<<include>>\` |
| **extend** | comportement **optionnel / conditionnel** inséré dans le cas de base | flèche pointillée **de l'extension vers le cas de base**, \`<<extend>>\` |
| Généralisation | spécialisation (acteur ou cas) | flèche à triangle vide vers le parent |

**Règle de gestion** (ex. « maximum 3 emprunts ») : ce n'est pas un cas d'utilisation. Elle va dans la **description textuelle** : précondition, scénario nominal, scénarios alternatifs, exceptions, postcondition.`,
  },
  {
    id: 'uml-classes',
    title: 'Diagramme de classes',
    body: `Il décrit la **structure statique** : classes, attributs, opérations, relations.

**Classe** : 3 compartiments (nom, attributs, opérations). **Visibilité** : \`+\` public, \`-\` privé, \`#\` protégé, \`~\` paquetage. Attribut : \`- nom : String\`. Opération : \`+ getNom() : String\`. **Statique** : souligné. **Attribut dérivé** : \`/age\`.

**Classe abstraite** : nom en *italique* ou \`{abstract}\` ; **non instanciable**, ses sous-classes concrètes le sont. **Interface** : \`<<interface>>\`, réalisée par une classe (flèche pointillée à triangle vide).

| Relation | Notation | Sens |
|---|---|---|
| Association | trait plein (+ nom, rôles) | lien structurel durable |
| **Agrégation** | losange **vide** côté tout | tout / partie, parties **indépendantes** |
| **Composition** | losange **plein** côté tout | parties **détruites avec le tout** ; une partie n'a **qu'un seul** composite |
| Généralisation | triangle vide vers la super-classe | « est un » (héritage) |
| Dépendance | flèche pointillée | usage ponctuel |

**Multiplicités** : \`1\` exactement un, \`0..1\` optionnel, \`*\` ou \`0..*\` zéro ou plusieurs, \`1..*\` au moins un, \`2..5\` entre 2 et 5. Elles se lisent **du côté opposé** : « un Client passe 0..* Commandes ; une Commande est passée par 1 Client ».

**Classe-association** : quand l'association porte elle-même des attributs (la **note** d'un Étudiant dans un Module).

**Méthode** : repérer les noms (classes), les verbes (associations), poser les multiplicités, choisir composition ou agrégation, chercher les héritages.`,
  },
  {
    id: 'uml-sequence',
    title: 'Diagramme de séquence',
    body: `Il montre les **interactions dans le temps** entre objets pour **un scénario**. Le temps descend verticalement.

- **Ligne de vie** : trait vertical pointillé sous chaque participant (acteur, objet). **Barre d'activation** : rectangle fin quand l'objet agit.
- **Message synchrone** : flèche **pleine**, l'appelant attend. **Asynchrone** : flèche **ouverte**. **Retour** : flèche **pointillée**. **Auto-message** : flèche qui revient sur la même ligne de vie.
- **Création** \`<<create>>\` vers l'objet (placé plus bas), **destruction** par une croix ✕ en bas de la ligne de vie.
- Les messages correspondent à des **opérations** des classes.

**Fragments combinés** (cadre + opérateur) :

| Opérateur | Sens |
|---|---|
| \`alt\` | alternatives (si / sinon), séparées par une ligne pointillée, avec des **gardes** \`[...]\` ; \`[else]\` |
| \`opt\` | partie **optionnelle** (si garde vraie) |
| \`loop\` | répétition |
| \`par\` | exécution en **parallèle** |
| \`ref\` | référence à un autre diagramme |

Un diagramme de séquence se déduit d'un **scénario de cas d'utilisation** (ex. nominal et alternatif).`,
  },
  {
    id: 'uml-etats',
    title: 'Diagramme d\'états-transitions',
    body: `Il décrit le **cycle de vie d'un objet d'une seule classe** : ses états et ce qui le fait en changer.

- **État initial** : disque plein ●. **État final** : cercle cerné ◉.
- **Transition** : \`événement [garde] / action\`. L'événement déclenche, la garde (booléen) doit être vraie, l'action s'exécute.
- **Types d'événements** : appel d'opération, signal, changement (\`when(cond)\`), **temporel** (\`after(10 s)\`).
- Dans un état : \`entry / action\` (à l'entrée), \`do / activité\` (pendant), \`exit / action\` (à la sortie). Une **transition interne** ne quitte pas l'état (donc pas de \`exit\`/\`entry\`).
- **Transition automatique** : sans événement, déclenchée quand l'activité \`do\` se termine.
- **État composite** : contient des sous-états. **Historique** (\`H\`) : on reprend dans le dernier sous-état actif. **Régions concurrentes** : sous-états parallèles.

Méthode : lister les **états** de l'objet, puis pour chacun les **événements** possibles, les **gardes** et les **actions**. Vérifier qu'on peut atteindre un état final et que toutes les gardes d'un même événement sont exclusives.`,
  },
  {
    id: 'uml-activite',
    title: 'Diagramme d\'activités',
    body: `Il décrit un **enchaînement d'actions** (processus, algorithme), avec choix et parallélisme.

| Élément | Notation |
|---|---|
| Début | disque plein |
| Fin d'activité | cercle cerné (tout s'arrête) |
| Fin de flot | cercle barré ⊗ (seule cette branche s'arrête) |
| Action | rectangle arrondi |
| **Décision** | losange, un flot entrant, plusieurs sortants avec **gardes exclusives** (\`[else]\`) |
| **Fusion** (merge) | losange, plusieurs flots entrants, un sortant : **ne synchronise pas** |
| **Fork** | barre épaisse : un flot entrant, **plusieurs sortants en parallèle** |
| **Join** | barre épaisse : **attend toutes** les branches puis continue |
| Partition (couloir) | qui fait quoi (acteur ou système) |

Piège classique : une **décision** doit être refermée par une **fusion**, un **fork** par un **join**. Un join sur des branches issues d'une décision bloquerait (il attend une branche qui ne viendra jamais).`,
  },
]
