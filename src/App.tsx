import { lazy, Suspense, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { KokoArt, LazzaArt, D2DArt, VQArt, HostelArt, JeevaArt } from './art/CardArt'
import lilies from './assets/lilies.jpg'
import Flow from './components/Flow'
import Cursor from './components/Cursor'

const CheckerGL = lazy(() => import('./components/CheckerGL'))

/** Interactive WebGL checkerboard, falling back to the plain CSS one beneath it. */
function LiveChecker({ a, b }: { a?: string; b?: string }) {
  const ok = useMemo(() => {
    try {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const c = document.createElement('canvas')
      return !reduce && !!(c.getContext('webgl2') || c.getContext('webgl'))
    } catch {
      return false
    }
  }, [])
  return ok ? (
    <Suspense fallback={null}>
      <CheckerGL a={a} b={b} />
    </Suspense>
  ) : null
}

const projects = [
  { title: 'Koko Spices', lines: ['People, plots', 'and paperwork', 'on one estate'] as const, tone: '#d8a4e4', art: <KokoArt /> },
  { title: 'Lazza', lines: ['From the floor', 'to the office', 'in one system'] as const, tone: '#9fae10', art: <LazzaArt /> },
  { title: 'D2D', lines: ['Plan, track', 'and hand over', 'every delivery'] as const, tone: '#c4a484', art: <D2DArt /> },
  { title: 'VQ Buildware', lines: ['One product', 'for worker, owner', 'and retailer'] as const, tone: '#c4e04f', art: <VQArt /> },
  { title: 'Hostel Mate', lines: ["Working women's", 'hostels, run', 'day to day'] as const, tone: '#a9c7fb', art: <HostelArt /> },
  { title: 'Jeeva Milk', lines: ['The daily round', 'turned into', 'a clear workflow'] as const, tone: '#fbc3a6', art: <JeevaArt /> },
]

/** Checkerboard cells: text | art on even rows, art | text on odd rows. */
function workCells(cols: number) {
  const cells: { key: string; kind: 'text' | 'art'; project: (typeof projects)[number] }[] = []
  projects.forEach((project, i) => {
    let textFirst = true
    if (cols <= 1) textFirst = true
    else if (cols === 2) textFirst = i % 2 === 0
    else textFirst = Math.floor((i * 2) / cols) % 2 === 0

    if (textFirst) {
      cells.push({ key: `${project.title}-text`, kind: 'text', project })
      cells.push({ key: `${project.title}-art`, kind: 'art', project })
    } else {
      cells.push({ key: `${project.title}-art`, kind: 'art', project })
      cells.push({ key: `${project.title}-text`, kind: 'text', project })
    }
  })
  return cells
}

const steps = [
  ['Find the problem', 'Who is stuck, what it costs them, and whether an app is the answer.', '#d8a4e4'],
  ['Clarify the requirements', 'I turn stakeholder conversations into a scope everyone can agree on.', '#f5522a'],
  ['Map the workflow', 'Roles, steps and edge cases, then the structure and user flows.', '#a9c7fb'],
  ['Wireframe and prototype', "Rough first, so we can change our minds while it's still cheap.", '#fdf9b5'],
  ['Design the interface', 'Visual design built on tokens, variables and reusable components.', '#c4e04f'],
  ['Build and hand over', 'An AI-assisted frontend prototype where it helps, and a clean handoff.', '#fbc3a6'],
]

const aside = ['The messy tabs open, always', 'My winning 3D forest from Figma Jam', 'Anime and movies after hours', 'Vibe coding my own prototypes']
const useful = ['SaaS and enterprise products', 'Dashboards and internal tools', 'Product audits and redesigns', 'Startup MVPs and AI products']

function Marquee({ children, dur = 30, reverse = false, className = '' }: { children: ReactNode; dur?: number; reverse?: boolean; className?: string }) {
  return (
    <div className={`marquee ${className}`}>
      <div className="marquee-track" style={{ animationDuration: `${dur}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">{children}</div>
      </div>
    </div>
  )
}

function Ticket({ href, children, tone = 'orange' }: { href: string; children: ReactNode; tone?: 'orange' | 'ghost' | 'cream' }) {
  return (
    <a className={`ticket ticket-${tone}`} href={href}>
      {children}
    </a>
  )
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [navHidden, setNavHidden] = useState(false)
  const [workCols, setWorkCols] = useState(4)

  useEffect(() => {
    const mqTablet = window.matchMedia('(max-width: 860px)')
    const mqPhone = window.matchMedia('(max-width: 520px)')
    const sync = () => setWorkCols(mqPhone.matches ? 1 : mqTablet.matches ? 2 : 4)
    sync()
    mqTablet.addEventListener('change', sync)
    mqPhone.addEventListener('change', sync)
    return () => {
      mqTablet.removeEventListener('change', sync)
      mqPhone.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false

    const update = () => {
      const y = window.scrollY
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-nav]'))
      let t: 'dark' | 'light' = 'dark'
      for (const el of els) {
        const r = el.getBoundingClientRect()
        if (r.top <= 36 && r.bottom > 36) t = el.dataset.nav as 'dark' | 'light'
      }
      setTheme(t)

      // Linktree-style: hide while scrolling down, reveal while scrolling up
      if (y < 24) setNavHidden(false)
      else if (y > lastY + 4) setNavHidden(true)
      else if (y < lastY - 4) setNavHidden(false)
      lastY = y
      ticking = false
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
  }, [menu])

  // the full-screen menu only exists below desktop width, so close it if the window widens
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)')
    const onChange = () => wide.matches && setMenu(false)
    wide.addEventListener('change', onChange)
    return () => wide.removeEventListener('change', onChange)
  }, [])

  // keep the bar visible while the mobile menu is open
  useEffect(() => {
    if (menu) setNavHidden(false)
  }, [menu])

  const go = () => setMenu(false)

  return (
    <>
      <Cursor />

      <header className={`bar ${menu ? 'dark' : theme}${navHidden && !menu ? ' is-hidden' : ''}`}>
        <a className="logo" href="#top">nova.</a>
        <nav className="topnav" aria-label="Primary">
          <a href="#top">Home</a>
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href="#about">About</a>
          <a href="#connect">Contact</a>
        </nav>
        <button className="burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>
          <span /><span /><span />
        </button>
      </header>

      <nav className={`menu${menu ? ' open' : ''}`} aria-label="Primary" aria-hidden={!menu}>
        <a href="#top" onClick={go}>Home</a>
        <a href="#work" onClick={go}>Work</a>
        <a href="#process" onClick={go}>Process</a>
        <a href="#about" onClick={go}>About</a>
        <a href="#connect" onClick={go}>Contact</a>
      </nav>

      {/* ---------------------------------------------------------- hero */}
      <section className="hero" id="top" data-nav="dark">
        <div className="checker checker-hero" aria-hidden="true" />
        <LiveChecker a="#4d1b24" b="#2b1310" />
        <h1 className="hero-title">
          <span className="row r1">I find the</span>
          <span className="row r2">
            <span className="big">problem</span>
            <span className="small">
              <span>before I draw</span>
              <span>the screen.</span>
            </span>
          </span>
        </h1>
      </section>

      {/* --------------------------------------------------------- about */}
      <section className="about" id="about" data-nav="light">
        <div className="about-art">
          <img src={lilies} alt="" />
        </div>
        <div className="about-panel">
          <div className="about-copy">
            <p className="script">problem first, pixels second</p>
            <h2>I work on SaaS, business software and AI products that people can actually use.</h2>
            <p>I connect what a business needs with what people can use. I studied animation and graphic design, then spent the last two-plus years designing digital products. Along the way I picked up the parts around design too: requirements, planning, client conversations and keeping projects moving.</p>
            <p>I don&rsquo;t pretend to know everything. I learn by trying the tool, building the thing and seeing what breaks.</p>
            <h3>Where I&rsquo;m most useful</h3>
            <ul className="chips">
              {useful.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
            <a className="pill" href="#work">Know About Me</a>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- process */}
      <Flow steps={steps as [string, string, string][]} />

      {/* ----------------------------------------------------------- work */}
      <section className="work" id="work" data-nav="dark">
        <div className="work-head">
          <h2 className="mega small-mega">What I&rsquo;ve been building</h2>
          <p>Mostly the software businesses run on: estates, factories, deliveries, building sites, hostels and dairies.</p>
        </div>
        <div className="work-grid" style={{ '--work-cols': workCols } as CSSProperties}>
          {workCells(workCols).map((cell) =>
            cell.kind === 'text' ? (
              <a
                key={cell.key}
                className="work-cell work-cell-text"
                href="#connect"
                style={{ background: cell.project.tone }}
                data-cursor-label="View"
                aria-label={cell.project.title}
              >
                <p className="work-lines">
                  <span>{cell.project.lines[0]}</span>
                  <em>{cell.project.lines[1]}</em>
                  <span>{cell.project.lines[2]}</span>
                </p>
                <span className="work-arrow" aria-hidden="true">→</span>
              </a>
            ) : (
              <div key={cell.key} className="work-cell work-cell-art" aria-hidden="true">
                {cell.project.art}
              </div>
            ),
          )}
        </div>
      </section>

      {/* ---------------------------------------------------- after hours */}
      <section className="aside" data-nav="light">
        <p className="aside-title">Things I do&hellip; ah&hellip; after hours</p>
        <Marquee className="aside-row" dur={42}>
          {aside.map((a) => (
            <span key={a}>{a}<i aria-hidden="true">✺</i></span>
          ))}
        </Marquee>
        <Marquee className="aside-row alt" dur={46} reverse>
          {[...aside].reverse().map((a) => (
            <span key={a}>{a}<i aria-hidden="true">✺</i></span>
          ))}
        </Marquee>
      </section>

      {/* -------------------------------------------------------- connect */}
      <section className="connect" id="connect" data-nav="dark">
        <div className="checker checker-hero" aria-hidden="true" />
        <LiveChecker a="#4d1b24" b="#2b1310" />
        <div className="connect-inner">
          <h2>
            Let&rsquo;s <span>connect</span>
          </h2>
          <p>Got an idea, a half-built product or a process that lives in spreadsheets? Tell me what&rsquo;s getting in the way.</p>
          <Ticket href="mailto:hello@example.com" tone="cream">Start a conversation</Ticket>
        </div>
      </section>

      <footer className="footer" data-nav="dark">
        <div className="foot-brand">
          <div className="foot-big" aria-hidden="true">nova.</div>
          <p className="foot-copy">All rights reserved © {new Date().getFullYear()}</p>
        </div>
        <div className="footer-links">
          <a href="#">LinkedIn</a>
          <a href="#">Instagram</a>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  )
}
