import type { OpenQ, Question } from '../types'
import { checkCode, checkMath, checkQcm } from './checkers'

export type Answer = number[] | string[] | string

/** Share of the points from which a paper exercise counts as right (14/20). */
export const OPEN_PASS = 0.7

export function emptyAnswer(q: Question): Answer {
  if (q.type === 'qcm' || q.type === 'open') return []
  if (q.type === 'code') return q.blanks.map(() => '')
  return ''
}

export type Grade = {
  correct: boolean
  /** Share of the points earned, from 0 to 1. */
  ratio: number
  blanks?: boolean[]
}

const allOrNothing = (correct: boolean): Grade => ({ correct, ratio: correct ? 1 : 0 })

/** Points of the ticked criteria, or of all of them when `ticked` is omitted. */
export function openPoints(q: OpenQ, ticked?: number[]): number {
  return q.criteria.reduce((s, c, i) => (!ticked || ticked.includes(i) ? s + c.points : s), 0)
}

export function grade(q: Question, a: Answer): Grade {
  if (q.type === 'qcm') return allOrNothing(checkQcm(q, a as number[]))
  if (q.type === 'code') {
    const blanks = checkCode(q, a as string[])
    return { correct: blanks.every(Boolean), ratio: blanks.filter(Boolean).length / blanks.length, blanks }
  }
  if (q.type === 'open') {
    const ratio = openPoints(q, a as number[]) / openPoints(q)
    return { correct: ratio >= OPEN_PASS - 1e-9, ratio }
  }
  return allOrNothing(checkMath(q, a as string))
}

export function isAnswered(q: Question, a: Answer): boolean {
  if (q.type === 'qcm' || q.type === 'open') return (a as number[]).length > 0
  if (q.type === 'code') return (a as string[]).some((s) => s.trim() !== '')
  return (a as string).trim() !== ''
}
