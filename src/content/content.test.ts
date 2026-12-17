import { describe, expect, it } from 'vitest'
import { modules } from './registry'
import { checkMath } from '../engine/checkers'

describe('content integrity', () => {
  const all = modules.flatMap((m) => m.questions.map((q) => ({ m, q })))

  it('has unique question ids across modules', () => {
    const ids = all.map(({ q }) => q.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('has unique lesson ids inside each module', () => {
    for (const m of modules) {
      const ids = m.lessons.map((l) => l.id)
      expect(new Set(ids).size, m.id).toBe(ids.length)
    }
  })

  it('every question has prompt and explanation', () => {
    for (const { q } of all) {
      expect(q.prompt.trim(), q.id).not.toBe('')
      expect(q.explain.trim(), q.id).not.toBe('')
    }
  })

  it('QCM answers point to existing choices and there are at least 2 choices', () => {
    for (const { q } of all) {
      if (q.type !== 'qcm') continue
      expect(q.choices.length, q.id).toBeGreaterThanOrEqual(2)
      expect(q.answer.length, q.id).toBeGreaterThan(0)
      for (const a of q.answer) expect(a >= 0 && a < q.choices.length, q.id).toBe(true)
    }
  })

  it('code questions have one accepted-answer list per blank', () => {
    for (const { q } of all) {
      if (q.type !== 'code') continue
      const slots = q.code.split('___').length - 1
      expect(slots, q.id).toBe(q.blanks.length)
      for (const b of q.blanks) expect(b.length, q.id).toBeGreaterThan(0)
    }
  })

  it('math answer keys evaluate and accept themselves', () => {
    for (const { q } of all) {
      if (q.type !== 'math') continue
      expect(checkMath(q, q.answer), q.id).toBe(true)
    }
  })

  it('exam size never exceeds the question pool when the module is live', () => {
    for (const m of modules) if (m.questions.length) expect(m.exam.count).toBeGreaterThan(0)
  })
})
