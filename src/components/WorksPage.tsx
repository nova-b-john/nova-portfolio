import { useEffect, useState } from 'react'
import { projects, type WorkKind } from '../data/projects'

const KINDS: { id: WorkKind; label: string }[] = [
  { id: 'software', label: 'software' },
  { id: 'creative', label: 'creative' },
]

type Props = {
  kind: WorkKind | null
  onPick: (kind: WorkKind) => void
  onOpen: (slug: string) => void
}

export default function WorksPage({ kind, onPick, onOpen }: Props) {
  const current = kind ?? 'software'
  const [hover, setHover] = useState<WorkKind | null>(null)
  const at = KINDS.findIndex((k) => k.id === (hover ?? current))
  const list = projects.filter((p) => p.kind === current)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [current])

  return (
    <main className="works" data-nav="dark">
      <h1 className="works-sr">Work</h1>

      <div className="works-grid" key={current}>
        {list.map((p) => (
          <a
            key={p.slug}
            className="works-card"
            href={`#work/${p.slug}`}
            data-cursor-label="View"
            onClick={(e) => {
              e.preventDefault()
              onOpen(p.slug)
            }}
          >
            <img src={p.card ?? p.cover} alt="" />
            <span className="works-card-title">{p.title}</span>
          </a>
        ))}
      </div>

      <div className="works-switch" role="tablist" aria-label="Type of work" onMouseLeave={() => setHover(null)}>
        <span className="works-knob" style={{ transform: `translateX(${at * 100}%)` }} aria-hidden="true" />
        {KINDS.map((k, i) => (
          <button
            key={k.id}
            type="button"
            role="tab"
            aria-selected={current === k.id}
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
    </main>
  )
}
