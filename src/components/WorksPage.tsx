import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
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
  const grid = useRef<HTMLDivElement>(null)
  const tag = useRef<HTMLDivElement>(null)

  /* Project name pill that trails the pointer across the cards. */
  useEffect(() => {
    const g = grid.current
    const t = tag.current
    const pill = t?.firstElementChild as HTMLElement | null | undefined
    const label = pill?.firstElementChild as HTMLElement | null | undefined
    if (!g || !t || !pill || !label) return
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 601px)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    gsap.set(t, { xPercent: -50, yPercent: -50 })
    const duration = reduce ? 0.01 : 0.35
    const tx = gsap.quickTo(t, 'x', { duration, ease: 'power3' })
    const ty = gsap.quickTo(t, 'y', { duration, ease: 'power3' })
    let shown = false
    let px = -1
    let py = -1
    let current = ''
    let hideTimer = 0

    const hide = () => {
      window.clearTimeout(hideTimer)
      hideTimer = 0
      shown = false
      t.classList.remove('is-on')
    }
    let swap: gsap.core.Timeline | null = null
    const setName = (name: string, animate: boolean) => {
      if (name === current) return
      current = name
      swap?.kill()
      const from = pill.offsetWidth
      const prev = label.textContent
      gsap.set(pill, { clearProps: 'width' })
      label.textContent = name
      if (!animate || reduce) {
        gsap.set(label, { opacity: 1, y: 0 })
        return
      }
      const to = pill.offsetWidth
      label.textContent = prev
      swap = gsap
        .timeline()
        .fromTo(pill, { width: from }, { width: to, duration: 0.4, ease: 'power3.out', clearProps: 'width' }, 0)
        .to(label, { opacity: 0, y: -6, duration: 0.12, ease: 'power1.in' }, 0)
        .call(
          () => {
            label.textContent = name
          },
          [],
          0.12,
        )
        .fromTo(label, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', immediateRender: false }, 0.12)
    }
    const update = (target: Element | null) => {
      const card = mq.matches ? (target?.closest('.works-card') as HTMLElement | null) : null
      if (!card || !g.contains(card)) {
        if (!shown) return
        if (target && g.contains(target)) {
          // Crossing the gap between cards: keep the pill alive and trailing.
          tx(px)
          ty(py)
          if (!hideTimer) hideTimer = window.setTimeout(hide, 160)
          return
        }
        return hide()
      }
      window.clearTimeout(hideTimer)
      hideTimer = 0
      setName(card.dataset.title ?? '', shown)
      if (shown) {
        tx(px)
        ty(py)
      } else {
        tx(px, px)
        ty(py, py)
        shown = true
        t.classList.add('is-on')
      }
    }
    const move = (e: PointerEvent) => {
      px = e.clientX
      py = e.clientY
      update(e.target as Element | null)
    }
    const scroll = () => {
      if (px >= 0) update(document.elementFromPoint(px, py))
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('scroll', scroll, { passive: true })
    document.documentElement.addEventListener('mouseleave', hide)
    return () => {
      hide()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', scroll)
      document.documentElement.removeEventListener('mouseleave', hide)
      swap?.kill()
      gsap.killTweensOf(t)
      gsap.set(pill, { clearProps: 'width' })
      gsap.set(label, { clearProps: 'opacity,transform' })
      label.textContent = ''
    }
  }, [current])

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

      <div className="works-grid" key={current} ref={grid}>
        {list.map((p) => (
          <a
            key={p.slug}
            className="works-card"
            href={`#work/${p.slug}`}
            data-title={p.title}
            data-cursor-hide=""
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

      <div className="works-tag" ref={tag} aria-hidden="true">
        <span>
          <em />
        </span>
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
