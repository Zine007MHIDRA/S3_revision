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
| `math` | `answer` (expression mathjs), `vars` si la réponse est une fonction |

Texte riche : `$maths$`, `$$maths affichées$$`, `**gras**`, `` `code` ``, listes `- `, tableaux `| a | b |`.

Règles :

- **Contenu original uniquement.** Ce dépôt est public : ni PDF de cours, ni corrigés, ni sujets d'examen copiés.
- Chaque clé de réponse `math` est vérifiée par `npm test` (elle doit s'accepter elle-même). Pour l'Analyse, `python scripts/verify_analyse.py` (sympy) recalcule les clés indépendamment.
- Respecter le programme : pas de code des graphes (SD en C) ; Proba sans Khi-deux, Student, Fisher, Cauchy ; RO sans séparation (branch & bound), Dijkstra ni Bellman.

## Déployer sur Vercel

1. Pousser le dépôt sur GitHub.
2. Sur vercel.com : **Add New → Project**, importer le dépôt.
3. Framework détecté : **Vite** (build `npm run build`, sortie `dist`). Aucune variable d'environnement.
4. Chaque `git push` sur `main` redéploie le site. Le routage utilise `#/` (HashRouter), donc aucune règle de réécriture n'est nécessaire.

## Vagues de contenu

| Vague | Modules | État |
|---|---|---|
| 0 | squelette + Analyse 1 (DL, courbes paramétrées) + démos OS et SD en C | fait |
| 1 | OS, UML, Algèbre 1, Analyse 1 (compléter) | à faire |
| 2 | Web 2, SD en C, Prog C | à faire |
| 3 | RO, Proba | à faire |
