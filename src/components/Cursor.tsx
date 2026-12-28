import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/* Custom cursor (dot + trailing ring) and magnetic pull on key controls.
   Only active for fine pointers (mouse / trackpad) and when motion is allowed. */

const MAGNETS = '.burger, .ticket, .menu a, .prog-count'

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const d = dot.current
    const r = ring.current
    const l = label.current
    if (!fine || reduce || !d || !r || !l) return

    document.documentElement.classList.add('has-cursor')
    gsap.set([d, r], { xPercent: -50, yPercent: -50 })
    const dx = gsap.quickTo(d, 'x', { duration: 0.08, ease: 'power3' })
    const dy = gsap.quickTo(d, 'y', { duration: 0.08, ease: 'power3' })
    const rx = gsap.quickTo(r, 'x', { duration: 0.45, ease: 'power3' })
    const ry = gsap.quickTo(r, 'y', { duration: 0.45, ease: 'power3' })

    const magnets = Array.from(document.querySelectorAll<HTMLElement>(MAGNETS)).map((el) => ({
      el,
      x: gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.45)' }),
      y: gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.45)' }),
    }))

    const move = (e: PointerEvent) => {
      d.style.opacity = r.style.opacity = '1'
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)

      // magnetic pull: measure from the element's resting centre, not its displaced one
      for (const m of magnets) {
        const b = m.el.getBoundingClientRect()
        const curX = Number(gsap.getProperty(m.el, 'x')) || 0
        const curY = Number(gsap.getProperty(m.el, 'y')) || 0
        const cx = b.left + b.width / 2 - curX
        const cy = b.top + b.height / 2 - curY
        const vx = e.clientX - cx
        const vy = e.clientY - cy
        const reach = Math.max(b.width, b.height) / 2 + 70
        if (Math.hypot(vx, vy) < reach) {
          m.x(gsap.utils.clamp(-26, 26, vx * 0.35))
          m.y(gsap.utils.clamp(-26, 26, vy * 0.35))
        } else {
          m.x(0)
          m.y(0)
        }
      }

      // hover state
      const t = e.target as Element | null
      if (t?.closest('[data-cursor-hide]') && window.innerWidth > 600) d.style.opacity = r.style.opacity = '0'
      const hit = t?.closest('a, button, [data-cursor-label]') as HTMLElement | null
      const text = (t?.closest('[data-cursor-label]') as HTMLElement | null)?.dataset.cursorLabel || ''
      r.classList.toggle('is-hover', !!hit)
      r.classList.toggle('has-label', !!text)
      l.textContent = text
    }
    const down = () => r.classList.add('is-down')
    const up = () => {
      r.classList.remove('is-down')
      d.style.opacity = r.style.opacity = '1'
    }
    const leave = () => {
      d.style.opacity = r.style.opacity = '0'
    }

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('mouseleave', leave)
      document.documentElement.classList.remove('has-cursor')
      magnets.forEach((m) => gsap.set(m.el, { x: 0, y: 0 }))
    }
  }, [])

  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <span ref={label} />
      </div>
    </>
  )
}
