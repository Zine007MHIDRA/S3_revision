import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Cours, Methods, MethodsPage, Sheet } from '../components/Pages'
import { Inline, Rich } from '../components/Rich'
import { PAPER_TOPIC } from '../engine/paper'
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
        if (q.context) texts.push(q.context)
        if (q.type === 'open') texts.push(q.solution, ...q.criteria.map((c) => c.text))
        for (const t of texts) {
          const out = t.includes('\n') || t.length > 120 ? html(<Rich text={t} />) : html(<Inline text={t} />)
          expect(out, `${q.id}: ${t.slice(0, 60)}`).not.toContain('katex-error')
          if (q.topic === PAPER_TOPIC) {
            const visible = out.replace(/<(code|pre)[\s\S]*?<\/\1>/g, '')
            expect(visible, `${q.id}: ${t.slice(0, 60)}`).not.toMatch(/\*\*|\|\s*---|`|^#/)
          }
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

describe('cheat sheets', () => {
  for (const m of modules) {
    it(`${m.id}: exists, renders cleanly and fits one page`, () => {
      expect(m.cheatsheet, `${m.id} has a cheatsheet`).toBeTruthy()
      const text = m.cheatsheet as string
      expect(text.length, `${m.id} cheatsheet length`).toBeLessThanOrEqual(7600)
      const out = html(<Rich text={text} />)
      expect(out, m.id).not.toContain('katex-error')
      const visible = out.replace(/<(code|pre)[\s\S]*?<\/\1>/g, '')
      expect(visible, `${m.id} raw bold markers`).not.toContain('**')
      expect(visible, `${m.id} raw heading markers`).not.toContain('### ')
      expect(visible, `${m.id} raw table rows`).not.toMatch(/\|\s*---/)
    })
  }
})

describe('methods', () => {
  const withMethods = modules.filter((m) => m.methods)
  const PARTS = ['spot', 'formulas', 'steps', 'statement', 'answer', 'traps'] as const

  it('covers the written-maths and the code modules', () => {
    expect(withMethods.map((m) => m.id).sort()).toEqual(['algebre', 'analyse', 'proba', 'progc', 'ro', 'sdc', 'web2'])
  })
  it('has unique ids', () => {
    const ids = withMethods.flatMap((m) => m.methods!.map((x) => x.id))
    expect(new Set(ids).size).toBe(ids.length)
  })
  for (const m of withMethods) {
    it(`${m.id}: every card is complete and renders cleanly`, () => {
      expect(m.methods!.length).toBeGreaterThanOrEqual(9)
      const texts: [string, string][] = [['intro', m.methodsIntro ?? '']]
      for (const x of m.methods!) for (const p of PARTS) texts.push([`${x.id}/${p}`, x[p]])
      for (const [where, text] of texts) {
        expect(text.trim(), where).not.toBe('')
        const out = html(<Rich text={text} />)
        expect(out, where).not.toContain('katex-error')
        // KaTeX keeps the LaTeX source in an <annotation>, so look at the visible text only.
        // Code is shown as is: `int **p` and `[href$=".pdf"]` are not markup.
        const visible = out.replace(/<annotation[\s\S]*?<\/annotation>|<code>[\s\S]*?<\/code>/g, '').replace(/<[^>]+>/g, '')
        expect(visible, where).not.toMatch(/\*\*|\$|`|\|\s*---|### /)
      }
      const page = html(<Methods mod={m} />)
      for (const x of m.methods!) {
        expect(html(<Inline text={x.title} />), x.id).not.toContain('katex-error')
        expect(page.split(`id="${x.id}"`).length - 1, x.id).toBe(1)
      }
    })
  }
  it('exports the print page', () => {
    expect(typeof MethodsPage).toBe('function')
  })
})

describe('sheet figures', () => {
  const uml = modules.find((m) => m.id === 'uml')!
  it('illustrates every UML diagram type with a notation and an example', () => {
    const count = (s: string) => uml.figures!.items.filter((f) => f.section === s).length
    for (const s of ['Cas d\'utilisation', 'Classes', 'Séquence', 'États-transitions', 'Activités'])
      expect(count(s), s).toBeGreaterThanOrEqual(2)
  })
  it('renders every figure with its image, alt text, caption and the source credit', () => {
    for (const m of modules.filter((x) => x.figures)) {
      const out = html(<Sheet mod={m} />)
      expect((out.match(/<img /g) ?? []).length, m.id).toBe(m.figures!.items.length)
      for (const f of m.figures!.items) {
        expect(f.src).toMatch(/\.(png|svg)$/)
        expect(f.alt.trim()).not.toBe('')
        expect(f.caption.trim()).not.toBe('')
      }
      expect(out.replace(/<code[\s\S]*?<\/code>/g, ''), `${m.id} raw markers`).not.toContain('*')
      expect(m.figures!.credit.trim()).not.toBe('')
      expect(out).toContain('Dibakidi Luzolo')
    }
  })
  it('shows every figure under an existing lesson in the Cours tab', () => {
    for (const m of modules.filter((x) => x.figures)) {
      const items = m.figures!.items
      for (const f of items) expect(m.lessons.map((l) => l.id), f.src).toContain(f.lessonId)
      const out = html(<Cours mod={m} />)
      for (const f of items) expect(out.split(`src="${f.src}"`).length - 1, f.src).toBe(1)
      expect(out).toContain('Dibakidi Luzolo')
    }
    for (const l of uml.lessons)
      expect(uml.figures!.items.filter((f) => f.lessonId === l.id).length, l.id).toBeGreaterThanOrEqual(2)
  })
  it('adds nothing to modules without figures', () => {
    expect(html(<Sheet mod={modules.find((m) => m.id === 'os')!} />)).not.toContain('sheet-figures')
  })
})

describe('Rich lists', () => {
  it('starts a new list when the marker type changes', () => {
    const out = html(<Rich text={'1. un\n2. deux\n- puce a\n- puce b'} />)
    expect((out.match(/<ol>/g) ?? []).length).toBe(1)
    expect((out.match(/<ul>/g) ?? []).length).toBe(1)
    expect(out).toContain('<li>puce a</li>')
  })
  it('keeps the numbering of an interrupted list', () => {
    const out = html(<Rich text={'1. un\n\nune formule\n\n2. deux'} />)
    expect(out).toContain('<ol><li>un</li></ol>')
    expect(out).toContain('<ol start="2"><li>deux</li></ol>')
  })
  it('renders ### as a heading and keeps math intact', () => {
    const out = html(<Rich text={'### Hyperplan $a_1x_1$\ntexte'} />)
    expect(out).toContain('<h4')
    expect(out).toContain('katex')
  })
})
