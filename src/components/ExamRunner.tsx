import { useEffect, useMemo, useRef, useState } from 'react'
import type { ModuleDef, Question } from '../types'
import { buildExam, formatClock } from '../engine/exam'
import { emptyAnswer, grade, isAnswered, type Answer } from '../engine/grade'
import { record, recordExam, load } from '../lib/storage'
import { AnswerInput } from './AnswerInput'
import { Inline, Rich } from './Rich'

type Phase = 'intro' | 'run' | 'done'

export function ExamRunner({ mod }: { mod: ModuleDef }) {
  const [phase, setPhase] = useState<Phase>('intro')
  const [paper, setPaper] = useState<Question[]>([])
  const [answers, setAnswers] = useState<Record<string, Answer>>({})
  const [cur, setCur] = useState(0)
  const [left, setLeft] = useState(mod.exam.minutes * 60)
  const startedAt = useRef(0)
  const submitted = useRef(false)
  // The timer callback outlives renders, so it must read the latest paper and answers from refs.
  const paperRef = useRef<Question[]>([])
  const answersRef = useRef<Record<string, Answer>>({})
  paperRef.current = paper
  answersRef.current = answers

  const total = Math.min(mod.exam.count, mod.questions.length)
  const history = useMemo(() => load().exams.filter((e) => e.moduleId === mod.id).slice(-5).reverse(), [mod.id, phase])

  function start() {
    const qs = buildExam(mod.questions, mod.exam.count)
    setPaper(qs)
    setAnswers(Object.fromEntries(qs.map((q) => [q.id, emptyAnswer(q)])))
    setCur(0)
    setLeft(mod.exam.minutes * 60)
    startedAt.current = Date.now()
    submitted.current = false
    setPhase('run')
  }

  function submit() {
    if (submitted.current) return
    submitted.current = true
    let score = 0
    for (const q of paperRef.current) {
      const g = grade(q, answersRef.current[q.id])
      if (g.correct) score++
      record(q.id, g.correct)
    }
    recordExam({
      moduleId: mod.id,
      score,
      total: paperRef.current.length,
      at: Date.now(),
      seconds: Math.round((Date.now() - startedAt.current) / 1000),
    })
    setPhase('done')
  }

  useEffect(() => {
    if (phase !== 'run') return
    const id = window.setInterval(() => {
      const remaining = mod.exam.minutes * 60 - Math.floor((Date.now() - startedAt.current) / 1000)
      setLeft(remaining)
      if (remaining <= 0) {
        window.clearInterval(id)
        submit()
      }
    }, 500)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  if (mod.questions.length === 0)
    return <p className="empty">L'examen blanc sera disponible quand les questions de ce module seront ajoutées.</p>

  if (phase === 'intro')
    return (
      <section className="card">
        <h3>Examen blanc : {mod.short}</h3>
        <p>
          {total} questions tirées au hasard, <strong>{mod.exam.minutes} minutes</strong>. Pas de correction pendant l'épreuve :
          tout est corrigé à la fin. Prends papier et stylo, comme le jour J.
        </p>
        {history.length > 0 && (
          <>
            <h4>Derniers essais</h4>
            <ul className="history">
              {history.map((e, i) => (
                <li key={i}>
                  {new Date(e.at).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })} :{' '}
                  <strong>
                    {e.score}/{e.total}
                  </strong>{' '}
                  ({Math.round((e.score / e.total) * 20)}/20) en {formatClock(e.seconds)}
                </li>
              ))}
            </ul>
          </>
        )}
        <button className="btn primary" onClick={start}>
          Commencer
        </button>
      </section>
    )

  if (phase === 'run') {
    const q = paper[cur]
    const answered = paper.filter((p) => isAnswered(p, answers[p.id])).length
    return (
      <section>
        <div className="exam-bar">
          <span className={['clock', left < 300 ? 'low' : ''].join(' ')} aria-live="off">
            ⏱ {formatClock(left)}
          </span>
          <span>
            {answered} / {paper.length} répondues
          </span>
          <button className="btn danger" onClick={() => window.confirm('Rendre la copie maintenant ?') && submit()}>
            Rendre la copie
          </button>
        </div>
        <div className="dots" aria-label="Navigation">
          {paper.map((p, i) => (
            <button
              key={p.id}
              className={['dot', i === cur ? 'cur' : '', isAnswered(p, answers[p.id]) ? 'filled' : ''].join(' ')}
              onClick={() => setCur(i)}
              aria-label={`Question ${i + 1}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <article className="card question">
          <div className="q-head">
            <span className="chip">
              Q{cur + 1} / {paper.length}
            </span>
            <span className="chip ghost">{q.topic}</span>
          </div>
          <Rich text={q.prompt} />
          <AnswerInput q={q} value={answers[q.id]} onChange={(a) => setAnswers((s) => ({ ...s, [q.id]: a }))} />
        </article>
        <div className="nav">
          <button className="btn" disabled={cur === 0} onClick={() => setCur(cur - 1)}>
            ← Précédente
          </button>
          <button className="btn primary" disabled={cur === paper.length - 1} onClick={() => setCur(cur + 1)}>
            Suivante →
          </button>
        </div>
      </section>
    )
  }

  const results = paper.map((q) => ({ q, g: grade(q, answers[q.id]) }))
  const score = results.filter((r) => r.g.correct).length
  const mark = Math.round((score / paper.length) * 200) / 10
  return (
    <section>
      <div className="card score">
        <h3>Résultat</h3>
        <p className="big">
          {score} / {paper.length} <span>({mark} / 20)</span>
        </p>
        <p>{mark >= 14 ? 'Au-dessus de ton objectif de 14. Continue comme ça.' : 'Sous 14 : refais les questions ratées dans « Points faibles ».'}</p>
        <button className="btn primary" onClick={start}>
          Refaire un examen
        </button>
      </div>
      {results.map(({ q, g }, i) => (
        <article key={q.id} className={['card', 'question', g.correct ? 'ok-card' : 'ko-card'].join(' ')}>
          <div className="q-head">
            <span className="chip">Q{i + 1}</span>
            <span className="chip ghost">{q.topic}</span>
            <span className={g.correct ? 'ok' : 'ko'}>{g.correct ? '✔' : '✘'}</span>
          </div>
          <Rich text={q.prompt} />
          <AnswerInput q={q} value={answers[q.id]} onChange={() => {}} disabled result={g} />
          {!g.correct && q.type === 'math' && (
            <p>
              Attendu : <code>{q.answer}</code>
            </p>
          )}
          {!g.correct && q.type === 'code' && (
            <p>
              Attendu : <Inline text={q.blanks.map((b) => '`' + b[0] + '`').join(' · ')} />
            </p>
          )}
          <details>
            <summary>Explication</summary>
            <Rich text={q.explain} />
          </details>
        </article>
      ))}
    </section>
  )
}
