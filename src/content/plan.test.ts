import { describe, expect, it } from 'vitest'
import { EXAM_WINDOWS, plan, RULES, type PlanBlock } from './plan'
import { modules } from './registry'

const mins = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}
const stamp = (date: string, hhmm: string) => `${date}T${hhmm}`

describe('revision schedule', () => {
  it('covers every day from 17 Dec 2026 to 2 Jan 2027, in order, without gaps', () => {
    const expected: string[] = []
    for (let d = new Date('2026-12-17T12:00:00Z'); d <= new Date('2027-01-02T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1))
      expected.push(d.toISOString().slice(0, 10))
    expect(plan.map((p) => p.date)).toEqual(expected)
  })

  it('has well-formed, unique, non-overlapping blocks inside a humane day', () => {
    const ids = new Set<string>()
    for (const day of plan) {
      const sorted = [...day.blocks].sort((a, b) => mins(a.start) - mins(b.start))
      let prevEnd = -1
      let total = 0
      for (const b of sorted) {
        expect(b.start, b.id).toMatch(/^\d\d:\d\d$/)
        expect(b.end, b.id).toMatch(/^\d\d:\d\d$/)
        expect(mins(b.start), `${b.id} start < end`).toBeLessThan(mins(b.end))
        expect(mins(b.start), `${b.id} not before 07:00`).toBeGreaterThanOrEqual(mins('07:00'))
        expect(mins(b.end), `${b.id} not after 22:00`).toBeLessThanOrEqual(mins('22:00'))
        expect(mins(b.start), `${b.id} overlaps previous block`).toBeGreaterThanOrEqual(prevEnd)
        prevEnd = mins(b.end)
        total += mins(b.end) - mins(b.start)
        expect(ids.has(b.id), `duplicate id ${b.id}`).toBe(false)
        ids.add(b.id)
      }
      expect(total, `${day.date} total study minutes`).toBeLessThanOrEqual(600)
    }
  })

  it('links every block to a module tab that has content', () => {
    for (const day of plan)
      for (const b of day.blocks) {
        if (b.tab === 'weak') continue
        expect(b.moduleId, `${b.id} needs a module`).toBeTruthy()
        const m = modules.find((x) => x.id === b.moduleId)
        expect(m, `${b.id}: unknown module ${b.moduleId}`).toBeTruthy()
        if (b.tab === 'fiche') expect(m!.cheatsheet, `${b.id}: ${m!.id} has no cheat sheet`).toBeTruthy()
        if (b.tab === 'methodes') expect(m!.methods?.length, `${b.id}: ${m!.id} has no methods`).toBeGreaterThan(0)
        if (b.tab === 'pratique' || b.tab === 'examen') expect(m!.questions.length, `${b.id}`).toBeGreaterThan(0)
        if (b.tab === 'cours') expect(m!.lessons.length, `${b.id}`).toBeGreaterThan(0)
      }
  })

  it('uses the real exam times from the timetable', () => {
    for (const m of modules) {
      const w = EXAM_WINDOWS[m.id]
      expect(w, `${m.id} has an exam window`).toBeTruthy()
      expect(stamp(w.date, w.start), `${m.id} start equals registry examAt`).toBe(m.examAt)
      expect(mins(w.end), `${m.id}`).toBeGreaterThan(mins(w.start))
    }
  })

  it('never schedules study during an exam morning/afternoon and lists the exams of each day', () => {
    for (const day of plan) {
      const todays = Object.entries(EXAM_WINDOWS).filter(([, w]) => w.date === day.date)
      expect((day.exams ?? []).slice().sort(), `${day.date} exam banner`).toEqual(todays.map(([id]) => id).sort())
      if (todays.length === 0) continue
      const first = Math.min(...todays.map(([, w]) => mins(w.start)))
      const last = Math.max(...todays.map(([, w]) => mins(w.end)))
      for (const b of day.blocks)
        expect(mins(b.end) <= first || mins(b.start) >= last, `${b.id} (${b.start}-${b.end}) overlaps the exams ${first}-${last}`).toBe(true)
    }
  })

  it('gives every module a timed mock exam and its cheat sheet before its own exam', () => {
    const before = (b: PlanBlock, date: string, moduleId: string) => {
      const w = EXAM_WINDOWS[moduleId]
      return date < w.date || (date === w.date && mins(b.end) <= mins(w.start))
    }
    for (const m of modules) {
      const mine: { b: PlanBlock; date: string }[] = plan.flatMap((d) => d.blocks.filter((b) => b.moduleId === m.id).map((b) => ({ b, date: d.date })))
      expect(mine.length, `${m.id} blocks`).toBeGreaterThanOrEqual(3)
      for (const tab of ['examen', 'fiche'] as const)
        expect(mine.some(({ b, date }) => b.tab === tab && before(b, date, m.id)), `${m.id}: ${tab} block before the exam`).toBe(true)
      expect(mine.some(({ b }) => b.tab === 'cours' || b.tab === 'pratique'), `${m.id} has study blocks`).toBe(true)
    }
  })

  it('has rules for the student', () => {
    expect(RULES.length).toBeGreaterThanOrEqual(4)
  })
})
