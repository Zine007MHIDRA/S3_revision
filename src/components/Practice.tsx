import { useMemo, useState } from 'react'
import type { Question } from '../types'
import { QuestionCard } from './QuestionCard'

/** Step through a list of questions, optionally filtered by topic. */
export function Practice({ questions, empty }: { questions: Question[]; empty?: string }) {
  const [topic, setTopic] = useState<string>('Tous')
  const [idx, setIdx] = useState(0)
  const [done, setDone] = useState<Record<string, boolean>>({})

  const topics = useMemo(() => ['Tous', ...Array.from(new Set(questions.map((q) => q.topic)))], [questions])
  const list = useMemo(() => (topic === 'Tous' ? questions : questions.filter((q) => q.topic === topic)), [questions, topic])

  if (questions.length === 0) return <p className="empty">{empty ?? 'Pas encore de questions ici.'}</p>

  const q = list[Math.min(idx, list.length - 1)]
  const correct = Object.values(done).filter(Boolean).length
  const tried = Object.keys(done).length

  return (
    <section>
      <div className="chips" role="tablist" aria-label="Filtrer par thème">
        {topics.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={t === topic}
            className={['chip', 'btnchip', t === topic ? 'active' : ''].join(' ')}
            onClick={() => {
              setTopic(t)
              setIdx(0)
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="meta">
        <span>
          Question {Math.min(idx, list.length - 1) + 1} / {list.length}
        </span>
        <span>
          Cette session : {correct} / {tried} justes
        </span>
      </div>
      <QuestionCard key={q.id} q={q} onChecked={(ok) => setDone((d) => ({ ...d, [q.id]: ok }))} />
      <div className="nav">
        <button className="btn" disabled={idx <= 0} onClick={() => setIdx(idx - 1)}>
          ← Précédente
        </button>
        <button className="btn primary" disabled={idx >= list.length - 1} onClick={() => setIdx(idx + 1)}>
          Suivante →
        </button>
      </div>
    </section>
  )
}
