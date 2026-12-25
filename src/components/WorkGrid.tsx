import type { CSSProperties, MouseEvent } from 'react'
import type { Project } from '../data/projects'

/** Merge the three display lines into two, picking the most even split (phones). */
function twoLines(lines: readonly string[]): [string, string] {
  if (lines.length < 3) return [lines[0], lines[1] ?? '']
  const a: [string, string] = [`${lines[0]} ${lines[1]}`, lines[2]]
  const b: [string, string] = [lines[0], `${lines[1]} ${lines[2]}`]
  const gap = (l: [string, string]) => Math.abs(l[0].length - l[1].length)
  return gap(a) <= gap(b) ? a : b
}

/** Checkerboard cells: text | art on even rows, art | text on odd rows. */
function workCells(cols: number, list: Project[]) {
  const cells: { key: string; kind: 'text' | 'art'; project: Project }[] = []
  list.forEach((project, i) => {
    let textFirst = true
    if (cols <= 1) textFirst = true
    else if (cols === 2) textFirst = i % 2 === 0
    else textFirst = Math.floor((i * 2) / cols) % 2 === 0

    if (textFirst) {
      cells.push({ key: `${project.slug}-text`, kind: 'text', project })
      cells.push({ key: `${project.slug}-art`, kind: 'art', project })
    } else {
      cells.push({ key: `${project.slug}-art`, kind: 'art', project })
      cells.push({ key: `${project.slug}-text`, kind: 'text', project })
    }
  })
  return cells
}

type Props = {
  projects: Project[]
  cols: number
  onOpen: (slug: string) => void
}

export default function WorkGrid({ projects, cols, onOpen }: Props) {
  return (
    <div className="work-grid" style={{ '--work-cols': cols } as CSSProperties}>
      {workCells(cols, projects).map((cell, idx, all) => {
        const wide = cols === 4 && all.length % 4 === 2 && idx >= all.length - 2
        const open = (e: MouseEvent) => {
          e.preventDefault()
          onOpen(cell.project.slug)
        }
        return cell.kind === 'text' ? (
          <a
            key={cell.key}
            className={`work-cell work-cell-text${wide ? ' work-cell-wide' : ''}`}
            href={`#work/${cell.project.slug}`}
            data-cursor-label="View"
            aria-label={cell.project.title}
            onClick={open}
          >
            <p className="work-lines">
              {cell.project.lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
            <p className="work-lines work-lines-2" aria-hidden="true">
              {twoLines(cell.project.lines).map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
            <span className="work-arrow" aria-hidden="true">→</span>
          </a>
        ) : (
          <a
            key={cell.key}
            className={`work-cell work-cell-art${wide ? ' work-cell-wide' : ''}`}
            href={`#work/${cell.project.slug}`}
            data-cursor-label="View"
            aria-label={cell.project.title}
            onClick={open}
          >
            <img src={cell.project.card ?? cell.project.cover} alt="" />
          </a>
        )
      })}
    </div>
  )
}
