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
| `open` | `solution` (texte riche), `solutionFigure`, `criteria: {text, points}[]` ; exercice à rédiger sur papier, puis à noter soi-même avec le barème (acquis à partir de 70 % des points) |

Texte riche : `$maths$`, `$$maths affichées$$`, `**gras**`, `` `code` ``, listes `- `, tableaux `| a | b |`.

### Sujets d'examen blanc

OS, UML, Web 2, SD en C, RO et Proba ont deux sujets fixes de 90 min sur 20, dans `src/content/<module>/exam.ts`. Ils suivent la forme des vrais examens (nombre d'exercices, types de questions, barème) avec des exercices **originaux**. `exercise(...)` (`src/engine/paper.ts`) recopie l'énoncé sur chaque question, qui apparaît aussi dans Entraînement sous « Type examen ». Le tirage au hasard reste disponible sous « Quiz rapide » et n'utilise pas ces questions.

- Les figures (`img/ex/*.svg`) sont dessinées par `python scripts/draw_figures.py`.
- `python scripts/verify_exams.py` (après `dump_code.ts`) exécute le code des corrigés : bash, C avec gcc, pages Web dans Chrome, et recalcule les résultats de RO et de Proba.
- `papers.test.tsx` vérifie que chaque sujet dure 90 min et fait 20 points.

### Méthodes et rédaction

Analyse, Algèbre, RO, Proba, Web 2, SD en C et Prog C ont un onglet « Méthodes » : une carte par type de question (reconnaître, formules, étapes, énoncé type, rédaction modèle, pièges), dans `src/content/<module>/methods.ts` (`methods` et `methodsIntro`, enregistrés dans `registry.ts`). L'onglet n'apparaît que si le module a des méthodes. Version imprimable : `#/methodes/<module>`. `python scripts/verify_methods.py` recalcule les résultats des rédactions modèles. Pour Web 2, SD en C et Prog C : `npx vite-node scripts/dump_methods.ts > scripts/.methods_dump.json`, puis `python scripts/verify_methods_code.py` exécute le code des rédactions (Chrome et gcc).

Règles :

- **Contenu original uniquement.** Ce dépôt est public : ni PDF de cours, ni corrigés, ni sujets d'examen copiés. Seule exception : les images `src/content/uml/img/*.png`, tirées du *Recueil d'exercices sur UML* d'O. Dibakidi Luzolo (ISTA, 2025), créditées dans les onglets Cours et Fiche du module UML ; elles restent la propriété de leurs auteurs.
- Chaque clé de réponse `math` est vérifiée par `npm test` (elle doit s'accepter elle-même). Les clés sont recalculées indépendamment : `python scripts/verify_analyse.py`, `verify_analyse_cours.py`, `verify_algebre.py` (sympy) et `bash scripts/verify_os.sh` (exécute réellement les commandes shell), `python scripts/verify_c.py` (compile et exécute avec gcc chaque question de code C et chaque trace), `python scripts/verify_js.py` (exécute avec Node les questions JavaScript), `python scripts/verify_ro.py` (simplexe exact, Gomory, flots, scipy/sympy) et `python scripts/verify_proba.py` (fractions exactes, scipy.stats) ; pour ces deux derniers, lancer d'abord `npx vite-node scripts/dump_code.ts > scripts/.code_dump.json`. `npm test` vérifie aussi que tout le texte se rend sans erreur LaTeX.
- Respecter le programme : pas de code des graphes (SD en C) ; Proba sans Khi-deux, Student, Fisher, Cauchy ; RO sans séparation (branch & bound), Dijkstra ni Bellman.

## Planning et fiches

- `#/plan` : planning jour par jour (17 déc. → 2 janv.) avec cases à cocher (enregistrées dans le navigateur) et liens vers le bon onglet. Il est défini dans `src/content/plan.ts` ; `plan.test.ts` vérifie qu'aucun bloc ne chevauche un examen et que chaque module a un examen blanc et sa fiche avant son propre examen.
- `#/fiches` : les 9 fiches A4 (une page chacune, plus les pages « UML en images », dont les grands exemples corrigés `img/td/*.svg`, définies dans `src/content/uml/figures.ts`), imprimables ; `#/fiche/<module>` pour une seule.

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
| 4 | 12 sujets d'examen blanc (OS, UML, Web 2, SD en C, RO, Proba) | fait |
