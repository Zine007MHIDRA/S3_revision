export type QBase = {
  id: string
  /** Short topic tag, shown as a chip and used for filtering. */
  topic: string
  /** Rich text: **bold**, `code`, $inline math$, $$display math$$. */
  prompt: string
  explain: string
  /** Shared statement of the exam exercise the question belongs to, shown above the prompt. */
  context?: string
  contextFigure?: Figure
}

export type Figure = { src: string; alt: string }

export type QCM = QBase & {
  type: 'qcm'
  choices: string[]
  /** Indices of correct choices. More than one makes it multi-select. */
  answer: number[]
}

export type CodeQ = QBase & {
  type: 'code'
  language: string
  /** Code with `___` marking each blank, in order. */
  code: string
  /** Accepted answers for each blank (after normalisation). */
  blanks: string[][]
}

export type MathQ = QBase & {
  type: 'math'
  /** Reference answer as a mathjs expression. */
  answer: string
  /** Variables when the answer is a function (checked at random points). */
  vars?: string[]
  /**
   * Absolute tolerance for numeric answers (e.g. 0.0006 when the student reads a
   * probability from a table rounded to 4 decimals). Default: relative 1e-6.
   */
  tol?: number
  hint?: string
}

/** Worked on paper, then self-marked against a model answer. */
export type OpenQ = QBase & {
  type: 'open'
  /** Rich text, revealed only once the work is done. */
  solution: string
  solutionFigure?: Figure
  criteria: { text: string; points: number }[]
}

export type Question = QCM | CodeQ | MathQ | OpenQ

export type PaperItem = { q: Question; points: number }

export type Exercise = {
  title: string
  intro?: string
  figure?: Figure
  items: PaperItem[]
}

/** A fixed mock exam marked out of 20, built like the module's real papers. */
export type Paper = {
  id: string
  title: string
  /** What the paper trains, in one line. */
  summary: string
  minutes: number
  exercises: Exercise[]
}

export type Lesson = {
  id: string
  title: string
  body: string
}

/** One exam question type: how to spot it, solve it and write it up. All fields are rich text. */
export type Method = {
  id: string
  title: string
  /** Wording of the exam that signals this type. */
  spot: string
  formulas: string
  steps: string
  statement: string
  /** Full answer, written as it should appear on the exam paper. */
  answer: string
  traps: string
}

export type SheetFigure = {
  /** Heading the figure is grouped under; figures of a section must be consecutive. */
  section: string
  /** Lesson whose card also shows the figure. */
  lessonId: string
  src: string
  alt: string
  /** Inline rich text. */
  caption: string
  /** Dense diagram: takes the full width instead of half. */
  large?: boolean
}

export type SheetFigures = {
  title: string
  credit: string
  items: SheetFigure[]
}

export type ModuleDef = {
  id: string
  title: string
  short: string
  /** ISO local date-time of the exam. */
  examAt: string
  wave: 0 | 1 | 2 | 3
  color: string
  /** Tell the student what is deliberately out of the exam. */
  outOfScope?: string[]
  lessons: Lesson[]
  /** Exam question types with a model written answer. */
  methods?: Method[]
  /** General rules for writing answers in this module, shown above the methods. */
  methodsIntro?: string
  /** Heading of the « Formules » part when the module is about code. */
  formulasLabel?: string
  /** One-page printable summary (rich text with `### ` section headings). */
  cheatsheet?: string
  /** Illustrated pages shown after the cheat sheet. */
  figures?: SheetFigures
  questions: Question[]
  /** Fixed mock papers; their questions are also part of `questions`. */
  papers?: Paper[]
  exam: { minutes: number; count: number }
}

export type Attempt = {
  right: number
  wrong: number
  /** Leitner box: 0 = failed recently, 2 = mastered. */
  box: 0 | 1 | 2
  /** Epoch ms when the question is due again. */
  due: number
  last: boolean
}

export type ExamRecord = {
  moduleId: string
  /** Title of the fixed paper; absent for a random quiz. */
  paper?: string
  score: number
  total: number
  at: number
  seconds: number
}
