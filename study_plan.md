# Exam-season plan — IA S3 (+ S1 rattrapage) — 17 Dec → 2 Jan

## 0. Exam calendar (from your schedule)

| Date | Time | Module | Status |
|---|---|---|---|
| Fri 25/12 | 09h00–10h30 | Systèmes d'exploitation | strong (TP 19) |
| Fri 25/12 | 10h45–12h45 | UML | strong (17) |
| Mon 28/12 | 14h00–15h30 | Algèbre 1 (S1) | **to validate** |
| Mon 28/12 | 15h45–17h15 | Analyse 1 (S1) | **to validate** |
| Tue 29/12 | 09h00–10h30 | Programmation Web 2 | strong (TP 19) |
| Tue 29/12 | 10h45–12h15 | Structures de données en C | medium risk |
| Thu 31/12 | 09h00–10h30 | Architecture des ordinateurs (S1) | already passed, **not studying** |
| Thu 31/12 | 10h45–12h15 | Programmation C (S1) | **to validate** |
| Sat 02/01 | 10h00–11h30 | Recherche opérationnelle | high weight, 4 methods |
| Sat 02/01 | 11h45–13h15 | Probabilité & Statistique | whole semester |

S1 modules you must validate: **Algèbre 1, Analyse 1, Programmation C only**. Archi, Python and the others are already passed, so they are not in this plan.

## 1. Rules of the game (applies to every day)

- **Practice, don't re-read.** Every block = close the PDF, solve on paper, then check the correction.
- **3 passes per module**: (1) understand + redo TDs, (2) timed past paper / mock, (3) cheat-sheet recall the day before.
- **Math and code are written by hand.** Do the Analyse / Algèbre / C / RO exercises on paper, not on screen.
- **Block = 50 min work + 10 min break.** ~8–9 productive hours/day max. Sleep ≥ 7h, especially the nights of 24/12, 27/12, 30/12, 1/1.
- **Night before an exam: no new material.** Only the cheat sheet + 3 typical problems.
- Mark a module "ready" only when you can do a **timed past paper at ≥ 14/20 without looking**.

## 2. Day-by-day schedule

| Day | Block A (09–12) | Block B (14–17) | Block C (18–21) |
|---|---|---|---|
| **Thu 17/12** (evening only) | — | — | OS: Sessions 1–7 + redo TD1–TD4 |
| **Fri 18/12** | OS: Sessions 8–13, TD5–TD9, redo `Td9 correction/*.sh` scripts | UML: Cas d'utilisation + Diagramme de classes (cours + TD1–2) | Analyse: Ch1 suites + Ch2 continuité, redo TD1–2 |
| **Sat 19/12** | UML: séquence, états-transitions, activités (TD3–5, TP3–5) | UML: full `Cheatsheet_UML_quiz_revision.pdf` quiz, note every miss | Analyse: Ch3 fonctions usuelles + Ch4 dérivabilité (TD3–4 with corrections) |
| **Sun 20/12** | Analyse: Ch5 DL + Ch6 courbes paramétrées (the exam heavy hitters, see §3) | **Timed**: redo the 10 Feb 2026 final from `Tutorat_analyse_IA.pdf` (1h30) | Algèbre 1: polynômes + factorisation |
| **Mon 21/12** | Algèbre 1: géométrie Rn + cours complet gaps, TD1–4 | **Timed**: `exam-blanc1-alg1-25-26` (1h30) + correction | SD en C: pass 1 (listes, piles, files, séances 1–6) |
| **Tue 22/12** | SD en C: pass 2, rewrite `Liste_Simple.c`, `Pile.c`, `File_tableau_circulaire.c` from memory | Web 2: JS (CH2–CH4, CH6) + TD1–3 JS, TP1–3 | Proba: CH1–CH2 + TD1–2 |
| **Wed 23/12** | Proba: CH3–CH5 + TD3–5 (skip Khi2, Student, Fisher, Cauchy) | RO: Ch1 simplexe (2 phases) + dual | OS + UML **mock** (timed 1h30 + 2h) |
| **Thu 24/12** | OS: cheat sheet of commands/permissions/scripts + 2 TDs | UML: re-do 1 full case study across the 5 diagrams | **Stop at 20h. Sleep early.** |
| **Fri 25/12** | 09h OS, 10h45 UML exams | Rest 1h30, then Analyse pass 2 | Algèbre pass 2 |
| **Sat 26/12** | Analyse: drills on DL + tangente/asymptote + courbes paramétrées (20 exos) | Algèbre: drills on polynômes/factorisation + Rn | Prog C (S1): pass 1, TD1–4 by hand |
| **Sun 27/12** | **Timed Analyse** (re-do Tutorat or a TD-based mock) | **Timed Algèbre** (exam blanc + `Ex-revision`) | Web 2 + SD C final rehearsal (code by hand). Prepare 1-page formula sheets. Sleep early |
| **Mon 28/12** | 3h: read the formula sheets only, 3 typical exercises each | **14h Algèbre, 15h45 Analyse exams** | SD C (listes/piles/files by hand) + Web 2 last pass, 2–3h max |
| **Tue 29/12** | 07h30: 45 min Web 2 cheat sheet. **09h Web 2, 10h45 SD C exams** | Rest 1h, then Prog C pass 2: TD1–7 redo by hand | RO: simplexe 2 phases + dual drills (3 exos) |
| **Wed 30/12** | Prog C: timed exercises, pointers / tableaux / chaînes / fonctions | Proba pass 2: TDs redone cold + formula sheet | RO pass 2 (Gomory, flots, PNL) + formula sheet |
| **Thu 31/12** | 07h30–09h30: Prog C cheat sheet + 2 typical exos. **10h45 Prog C exam** (no 09h exam for you) | Rest 1h, then RO: Gomory + flots (Ford-Fulkerson and Klein) + PNL | RO: past papers `CF (26)`, `CR (26)` |
| **Fri 01/01** | RO: `CF (25)`, `CR (25)` (skip Dijkstra/Bellman, branch & bound) | Proba: timed TD-based mock + all formulas/lois usuelles | Light recall, cheat sheets. Sleep early |
| **Sat 02/01** | 07h30–09h15: RO formula recap. **10h RO, 11h45 Proba exams** | Done. | |

## 3. Per-module checklist (what "ready" means)

### Systèmes d'exploitation (Dec 25) — 13 sessions, TD1–TD9, TP1–TP6
- Linux files/dirs commands, permissions (chmod, umask), users and groups (`/etc/passwd`, `/etc/group`, see TD3 Ex4 corrigé), redirections, pipes, filters, processes, shell scripts.
- Be able to write short scripts (`if`, `for`, `while`, `read`, `$1`, `$#`) on paper, without a terminal.
- Ready when: you can do every TD without notes in under half the course time.

### UML (Dec 25) — 5 diagrams
- Cas d'utilisation (acteur principal/secondaire, include vs extend, règles dans la description textuelle).
- Classes (composition ◆ vs agrégation ◇, multiplicités, classe abstraite, classe-association, héritage).
- Séquence, états-transitions, activités (swimlanes, fork/join, décisions).
- The cheat-sheet quiz has 17 pages; I read the first 6 (use case + classes). Finish the remaining sections (séquence, états, activités) as self-test.
- Ready when: you can model one full case from a text in 20 min per diagram.

### Analyse 1 (Dec 28) — Ch1–Ch6
The corrigé you gave me (final of 10 Feb 2026, 1h30) shows the real pattern:

| Exo | Points | Topic |
|---|---|---|
| 1 | 4 | Suite récurrente `u(n+1)=f(u(n))` (identité, minoration, monotonie, limite) |
| 2 | 3 | TAF / IAF avec arctan |
| 3 | 3 | Prolongement par continuité + dérivabilité + croissances comparées |
| 4 | 6 | **DL à l'ordre 2, tangente et position, DL en +∞, asymptote** |
| 5 | 4 | **Courbe paramétrée : point stationnaire, p/q, rebroussement** |

So **DL + courbes paramétrées ≈ 10/20**. Spend half your Analyse time there.
- Know by heart: DL usuels (exp, cos, sin, ln(1+x), 1/(1-x), (1+x)^α, √(1+x), arctan), the table p/q parity for points critiques, the recipe for asymptote en ±∞ (DL de f(x)/x, h = 1/x).
- Practice: TD1–4 with corrections + `Tutorat_analyse_IA.pdf` redone cold.

### Algèbre 1 (Dec 28)
- Material: polynômes, factorisation, géométrie Rn, `cours (complet)`, TD1–4 + corrigés, `exam-blanc1` + corrigé, `Ex-revision` + corrigé.
- Do both mock papers timed. For each mistake write the missing technique on a flashcard.

### Programmation Web 2 (Dec 29)
- JS (CH2–CH4, CH6, memento objets JS), DOM, events, forms, CSS recap. TD1–3 JS, TD-CSS, TP1–5 with corrections.
- Theory risk, not practice risk: re-read the memento of properties/methods and write 5 mini-scripts by hand.

### Structures de données en C (Dec 29) — **no graph code** (teacher removed it)
- Séances 1–6 + 7–8 minus the graph parts. Listes simples, piles, files (tableau normale, circulaire, chaînée), tableaux dynamiques, pointeurs, malloc/free.
- Write `Liste_Simple`, `Pile`, `File` from scratch on paper: insert head/tail/position, delete, search, reverse, enfiler/défiler/circulaire.
- Skip: `TP GRAPHES 2026`, `TD_Graphes 2026`.

### Programmation C (S1) (Dec 31)
- TD1–7, TP1–2, correction images (`Correction tds/Td1–Td3`), `Cours du prof.pptx`, `typedef.c`.
- Do it by hand: loops, tables, strings, pointers, functions, structures. Don't mix it up with the S3 C data structures course.

### Recherche opérationnelle (Jan 2) — 90 min
Exam structure seen in the 4 past papers:
- **Simplexe (2 phases) + dual** ≈ 40–50 % of the paper. Dual must be solved *without* simplexe (complementary slackness).
- **Coupes de Gomory** (final tableau given) ≈ 20 %. You said only Gomory, no séparation (branch & bound).
- **PNL** (Ch3, Lagrange / KKT on a constraint) ≈ 20 %.
- **Flots**: Ford-Fulkerson is in `CF (26)`. **`CF (25)` also asked Klein (flot de coût minimum)**. Ask your teacher or check TD4&5 whether Klein is still in scope, and practice it anyway.
- **Out of scope per your teacher**: Dijkstra, Bellman, branch & bound. `CR (25)` Exo 4 (chemins optimaux) is therefore skippable.
- Files: `Ch1 PL`, `Ch2 PLNE`, `Ch3 PNL`, TD1–5 corrections, `Past exams/CF(25), CF(26), CR(25), CR(26)`.

### Probabilité & Statistique (Jan 2) — 90 min
- CH1–CH5 + TD1–TD5 (+ solutions). Whole semester **except** Khi², Student, Fisher, Cauchy.
- Build a one-page table: each loi usuelle (Bernoulli, binomiale, Poisson, géométrique, uniforme, exponentielle, normale) with P, E, V and when to use it, plus the normal table lookup procedure.
- Practice: redo every TD with corrections hidden.

## 4. Priority if you fall behind

Cut in this order (never cut the first line): 
1. Never cut: Analyse DL + courbes, Algèbre mock, Gomory/simplexe, Proba TDs, C by-hand.
2. Cut first: re-reading OS/UML/Web theory (you're at 17–19 already), RO PNL details, long TP reviews.

## 5. Daily end-of-day routine (10 min)
1. Write down 3 things you got wrong today.
2. Write tomorrow's first block on paper.
3. Phone away, bed.
