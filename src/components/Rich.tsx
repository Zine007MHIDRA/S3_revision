import { Fragment, type ReactNode } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'

function tex(src: string, display: boolean): string {
  return katex.renderToString(src, { displayMode: display, throwOnError: false, strict: 'ignore' })
}

const INLINE = /(\$[^$]+\$|\*\*[^*]+\*\*|`[^`]+`)/g

/** Inline rich text: $math$, **bold**, `code`. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(INLINE).filter((p) => p !== '')
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('$') && p.endsWith('$') && p.length > 2)
          return <span key={i} dangerouslySetInnerHTML={{ __html: tex(p.slice(1, -1), false) }} />
        if (p.startsWith('**') && p.endsWith('**') && p.length > 4)
          return (
            <strong key={i}>
              <Inline text={p.slice(2, -2)} />
            </strong>
          )
        if (p.startsWith('`') && p.endsWith('`') && p.length > 2) return <code key={i}>{p.slice(1, -1)}</code>
        return <Fragment key={i}>{p}</Fragment>
      })}
    </>
  )
}

/** Split a table row on unescaped pipes; `\|` stands for a literal pipe inside a cell. */
function splitRow(line: string): string[] {
  const cells: string[] = []
  let cur = ''
  const body = line.trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, '')
  for (let i = 0; i < body.length; i++) {
    if (body[i] === '\\' && body[i + 1] === '|') {
      cur += '|'
      i++
    } else if (body[i] === '|') {
      cells.push(cur.trim())
      cur = ''
    } else cur += body[i]
  }
  cells.push(cur.trim())
  return cells
}

type Item = { text: string; children: string[] }

/** Block rich text: paragraphs, $$display$$, bullet lists (1 nested level), tables. */
export function Rich({ text }: { text: string }) {
  const lines = text.replace(/\r/g, '').split('\n')
  const out: ReactNode[] = []
  let i = 0
  let key = 0
  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()
    if (trimmed === '') {
      i++
      continue
    }
    if (trimmed.startsWith('```')) {
      const code: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) code.push(lines[i++])
      i++ // closing fence
      out.push(
        <pre key={key++} className="code">
          <code>{code.join('\n')}</code>
        </pre>,
      )
      continue
    }
    if (trimmed.startsWith('### ')) {
      out.push(
        <h4 key={key++} className="sheet-h">
          <Inline text={trimmed.slice(4)} />
        </h4>,
      )
      i++
      continue
    }
    if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.length > 4) {
      out.push(<div key={key++} className="display" dangerouslySetInnerHTML={{ __html: tex(trimmed.slice(2, -2), true) }} />)
      i++
      continue
    }
    if (trimmed.startsWith('|')) {
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitRow(lines[i]))
        i++
      }
      const [head, , ...body] = rows
      out.push(
        <div key={key++} className="table-wrap">
          <table>
            <thead>
              <tr>
                {head.map((c, j) => (
                  <th key={j}>
                    <Inline text={c} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((r, ri) => (
                <tr key={ri}>
                  {r.map((c, j) => (
                    <td key={j}>
                      <Inline text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      )
      continue
    }
    if (/^(- |\d+\. )/.test(trimmed)) {
      const ordered = /^\d+\. /.test(trimmed)
      const items: Item[] = []
      // a change of marker type (bullets <-> numbers) starts a new list
      const sameKind = (l: string) => (ordered ? /^\d+\. /.test(l) : /^- /.test(l))
      while (i < lines.length) {
        const l = lines[i]
        if (/^(- |\d+\. )/.test(l)) {
          if (!sameKind(l)) break
          items.push({ text: l.replace(/^(- |\d+\. )/, ''), children: [] })
          i++
        } else if (/^\s{2,}(- |\d+\. )/.test(l) && items.length) {
          items[items.length - 1].children.push(l.trim().replace(/^(- |\d+\. )/, ''))
          i++
        } else if (/^\s{2,}\S/.test(l) && items.length) {
          items[items.length - 1].text += ' ' + l.trim()
          i++
        } else break
      }
      const Tag = ordered ? 'ol' : 'ul'
      // a numbered list interrupted by a table or a formula goes on where it stopped
      const first = parseInt(trimmed, 10)
      out.push(
        <Tag key={key++} {...(ordered && first > 1 ? { start: first } : {})}>
          {items.map((it, j) => (
            <li key={j}>
              <Inline text={it.text} />
              {it.children.length > 0 && (
                <ul>
                  {it.children.map((c, k) => (
                    <li key={k}>
                      <Inline text={c} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </Tag>,
      )
      continue
    }
    const para: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('### ') &&
      !/^(- |\d+\. )/.test(lines[i].trim()) &&
      !(lines[i].trim().startsWith('$$') && lines[i].trim().endsWith('$$') && lines[i].trim().length > 4)
    ) {
      para.push(lines[i].trim())
      i++
    }
    out.push(
      <p key={key++}>
        <Inline text={para.join(' ')} />
      </p>,
    )
  }
  return <div className="rich">{out}</div>
}
