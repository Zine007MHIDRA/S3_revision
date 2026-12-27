/**
 * Day-by-day revision schedule, 17 Dec 2026 to 2 Jan 2027.
 * Built around the real timetable; `plan.test.ts` checks that no block overlaps an
 * exam, that every module gets a timed mock exam and its cheat sheet before its
 * own exam, and that no day is overloaded.
 */
export type PlanTab = 'cours' | 'pratique' | 'examen' | 'fiche' | 'methodes' | 'weak'

export type PlanBlock = {
  id: string
  start: string // HH:MM
  end: string // HH:MM
  moduleId?: string
  tab?: PlanTab
  title: string
  detail: string
}

export type PlanDay = {
  date: string // YYYY-MM-DD
  title: string
  note?: string
  /** Module ids whose exam is on this day (shown as a banner). */
  exams?: string[]
  blocks: PlanBlock[]
}

/** Exam windows from the timetable (start, end). Starts must equal `examAt` in the registry. */
export const EXAM_WINDOWS: Record<string, { date: string; start: string; end: string }> = {
  os: { date: '2026-12-25', start: '09:00', end: '10:30' },
  uml: { date: '2026-12-25', start: '10:45', end: '12:15' },
  algebre: { date: '2026-12-28', start: '14:00', end: '15:30' },
  analyse: { date: '2026-12-28', start: '15:45', end: '17:15' },
  web2: { date: '2026-12-29', start: '09:00', end: '10:30' },
  sdc: { date: '2026-12-29', start: '10:45', end: '12:15' },
  progc: { date: '2026-12-31', start: '10:45', end: '12:15' },
  ro: { date: '2027-01-02', start: '10:00', end: '11:30' },
  proba: { date: '2027-01-02', start: '11:45', end: '13:15' },
}

export const RULES = [
  'Un examen blanc est réussi à **14/20 ou plus**. En dessous : corrige, refais les questions ratées dans « Points faibles », et retente le lendemain.',
  'Chaque jour finit par **10 minutes de « Points faibles »** (les questions ratées reviennent après 1 puis 3 jours).',
  'Maths, code et RO : **sur papier**, jamais en lisant la correction avant d\'avoir essayé.',
  'La veille d\'un examen : **rien de nouveau**. Fiche, trois exercices types, dodo avant 23 h.',
  'Si tu prends du retard, coupe d\'abord : relecture OS/UML/Web 2 (déjà à 17-19), détails de PNL. **Ne coupe jamais** : DL et courbes (Analyse), mock Algèbre, simplexe et Gomory (RO), TD de Proba, code C à la main.',
]

export const plan: PlanDay[] = [
  {
    date: '2026-12-17',
    title: 'Jeudi 17 · lancement OS',
    note: 'Il est déjà l\'après-midi : deux blocs seulement.',
    blocks: [
      {
        id: 'd1217-1', start: '16:00', end: '18:30', moduleId: 'os', tab: 'cours',
        title: 'OS : Linux, chemins, fichiers, utilisateurs, droits',
        detail: 'Leçons 1 à 5, puis Entraînement sur les thèmes Droits, Utilisateurs, Inodes et liens. Refais à la main les `chmod` et `umask`.',
      },
      {
        id: 'd1217-2', start: '19:30', end: '21:30', moduleId: 'os', tab: 'cours',
        title: 'OS : redirections, filtres, grep, processus',
        detail: 'Leçons 6 à 8, puis Entraînement sur Redirections, Filtres, grep, Processus. Apprends l\'ordre `> f 2>&1` contre `2>&1 > f`.',
      },
    ],
  },
  {
    date: '2026-12-18',
    title: 'Vendredi 18 · fin OS, début UML, Analyse',
    blocks: [
      {
        id: 'd1218-1', start: '09:00', end: '12:00', moduleId: 'os', tab: 'pratique',
        title: 'OS : scripts, tests, boucles, fonctions, tableaux',
        detail: 'Leçons 9 et 10, puis tout l\'Entraînement OS. Écris les scripts sur papier avant de vérifier.',
      },
      {
        id: 'd1218-2', start: '14:00', end: '17:00', moduleId: 'uml', tab: 'cours',
        title: 'UML : cas d\'utilisation et diagramme de classes',
        detail: 'Leçons 1 et 2, puis Entraînement (thèmes Cas d\'utilisation, Classes). Retiens include contre extend, composition contre agrégation.',
      },
      {
        id: 'd1218-3', start: '18:00', end: '21:00', moduleId: 'analyse', tab: 'cours',
        title: 'Analyse : suites et continuité',
        detail: 'Leçons Suites et Continuité, puis Entraînement (Suites, Continuité, Réciproque). Rédige les récurrences u(n+1)=f(u(n)) sur papier.',
      },
    ],
  },
  {
    date: '2026-12-19',
    title: 'Samedi 19 · UML complet, Analyse',
    blocks: [
      {
        id: 'd1219-1', start: '09:00', end: '12:00', moduleId: 'uml', tab: 'cours',
        title: 'UML : séquence, états-transitions, activités',
        detail: 'Leçons 3 à 5, puis Entraînement (Séquence, États-transitions, Activités, Choix du diagramme).',
      },
      {
        id: 'd1219-2', start: '14:00', end: '17:00', moduleId: 'uml', tab: 'examen',
        title: 'UML : examen blanc chronométré',
        detail: 'Sujet 1 en 90 min sur papier (séquence, classes, activités), puis coche le barème du corrigé. Vise 14/20.',
      },
      {
        id: 'd1219-3', start: '18:00', end: '21:00', moduleId: 'analyse', tab: 'cours',
        title: 'Analyse : fonctions usuelles et dérivabilité',
        detail: 'Leçons Fonctions usuelles et Dérivabilité, puis Entraînement (Rolle et TAF, Hôpital, Dérivabilité, Leibniz).',
      },
    ],
  },
  {
    date: '2026-12-20',
    title: 'Dimanche 20 · Analyse (DL, courbes), début Algèbre',
    blocks: [
      {
        id: 'd1220-1', start: '09:00', end: '12:00', moduleId: 'analyse', tab: 'cours',
        title: 'Analyse : DL, tangente, asymptote',
        detail: 'Leçons DL usuels, Opérations, Tangente, Asymptote ; Entraînement (DL, Limites par DL, Tangente, Asymptote). Apprends les DL par cœur.',
      },
      {
        id: 'd1220-2', start: '14:00', end: '17:00', moduleId: 'analyse', tab: 'examen',
        title: 'Analyse : courbes paramétrées puis examen blanc',
        detail: 'Leçons Courbes (2), Entraînement Courbes, puis examen blanc de 90 min. Le tableau p/q doit être automatique.',
      },
      {
        id: 'd1220-3', start: '18:00', end: '21:00', moduleId: 'algebre', tab: 'cours',
        title: 'Algèbre : bases, hyperplans, projection',
        detail: 'Leçons 1 à 3, puis Entraînement (Dimension, Hyperplans, Droites et plans, Projection).',
      },
    ],
  },
  {
    date: '2026-12-21',
    title: 'Lundi 21 · Algèbre complet, SD en C',
    blocks: [
      {
        id: 'd1221-1', start: '09:00', end: '12:00', moduleId: 'algebre', tab: 'cours',
        title: 'Algèbre : barycentres, polynômes, éléments simples',
        detail: 'Leçons 4 à 6, puis Entraînement (Barycentres, Division euclidienne, Racines multiples, Taylor, Factorisation, Éléments simples).',
      },
      {
        id: 'd1221-2', start: '14:00', end: '17:00', moduleId: 'algebre', tab: 'examen',
        title: 'Algèbre : examen blanc chronométré',
        detail: '90 min, puis corrige. Note les techniques qui te manquent.',
      },
      {
        id: 'd1221-3', start: '18:00', end: '21:00', moduleId: 'sdc', tab: 'cours',
        title: 'SD en C : TAD, listes, piles, files',
        detail: 'Leçons 1 à 6, puis Entraînement (Listes, Piles, Files). Réécris `inserer_tete`, `empiler`, `enfiler` sur papier.',
      },
    ],
  },
  {
    date: '2026-12-22',
    title: 'Mardi 22 · SD en C (arbres), Web 2, Proba',
    blocks: [
      {
        id: 'd1222-1', start: '09:00', end: '12:00', moduleId: 'sdc', tab: 'cours',
        title: 'SD en C : arbres, ABR, tas',
        detail: 'Leçons 7 à 9, puis Entraînement (Arbres, ABR, Tas). Trace les parcours et les tas à la main.',
      },
      {
        id: 'd1222-2', start: '14:00', end: '17:00', moduleId: 'web2', tab: 'cours',
        title: 'Web 2 : HTML, CSS, JavaScript',
        detail: 'Leçons 1 à 5, puis Entraînement (Types, Opérateurs, Variables, Fermetures, map/filter/reduce, HTML, CSS).',
      },
      {
        id: 'd1222-3', start: '18:00', end: '21:00', moduleId: 'proba', tab: 'cours',
        title: 'Proba : statistique, dénombrement, probabilités',
        detail: 'Leçons 1 à 4, puis Entraînement (Stat descriptive, Régression, Dénombrement, Probabilités, Bayes).',
      },
    ],
  },
  {
    date: '2026-12-23',
    title: 'Mercredi 23 · Proba, RO, mocks OS et UML',
    blocks: [
      {
        id: 'd1223-1', start: '09:00', end: '12:00', moduleId: 'proba', tab: 'cours',
        title: 'Proba : variables discrètes et continues',
        detail: 'Leçons 5 et 6, puis Entraînement (Loi binomiale, Poisson, Géométrique, Loi normale, Approximation normale).',
      },
      {
        id: 'd1223-2', start: '14:00', end: '17:00', moduleId: 'ro', tab: 'cours',
        title: 'RO : formulation, simplexe, deux phases, dualité',
        detail: 'Leçons 1 à 4, puis Entraînement (Simplexe, Deux phases, Dualité). Refais le tableau du simplexe sur papier.',
      },
      {
        id: 'd1223-3', start: '18:00', end: '19:45', moduleId: 'os', tab: 'examen',
        title: 'OS : examen blanc (90 min)',
        detail: 'Sujet 1 chronométré, puis corrige. Note ce que tu rates : demain tu ne revois que ça.',
      },
      {
        id: 'd1223-4', start: '19:45', end: '21:45', moduleId: 'uml', tab: 'examen',
        title: 'UML : deuxième examen blanc (90 min)',
        detail: 'Sujet 2, même règle : 14/20 ou plus, sinon corrige les thèmes ratés demain matin.',
      },
    ],
  },
  {
    date: '2026-12-24',
    title: 'Jeudi 24 · veille d\'examen, révision légère',
    note: 'Rien de nouveau. Stop à 20 h, dodo avant 23 h.',
    blocks: [
      {
        id: 'd1224-1', start: '09:00', end: '11:30', moduleId: 'os', tab: 'fiche',
        title: 'OS : fiche, puis Points faibles',
        detail: 'Relis la fiche OS (permissions, redirections, `$?`, tests, `local`), puis refais tes erreurs des mocks.',
      },
      {
        id: 'd1224-2', start: '14:00', end: '16:30', moduleId: 'uml', tab: 'fiche',
        title: 'UML : fiche, puis Points faibles',
        detail: 'Relis la fiche UML (include/extend, composition, fragments, fork/join), puis refais tes erreurs.',
      },
      {
        id: 'd1224-3', start: '18:00', end: '19:30', tab: 'weak',
        title: 'Points faibles OS et UML, puis repos',
        detail: 'Dernier passage sur les questions ratées. Prépare ta journée de demain et couche-toi tôt.',
      },
    ],
  },
  {
    date: '2026-12-25',
    exams: ['os', 'uml'],
    title: 'Vendredi 25 · EXAMENS OS (9h) et UML (10h45)',
    note: 'Après l\'examen : repos jusqu\'à 15 h, puis reprise des maths.',
    blocks: [
      {
        id: 'd1225-1', start: '15:00', end: '17:30', moduleId: 'analyse', tab: 'pratique',
        title: 'Analyse : deuxième passage (DL et courbes)',
        detail: 'Entraînement filtré sur DL, Limites par DL, Courbes : nature. Fais-les sur papier.',
      },
      {
        id: 'd1225-2', start: '18:30', end: '20:30', moduleId: 'algebre', tab: 'pratique',
        title: 'Algèbre : deuxième passage',
        detail: 'Entraînement (Hyperplans, Projection, Division euclidienne, Éléments simples). Refais tes erreurs du mock.',
      },
    ],
  },
  {
    date: '2026-12-26',
    title: 'Samedi 26 · maths en profondeur, début Prog C',
    blocks: [
      {
        id: 'd1226-1', start: '09:00', end: '12:00', moduleId: 'analyse', tab: 'pratique',
        title: 'Analyse : drills DL, asymptotes, courbes',
        detail: 'Une vingtaine d\'exercices sur papier : DL (produit, composition), position tangente, asymptotes, nature des points critiques.',
      },
      {
        id: 'd1226-2', start: '14:00', end: '17:00', moduleId: 'algebre', tab: 'pratique',
        title: 'Algèbre : drills polynômes et éléments simples',
        detail: 'Restes de division par (x-a)², multiplicités, racines complexes, décompositions avec parité.',
      },
      {
        id: 'd1226-3', start: '18:00', end: '21:00', moduleId: 'progc', tab: 'cours',
        title: 'Prog C : bases, conditions, boucles, fonctions',
        detail: 'Leçons 1 à 4, puis Entraînement (Opérateurs, Entrées-sorties, Boucles, Récursivité, Portée). Trace les `a++` et `++a`.',
      },
    ],
  },
  {
    date: '2026-12-27',
    title: 'Dimanche 27 · mocks Analyse et Algèbre',
    note: 'Couche-toi tôt : le gros jour est demain.',
    blocks: [
      {
        id: 'd1227-1', start: '09:00', end: '11:30', moduleId: 'analyse', tab: 'examen',
        title: 'Analyse : examen blanc (90 min) et corrections',
        detail: 'Si tu fais moins de 14/20, refais les questions ratées puis un deuxième examen blanc ce soir.',
      },
      {
        id: 'd1227-2', start: '14:00', end: '16:30', moduleId: 'algebre', tab: 'examen',
        title: 'Algèbre : examen blanc (90 min) et corrections',
        detail: 'Sujet 2, même règle : 14/20 ou plus, sinon deuxième essai.',
      },
      {
        id: 'd1227-3', start: '18:00', end: '19:15', moduleId: 'analyse', tab: 'fiche',
        title: 'Fiche Analyse',
        detail: 'Relis la fiche et les rédactions modèles de l\'onglet Méthodes. Écris sur une feuille les DL usuels et le tableau p/q de mémoire.',
      },
      {
        id: 'd1227-4', start: '19:15', end: '20:30', moduleId: 'algebre', tab: 'fiche',
        title: 'Fiche Algèbre, puis Points faibles',
        detail: 'Relis la fiche et l\'onglet Méthodes (distance, projection, reste par (x-a)², éléments simples), puis 10 minutes de Points faibles.',
      },
    ],
  },
  {
    date: '2026-12-28',
    exams: ['algebre', 'analyse'],
    title: 'Lundi 28 · EXAMENS Algèbre (14h) et Analyse (15h45)',
    note: 'Pas de cours nouveau le matin. Le soir : SD en C et Web 2 pour demain.',
    blocks: [
      {
        id: 'd1228-1', start: '08:30', end: '10:00', moduleId: 'algebre', tab: 'fiche',
        title: 'Algèbre : fiche et deux exercices types',
        detail: 'Relis la fiche, puis rédige un exercice hyperplan/projection et un exercice polynômes ou éléments simples. Compare avec l\'onglet Méthodes.',
      },
      {
        id: 'd1228-1b', start: '10:00', end: '11:30', moduleId: 'analyse', tab: 'fiche',
        title: 'Analyse : fiche et deux exercices types',
        detail: 'Relis la fiche, puis rédige un exercice DL + asymptote et un exercice de courbe paramétrée (point critique). Compare avec l\'onglet Méthodes.',
      },
      {
        id: 'd1228-2', start: '18:30', end: '20:00', moduleId: 'sdc', tab: 'examen',
        title: 'SD en C : examen blanc (90 min)',
        detail: 'Code à la main. Corrige avec l\'onglet Méthodes et note les structures où tu hésites (files circulaires, ABR, tas).',
      },
      {
        id: 'd1228-3', start: '20:00', end: '21:30', moduleId: 'web2', tab: 'examen',
        title: 'Web 2 : examen blanc (90 min)',
        detail: 'Puis corrige avec l\'onglet Méthodes. Dernière relecture légère, couche-toi avant 23 h.',
      },
    ],
  },
  {
    date: '2026-12-29',
    exams: ['web2', 'sdc'],
    title: 'Mardi 29 · EXAMENS Web 2 (9h) et SD en C (10h45)',
    note: 'Fiches du matin, examens, repos, puis Prog C.',
    blocks: [
      {
        id: 'd1229-1', start: '07:30', end: '08:10', moduleId: 'web2', tab: 'fiche',
        title: 'Fiche Web 2',
        detail: 'Une lecture, rien de nouveau (typeof, ==, closures, bubbling, preventDefault).',
      },
      {
        id: 'd1229-2', start: '08:10', end: '08:50', moduleId: 'sdc', tab: 'fiche',
        title: 'Fiche SD en C',
        detail: 'Une lecture (piles, files circulaires, parcours, suppression ABR, tas).',
      },
      {
        id: 'd1229-3', start: '15:00', end: '17:30', moduleId: 'progc', tab: 'cours',
        title: 'Prog C : tableaux, pointeurs, malloc, structures',
        detail: 'Leçons 5 à 7, puis Entraînement (Tableaux, Pointeurs, Allocation dynamique, Pointeurs de fonctions, Structures).',
      },
      {
        id: 'd1229-4', start: '18:30', end: '21:00', moduleId: 'progc', tab: 'examen',
        title: 'Prog C : examen blanc (90 min)',
        detail: 'Puis corrige. Ne touche plus à Web 2 ni à SD en C.',
      },
    ],
  },
  {
    date: '2026-12-30',
    title: 'Mercredi 30 · Prog C, Proba, RO',
    blocks: [
      {
        id: 'd1230-1', start: '09:00', end: '12:00', moduleId: 'progc', tab: 'pratique',
        title: 'Prog C : exercices à la main',
        detail: 'Onglet Méthodes : cache la rédaction modèle, écris la tienne, compare. Pointeurs, tableaux (miroir, rotation, max), récursivité, tableaux de pointeurs de fonctions.',
      },
      {
        id: 'd1230-2', start: '14:00', end: '17:00', moduleId: 'proba', tab: 'pratique',
        title: 'Proba : Entraînement complet puis examen blanc',
        detail: 'Lis l\'onglet Méthodes, passe toutes les questions (lois usuelles, Bayes, approximations normales), puis un examen blanc.',
      },
      {
        id: 'd1230-3', start: '18:00', end: '21:00', moduleId: 'ro', tab: 'cours',
        title: 'RO : Gomory, PNL, flots',
        detail: 'Leçons 5 à 7, puis Entraînement (Gomory, PNL, KKT, Flots, Klein). Refais une coupe de Gomory complète sur papier.',
      },
    ],
  },
  {
    date: '2026-12-31',
    exams: ['progc'],
    title: 'Jeudi 31 · EXAMEN Prog C (10h45), puis RO',
    note: 'Prog C le matin, RO l\'après-midi. Soirée de Nouvel An : fais court.',
    blocks: [
      {
        id: 'd1231-1', start: '07:30', end: '09:45', moduleId: 'progc', tab: 'fiche',
        title: 'Prog C : fiche, Points faibles, deux exercices types',
        detail: 'Relis la fiche, refais tes erreurs du mock, et un exercice de pointeurs de fonctions et un de tableau.',
      },
      {
        id: 'd1231-2', start: '14:30', end: '17:30', moduleId: 'ro', tab: 'pratique',
        title: 'RO : Entraînement simplexe, dualité, Gomory',
        detail: 'Les questions de calcul d\'abord (simplexe, dual sans simplexe, coupe de Gomory), sur papier, rédigées comme dans l\'onglet Méthodes.',
      },
      {
        id: 'd1231-3', start: '18:30', end: '20:30', moduleId: 'ro', tab: 'examen',
        title: 'RO : examen blanc (90 min)',
        detail: 'Chronométré. Corrige ensuite ; note les méthodes à refaire demain.',
      },
    ],
  },
  {
    date: '2027-01-01',
    title: 'Vendredi 1er janvier · RO et Proba, dernières mises au point',
    blocks: [
      {
        id: 'd0101-1', start: '09:00', end: '12:00', moduleId: 'ro', tab: 'pratique',
        title: 'RO : points faibles, flots, PNL',
        detail: 'Refais ce que tu as raté hier, puis Ford-Fulkerson et Klein sur papier, KKT.',
      },
      {
        id: 'd0101-2', start: '14:00', end: '17:00', moduleId: 'proba', tab: 'examen',
        title: 'Proba : deux examens blancs et Points faibles',
        detail: 'Deux examens blancs de suite avec correction. Surveille les lois usuelles et les lectures de table.',
      },
      {
        id: 'd0101-3', start: '18:00', end: '19:00', moduleId: 'ro', tab: 'fiche',
        title: 'Fiche RO',
        detail: 'Relis la fiche et l\'onglet Méthodes, puis une coupe de Gomory et un flot de coût minimal sur papier.',
      },
      {
        id: 'd0101-4', start: '19:00', end: '20:00', moduleId: 'proba', tab: 'fiche',
        title: 'Fiche Proba, puis repos',
        detail: 'Relis la fiche et les rédactions modèles de l\'onglet Méthodes, prépare tes affaires et couche-toi avant 23 h.',
      },
    ],
  },
  {
    date: '2027-01-02',
    exams: ['ro', 'proba'],
    title: 'Samedi 2 · EXAMENS RO (10h) et Proba (11h45)',
    note: 'Dernier jour. Une lecture de fiche, et tu y vas.',
    blocks: [
      {
        id: 'd0102-1', start: '07:30', end: '08:30', moduleId: 'ro', tab: 'fiche',
        title: 'Fiche RO',
        detail: 'Simplexe, dual sans simplexe, Gomory, KKT, Ford-Fulkerson et Klein. Rien de nouveau.',
      },
      {
        id: 'd0102-2', start: '08:30', end: '09:30', moduleId: 'proba', tab: 'fiche',
        title: 'Fiche Proba',
        detail: 'Lois usuelles, Bayes, approximations normales et conditions.',
      },
    ],
  },
]
