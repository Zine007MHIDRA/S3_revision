import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Question } from '../types'
import { QuestionCard } from './QuestionCard'

/** Step through a list of questions, optionally filtered by topic. */
type Session = { topic: string; idx: number; done: Record<string, boolean> }
/** Remembers filter, position and session score per question list while the app stays open. */
const sessions = new Map<string, Session>()

export function Practice({ questions, empty }: { questions: Question[]; empty?: string }) {
  const sessionKey = `${questions[0]?.id ?? ''}|${questions.length}`
  const [topic, setTopic] = useState<string>(() => sessions.get(sessionKey)?.topic ?? 'Tous')
  const [idx, setIdx] = useState(() => sessions.get(sessionKey)?.idx ?? 0)
  const dir = useRef(1)
  const [done, setDone] = useState<Record<string, boolean>>(() => sessions.get(sessionKey)?.done ?? {})

  useEffect(() => {
    sessions.set(sessionKey, { topic, idx, done })
  }, [sessionKey, topic, idx, done])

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
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={q.id}
          initial={{ opacity: 0, x: 28 * dir.current }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -28 * dir.current }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <QuestionCard q={q} onChecked={(ok) => setDone((d) => ({ ...d, [q.id]: ok }))} />
        </motion.div>
      </AnimatePresence>
      <div className="nav">
        <button className="btn" disabled={idx <= 0} onClick={() => ((dir.current = -1), setIdx(idx - 1))}>
          ← Précédente
        </button>
        <button className="btn primary" disabled={idx >= list.length - 1} onClick={() => ((dir.current = 1), setIdx(idx + 1))}>
          Suivante →
        </button>
      </div>
    </section>
  )
}
