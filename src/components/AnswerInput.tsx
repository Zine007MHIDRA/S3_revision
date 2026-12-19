import { Fragment } from 'react'
import type { Question } from '../types'
import type { Answer, Grade } from '../engine/grade'
import { Checklist } from './OpenAnswer'
import { Inline } from './Rich'

type Props = {
  q: Question
  value: Answer
  onChange: (a: Answer) => void
  disabled?: boolean
  /** When set, shows right/wrong state. */
  result?: Grade | null
  onSubmit?: () => void
}

export function AnswerInput({ q, value, onChange, disabled, result, onSubmit }: Props) {
  if (q.type === 'qcm') {
    const sel = value as number[]
    const multi = q.answer.length > 1
    return (
      <div className="choices" role={multi ? 'group' : 'radiogroup'}>
        {multi && <p className="hint">Plusieurs réponses possibles.</p>}
        {q.choices.map((c, i) => {
          const on = sel.includes(i)
          const isRight = q.answer.includes(i)
          const cls = ['choice', on ? 'on' : '', result ? (isRight ? 'right' : on ? 'wrong' : '') : ''].join(' ')
          return (
            <label key={i} className={cls}>
              <input
                type={multi ? 'checkbox' : 'radio'}
                name={q.id}
                checked={on}
                disabled={disabled}
                onChange={() => {
                  if (multi) onChange(on ? sel.filter((x) => x !== i) : [...sel, i])
                  else onChange([i])
                }}
              />
              <span className="letter">{String.fromCharCode(65 + i)}</span>
              <span>
                <Inline text={c} />
              </span>
            </label>
          )
        })}
      </div>
    )
  }

  if (q.type === 'open') return <Checklist q={q} value={value as number[]} onChange={onChange} disabled={disabled} />

  if (q.type === 'code') {
    const vals = value as string[]
    const parts = q.code.split('___')
    return (
      <pre className="code" data-lang={q.language}>
        <code>
          {parts.map((part, i) => (
            <Fragment key={i}>
              {part}
              {i < parts.length - 1 && (
                <input
                  className={['blank', result?.blanks ? (result.blanks[i] ? 'right' : 'wrong') : ''].join(' ')}
                  value={vals[i] ?? ''}
                  disabled={disabled}
                  aria-label={`Trou ${i + 1}`}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoComplete="off"
                  style={{ width: `${Math.max(4, Math.max(...q.blanks[i].map((b) => b.length)) + 2)}ch` }}
                  onChange={(e) => {
                    const next = [...vals]
                    next[i] = e.target.value
                    onChange(next)
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && onSubmit?.()}
                />
              )}
            </Fragment>
          ))}
        </code>
      </pre>
    )
  }

  return (
    <div className="math-input">
      <input
        className={['math', result ? (result.correct ? 'right' : 'wrong') : ''].join(' ')}
        value={value as string}
        disabled={disabled}
        placeholder="Ta réponse (ex : 3/8, -e/2, 1+x/2)"
        aria-label="Réponse"
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        inputMode="text"
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSubmit?.()}
      />
    </div>
  )
}
