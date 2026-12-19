import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { QuestionCard } from '../components/QuestionCard'
import { PaperRunner } from '../components/PaperRunner'
import { ExamRunner } from '../components/ExamRunner'
import { emptyAnswer, grade, openPoints, type Answer } from '../engine/grade'
import { exercise, exercisePoints, fmtPoints, PAPER_TOPIC, paperItems, scoreItems } from '../engine/paper'
import type { OpenQ } from '../types'
import { EXAM_WINDOWS } from './plan'
import { modules } from './registry'

const WITH_PAPERS = ['os', 'uml', 'web2', 'sdc', 'ro', 'proba']
const papers = modules.flatMap((m) => (m.papers ?? []).map((p) => ({ m, p })))

const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3))

describe('mock papers', () => {
  it('gives two papers to every module that has past papers', () => {
    expect(modules.filter((m) => m.papers).map((m) => m.id).sort()).toEqual([...WITH_PAPERS].sort())
    for (const m of modules) if (m.papers) expect(m.papers.map((p) => p.title), m.id).toEqual(['Sujet 1', 'Sujet 2'])
  })

  it('every paper lasts 90 minutes and totals 20 points', () => {
    for (const { p } of papers) {
      expect(p.minutes, p.id).toBe(90)
      expect(p.exercises.reduce((s, e) => s + exercisePoints(e), 0), p.id).toBe(20)
    }
  })

  it('criteria are quarter points and every open item is worth their sum', () => {
    for (const { p } of papers)
      for (const { q, points } of paperItems(p)) {
        expect(points, q.id).toBeGreaterThan(0)
        if (q.type !== 'open') continue
        expect(points, q.id).toBe(openPoints(q))
        expect(q.criteria.length, q.id).toBeGreaterThanOrEqual(2)
        for (const c of q.criteria) expect(Number.isInteger(c.points * 4) && c.points > 0, `${q.id}: ${c.text}`).toBe(true)
      }
  })

  it('every paper question is also in Entraînement, with its statement', () => {
    for (const { m, p } of papers)
      for (const e of p.exercises)
        for (const { q } of e.items) {
          expect(m.questions, q.id).toContain(q)
          expect(q.topic).toBe(PAPER_TOPIC)
          expect(q.context).toBe(e.intro)
        }
  })

  it('the remaining pool still fills the random quiz', () => {
    for (const m of modules) {
      const pool = m.questions.filter((q) => q.topic !== PAPER_TOPIC)
      expect(pool.length, m.id).toBeGreaterThanOrEqual(m.exam.count)
      expect(m.exam.minutes, m.id).toBe(90)
    }
  })

  it('the schedule reserves 90 minutes for every exam', () => {
    for (const [id, w] of Object.entries(EXAM_WINDOWS)) expect(minutes(w.end) - minutes(w.start), id).toBe(90)
  })
})

describe('marking', () => {
  const open: OpenQ = {
    id: 'o', topic: 't', type: 'open', prompt: 'p', explain: 'e', solution: 's',
    criteria: [{ text: 'a', points: 2 }, { text: 'b', points: 0.5 }, { text: 'c', points: 0.5 }, { text: 'd', points: 2 }],
  }

  it('counts an open answer as right from 70 % of its points', () => {
    expect(grade(open, [])).toEqual({ correct: false, ratio: 0 })
    expect(grade(open, [0, 1, 2])).toEqual({ correct: false, ratio: 0.6 })
    expect(grade(open, [0, 3])).toEqual({ correct: true, ratio: 0.8 })
    expect(grade({ ...open, criteria: [{ text: 'a', points: 0.7 }, { text: 'b', points: 0.3 }] }, [0]).correct).toBe(true)
  })

  it('gives partial credit for code blanks and rounds to a quarter point', () => {
    const e = exercise('x', undefined, [
      [1, { id: 'c', type: 'code', language: 'c', prompt: 'p', explain: 'e', code: '___ ___ ___', blanks: [['a'], ['b'], ['c']] }],
      open,
    ])
    const answers: Record<string, Answer> = { c: ['a', 'x', ''], o: [0] }
    expect(scoreItems(e.items, answers)).toBe(2.25)
    expect(scoreItems(e.items, { c: ['a', 'b', 'c'], o: [0, 1, 2, 3] })).toBe(6)
    expect(fmtPoints(2.25)).toBe('2,25')
  })

  it('an empty copy scores 0 and a full one 20', () => {
    for (const { p } of papers) {
      const items = paperItems(p)
      const blank = Object.fromEntries(items.map(({ q }) => [q.id, emptyAnswer(q)]))
      expect(scoreItems(items, blank), p.id).toBe(0)
      const full = Object.fromEntries(
        items.map(({ q }) => [
          q.id,
          q.type === 'open' ? q.criteria.map((_, i) => i) : q.type === 'code' ? q.blanks.map((b) => b[0]) : q.answer,
        ]),
      )
      expect(scoreItems(items, full), p.id).toBe(20)
    }
  })
})

describe('paper screens', () => {
  it('never shows a model answer before hand-in', () => {
    for (const { m, p } of papers) {
      const out = renderToStaticMarkup(<PaperRunner mod={m} paper={p} onExit={() => {}} />)
      expect(out, p.id).not.toContain('Corrigé')
      expect(out, p.id).not.toContain('Barème')
      expect(out).toContain('90:00')
      for (const { q } of paperItems(p)) {
        if (q.type !== 'open') continue
        const card = renderToStaticMarkup(<QuestionCard q={q} />)
        expect(card, q.id).toContain('Voir le corrigé')
        expect(card, q.id).not.toContain('Barème : coche')
      }
    }
  })

  it('offers the papers only where they exist', () => {
    for (const m of modules) {
      const out = renderToStaticMarkup(<ExamRunner mod={m} />)
      expect(out.includes('Commencer le sujet 1'), m.id).toBe(!!m.papers)
      expect(out.includes('Quiz rapide'), m.id).toBe(!!m.papers)
    }
  })
})
