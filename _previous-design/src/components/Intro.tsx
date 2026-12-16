import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { FrameArt } from '../art/CardArt'
import { Burst, Blossom } from '../art/MoreArt'
import { rng } from '../art/util'

/* A row of cut-off legs along the top edge, as in the reference. */
const trousers = ['#7a6a52', '#d9d6cf', '#c4854a', '#2f5f4a', '#3a6aa8', '#2a2a2e', '#e9e3d6', '#b0453a', '#5a5f6a']
const shoes = ['#f4f1ea', '#a8683a', '#e8452c', '#2a2a2e', '#f4f1ea', '#d6c9a4', '#e8452c', '#2f5f4a', '#f4f1ea']

function Legs({ i }: { i: number }) {
  const r = rng(i * 7 + 3)
  const wide = r() > 0.5
  const t = trousers[i % trousers.length]
  const s = shoes[(i * 4 + 1) % shoes.length]
  const w = wide ? 22 : 16
  return (
    <svg viewBox="0 0 70 100" aria-hidden="true">
      <path d={`M${35 - 3 - w} 0 H${35 - 3} L${35 - 4} 68 H${35 - 3 - w + (wide ? 2 : 3)} Z`} fill={t} />
      <path d={`M${35 + 3} 0 H${35 + 3 + w} L${35 + 3 + w - (wide ? 2 : 3)} 68 H${35 + 4} Z`} fill={t} />
      <path d={`M${35 - 3 - w + 2} 68 h${w - 2} l3 6 q2 8 -6 10 h-${w - 4} q-6 -2 -2 -10 Z`} fill={s} />
      <path d={`M${35 + 3 + w - 2} 68 h-${w - 2} l-3 6 q-2 8 6 10 h${w - 4} q6 -2 2 -10 Z`} fill={s} />
      <path d={`M${35 - 3 - w + 3} 84 h${w - 4} M${35 + 3 + 3} 84 h${w - 4}`} stroke="rgba(0,0,0,.18)" strokeWidth={1.5} />
    </svg>
  )
}

function Sneaker() {
  return (
    <svg viewBox="0 0 140 80" aria-hidden="true">
      <path d="M8 52 C 8 30 30 18 52 24 C 62 28 70 24 82 22 C 108 22 130 38 132 54 C 132 62 126 66 118 66 H 14 C 10 66 8 60 8 52 Z" fill="#1f6b46" />
      <path d="M52 24 C 64 28 70 24 82 22 C 90 22 98 24 106 28 L 90 46 C 76 40 62 40 52 24 Z" fill="#17553a" />
      <path d="M96 40 l 22 -6 l 4 8 l -20 6 Z" fill="#f4f1ea" />
      <path d="M62 34 l 10 -4 M68 40 l 10 -4 M74 46 l 10 -4" stroke="#f4f1ea" strokeWidth={2.4} strokeLinecap="round" />
      <path d="M6 60 H 134 C 134 70 128 74 120 74 H 18 C 10 74 6 68 6 60 Z" fill="#d9c18a" />
      <path d="M6 60 H 134" stroke="#f4f1ea" strokeWidth={3} />
    </svg>
  )
}

function Mug() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M30 16 q -8 -10 0 -16 M48 16 q -8 -10 0 -16 M66 16 q -8 -10 0 -16" stroke="#9aa3c2" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M18 28 H 78 V 70 q 0 18 -18 18 H 36 q -18 0 -18 -18 Z" fill="#fff" stroke="#d9d6cf" strokeWidth={2} />
      <path d="M78 38 q 20 0 20 18 q 0 18 -20 18" fill="none" stroke="#fff" strokeWidth={9} />
      <path d="M78 38 q 20 0 20 18 q 0 18 -20 18" fill="none" stroke="#d9d6cf" strokeWidth={2} />
      <path d="M30 44 H 66" stroke="#e8452c" strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={48} cy={29} rx={30} ry={4} fill="#5a3a22" />
    </svg>
  )
}

function Pencil() {
  return (
    <svg viewBox="0 0 220 60" aria-hidden="true">
      <path d="M6 30 L 36 14 H 190 V 46 H 36 Z" fill="#f4c542" />
      <path d="M6 30 L 36 14 V 46 Z" fill="#f1d9b0" />
      <path d="M6 30 L 16 25 V 35 Z" fill="#2a2a2e" />
      <path d="M36 14 V 46" stroke="#c98a10" strokeWidth={2} />
      <rect x={190} y={14} width={14} height={32} fill="#c4c9d6" />
      <rect x={204} y={14} width={14} height={32} rx={5} fill="#ee9bb5" />
      <path d="M60 30 H 180" stroke="#d9a400" strokeWidth={2} />
    </svg>
  )
}

function Squiggle() {
  return (
    <svg viewBox="0 0 160 50" aria-hidden="true" fill="none" stroke="#e8452c" strokeWidth={3} strokeLinecap="round">
      <path d="M4 30 C 20 4, 30 4, 40 26 S 62 48, 76 24 S 100 2, 114 24 S 138 46, 156 18" />
      <circle cx={156} cy={18} r={5} fill="#f4c542" stroke="none" />
    </svg>
  )
}

export default function Intro() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-depth]')).map((l) => ({
      x: gsap.quickTo(l, 'x', { duration: 1, ease: 'power3.out' }),
      y: gsap.quickTo(l, 'y', { duration: 1, ease: 'power3.out' }),
      d: parseFloat(l.dataset.depth || '0'),
    }))
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      const nx = (e.clientX - b.left) / b.width - 0.5
      const ny = (e.clientY - b.top) / b.height - 0.5
      items.forEach((i) => {
        i.x(nx * i.d)
        i.y(ny * i.d)
      })
    }
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  }, [])

  return (
    <section className="intro" id="intro" ref={root}>
      <div className="legs" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <Legs key={i} i={i} />
        ))}
      </div>

      <p className="intro-text">
        <strong className="name">NOVA B. JOHN</strong> is a <em>product designer</em>. I work on SaaS, business software and AI products, and connect what a{' '}
        <em>business needs</em> with what <em>people</em> can actually use.
      </p>
      <a className="pill pill-navy intro-cta" href="#work">
        See what I&rsquo;ve built
      </a>

      <div className="obj o-frame" data-depth="26"><div className="bob b1"><FrameArt /></div></div>
      <div className="obj o-pencil" data-depth="40"><div className="bob b2"><Pencil /></div></div>
      <div className="obj o-squig" data-depth="34"><div className="bob b3"><Squiggle /></div></div>
      <div className="obj o-note" data-depth="30"><div className="bob b4"><span className="tag tag-blue">Problem first, pixels second</span></div></div>
      <div className="obj o-tag" data-depth="22"><div className="bob b2"><span className="tag tag-yellow">Made in Kerala, India</span></div></div>
      <div className="obj o-sneaker" data-depth="44"><div className="bob b3"><Sneaker /></div></div>
      <div className="obj o-mug" data-depth="36"><div className="bob b1"><Mug /></div></div>
      <div className="obj o-burst" data-depth="50"><div className="bob b4"><Burst /></div></div>
      <div className="obj o-blossom" data-depth="28"><div className="bob b2"><Blossom /></div></div>
    </section>
  )
}
