import type { Attempt, ExamRecord } from '../types'

const KEY = 's3rev:v1'
const DAY = 86_400_000
/** Review delay per Leitner box after a correct answer. */
const DELAYS = [0, DAY, 3 * DAY]

type Store = {
  attempts: Record<string, Attempt>
  exams: ExamRecord[]
}

function empty(): Store {
  return { attempts: {}, exams: [] }
}

export function load(): Store {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty()
    const s = JSON.parse(raw) as Store
    return { attempts: s.attempts ?? {}, exams: s.exams ?? [] }
  } catch {
    return empty()
  }
}

function save(s: Store) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    /* private mode or full quota: progress just won't persist */
  }
}

export function record(qid: string, correct: boolean, now = Date.now()): void {
  const s = load()
  const a: Attempt = s.attempts[qid] ?? { right: 0, wrong: 0, box: 0, due: 0, last: false }
  if (correct) {
    a.right += 1
    a.box = Math.min(2, a.box + 1) as 0 | 1 | 2
    a.due = now + DELAYS[a.box]
  } else {
    a.wrong += 1
    a.box = 0
    a.due = now
  }
  a.last = correct
  s.attempts[qid] = a
  save(s)
}

export function recordExam(e: ExamRecord): void {
  const s = load()
  s.exams.push(e)
  save(s)
}

/** A question is weak while it was failed and has not climbed back to box 2. */
export function isWeak(a: Attempt | undefined, now = Date.now()): boolean {
  return !!a && a.wrong > 0 && a.box < 2 && a.due <= now
}

export function resetAll(): void {
  save(empty())
}
