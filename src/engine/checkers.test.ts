import { describe, expect, it } from 'vitest'
import { checkCode, checkMath, checkQcm, normCode } from './checkers'
import type { CodeQ, QCM } from '../types'

describe('checkMath', () => {
  it('accepts equivalent numbers', () => {
    expect(checkMath({ answer: '3/8' }, '0.375')).toBe(true)
    expect(checkMath({ answer: '3/8' }, '6/16')).toBe(true)
    expect(checkMath({ answer: '3/8' }, '3/7')).toBe(false)
  })
  it('accepts decimal comma and unicode', () => {
    expect(checkMath({ answer: '0.5' }, '0,5')).toBe(true)
    expect(checkMath({ answer: 'sqrt(2)' }, '√2')).toBe(true)
  })
  it('accepts equivalent functions', () => {
    const q = { answer: '1 + x/2 + 3*x^2/8', vars: ['x'] }
    expect(checkMath(q, '1 + x/2 + 0.375x^2')).toBe(true)
    expect(checkMath(q, '1 + x/2 + 3x²/8')).toBe(true)
    expect(checkMath(q, '1 + x/2 + x^2/8')).toBe(false)
  })
  it('handles e and ln', () => {
    expect(checkMath({ answer: '-e/2' }, '-e/2')).toBe(true)
    expect(checkMath({ answer: 'ln(2)' }, 'ln(2)')).toBe(true)
  })
  it('honours an absolute tolerance for rounded table values', () => {
    const q = { answer: 'exp(-1.5)', tol: 0.0006 }
    expect(checkMath(q, '0.2231')).toBe(true)
    expect(checkMath(q, '0,223')).toBe(true)
    expect(checkMath(q, '0.2200')).toBe(false)
    expect(checkMath({ answer: '0.8413' }, '0.84')).toBe(false) // no tol: strict
  })
  it('rejects garbage and empty input', () => {
    expect(checkMath({ answer: '1' }, '')).toBe(false)
    expect(checkMath({ answer: '1' }, '((')).toBe(false)
    expect(checkMath({ answer: '1' }, 'abc def')).toBe(false)
  })
})

describe('checkCode', () => {
  const q = {
    blanks: [['malloc'], ['tete'], ['n', '*n']],
  } as unknown as CodeQ
  it('normalises spacing and quotes', () => {
    expect(normCode("  printf( 'a' ) ")).toBe('printf("a")')
    expect(normCode('i < n')).toBe('i<n')
  })
  it('checks each blank', () => {
    expect(checkCode(q, ['malloc', ' tete ', 'x'])).toEqual([true, true, false])
    expect(checkCode(q, ['', '', ''])).toEqual([false, false, false])
  })
})

describe('checkQcm', () => {
  const q = { answer: [1, 3] } as unknown as QCM
  it('needs exactly the right set', () => {
    expect(checkQcm(q, [3, 1])).toBe(true)
    expect(checkQcm(q, [1])).toBe(false)
    expect(checkQcm(q, [1, 2, 3])).toBe(false)
  })
})
