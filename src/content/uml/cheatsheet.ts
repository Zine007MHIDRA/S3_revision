export const cheatsheet = `### Quel diagramme ?
| Besoin | Diagramme |
|---|---|
| Ce que le système offre aux acteurs | **Cas d'utilisation** |
| Structure : classes, associations | **Classes** |
| Messages entre objets, dans le temps | **Séquence** |
| Cycle de vie **d'un** objet | **États-transitions** |
| Processus avec choix et parallélisme | **Activités** |

### Cas d'utilisation
- **Acteur** = rôle **externe** (personne, système, matériel), jamais un composant interne. **Principal** : déclenche le cas ; **secondaire** : sollicité par le système (banque, SMS). Rôle défini **cas par cas**.
- Cas = verbe à l'infinitif + complément (« Consulter le solde »). Pas « Gérer », pas « Cliquer sur OK ».
- **include** : obligatoire, flèche pointillée **cas de base vers cas inclus**. **extend** : optionnel/conditionnel, flèche **extension vers cas de base**.
- Généralisation (acteurs ou cas) : triangle vide vers le parent.
- **Règle de gestion** (« max 3 emprunts ») : dans la **description textuelle** (précondition, scénario alternatif), pas un cas.

### Classes
- Visibilité : \`+\` public, \`-\` privé, \`#\` protégé, \`~\` paquetage. Statique souligné. \`/age\` attribut dérivé.
- **Composition** (losange **plein** côté tout) : parties détruites avec le tout, **un seul** composite. **Agrégation** (losange **vide**) : parties indépendantes.
- **Généralisation** : triangle vide vers la super-classe (« est un »). **Abstraite** : italique ou \`{abstract}\`, non instanciable. **Interface** : \`<<interface>>\`, réalisation en pointillé.
- Multiplicités : \`1\`, \`0..1\`, \`*\` ou \`0..*\`, \`1..*\` (au moins un), \`2..5\`. On lit du côté **opposé** : un Client passe \`0..*\` Commandes, une Commande a \`1\` Client.
- **Classe-association** : le lien porte des attributs (la **note** d'un Étudiant dans un Module).

### Séquence
- Temps vers le bas. **Ligne de vie** pointillée, barre d'activation. Message **synchrone** : flèche pleine ; **asynchrone** : ouverte ; **retour** : pointillée ; **auto-message** : boucle sur la même ligne. Création \`<<create>>\`, destruction ✕.
- Fragments : **alt** (si / sinon, gardes \`[..]\`, \`[else]\`), **opt** (si), **loop**, **par**, **ref**.
- Déduit d'un **scénario** (nominal puis alternatifs) d'un cas d'utilisation.

### États-transitions
- Initial ● ; final ◉. Transition : **événement [garde] / action**.
- Événements : appel, signal, \`when(cond)\` (changement), \`after(10 s)\` (temporel). Dans un état : \`entry /\`, \`do /\` (durable), \`exit /\`.
- Transition **automatique** : sans événement, à la fin de \`do\`. **Historique H** : reprend le dernier sous-état. Gardes d'un même événement : **exclusives** et complètes.

### Activités
- Début ●, **fin d'activité** ◉ (tout s'arrête), **fin de flot** ⊗ (une branche).
- **Décision** ◇ (gardes exclusives, \`[else]\`) se referme par une **fusion** ◇ (ne synchronise pas).
- **Fork** (barre, parallèle) se referme par un **join** (attend **toutes** les branches).
- Partitions (couloirs) : qui fait quoi.
- Piège : un join après une décision **bloque**.
`
