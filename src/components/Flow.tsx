import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type Step = [string, string, string]

/* Scroll-driven process panels:
   - titles reveal word by word as each panel arrives
   - the outlined numeral fills up and drifts with scroll
   - a panel that is being covered shrinks and dims
   - a progress rail tracks which step you are on */
export default function Flow({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('.panel', el)

      ScrollTrigger.create({ trigger: '.panels', start: 'top 60%', end: 'bottom 45%', onToggle: (s) => setShow(s.isActive) })

      panels.forEach((p, i) => {
        ScrollTrigger.create({ trigger: p, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setActive(i) })
        if (reduce) return

        const words = p.querySelectorAll('.word > span')
        gsap.set(words, { yPercent: 115 })
        gsap.to(words, {
          yPercent: 0, duration: 0.95, ease: 'power4.out', stagger: 0.08,
          scrollTrigger: { trigger: p, start: 'top 72%', toggleActions: 'play none none reverse' },
        })

        gsap.from(p.querySelector('.panel-r p'), {
          y: 44, opacity: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: p, start: 'top 62%', toggleActions: 'play none none reverse' },
        })

        const num = p.querySelector<HTMLElement>('.num-big')
        if (num) {
          gsap.fromTo(num, { '--fill': '100%' }, { '--fill': '0%', ease: 'none', scrollTrigger: { trigger: p, start: 'top 65%', end: 'top 8%', scrub: true } })
          gsap.fromTo(num, { yPercent: 30 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'top 15%', scrub: true } })
        }

        // when the next panel slides over this one, push this one back
        const next = panels[i + 1]
        if (next) {
          const stickyTop = 56 + (i + 1) * 16
          const st = { trigger: next, start: 'top bottom', end: `top ${stickyTop}px`, scrub: true }
          gsap.to(p, { scale: 0.94, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: st })
          gsap.to(p.querySelector('.panel-shade'), { opacity: 0.5, ease: 'none', scrollTrigger: st })
        }
      })

      if (!reduce) {
        gsap.to('.flow-head .mega', {
          yPercent: -22, scale: 1.06, transformOrigin: '0% 100%', ease: 'none',
          scrollTrigger: { trigger: '.flow-head', start: 'top 80%', end: 'bottom top', scrub: true },
        })
      }
    }, el)

    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => ctx.revert()
  }, [steps])

  return (
    <section className="flow" id="process" data-nav="light" ref={root}>
      <div className="flow-head">
        <p className="eyebrow">How a project</p>
        <h2 className="mega">FLOWS</h2>
      </div>

      <div className={`flow-prog${show ? ' on' : ''}`} aria-hidden="true">
        <span className="prog-count">0{active + 1}/0{steps.length}</span>
        <span className="prog-rail">
          <span className="prog-fill" style={{ height: `${((active + 1) / steps.length) * 100}%` }} />
        </span>
      </div>

      <div className="panels">
        {steps.map(([t, d, c], i) => (
          <article className="panel" key={t} style={{ ['--i' as string]: i, background: c }}>
            <div className="panel-l">
              <span className="num-small">0{i + 1} / 0{steps.length}</span>
              <h3 aria-label={t}>
                {t.split(' ').map((w, k) => (
                  <span key={k} aria-hidden="true">
                    <span className="word"><span>{w}</span></span>{' '}
                  </span>
                ))}
              </h3>
            </div>
            <div className="panel-r">
              <p>{d}</p>
              <span className="num-big" data-n={`0${i + 1}`} aria-hidden="true">0{i + 1}</span>
            </div>
            <span className="panel-shade" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  )
}
