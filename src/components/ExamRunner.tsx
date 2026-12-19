import { useMemo, useRef, useState } from 'react'
import type { ModuleDef, Paper, Question } from '../types'
import { buildExam, formatClock } from '../engine/exam'
import { emptyAnswer, grade, isAnswered, type Answer } from '../engine/grade'
import { exercisePoints, fmtPoints, paperQuestions } from '../engine/paper'
import { record, recordExam, load } from '../lib/storage'
import { AnswerInput } from './AnswerInput'
import { Expected } from './Expected'
import { PaperRunner } from './PaperRunner'
import { Rich } from './Rich'
import { useCountdown } from './useCountdown'

type Phase = 'intro' | 'run' | 'done'

export function ExamRunner({ mod }: { mod: ModuleDef }) {
  const [phase, setPhase] = useState<Phase>('intro')
  const [paper, setPaper] = useState<Question[]>([])
  const [answers, setAnswers] = useState<Record<string, Answer>>({})
  const [cur, setCur] = useState(0)
  /** Fixed paper being taken. */
  const [fixed, setFixed] = useState<Paper | null>(null)
  const submitted = useRef(false)
  const { left, elapsed } = useCountdown(phase === 'run', mod.exam.minutes * 60, () => submit())

  // Exam-paper exercises stay out of the random draw: they would spoil the fixed papers.
  const pool = useMemo(() => {
    const reserved = new Set(paperQuestions(mod.papers ?? []).map((q) => q.id))
    return mod.questions.filter((q) => !reserved.has(q.id))
  }, [mod])
  const papers = mod.papers ?? []
  const total = Math.min(mod.exam.count, pool.length)
  const history = useMemo(() => load().exams.filter((e) => e.moduleId === mod.id).slice(-5).reverse(), [mod.id, phase, fixed])

  function start() {
    const qs = buildExam(pool, mod.exam.count)
    setPaper(qs)
    setAnswers(Object.fromEntries(qs.map((q) => [q.id, emptyAnswer(q)])))
    setCur(0)
    submitted.current = false
    setPhase('run')
  }

  function submit() {
    if (submitted.current) return
    submitted.current = true
    let score = 0
    for (const q of paper) {
      const g = grade(q, answers[q.id])
      if (g.correct) score++
      record(q.id, g.correct)
    }
    recordExam({
      moduleId: mod.id,
      score,
      total: paper.length,
      at: Date.now(),
      seconds: elapsed(),
    })
    setPhase('done')
  }

  if (mod.questions.length === 0)
    return <p className="empty">L'examen blanc sera disponible quand les questions de ce module seront ajoutées.</p>

  if (fixed) return <PaperRunner mod={mod} paper={fixed} onExit={() => setFixed(null)} />

  if (phase === 'intro')
    return (
      <section className="card">
        <h3>Examen blanc : {mod.short}</h3>
        <p>
          {papers.length > 0
            ? 'Les sujets ont la forme des vrais examens : exercices à rédiger sur papier, barème sur 20. '
            : `${total} questions tirées au hasard, ${mod.exam.minutes} minutes. `}
          Pas de correction pendant l'épreuve : tout est corrigé à la fin. Prends papier et stylo, comme le jour J.
        </p>
        {papers.length > 0 && (
          <div className="paper-list">
            {papers.map((p) => (
              <div key={p.id} className="paper-option">
                <strong>{p.title}</strong>
                <span className="chip">{p.minutes} min · 20 points</span>
                <p>{p.summary}</p>
                <ul>
                  {p.exercises.map((e, i) => (
                    <li key={i}>
                      {e.title} ({fmtPoints(exercisePoints(e))} pts)
                    </li>
                  ))}
                </ul>
                <button className="btn primary" onClick={() => setFixed(p)}>
                  Commencer le {p.title.toLowerCase()}
                </button>
              </div>
            ))}
            <div className="paper-option">
              <strong>Quiz rapide</strong>
              <span className="chip ghost">{mod.exam.minutes} min max</span>
              <p>{total} questions tirées au hasard dans tout le module, corrigées automatiquement.</p>
              <button className="btn" onClick={start}>
                Commencer le quiz
              </button>
            </div>
          </div>
        )}
        {history.length > 0 && (
          <>
            <h4>Derniers essais</h4>
            <ul className="history">
              {history.map((e, i) => (
                <li key={i}>
                  {new Date(e.at).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
                  {papers.length > 0 && `, ${e.paper ?? 'Quiz'}`} :{' '}
                  <strong>
                    {fmtPoints(e.score)}/{e.total}
                  </strong>
                  {e.total !== 20 && ` (${Math.round((e.score / e.total) * 20)}/20)`} en {formatClock(e.seconds)}
                </li>
              ))}
            </ul>
          </>
        )}
        {papers.length === 0 && (
          <button className="btn primary" onClick={start}>
            Commencer
          </button>
        )}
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
          {papers.length > 0 ? 'Refaire un quiz' : 'Refaire un examen'}
        </button>
        {papers.length > 0 && (
          <button className="btn" onClick={() => setPhase('intro')}>
            Retour aux sujets
          </button>
        )}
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
          {!g.correct && <Expected q={q} />}
          <details>
            <summary>Explication</summary>
            <Rich text={q.explain} />
          </details>
        </article>
      ))}
    </section>
  )
}
