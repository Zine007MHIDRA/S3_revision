# S3 Revision

Révision IA S3 (FSR Rabat) : cours courts, QCM, code à compléter, réponses calculées, examens blancs chronométrés et suivi des points faibles. Tout tourne dans le navigateur, la progression est enregistrée localement (`localStorage`).

## Lancer

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # checkers, examens, intégrité du contenu
npm run build      # tsc + vite build -> dist/
```

## Ajouter du contenu

Un module = un dossier dans `src/content/<module>/` avec des `lessons` et des `questions`, enregistré dans `src/content/registry.ts`.

Types de questions (`src/types.ts`) :

| type | champs clés |
|---|---|
| `qcm` | `choices`, `answer: number[]` (plusieurs indices = choix multiple) |
| `code` | `code` avec `___` pour chaque trou, `blanks: string[][]` (réponses acceptées par trou) |
| `math` | `answer` (expression mathjs), `vars` si la réponse est une fonction, `tol` (tolérance absolue) pour les valeurs lues dans une table |

Texte riche : `$maths$`, `$$maths affichées$$`, `**gras**`, `` `code` ``, listes `- `, tableaux `| a | b |`.

Règles :

- **Contenu original uniquement.** Ce dépôt est public : ni PDF de cours, ni corrigés, ni sujets d'examen copiés. Seule exception : les images de `src/content/uml/img/`, tirées du *Recueil d'exercices sur UML* d'O. Dibakidi Luzolo (ISTA, 2025), créditées dans les onglets Cours et Fiche du module UML ; elles restent la propriété de leurs auteurs.
- Chaque clé de réponse `math` est vérifiée par `npm test` (elle doit s'accepter elle-même). Les clés sont recalculées indépendamment : `python scripts/verify_analyse.py`, `verify_analyse_cours.py`, `verify_algebre.py` (sympy) et `bash scripts/verify_os.sh` (exécute réellement les commandes shell), `python scripts/verify_c.py` (compile et exécute avec gcc chaque question de code C et chaque trace), `python scripts/verify_js.py` (exécute avec Node les questions JavaScript), `python scripts/verify_ro.py` (simplexe exact, Gomory, flots, scipy/sympy) et `python scripts/verify_proba.py` (fractions exactes, scipy.stats) ; pour ces deux derniers, lancer d'abord `npx vite-node scripts/dump_code.ts > scripts/.code_dump.json`. `npm test` vérifie aussi que tout le texte se rend sans erreur LaTeX.
- Respecter le programme : pas de code des graphes (SD en C) ; Proba sans Khi-deux, Student, Fisher, Cauchy ; RO sans séparation (branch & bound), Dijkstra ni Bellman.

## Planning et fiches

- `#/plan` : planning jour par jour (17 déc. → 2 janv.) avec cases à cocher (enregistrées dans le navigateur) et liens vers le bon onglet. Il est défini dans `src/content/plan.ts` ; `plan.test.ts` vérifie qu'aucun bloc ne chevauche un examen et que chaque module a un examen blanc et sa fiche avant son propre examen.
- `#/fiches` : les 9 fiches A4 (une page chacune, plus deux pages « UML en images » définies dans `src/content/uml/figures.ts`), imprimables ; `#/fiche/<module>` pour une seule.

## Déployer sur Vercel

1. Pousser le dépôt sur GitHub.
2. Sur vercel.com : **Add New → Project**, importer le dépôt.
3. Framework détecté : **Vite** (build `npm run build`, sortie `dist`). Aucune variable d'environnement.
4. Chaque `git push` sur `main` redéploie le site. Le routage utilise `#/` (HashRouter), donc aucune règle de réécriture n'est nécessaire.

## Vagues de contenu

| Vague | Modules | État |
|---|---|---|
| 0 | squelette + Analyse 1 (DL, courbes paramétrées) + démos OS et SD en C | fait |
| 1 | OS (64 questions), UML (44), Algèbre 1 (41), Analyse 1 complète (suites, continuité, dérivabilité, DL, courbes : 61 questions) | fait |
| 2 | SD en C (68 questions), Prog C S1 (55), Web 2 (73) | fait |
| 3 | RO (69 questions), Proba (93) | fait |
