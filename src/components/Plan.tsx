import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { byId } from '../content/registry'
import { EXAM_WINDOWS, plan, RULES, type PlanBlock } from '../content/plan'
import { Inline, Rich } from './Rich'

const KEY = 's3rev:plan:v1'

function loadChecks(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, boolean>
  } catch {
    return {}
  }
}

function saveChecks(c: Record<string, boolean>) {
  try {
    localStorage.setItem(KEY, JSON.stringify(c))
  } catch {
    /* private mode: ticks just won't persist */
  }
}

const TAB_LABEL: Record<string, string> = {
  cours: 'Cours',
  pratique: 'Entraînement',
  examen: 'Examen blanc',
  fiche: 'Fiche',
  methodes: 'Méthodes',
  weak: 'Points faibles',
}

function blockHref(b: PlanBlock): string | null {
  if (b.tab === 'weak') return '/weak'
  if (!b.moduleId) return null
  return b.tab && b.tab !== 'cours' ? `/m/${b.moduleId}?tab=${b.tab}` : `/m/${b.moduleId}`
}

/** Local calendar date as YYYY-MM-DD (not UTC). */
function todayStr(now = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`
}

function nowMinutes(now = new Date()): number {
  return now.getHours() * 60 + now.getMinutes()
}

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

function dayLabel(date: string): string {
  return new Date(date + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
}

export function Plan() {
  const [checks, setChecks] = useState<Record<string, boolean>>(loadChecks)
  const today = todayStr()
  const nowMin = nowMinutes()
  const todayRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    todayRef.current?.scrollIntoView({ block: 'start' })
  }, [])

  const all = useMemo(() => plan.flatMap((d) => d.blocks), [])
  const done = all.filter((b) => checks[b.id]).length
  const minutesTotal = all.reduce((s, b) => s + toMin(b.end) - toMin(b.start), 0)
  const minutesDone = all.filter((b) => checks[b.id]).reduce((s, b) => s + toMin(b.end) - toMin(b.start), 0)

  function toggle(id: string) {
    setChecks((c) => {
      const next = { ...c, [id]: !c[id] }
      saveChecks(next)
      return next
    })
  }

  return (
    <div>
      <div className="toolbar no-print">
        <Link to="/">← Tous les modules</Link>
        <button className="btn" onClick={() => window.print()}>
          Imprimer
        </button>
      </div>
      <header className="mod-head">
        <h1>Planning de révision</h1>
        <p>
          17 décembre → 2 janvier · {done} / {all.length} blocs faits · {Math.round(minutesDone / 60)} h sur {Math.round(minutesTotal / 60)} h
        </p>
        <div className="bar" aria-label="Progression du planning">
          <div style={{ width: `${Math.round((done / all.length) * 100)}%` }} />
        </div>
      </header>
      <section className="card plan-rules">
        <h3>Règles du jeu</h3>
        <ul>
          {RULES.map((r) => (
            <li key={r}>
              <Inline text={r} />
            </li>
          ))}
        </ul>
      </section>
      {plan.map((day) => {
        const isToday = day.date === today
        const isPast = day.date < today
        const left = day.blocks.filter((b) => !checks[b.id]).length
        return (
          <section
            key={day.date}
            ref={isToday ? (el) => { todayRef.current = el } : undefined}
            className={['card', 'plan-day', isToday ? 'today' : '', isPast ? 'past-day' : ''].join(' ')}
          >
            <header className="plan-head">
              <div>
                <h3>{day.title}</h3>
                <span className="plan-date">{dayLabel(day.date)}</span>
              </div>
              {isToday && <span className="chip today-chip">Aujourd'hui</span>}
              {isPast && left > 0 && <span className="chip ghost">{left} bloc(s) non fait(s)</span>}
            </header>
            {day.exams && (
              <p className="plan-exams">
                {day.exams.map((id) => {
                  const w = EXAM_WINDOWS[id]
                  return (
                    <span key={id} className="exam-chip" style={{ ['--accent' as string]: byId(id)?.color }}>
                      Examen {byId(id)?.short} · {w.start}–{w.end}
                    </span>
                  )
                })}
              </p>
            )}
            {day.note && <p className="plan-note">{day.note}</p>}
            <ul className="plan-blocks">
              {day.blocks.map((b) => {
                const href = blockHref(b)
                const mod = b.moduleId ? byId(b.moduleId) : undefined
                const current = isToday && nowMin >= toMin(b.start) && nowMin < toMin(b.end)
                return (
                  <li key={b.id} className={[checks[b.id] ? 'done' : '', current ? 'current' : ''].join(' ')} style={{ ['--accent' as string]: mod?.color }}>
                    <label className="plan-check">
                      <input type="checkbox" checked={!!checks[b.id]} onChange={() => toggle(b.id)} aria-label={`Fait : ${b.title}`} />
                    </label>
                    <div className="plan-body">
                      <div className="plan-time">
                        {b.start}–{b.end}
                        {current && <span className="chip now-chip">En cours</span>}
                        {b.tab && <span className="chip ghost">{TAB_LABEL[b.tab]}</span>}
                      </div>
                      <div className="plan-title">{href ? <Link to={href}>{b.title}</Link> : b.title}</div>
                      <div className="plan-detail">
                        <Rich text={b.detail} />
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
