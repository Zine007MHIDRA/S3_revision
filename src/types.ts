export type QBase = {
  id: string
  /** Short topic tag, shown as a chip and used for filtering. */
  topic: string
  /** Rich text: **bold**, `code`, $inline math$, $$display math$$. */
  prompt: string
  explain: string
}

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

export type Question = QCM | CodeQ | MathQ

export type Lesson = {
  id: string
  title: string
  body: string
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
  /** One-page printable summary (rich text with `### ` section headings). */
  cheatsheet?: string
  /** Illustrated pages shown after the cheat sheet. */
  figures?: SheetFigures
  questions: Question[]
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
  score: number
  total: number
  at: number
  seconds: number
}
