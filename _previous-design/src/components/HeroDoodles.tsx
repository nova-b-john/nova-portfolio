import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { rng } from '../art/util'

/* Hand-drawn doodles: scribbled clouds, a sun and birds. All procedural SVG. */

function Cloud({ seed, fill, ink, className }: { seed: number; fill: string; ink: string; className?: string }) {
  const r = rng(seed)
  const bumps = 9
  const pts: [number, number][] = []
  for (let i = 0; i < bumps; i++) {
    const a = (i / bumps) * Math.PI * 2
    const rad = 1.05 + (i % 2 ? -0.1 : 0.12) + (r() - 0.5) * 0.12
    pts.push([150 + Math.cos(a) * 118 * rad, 100 + Math.sin(a) * 68 * rad])
  }
  const mid = (i: number): [number, number] => {
    const p = pts[i % bumps], q = pts[(i + 1) % bumps]
    return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  }
  let d = `M${mid(0)[0].toFixed(1)} ${mid(0)[1].toFixed(1)}`
  for (let i = 1; i <= bumps; i++) {
    const m = mid(i)
    const c = pts[i % bumps]
    d += ` Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`
  }
  const scribbles = Array.from({ length: 34 }, () => {
    const x = 50 + r() * 200
    const y = 50 + r() * 100
    const len = 8 + r() * 22
    const ang = -0.3 + r() * 0.5
    return `M${x.toFixed(1)} ${y.toFixed(1)} l${(Math.cos(ang) * len).toFixed(1)} ${(Math.sin(ang) * len).toFixed(1)}`
  })
  return (
    <svg className={className} viewBox="0 0 300 200" aria-hidden="true">
      <path d={d} fill={fill} />
      <path d={scribbles.join(' ')} stroke={ink} strokeWidth={2.6} strokeLinecap="round" fill="none" opacity={0.7} />
    </svg>
  )
}

function Sun({ className }: { className?: string }) {
  const r = rng(8)
  const core: string[] = []
  for (let i = 0; i <= 60; i++) {
    const a = (i / 60) * Math.PI * 2
    const rad = 64 + Math.sin(a * 3 + 1) * 3 + Math.sin(a * 7) * 2
    core.push(`${i ? 'L' : 'M'}${(160 + Math.cos(a) * rad).toFixed(1)} ${(160 + Math.sin(a) * rad).toFixed(1)}`)
  }
  const rays = Array.from({ length: 15 }, (_, i) => {
    const a = (i / 15) * Math.PI * 2 + r() * 0.08
    const r1 = 86 + r() * 6
    const r2 = r1 + 16 + r() * 34
    const bend = (r() - 0.5) * 0.14
    const x1 = 160 + Math.cos(a) * r1, y1 = 160 + Math.sin(a) * r1
    const x2 = 160 + Math.cos(a + bend) * r2, y2 = 160 + Math.sin(a + bend) * r2
    const cx = 160 + Math.cos(a + bend * 2) * ((r1 + r2) / 2), cy = 160 + Math.sin(a + bend * 2) * ((r1 + r2) / 2)
    return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`
  })
  const hatch = Array.from({ length: 22 }, () => {
    const a = r() * 6.28
    const d = r() * 46
    const x = 160 + Math.cos(a) * d, y = 160 + Math.sin(a) * d
    return `M${x.toFixed(1)} ${y.toFixed(1)} l${(6 + r() * 12).toFixed(1)} ${(-3 + r() * 6).toFixed(1)}`
  })
  return (
    <svg className={className} viewBox="0 0 320 320" aria-hidden="true">
      <g className="sun-rays">
        <path d={rays.join(' ')} stroke="#f6cf2b" strokeWidth={7} strokeLinecap="round" fill="none" />
      </g>
      <path d={core.join(' ') + 'Z'} fill="#f6cf2b" />
      <path d={hatch.join(' ')} stroke="#e3a712" strokeWidth={2.4} strokeLinecap="round" fill="none" opacity={0.65} />
    </svg>
  )
}

function Bird({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 80 40" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <g className="wings">
        <path d="M2 14 C 16 6, 28 10, 40 24 C 30 20, 18 20, 2 14 Z" fill="#17125e" />
        <path d="M78 10 C 64 4, 52 10, 40 24 C 52 18, 66 16, 78 10 Z" fill="#17125e" />
        <path d="M34 22 C 38 28, 44 28, 48 22 C 44 24, 38 24, 34 22 Z" fill="#17125e" />
      </g>
    </svg>
  )
}

export default function HeroDoodles() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const layers = Array.from(el.querySelectorAll<HTMLElement>('[data-depth]'))
    const movers = layers.map((l) => ({
      x: gsap.quickTo(l, 'x', { duration: 1.1, ease: 'power3.out' }),
      y: gsap.quickTo(l, 'y', { duration: 1.1, ease: 'power3.out' }),
      depth: parseFloat(l.dataset.depth || '0'),
    }))
    const hero = el.parentElement!
    const move = (e: PointerEvent) => {
      const b = hero.getBoundingClientRect()
      const nx = (e.clientX - b.left) / b.width - 0.5
      const ny = (e.clientY - b.top) / b.height - 0.5
      movers.forEach((m) => {
        m.x(-nx * m.depth)
        m.y(-ny * m.depth)
      })
    }
    hero.addEventListener('pointermove', move)
    return () => hero.removeEventListener('pointermove', move)
  }, [])

  return (
    <div className="doodles" ref={root} aria-hidden="true">
      <div className="d d-sun" data-depth="46">
        <Sun className="float-slow" />
      </div>
      <div className="d d-cloud-a" data-depth="30">
        <Cloud seed={3} fill="#5a58f2" ink="#1d1a9a" className="float" />
      </div>
      <div className="d d-cloud-b" data-depth="60">
        <Cloud seed={12} fill="#7aa2ff" ink="#2a3fb0" className="float-slow" />
      </div>
      <div className="d d-cloud-c" data-depth="24">
        <Cloud seed={21} fill="#5a58f2" ink="#1d1a9a" className="float" />
      </div>
      <div className="d d-bird b1" data-depth="70"><Bird className="bird" /></div>
      <div className="d d-bird b2" data-depth="40"><Bird className="bird" flip /></div>
      <div className="d d-bird b3" data-depth="90"><Bird className="bird" /></div>
      <div className="d d-bird b4" data-depth="55"><Bird className="bird" flip /></div>
    </div>
  )
}
