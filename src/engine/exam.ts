import type { Question } from '../types'

/** Small seeded PRNG (mulberry32) so tests can be deterministic. */
export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function shuffle<T>(arr: T[], rand: () => number = Math.random): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Draw `count` questions, keeping the mix of question types close to the pool's
 * mix so a mock exam feels like the module, not like one lucky type.
 */
export function buildExam(pool: Question[], count: number, rand: () => number = Math.random): Question[] {
  const n = Math.min(count, pool.length)
  const byType = new Map<string, Question[]>()
  for (const q of pool) byType.set(q.type, [...(byType.get(q.type) ?? []), q])
  const picked: Question[] = []
  const groups = [...byType.values()].map((g) => shuffle(g, rand))
  // proportional allocation, largest remainder
  const quotas = groups.map((g) => (g.length / pool.length) * n)
  const base = quotas.map(Math.floor)
  let left = n - base.reduce((x, y) => x + y, 0)
  quotas
    .map((q, i) => ({ i, r: q - Math.floor(q) }))
    .sort((x, y) => y.r - x.r)
    .forEach(({ i }) => {
      if (left > 0 && base[i] < groups[i].length) {
        base[i]++
        left--
      }
    })
  groups.forEach((g, i) => picked.push(...g.slice(0, base[i])))
  // top up if rounding left gaps
  if (picked.length < n) {
    const rest = shuffle(pool.filter((q) => !picked.includes(q)), rand)
    picked.push(...rest.slice(0, n - picked.length))
  }
  return shuffle(picked, rand)
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds))
  const m = Math.floor(s / 60)
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}
