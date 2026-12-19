import { useEffect, useRef, useState } from 'react'
import type { ModuleDef, Paper, Question } from '../types'
import { formatClock } from '../engine/exam'
import { emptyAnswer, grade, isAnswered, type Answer } from '../engine/grade'
import { exercisePoints, fmtPoints, paperItems, scoreItems } from '../engine/paper'
import { record, recordExam } from '../lib/storage'
import { AnswerInput } from './AnswerInput'
import { Expected } from './Expected'
import { Checklist, Context } from './OpenAnswer'
import { Rich } from './Rich'
import { useCountdown } from './useCountdown'

type Phase = 'run' | 'mark' | 'done'

/** One fixed mock paper: timed work, then self-marking of the paper exercises, then the mark. */
export function PaperRunner({ mod, paper, onExit }: { mod: ModuleDef; paper: Paper; onExit: () => void }) {
  const items = paperItems(paper)
  const [phase, setPhase] = useState<Phase>('run')
  const [answers, setAnswers] = useState<Record<string, Answer>>(() =>
    Object.fromEntries(items.map(({ q }) => [q.id, emptyAnswer(q)])),
  )
  /** Paper exercises the student says are written. */
  const [drafted, setDrafted] = useState<Record<string, boolean>>({})
  const [cur, setCur] = useState(0)
  const [timeUp, setTimeUp] = useState(false)
  const seconds = useRef(0)
  const saved = useRef(false)
  const top = useRef<HTMLElement>(null)

  const limit = paper.minutes * 60
  const { left, elapsed } = useCountdown(phase === 'run', limit, () => handIn(true))

  useEffect(() => {
    top.current?.scrollIntoView({ block: 'start' })
  }, [phase, cur])

  const set = (q: Question, a: Answer) => setAnswers((s) => ({ ...s, [q.id]: a }))
  const ready = (q: Question) => (q.type === 'open' ? !!drafted[q.id] : isAnswered(q, answers[q.id]))

  function handIn(auto: boolean) {
    seconds.current = Math.min(elapsed(), limit)
    setTimeUp(auto)
    if (items.some(({ q }) => q.type === 'open')) setPhase('mark')
    else finish()
  }

  function finish() {
    if (saved.current) return
    saved.current = true
    for (const { q } of items) record(q.id, grade(q, answers[q.id]).correct)
    recordExam({
      moduleId: mod.id,
      paper: paper.title,
      score: scoreItems(items, answers),
      total: 20,
      at: Date.now(),
      seconds: seconds.current,
    })
    setPhase('done')
  }

  if (phase === 'run') {
    const ex = paper.exercises[cur]
    return (
      <section ref={top}>
        <div className="exam-bar">
          <span className={['clock', left < 300 ? 'low' : ''].join(' ')} aria-live="off">
            ⏱ {formatClock(left)}
          </span>
          <span>{paper.title}</span>
          <button className="btn danger" onClick={() => window.confirm('Rendre la copie maintenant ?') && handIn(false)}>
            Rendre la copie
          </button>
        </div>
        <div className="dots" aria-label="Exercices">
          {paper.exercises.map((e, i) => (
            <button
              key={i}
              className={['dot', 'wide', i === cur ? 'cur' : '', e.items.every(({ q }) => ready(q)) ? 'filled' : ''].join(' ')}
              onClick={() => setCur(i)}
              aria-current={i === cur}
            >
              Ex. {i + 1} · {fmtPoints(exercisePoints(e))} pts
            </button>
          ))}
        </div>
        <article className="card question">
          <h3>
            Exercice {cur + 1} : {ex.title} <span className="pts">({fmtPoints(exercisePoints(ex))} points)</span>
          </h3>
          <Context text={ex.intro} figure={ex.figure} />
          {ex.items.map(({ q, points }, i) => (
            <div key={q.id} className="paper-item">
              {ex.items.length > 1 && (
                <p className="item-no">
                  Question {i + 1} <span className="pts">({fmtPoints(points)} pt)</span>
                </p>
              )}
              <Rich text={q.prompt} />
              {q.type === 'open' ? (
                <label className="drafted">
                  <input
                    type="checkbox"
                    checked={!!drafted[q.id]}
                    onChange={(e) => setDrafted((d) => ({ ...d, [q.id]: e.target.checked }))}
                  />
                  À rédiger sur ta feuille. Coche quand c'est fait.
                </label>
              ) : (
                <AnswerInput q={q} value={answers[q.id]} onChange={(a) => set(q, a)} />
              )}
            </div>
          ))}
        </article>
        <div className="nav">
          <button className="btn" disabled={cur === 0} onClick={() => setCur(cur - 1)}>
            ← Exercice précédent
          </button>
          <button className="btn primary" disabled={cur === paper.exercises.length - 1} onClick={() => setCur(cur + 1)}>
            Exercice suivant →
          </button>
        </div>
      </section>
    )
  }

  if (phase === 'mark')
    return (
      <section ref={top}>
        <div className="card">
          <h3>{timeUp ? 'Temps écoulé : pose ton stylo' : 'Copie rendue'}</h3>
          <p>
            Compare ta feuille au corrigé et coche honnêtement ce qui est juste. Une réponse différente mais fidèle à
            l'énoncé compte aussi.
          </p>
        </div>
        {paper.exercises.map((e, i) =>
          e.items.map(
            ({ q }) =>
              q.type === 'open' && (
                <article key={q.id} className="card question">
                  <h3>
                    Exercice {i + 1} : {e.title}
                  </h3>
                  <details>
                    <summary>Revoir l'énoncé</summary>
                    <Context text={e.intro} figure={e.figure} />
                    <Rich text={q.prompt} />
                  </details>
                  <Checklist q={q} value={answers[q.id] as number[]} onChange={(v) => set(q, v)} />
                </article>
              ),
          ),
        )}
        <div className="actions">
          <button className="btn primary" onClick={finish}>
            Calculer ma note
          </button>
        </div>
      </section>
    )

  const score = scoreItems(items, answers)
  return (
    <section ref={top}>
      <div className="card score">
        <h3>{paper.title} : résultat</h3>
        <p className="big">{fmtPoints(score)} / 20</p>
        <p>
          {score >= 14
            ? 'Objectif de 14 atteint. Continue comme ça.'
            : 'Sous 14 : refais les exercices ratés, ils sont dans « Points faibles ».'}
        </p>
        <ul className="history">
          {paper.exercises.map((e, i) => (
            <li key={i}>
              Exercice {i + 1}, {e.title} :{' '}
              <strong>
                {fmtPoints(scoreItems(e.items, answers))} / {fmtPoints(exercisePoints(e))}
              </strong>
            </li>
          ))}
        </ul>
        <button className="btn primary" onClick={onExit}>
          Retour aux sujets
        </button>
      </div>
      {paper.exercises.map((e, i) =>
        e.items.map(({ q, points }) => {
          const g = grade(q, answers[q.id])
          return (
            <article key={q.id} className={['card', 'question', g.correct ? 'ok-card' : 'ko-card'].join(' ')}>
              <div className="q-head">
                <span className="chip">Ex. {i + 1}</span>
                <span className={g.correct ? 'ok' : 'ko'}>
                  {fmtPoints(points * g.ratio)} / {fmtPoints(points)} pt
                </span>
              </div>
              <Rich text={q.prompt} />
              {q.type === 'open' ? (
                <details>
                  <summary>Corrigé et barème</summary>
                  <Checklist q={q} value={answers[q.id] as number[]} disabled />
                </details>
              ) : (
                <>
                  <AnswerInput q={q} value={answers[q.id]} onChange={() => {}} disabled result={g} />
                  {!g.correct && <Expected q={q} />}
                </>
              )}
              <details>
                <summary>{q.type === 'open' ? 'Pièges et méthode' : 'Explication'}</summary>
                <Rich text={q.explain} />
              </details>
            </article>
          )
        }),
      )}
    </section>
  )
}
