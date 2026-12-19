import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { Question } from '../types'
import { emptyAnswer, grade, isAnswered, type Answer, type Grade } from '../engine/grade'
import { record } from '../lib/storage'
import { AnswerInput } from './AnswerInput'
import { Context } from './OpenAnswer'
import { Inline, Rich } from './Rich'

type Saved = { value: Answer; result: Grade | null; showHint: boolean; revealed: boolean }
/** In-memory cache so an answer survives leaving and re-entering the module (until a full reload). */
const saved = new Map<string, Saved>()

const KIND: Record<Question['type'], string> = {
  qcm: 'QCM',
  code: 'Code à compléter',
  math: 'Réponse calculée',
  open: 'Exercice sur papier',
}

function verdict(q: Question, g: Grade): string {
  if (q.type === 'open') return `${Math.round(g.ratio * 100)} % des points : ${g.correct ? 'acquis ✔' : 'à refaire ✘'}`
  return g.correct ? 'Correct ✔' : 'Pas tout à fait ✘'
}

/** Practice mode: answer, check, see the explanation. Records progress. */
export function QuestionCard({ q, onChecked }: { q: Question; onChecked?: (ok: boolean) => void }) {
  const [value, setValue] = useState<Answer>(() => saved.get(q.id)?.value ?? emptyAnswer(q))
  const [result, setResult] = useState<Grade | null>(() => saved.get(q.id)?.result ?? null)
  const [showHint, setShowHint] = useState(() => saved.get(q.id)?.showHint ?? false)
  /** Paper exercises: model answer shown. */
  const [revealed, setRevealed] = useState(() => saved.get(q.id)?.revealed ?? false)

  useEffect(() => {
    saved.set(q.id, { value, result, showHint, revealed })
  }, [q.id, value, result, showHint, revealed])

  function check() {
    if (result || (q.type !== 'open' && !isAnswered(q, value))) return
    const g = grade(q, value)
    setResult(g)
    record(q.id, g.correct)
    onChecked?.(g.correct)
  }

  function retry() {
    setValue(emptyAnswer(q))
    setResult(null)
    setRevealed(false)
  }

  return (
    <motion.article
      className="card question"
      animate={result ? (result.correct ? { scale: [1, 1.012, 1] } : { x: [0, -8, 8, -5, 5, 0] }) : {}}
      transition={{ duration: 0.4 }}
    >
      <div className="q-head">
        <span className="chip">{q.topic}</span>
        <span className="chip ghost">{KIND[q.type]}</span>
      </div>
      <Context text={q.context} figure={q.contextFigure} />
      <Rich text={q.prompt} />
      {q.type === 'open' && !revealed ? (
        <p className="hint">Rédige ta réponse sur papier avant d'ouvrir le corrigé.</p>
      ) : (
        <AnswerInput q={q} value={value} onChange={setValue} disabled={!!result} result={result} onSubmit={check} />
      )}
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
        {q.type === 'open' && !revealed ? (
          <button className="btn primary" onClick={() => setRevealed(true)}>
            Voir le corrigé et le barème
          </button>
        ) : !result ? (
          <button className="btn primary" onClick={check} disabled={q.type !== 'open' && !isAnswered(q, value)}>
            {q.type === 'open' ? 'Valider mes points' : 'Vérifier'}
          </button>
        ) : (
          <button className="btn" onClick={retry}>
            Réessayer
          </button>
        )}
      </div>
      {result && (
        <motion.div
          className={['feedback', result.correct ? 'ok' : 'ko'].join(' ')}
          role="status"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
        >
          <strong>{verdict(q, result)}</strong>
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
        </motion.div>
      )}
    </motion.article>
  )
}
