import { describe, expect, it } from 'vitest'
import { buildExam, formatClock, rng } from './exam'
import type { Question } from '../types'

const mk = (id: string, type: 'qcm' | 'math' | 'code'): Question =>
  ({ id, type, topic: 't', prompt: '', explain: '' }) as unknown as Question

describe('buildExam', () => {
  const pool = [
    ...Array.from({ length: 10 }, (_, i) => mk(`q${i}`, 'qcm')),
    ...Array.from({ length: 6 }, (_, i) => mk(`m${i}`, 'math')),
    ...Array.from({ length: 4 }, (_, i) => mk(`c${i}`, 'code')),
  ]
  it('returns the requested size with unique questions', () => {
    const e = buildExam(pool, 10, rng(1))
    expect(e).toHaveLength(10)
    expect(new Set(e.map((q) => q.id)).size).toBe(10)
  })
  it('keeps the type mix proportional', () => {
    const e = buildExam(pool, 10, rng(7))
    expect(e.filter((q) => q.type === 'qcm')).toHaveLength(5)
    expect(e.filter((q) => q.type === 'math')).toHaveLength(3)
    expect(e.filter((q) => q.type === 'code')).toHaveLength(2)
  })
  it('never asks for more than the pool', () => {
    expect(buildExam(pool, 99, rng(3))).toHaveLength(20)
  })
})

describe('formatClock', () => {
  it('formats mm:ss', () => {
    expect(formatClock(90)).toBe('01:30')
    expect(formatClock(-5)).toBe('00:00')
  })
})
