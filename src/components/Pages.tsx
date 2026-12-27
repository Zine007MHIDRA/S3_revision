import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { allQuestions, byId, modules } from '../content/registry'
import { isWeak, load, resetAll } from '../lib/storage'
import type { Method, ModuleDef, SheetFigure } from '../types'
import { ExamRunner } from './ExamRunner'
import { Practice } from './Practice'
import { Inline, Rich } from './Rich'

const DAY = 86_400_000
const EASE = [0.22, 1, 0.36, 1] as const
const gridV = { hidden: {}, show: { transition: { staggerChildren: 0.045 } } }
const itemV = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } } }

function countdown(examAt: string, now = Date.now()): { label: string; past: boolean; urgent: boolean } {
  const ms = new Date(examAt).getTime() - now
  if (ms <= 0) return { label: 'Passé', past: true, urgent: false }
  const days = Math.floor(ms / DAY)
  const hours = Math.floor((ms % DAY) / 3_600_000)
  return { label: days > 0 ? `J-${days} · ${hours} h` : `${hours} h`, past: false, urgent: days < 3 }
}

function fmtDate(examAt: string): string {
  return new Date(examAt).toLocaleString('fr-FR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function mastery(mod: ModuleDef): { pct: number; seen: number } {
  const { attempts } = load()
  if (mod.questions.length === 0) return { pct: 0, seen: 0 }
  const mastered = mod.questions.filter((q) => attempts[q.id]?.box === 2).length
  const seen = mod.questions.filter((q) => attempts[q.id]).length
  return { pct: Math.round((mastered / mod.questions.length) * 100), seen }
}

export function Home() {
  const sorted = [...modules].sort((a, b) => a.examAt.localeCompare(b.examAt))
  const { exams, attempts } = load()
  const weakCount = Object.values(attempts).filter((a) => isWeak(a)).length
  const next = sorted.find((m) => !countdown(m.examAt).past)
  return (
    <>
      <header className="hero">
        <h1>Révision IA · S3</h1>
        <p>9 examens, du 25 décembre au 2 janvier. Cours courts, QCM, code à compléter, examens blancs chronométrés.</p>
        {next && (
          <p className="next">
            Prochain : <strong>{next.title}</strong> · {fmtDate(next.examAt)} · <b>{countdown(next.examAt).label}</b>
          </p>
        )}
        <div className="hero-actions">
          <Link to="/weak" className="btn primary">
            Points faibles ({weakCount})
          </Link>
          <Link to="/plan" className="btn">
            Planning
          </Link>
          <Link to="/fiches" className="btn">
            Toutes les fiches
          </Link>
        </div>
      </header>
      <motion.div className="grid" variants={gridV} initial="hidden" animate="show">
        {sorted.map((m) => {
          const c = countdown(m.examAt)
          const { pct, seen } = mastery(m)
          const lastExam = exams.filter((e) => e.moduleId === m.id).at(-1)
          const ready = m.questions.length > 0
          return (
            <motion.div key={m.id} variants={itemV} style={{ ['--accent' as string]: m.color }}>
            <Link to={`/m/${m.id}`} className={['card', 'module', c.past ? 'past' : ''].join(' ')}>
              <div className="m-top">
                <h2>{m.short}</h2>
                <span className={['count', c.urgent ? 'urgent' : ''].join(' ')}>{c.label}</span>
              </div>
              <p className="m-title">{m.title}</p>
              <p className="m-date">{fmtDate(m.examAt)}</p>
              <div className="bar" aria-label={`Maîtrisé à ${pct} pour cent`}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.9, ease: EASE, delay: 0.25 }} />
              </div>
              <p className="m-meta">
                {ready ? `${pct} % maîtrisé · ${seen}/${m.questions.length} vues` : `Bientôt (vague ${m.wave})`}
                {lastExam && ` · dernier examen ${lastExam.score}/${lastExam.total}`}
              </p>
            </Link>
            </motion.div>
          )
        })}
      </motion.div>
      <footer className="foot">
        <button
          className="link"
          onClick={() => window.confirm('Effacer toute ta progression sur cet appareil ?') && (resetAll(), window.location.reload())}
        >
          Réinitialiser ma progression
        </button>
      </footer>
    </>
  )
}

type Tab = 'cours' | 'methodes' | 'pratique' | 'examen' | 'fiche'

/** Keyed on the id so switching module resets the tab, exam and practice state. */
export function ModulePage() {
  const { id = '' } = useParams()
  return <ModuleView key={id} id={id} />
}

function ModuleView({ id }: { id: string }) {
  const mod = byId(id)
  const [params] = useSearchParams()
  // ?tab=examen etc. lets the planning link straight to the right tab
  const wanted = params.get('tab')
  const [tab, setTab] = useState<Tab>(
    wanted === 'pratique' || wanted === 'examen' || (wanted === 'fiche' && mod?.cheatsheet) || (wanted === 'methodes' && mod?.methods) ? (wanted as Tab) : 'cours',
  )
  // Panels are mounted on first visit and then only hidden, so switching tabs never
  // throws away answers, the current question or a mock exam in progress.
  const [visited, setVisited] = useState<Set<Tab>>(() => new Set([tab]))
  function go(t: Tab) {
    setTab(t)
    setVisited((v) => (v.has(t) ? v : new Set(v).add(t)))
  }
  if (!mod) return <p className="empty">Module introuvable. <Link to="/">Retour</Link></p>
  const c = countdown(mod.examAt)
  return (
    <div style={{ ['--accent' as string]: mod.color }}>
      <nav className="crumbs">
        <Link to="/">← Tous les modules</Link>
      </nav>
      <header className="mod-head">
        <h1>{mod.title}</h1>
        <p>
          {fmtDate(mod.examAt)} · <b>{c.label}</b>
        </p>
        {mod.outOfScope && (
          <div className="scope">
            <strong>Hors programme / précisions :</strong>
            <ul>
              {mod.outOfScope.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        )}
      </header>
      <div className="tabs" role="tablist">
        {(
          [
            ['cours', `Cours (${mod.lessons.length})`],
            ...(mod.methods ? ([['methodes', `Méthodes (${mod.methods.length})`]] as [Tab, string][]) : []),
            ['pratique', `Entraînement (${mod.questions.length})`],
            ['examen', 'Examen blanc'],
            ...(mod.cheatsheet ? ([['fiche', 'Fiche']] as [Tab, string][]) : []),
          ] as [Tab, string][]
        ).map(([t, label]) => (
          <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'active' : ''} onClick={() => go(t)}>
            {label}
            {tab === t && <motion.span layoutId="tab-underline" className="tab-underline" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
          </button>
        ))}
      </div>
      {visited.has('cours') && (
        <div className="tab-panel" hidden={tab !== 'cours'}>
          <Cours mod={mod} />
        </div>
      )}
      {visited.has('methodes') && mod.methods && (
        <div className="tab-panel" hidden={tab !== 'methodes'}>
          <div className="actions no-print">
            <Link to={`/methodes/${mod.id}`} className="btn primary">
              Version imprimable (A4)
            </Link>
          </div>
          <Methods mod={mod} />
        </div>
      )}
      {visited.has('pratique') && (
        <div className="tab-panel" hidden={tab !== 'pratique'}>
          <Practice questions={mod.questions} empty="Les questions de ce module arrivent bientôt." />
        </div>
      )}
      {visited.has('examen') && (
        <div className="tab-panel" hidden={tab !== 'examen'}>
          <ExamRunner mod={mod} />
        </div>
      )}
      {visited.has('fiche') && mod.cheatsheet && (
        <div className="tab-panel" hidden={tab !== 'fiche'}>
          <SheetTab mod={mod} />
        </div>
      )}
    </div>
  )
}

export function Cours({ mod }: { mod: ModuleDef }) {
  if (mod.lessons.length === 0) return <p className="empty">Le cours de ce module arrive bientôt (vague {mod.wave}).</p>
  return (
    <section>
      <div className="actions no-print">
        <button className="btn" onClick={() => window.print()}>
          Imprimer la fiche
        </button>
      </div>
      {mod.lessons.map((l) => {
        const figs = mod.figures?.items.filter((f) => f.lessonId === l.id) ?? []
        return (
          <article key={l.id} className="card lesson" id={l.id}>
            <h3>{l.title}</h3>
            <Rich text={l.body} />
            {figs.length > 0 && (
              <>
                <h4 className="sheet-h">En images</h4>
                <FigureGrid figs={figs} />
              </>
            )}
          </article>
        )
      })}
      {mod.figures && <p className="sheet-scope">{mod.figures.credit}</p>}
    </section>
  )
}

const METHOD_PARTS: [keyof Method, string][] = [
  ['spot', 'Reconnaître'],
  ['formulas', 'Formules'],
  ['steps', 'Étapes'],
  ['statement', 'Énoncé type'],
  ['answer', 'Rédaction modèle'],
  ['traps', 'Pièges'],
]

/** Exam question types: jump list, writing rules, then one card per type. */
export function Methods({ mod }: { mod: ModuleDef }) {
  if (!mod.methods) return null
  // Buttons, not #anchors: the hash belongs to the router.
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ block: 'start' })
  return (
    <section className="methods">
      <nav className="card method-toc no-print" aria-label="Types de questions">
        <h3>Quel type de question ?</h3>
        <ol>
          {mod.methods.map((m) => (
            <li key={m.id}>
              <button className="link" onClick={() => jump(m.id)}>
                <Inline text={m.title} />
              </button>
            </li>
          ))}
        </ol>
      </nav>
      {mod.methodsIntro && (
        <article className="card method">
          <h3>Règles de rédaction</h3>
          <Rich text={mod.methodsIntro} />
        </article>
      )}
      {mod.methods.map((m, i) => (
        <article key={m.id} id={m.id} className="card method">
          <h3>
            {i + 1}. <Inline text={m.title} />
          </h3>
          {METHOD_PARTS.map(([part, label]) => (
            <div key={part} className={`method-part ${part}`}>
              <h4>{(part === 'formulas' && mod.formulasLabel) || label}</h4>
              <Rich text={m[part]} />
            </div>
          ))}
        </article>
      ))}
    </section>
  )
}

/** Print view of the methods of one module. */
export function MethodsPage() {
  const { id = '' } = useParams()
  const mod = byId(id)
  if (!mod?.methods) return <p className="empty">Méthodes introuvables. <Link to="/">Retour</Link></p>
  return (
    <div style={{ ['--accent' as string]: mod.color }}>
      <div className="toolbar no-print">
        <Link to={`/m/${mod.id}?tab=methodes`}>← {mod.short}</Link>
        <button className="btn primary" onClick={() => window.print()}>
          Imprimer / PDF
        </button>
      </div>
      <h1>Méthodes : {mod.title}</h1>
      <Methods mod={mod} />
    </div>
  )
}

export function Weak() {
  const items = useMemo(() => {
    const { attempts } = load()
    return allQuestions()
      .filter(({ q }) => isWeak(attempts[q.id]))
      .map(({ q }) => q)
  }, [])
  return (
    <div>
      <nav className="crumbs">
        <Link to="/">← Tous les modules</Link>
      </nav>
      <header className="mod-head">
        <h1>Points faibles</h1>
        <p>Les questions ratées, à refaire jusqu'à ce qu'elles passent en « maîtrisées » (1 jour puis 3 jours d'intervalle).</p>
      </header>
      <Practice questions={items} empty="Rien à revoir pour le moment. Fais des QCM ou un examen blanc d'abord." />
    </div>
  )
}

/** One A4 page: dense two-column summary of a module, then its illustrated pages if it has any. */
export function Sheet({ mod }: { mod: ModuleDef }) {
  if (!mod.cheatsheet) return null
  return (
    <>
    <article className="sheet" style={{ ['--accent' as string]: mod.color }}>
      <header className="sheet-head">
        <strong>{mod.short}</strong>
        <span>
          {mod.title} · examen {fmtDate(mod.examAt)}
        </span>
      </header>
      <div className="sheet-body">
        <Rich text={mod.cheatsheet} />
      </div>
      {mod.outOfScope && <p className="sheet-scope">Hors programme : {mod.outOfScope.join(' · ')}</p>}
    </article>
    <FigureSheet mod={mod} />
    </>
  )
}

function FigureGrid({ figs }: { figs: SheetFigure[] }) {
  return (
    <div className="fig-grid">
      {figs.map((f) => (
        <figure key={f.src} className={f.large ? 'large' : undefined}>
          <a href={f.src} target="_blank" rel="noreferrer">
            <img src={f.src} alt={f.alt} />
          </a>
          <figcaption>
            <Inline text={f.caption} />
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

function FigureSheet({ mod }: { mod: ModuleDef }) {
  if (!mod.figures) return null
  const { title, credit, items } = mod.figures
  const sections = new Map<string, SheetFigure[]>()
  for (const f of items) sections.set(f.section, [...(sections.get(f.section) ?? []), f])
  return (
    <article className="sheet sheet-figures" style={{ ['--accent' as string]: mod.color }}>
      <header className="sheet-head">
        <strong>{title}</strong>
        <span className="no-print">Touche une image pour l'agrandir</span>
      </header>
      {[...sections].map(([name, figs]) => (
        <section key={name}>
          <h4 className="sheet-h">{name}</h4>
          <FigureGrid figs={figs} />
        </section>
      ))}
      <p className="sheet-scope">{credit}</p>
    </article>
  )
}

function SheetTab({ mod }: { mod: ModuleDef }) {
  return (
    <section>
      <div className="actions no-print">
        <Link to={`/fiche/${mod.id}`} className="btn primary">
          Version imprimable (A4)
        </Link>
      </div>
      <Sheet mod={mod} />
    </section>
  )
}

/** Print view for one module: only the sheet, plus a toolbar hidden on paper. */
export function SheetPage() {
  const { id = '' } = useParams()
  const mod = byId(id)
  if (!mod || !mod.cheatsheet) return <p className="empty">Fiche introuvable. <Link to="/">Retour</Link></p>
  return (
    <div>
      <div className="toolbar no-print">
        <Link to={`/m/${mod.id}`}>← {mod.short}</Link>
        <button className="btn primary" onClick={() => window.print()}>
          Imprimer / PDF
        </button>
      </div>
      <Sheet mod={mod} />
    </div>
  )
}

/** All sheets, in exam order. */
export function AllSheets() {
  const sorted = [...modules].filter((m) => m.cheatsheet).sort((a, b) => a.examAt.localeCompare(b.examAt))
  return (
    <div>
      <div className="toolbar no-print">
        <Link to="/">← Tous les modules</Link>
        <button className="btn primary" onClick={() => window.print()}>
          Tout imprimer ({sorted.length} fiches)
        </button>
      </div>
      {sorted.map((m) => (
        <Sheet key={m.id} mod={m} />
      ))}
    </div>
  )
}
