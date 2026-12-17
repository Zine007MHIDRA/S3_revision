import { compile } from 'mathjs'
import type { CodeQ, MathQ, QCM } from '../types'

/* ---------- QCM ---------- */

export function checkQcm(q: QCM, selected: number[]): boolean {
  const a = [...q.answer].sort()
  const s = [...new Set(selected)].sort()
  return a.length === s.length && a.every((v, i) => v === s[i])
}

/* ---------- Code blanks ---------- */

/** Normalise code so spacing and quote style do not matter. */
export function normCode(s: string): string {
  return s
    .trim()
    .replace(/'/g, '"')
    .replace(/\s+/g, ' ')
    .replace(/\s*([^\w\s])\s*/g, '$1')
}

export function checkCode(q: CodeQ, inputs: string[]): boolean[] {
  return q.blanks.map((accepted, i) => {
    const got = normCode(inputs[i] ?? '')
    return got !== '' && accepted.some((a) => normCode(a) === got)
  })
}

/* ---------- Math answers ---------- */

/** Accept the way students actually type maths in French notes. */
export function cleanMath(input: string): string {
  return input
    .trim()
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/√\s*\(/g, 'sqrt(')
    .replace(/√\s*([a-z0-9.]+)/gi, 'sqrt($1)')
    .replace(/π/g, 'pi')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/\bln\s*\(/g, 'log(')
    .replace(/\bln\s+([a-z0-9]+)/gi, 'log($1)')
    .replace(/\barctan\b/g, 'atan')
    .replace(/\barcsin\b/g, 'asin')
    .replace(/\barccos\b/g, 'acos')
    .replace(/\bch\b/g, 'cosh')
    .replace(/\bsh\b/g, 'sinh')
    .replace(/\bth\b/g, 'tanh')
}

function evalAt(expr: string, scope: Record<string, number>): number {
  const v = compile(cleanMath(expr)).evaluate(scope)
  if (typeof v === 'number') return v
  if (v && typeof v === 'object' && 're' in v) return (v as { re: number }).re
  return Number(v)
}

function close(a: number, b: number): boolean {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return false
  return Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a), Math.abs(b))
}

/** Deterministic points so a check is stable between renders. */
const POINTS = [0.37, 0.83, 1.21, 1.67, 2.19, 0.55]

export function checkMath(q: Pick<MathQ, 'answer' | 'vars' | 'tol'>, input: string): boolean {
  if (!input.trim() || input.length > 200) return false
  try {
    const vars = q.vars ?? []
    if (vars.length === 0) {
      const want = evalAt(q.answer, {})
      const got = evalAt(input, {})
      if (q.tol !== undefined) return Number.isFinite(got) && Math.abs(got - want) <= q.tol
      return close(want, got)
    }
    return POINTS.every((_, i) => {
      const scope: Record<string, number> = {}
      vars.forEach((v, j) => (scope[v] = POINTS[(i + j * 2) % POINTS.length]))
      return close(evalAt(q.answer, scope), evalAt(input, scope))
    })
  } catch {
    return false
  }
}
