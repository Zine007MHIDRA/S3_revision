import type { Exercise, Figure, Paper, PaperItem, Question } from '../types'
import { grade, openPoints, type Answer } from './grade'

/** Topic shared by every past-paper-style question, so Entraînement can filter on it. */
export const PAPER_TOPIC = 'Type examen'

type Bare<Q> = Q extends Question ? Omit<Q, 'topic' | 'context' | 'contextFigure'> : never
type Draft = Bare<Question>
type DraftItem = Draft | [points: number, q: Draft]

/**
 * Build an exercise. Open questions are worth the sum of their criteria; the others
 * need an explicit `[points, question]`. The statement is copied on each question so
 * that it still makes sense alone in Entraînement.
 */
export function exercise(title: string, intro: string | undefined, drafts: DraftItem[], figure?: Figure): Exercise {
  const items: PaperItem[] = drafts.map((d) => {
    const [points, draft] = Array.isArray(d) ? d : [undefined, d]
    const q = { ...draft, topic: PAPER_TOPIC, context: intro, contextFigure: figure } as Question
    if (q.type === 'open') return { q, points: openPoints(q) }
    if (points === undefined) throw new Error(`${q.id}: points manquants`)
    return { q, points }
  })
  return { title, intro, figure, items }
}

export const paperItems = (p: Paper): PaperItem[] => p.exercises.flatMap((e) => e.items)
export const paperQuestions = (ps: Paper[]): Question[] => ps.flatMap((p) => paperItems(p).map((i) => i.q))
export const exercisePoints = (e: Exercise): number => e.items.reduce((s, i) => s + i.points, 0)

/** Points earned, rounded to a quarter point like a real mark. */
export function scoreItems(items: PaperItem[], answers: Record<string, Answer>): number {
  const raw = items.reduce((s, { q, points }) => s + points * grade(q, answers[q.id]).ratio, 0)
  return Math.round(raw * 4) / 4
}

export const fmtPoints = (n: number): string => String(Math.round(n * 100) / 100).replace('.', ',')
