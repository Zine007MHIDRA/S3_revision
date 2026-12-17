import type { Question } from '../types'
import { checkCode, checkMath, checkQcm } from './checkers'

export type Answer = number[] | string[] | string

export function emptyAnswer(q: Question): Answer {
  if (q.type === 'qcm') return []
  if (q.type === 'code') return q.blanks.map(() => '')
  return ''
}

export type Grade = { correct: boolean; blanks?: boolean[] }

export function grade(q: Question, a: Answer): Grade {
  if (q.type === 'qcm') return { correct: checkQcm(q, a as number[]) }
  if (q.type === 'code') {
    const blanks = checkCode(q, a as string[])
    return { correct: blanks.every(Boolean), blanks }
  }
  return { correct: checkMath(q, a as string) }
}

export function isAnswered(q: Question, a: Answer): boolean {
  if (q.type === 'qcm') return (a as number[]).length > 0
  if (q.type === 'code') return (a as string[]).some((s) => s.trim() !== '')
  return (a as string).trim() !== ''
}
