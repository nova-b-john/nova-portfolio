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

      ScrollTrigger.create({
        trigger: el.querySelector('.panels'),
        start: 'top 60%',
        end: 'bottom 45%',
        onToggle: (s) => setShow(s.isActive),
      })

      panels.forEach((p, i) => {
        ScrollTrigger.create({
          trigger: p,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (s) => s.isActive && setActive(i),
        })
        if (reduce) return

        const words = p.querySelectorAll('.word > span')
        const copy = p.querySelector('.panel-r p')

        gsap.set(words, { yPercent: 115 })
        const wordsTween = gsap.to(words, {
          yPercent: 0,
          duration: 0.95,
          ease: 'power4.out',
          stagger: 0.08,
          paused: true,
        })
        ScrollTrigger.create({
          trigger: p,
          start: 'top 78%',
          onEnter: () => wordsTween.play(),
          onLeaveBack: () => wordsTween.reverse(),
          onRefresh: (self) => {
            if (self.scroll() >= self.start) wordsTween.progress(1).pause()
            else wordsTween.progress(0).pause()
          },
        })

        if (copy) {
          gsap.set(copy, { y: 44, opacity: 0 })
          const copyTween = gsap.to(copy, {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            paused: true,
          })
          ScrollTrigger.create({
            trigger: p,
            start: 'top 70%',
            onEnter: () => copyTween.play(),
            onLeaveBack: () => copyTween.reverse(),
            onRefresh: (self) => {
              if (self.scroll() >= self.start) copyTween.progress(1).pause()
              else copyTween.progress(0).pause()
            },
          })
        }

        const num = p.querySelector<HTMLElement>('.num-big')
        if (num) {
          gsap.fromTo(
            num,
            { '--fill': '100%' },
            {
              '--fill': '0%',
              ease: 'none',
              immediateRender: false,
              scrollTrigger: { trigger: p, start: 'top 65%', end: 'top 8%', scrub: true, invalidateOnRefresh: true },
            },
          )
          gsap.fromTo(
            num,
            { yPercent: 30 },
            {
              yPercent: -6,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: { trigger: p, start: 'top bottom', end: 'top 15%', scrub: true, invalidateOnRefresh: true },
            },
          )
        }

        const next = panels[i + 1]
        if (next) {
          const stickyTop = 56 + (i + 1) * 16
          const st = { trigger: next, start: 'top bottom', end: `top ${stickyTop}px`, scrub: true, invalidateOnRefresh: true }
          gsap.to(p, { scale: 0.94, transformOrigin: '50% 0%', ease: 'none', immediateRender: false, scrollTrigger: st })
          gsap.to(p.querySelector('.panel-shade'), { opacity: 0.5, ease: 'none', immediateRender: false, scrollTrigger: st })
        }
      })

      if (!reduce) {
        const mega = el.querySelector('.flow-head .mega')
        if (mega) {
          gsap.fromTo(
            mega,
            { yPercent: 0, scale: 1 },
            {
              yPercent: 8,
              scale: 1.04,
              transformOrigin: '0% 100%',
              ease: 'none',
              immediateRender: false,
              scrollTrigger: {
                trigger: el.querySelector('.flow-head'),
                start: 'top 80%',
                end: 'bottom top',
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          )
        }
      }
    }, el)

    const refresh = () => ScrollTrigger.refresh()
    const imgs = Array.from(document.querySelectorAll<HTMLImageElement>('.work-cell-art img, .about-art img'))
    const onImg = () => refresh()

    imgs.forEach((img) => {
      if (!img.complete) img.addEventListener('load', onImg)
    })
    window.addEventListener('load', refresh)
    window.addEventListener('resize', refresh)
    document.fonts?.ready.then(refresh)
    // work images / layout shifts can settle a beat after first paint
    const t1 = window.setTimeout(refresh, 120)
    const t2 = window.setTimeout(refresh, 600)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.removeEventListener('load', refresh)
      window.removeEventListener('resize', refresh)
      imgs.forEach((img) => img.removeEventListener('load', onImg))
      ctx.revert()
    }
  }, [steps])

  return (
    <section className="flow" id="process" data-nav="dark" ref={root}>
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
