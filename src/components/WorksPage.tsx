import { useEffect, useState } from 'react'
import { projects, type Project, type WorkKind } from '../data/projects'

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
  const [open, setOpen] = useState<Project | null>(null)
  const at = KINDS.findIndex((k) => k.id === (hover ?? current))
  const list = projects.filter((p) => p.kind === current)

  useEffect(() => {
    window.scrollTo(0, 0)
    setOpen(null)
  }, [current])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <main className="works" data-nav="dark">
      <h1 className="works-sr">Work</h1>

      <div className="works-grid" key={current}>
        {list.map((p) => (
          <a
            key={p.slug}
            className="works-card"
            href={`#work/${p.slug}`}
            data-cursor-pill={p.title}
            onClick={(e) => {
              e.preventDefault()
              if (p.kind === 'creative') setOpen(p)
              else onOpen(p.slug)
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

      {open && (
        <div className="works-modal" role="dialog" aria-modal="true" aria-labelledby="works-modal-title">
          <button type="button" className="works-modal-scrim" aria-label="Close" onClick={() => setOpen(null)} />
          <div className="works-modal-card">
            {open.demo ? (
              <video src={open.demo} autoPlay muted loop playsInline aria-label="Screen recording of the forest exploration" />
            ) : (
              <img src={open.card ?? open.cover} alt="" />
            )}
            <div className="works-modal-copy">
              <h2 id="works-modal-title" className="works-modal-quote">
                {open.modalPull ?? open.pull}
              </h2>
              <p className="works-modal-body">{open.modalSummary ?? open.summary}</p>
              {(open.modalBy ?? open.role) && <p className="works-modal-by">— {open.modalBy ?? open.role}</p>}
              {open.modalHref && (
                <a className="works-modal-link" href={open.modalHref} target="_blank" rel="noopener noreferrer">
                  Open the forest
                </a>
              )}
            </div>
            <button type="button" className="works-modal-close" onClick={() => setOpen(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
