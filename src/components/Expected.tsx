import type { Question } from '../types'
import { Inline } from './Rich'

/** Expected answer of a wrong typed answer (nothing for choices, already highlighted). */
export function Expected({ q }: { q: Question }) {
  if (q.type === 'math')
    return (
      <p>
        Attendu : <code>{q.answer}</code>
      </p>
    )
  if (q.type === 'code')
    return (
      <p>
        Attendu : <Inline text={q.blanks.map((b) => '`' + b[0] + '`').join(' · ')} />
      </p>
    )
  return null
}
