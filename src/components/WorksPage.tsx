import { useEffect, useRef, useState } from 'react'
import { projects, type WorkKind } from '../data/projects'
import WorkGrid from './WorkGrid'

const KINDS: { id: WorkKind; label: string; note: string }[] = [
  { id: 'software', label: 'software', note: 'products, platforms & dashboards' },
  { id: 'creative', label: 'creative', note: 'brands, campaigns & play' },
]

type Props = {
  kind: WorkKind | null
  cols: number
  onPick: (kind: WorkKind) => void
  onOpen: (slug: string) => void
}

export default function WorksPage({ kind, cols, onPick, onOpen }: Props) {
  const [hover, setHover] = useState<WorkKind | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const at = KINDS.findIndex((k) => k.id === (hover ?? kind ?? 'software'))
  const list = kind ? projects.filter((p) => p.kind === kind) : []

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (kind) gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [kind])

  return (
    <main className="works" data-nav="dark">
      <section className="works-hero">
        <h1 className="works-sr">Work</h1>
        <div
          className={`works-switch${kind || hover ? ' is-live' : ''}`}
          role="tablist"
          aria-label="Type of work"
          onMouseLeave={() => setHover(null)}
        >
          <span className="works-knob" style={{ transform: `translateX(${at * 100}%)` }} aria-hidden="true" />
          {KINDS.map((k, i) => (
            <button
              key={k.id}
              type="button"
              role="tab"
              aria-selected={kind === k.id}
              className={`works-opt${at === i ? ' is-on' : ''}`}
              onMouseEnter={() => setHover(k.id)}
              onFocus={() => setHover(k.id)}
              onBlur={() => setHover(null)}
              onClick={() => onPick(k.id)}
            >
              {k.label}
            </button>
          ))}
        </div>
        <p className="works-note" aria-live="polite">
          {KINDS[at].note}
        </p>
      </section>

      {kind && (
        <div ref={gridRef} className="works-list" key={kind}>
          <WorkGrid projects={list} cols={cols} onOpen={onOpen} />
        </div>
      )}
    </main>
  )
}
