import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Inline, Rich } from '../components/Rich'
import { modules } from './registry'

/** KaTeX is run with throwOnError:false, so a LaTeX typo shows up as a `katex-error` span. */
function html(node: React.ReactElement): string {
  return renderToStaticMarkup(node)
}

describe('every text renders without LaTeX errors', () => {
  for (const m of modules) {
    it(`${m.id}: lessons`, () => {
      for (const l of m.lessons) {
        expect(html(<Rich text={l.body} />), `${m.id}/${l.id}`).not.toContain('katex-error')
        expect(html(<Inline text={l.title} />), `${m.id}/${l.id} title`).not.toContain('katex-error')
      }
    })
    it(`${m.id}: questions`, () => {
      for (const q of m.questions) {
        const texts = [q.prompt, q.explain]
        if (q.type === 'qcm') texts.push(...q.choices)
        if (q.type === 'math' && q.hint) texts.push(q.hint)
        for (const t of texts) {
          const out = t.includes('\n') || t.length > 120 ? html(<Rich text={t} />) : html(<Inline text={t} />)
          expect(out, `${q.id}: ${t.slice(0, 60)}`).not.toContain('katex-error')
        }
      }
    })
  }

  it('does not leave raw markdown markers in lessons', () => {
    for (const m of modules)
      for (const l of m.lessons) {
        // Code spans may legitimately contain `**` (e.g. shell exponent), so strip them first.
        const out = html(<Rich text={l.body} />).replace(/<(code|pre)[\s\S]*?<\/\1>/g, '')
        expect(out, `${m.id}/${l.id}`).not.toContain('**')
        expect(out, `${m.id}/${l.id}`).not.toMatch(/\|\s*---/)
      }
  })
})
