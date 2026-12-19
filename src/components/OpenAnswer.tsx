import type { Figure, OpenQ } from '../types'
import { openPoints } from '../engine/grade'
import { fmtPoints } from '../engine/paper'
import { Inline, Rich } from './Rich'

/** A diagram on a white card (dark lines must stay readable in dark mode). Click to enlarge. */
export function FigureCard({ fig }: { fig: Figure }) {
  return (
    <a className="fig-card" href={fig.src} target="_blank" rel="noreferrer" title="Ouvrir en grand">
      <img src={fig.src} alt={fig.alt} />
    </a>
  )
}

/** Statement shared by the questions of an exam exercise. */
export function Context({ text, figure }: { text?: string; figure?: Figure }) {
  if (!text && !figure) return null
  return (
    <div className="q-context">
      {text && <Rich text={text} />}
      {figure && <FigureCard fig={figure} />}
    </div>
  )
}

type Props = {
  q: OpenQ
  value: number[]
  onChange?: (v: number[]) => void
  disabled?: boolean
}

/** Model answer followed by the marking scheme to tick. */
export function Checklist({ q, value, onChange, disabled }: Props) {
  return (
    <div className="open-answer">
      <h4 className="sheet-h">Corrigé</h4>
      {q.solutionFigure && <FigureCard fig={q.solutionFigure} />}
      <Rich text={q.solution} />
      <fieldset className="checklist" disabled={disabled}>
        <legend>Barème : coche ce qui est juste sur ta feuille</legend>
        {q.criteria.map((c, i) => {
          const on = value.includes(i)
          return (
            <label key={i} className={['check', on ? 'on' : ''].join(' ')}>
              <input
                type="checkbox"
                checked={on}
                onChange={() => onChange?.(on ? value.filter((x) => x !== i) : [...value, i])}
              />
              <span>
                <Inline text={c.text} />
              </span>
              <b>{fmtPoints(c.points)} pt</b>
            </label>
          )
        })}
        <p className="check-total">
          Total : <strong>{fmtPoints(openPoints(q, value))}</strong> / {fmtPoints(openPoints(q))}
        </p>
      </fieldset>
    </div>
  )
}
