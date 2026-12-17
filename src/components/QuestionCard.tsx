import { useState } from 'react'
import type { Question } from '../types'
import { emptyAnswer, grade, isAnswered, type Answer, type Grade } from '../engine/grade'
import { record } from '../lib/storage'
import { AnswerInput } from './AnswerInput'
import { Inline, Rich } from './Rich'

/** Practice mode: answer, check, see the explanation. Records progress. */
export function QuestionCard({ q, onChecked }: { q: Question; onChecked?: (ok: boolean) => void }) {
  const [value, setValue] = useState<Answer>(() => emptyAnswer(q))
  const [result, setResult] = useState<Grade | null>(null)
  const [showHint, setShowHint] = useState(false)

  function check() {
    if (result || !isAnswered(q, value)) return
    const g = grade(q, value)
    setResult(g)
    record(q.id, g.correct)
    onChecked?.(g.correct)
  }

  function retry() {
    setValue(emptyAnswer(q))
    setResult(null)
  }

  return (
    <article className="card question">
      <div className="q-head">
        <span className="chip">{q.topic}</span>
        <span className="chip ghost">{q.type === 'qcm' ? 'QCM' : q.type === 'code' ? 'Code à compléter' : 'Réponse calculée'}</span>
      </div>
      <Rich text={q.prompt} />
      <AnswerInput q={q} value={value} onChange={setValue} disabled={!!result} result={result} onSubmit={check} />
      {q.type === 'math' && q.hint && !result && (
        <p className="hint">
          {showHint ? (
            <Inline text={'Indice : ' + q.hint} />
          ) : (
            <button className="link" onClick={() => setShowHint(true)}>
              Voir un indice
            </button>
          )}
        </p>
      )}
      <div className="actions">
        {!result ? (
          <button className="btn primary" onClick={check} disabled={!isAnswered(q, value)}>
            Vérifier
          </button>
        ) : (
          <button className="btn" onClick={retry}>
            Réessayer
          </button>
        )}
      </div>
      {result && (
        <div className={['feedback', result.correct ? 'ok' : 'ko'].join(' ')} role="status">
          <strong>{result.correct ? 'Correct ✔' : 'Pas tout à fait ✘'}</strong>
          {!result.correct && q.type === 'math' && (
            <p>
              Réponse attendue : <code>{q.answer}</code>
            </p>
          )}
          {!result.correct && q.type === 'code' && (
            <p>
              Réponses attendues : {q.blanks.map((b, i) => <code key={i}>{b[0]}</code>).reduce<React.ReactNode[]>((a, c, i) => (i ? [...a, ' · ', c] : [c]), [])}
            </p>
          )}
          <Rich text={q.explain} />
        </div>
      )}
    </article>
  )
}
