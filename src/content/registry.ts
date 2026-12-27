import type { ModuleDef } from '../types'
import { paperQuestions } from '../engine/paper'
import { papers as osPapers } from './os/exam'
import { papers as umlPapers } from './uml/exam'
import { papers as probaPapers } from './proba/exam'
import { papers as roPapers } from './ro/exam'
import { papers as sdcPapers } from './sdc/exam'
import { papers as web2Papers } from './web2/exam'
import { cheatsheet as osSheet } from './os/cheatsheet'
import { cheatsheet as umlSheet } from './uml/cheatsheet'
import { figures as umlFigures } from './uml/figures'
import { cheatsheet as algebreSheet } from './algebre/cheatsheet'
import { cheatsheet as analyseSheet } from './analyse/cheatsheet'
import { cheatsheet as web2Sheet } from './web2/cheatsheet'
import { cheatsheet as sdcSheet } from './sdc/cheatsheet'
import { cheatsheet as progcSheet } from './progc/cheatsheet'
import { cheatsheet as roSheet } from './ro/cheatsheet'
import { cheatsheet as probaSheet } from './proba/cheatsheet'
import { methods as analyseMethods, methodsIntro as analyseMethodsIntro } from './analyse/methods'
import { methods as algebreMethods, methodsIntro as algebreMethodsIntro } from './algebre/methods'
import { methods as probaMethods, methodsIntro as probaMethodsIntro } from './proba/methods'
import { methods as roMethods, methodsIntro as roMethodsIntro } from './ro/methods'
import { methods as web2Methods, methodsIntro as web2MethodsIntro } from './web2/methods'
import { methods as sdcMethods, methodsIntro as sdcMethodsIntro } from './sdc/methods'
import { methods as progcMethods, methodsIntro as progcMethodsIntro } from './progc/methods'
import { lessons as analyseDlLessons } from './analyse/lessons'
import { lessonsCours as analyseCoursLessons } from './analyse/lessons-cours'
import { questions as analyseDlQuestions } from './analyse/questions'
import { questionsCours as analyseCoursQuestions } from './analyse/questions-cours'
import { lessons as algLessons } from './algebre/lessons'
import { questions as algQuestions } from './algebre/questions'
import { lessons as osLessons } from './os/lessons'
import { questions as osQuestions } from './os/questions'
import { lessons as umlLessons } from './uml/lessons'
import { questions as umlQuestions } from './uml/questions'
import { lessons as pcLessons } from './progc/lessons'
import { questions as pcQuestions } from './progc/questions'
import { lessons as web2Lessons } from './web2/lessons'
import { questions as web2Questions } from './web2/questions'
import { lessons as roLessons } from './ro/lessons'
import { questions as roQuestions } from './ro/questions'
import { lessons as probaLessons } from './proba/lessons'
import { questions as probaQuestions } from './proba/questions'
import { lessons as sdcLessons } from './sdc/lessons'
import { questions as sdcQuestions } from './sdc/questions'

/**
 * All nine modules are live (OS, UML, Algèbre 1, Analyse 1, Web 2, SD en C,
 * Prog C, RO, Proba).
 */
export const modules: ModuleDef[] = [
  {
    id: 'os',
    title: "Systèmes d'exploitation",
    short: 'OS',
    examAt: '2026-12-25T09:00',
    wave: 1,
    color: '#0ea5e9',
    lessons: osLessons,
    cheatsheet: osSheet,
    questions: [...osQuestions, ...paperQuestions(osPapers)],
    papers: osPapers,
    exam: { minutes: 90, count: 25 },
  },
  {
    id: 'uml',
    title: 'Modélisation orientée objet en UML',
    short: 'UML',
    examAt: '2026-12-25T10:45',
    wave: 1,
    color: '#8b5cf6',
    lessons: umlLessons,
    cheatsheet: umlSheet,
    figures: umlFigures,
    questions: [...umlQuestions, ...paperQuestions(umlPapers)],
    papers: umlPapers,
    exam: { minutes: 90, count: 25 },
  },
  {
    id: 'algebre',
    title: 'Algèbre 1 (S1)',
    short: 'Algèbre 1',
    examAt: '2026-12-28T14:00',
    wave: 1,
    color: '#f43f5e',
    lessons: algLessons,
    methods: algebreMethods,
    methodsIntro: algebreMethodsIntro,
    cheatsheet: algebreSheet,
    questions: algQuestions,
    exam: { minutes: 90, count: 16 },
  },
  {
    id: 'analyse',
    title: 'Analyse 1 (S1)',
    short: 'Analyse 1',
    examAt: '2026-12-28T15:45',
    wave: 1,
    color: '#f59e0b',
    lessons: [...analyseCoursLessons, ...analyseDlLessons],
    methods: analyseMethods,
    methodsIntro: analyseMethodsIntro,
    cheatsheet: analyseSheet,
    questions: [...analyseCoursQuestions, ...analyseDlQuestions],
    exam: { minutes: 90, count: 18 },
  },
  {
    id: 'web2',
    title: 'Programmation Web 2',
    short: 'Web 2',
    examAt: '2026-12-29T09:00',
    wave: 2,
    color: '#10b981',
    lessons: web2Lessons,
    methods: web2Methods,
    methodsIntro: web2MethodsIntro,
    formulasLabel: 'À connaître par cœur',
    cheatsheet: web2Sheet,
    questions: [...web2Questions, ...paperQuestions(web2Papers)],
    papers: web2Papers,
    exam: { minutes: 90, count: 20 },
  },
  {
    id: 'sdc',
    title: 'Structures de données en C',
    short: 'SD en C',
    examAt: '2026-12-29T10:45',
    wave: 2,
    color: '#06b6d4',
    outOfScope: ['Code des graphes (retiré par le prof)'],
    lessons: sdcLessons,
    methods: sdcMethods,
    methodsIntro: sdcMethodsIntro,
    formulasLabel: 'À connaître par cœur',
    cheatsheet: sdcSheet,
    questions: [...sdcQuestions, ...paperQuestions(sdcPapers)],
    papers: sdcPapers,
    exam: { minutes: 90, count: 20 },
  },
  {
    id: 'progc',
    title: 'Programmation C (S1)',
    short: 'Prog C',
    examAt: '2026-12-31T10:45',
    wave: 2,
    color: '#64748b',
    lessons: pcLessons,
    methods: progcMethods,
    methodsIntro: progcMethodsIntro,
    formulasLabel: 'À connaître par cœur',
    cheatsheet: progcSheet,
    questions: pcQuestions,
    exam: { minutes: 90, count: 20 },
  },
  {
    id: 'ro',
    title: 'Recherche opérationnelle',
    short: 'RO',
    examAt: '2027-01-02T10:00',
    wave: 3,
    color: '#ec4899',
    outOfScope: ['Méthode de séparation (branch & bound)', 'Dijkstra et Bellman', 'Les flots restent au programme'],
    lessons: roLessons,
    methods: roMethods,
    methodsIntro: roMethodsIntro,
    cheatsheet: roSheet,
    questions: [...roQuestions, ...paperQuestions(roPapers)],
    papers: roPapers,
    exam: { minutes: 90, count: 14 },
  },
  {
    id: 'proba',
    title: 'Probabilité et Statistique',
    short: 'Proba',
    examAt: '2027-01-02T11:45',
    wave: 3,
    color: '#84cc16',
    outOfScope: ['Lois du Khi-deux, de Student, de Fisher et de Cauchy'],
    lessons: probaLessons,
    methods: probaMethods,
    methodsIntro: probaMethodsIntro,
    cheatsheet: probaSheet,
    questions: [...probaQuestions, ...paperQuestions(probaPapers)],
    papers: probaPapers,
    exam: { minutes: 90, count: 20 },
  },
]

export const byId = (id: string) => modules.find((m) => m.id === id)

export const allQuestions = () => modules.flatMap((m) => m.questions.map((q) => ({ q, mod: m })))
