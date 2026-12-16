import { lazy, Suspense, useCallback, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import lilies from './assets/lilies.jpg'
import { projects, projectBySlug, type Project } from './data/projects'
import Flow from './components/Flow'
import Cursor from './components/Cursor'
import ProjectDetail from './components/ProjectDetail'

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

function slugFromHash() {
  const m = window.location.hash.match(/^#work\/([a-z0-9-]+)/i)
  return m?.[1] ?? null
}

/** Checkerboard cells: text | art on even rows, art | text on odd rows. */
function workCells(cols: number) {
  const cells: { key: string; kind: 'text' | 'art'; project: Project }[] = []
  projects.forEach((project, i) => {
    let textFirst = true
    if (cols <= 1) textFirst = true
    else if (cols === 2) textFirst = i % 2 === 0
    else textFirst = Math.floor((i * 2) / cols) % 2 === 0

    if (textFirst) {
      cells.push({ key: `${project.slug}-text`, kind: 'text', project })
      cells.push({ key: `${project.slug}-art`, kind: 'art', project })
    } else {
      cells.push({ key: `${project.slug}-art`, kind: 'art', project })
      cells.push({ key: `${project.slug}-text`, kind: 'text', project })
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

const asideCards = [
  { title: 'The messy tabs, always open', tone: '#86a6d7', rotate: -6, scale: 0.94, visual: 'tabs', ribbon: 'br' },
  { title: 'Winning 3D forest in Figma Jam', tone: '#f5522a', rotate: 5, scale: 1.1, visual: 'forest', ribbon: 'br' },
  { title: 'Anime and movies after hours', tone: '#7b7748', rotate: -5, scale: 0.98, visual: 'reel', ribbon: 'br' },
  { title: 'Vibe coding my prototypes', tone: '#f482b5', rotate: 3, scale: 1.04, visual: 'code', ribbon: 'br' },
  { title: 'Late-night type experiments', tone: '#e9a93d', rotate: 7, scale: 1.14, visual: 'type', ribbon: 'br' },
] as const

const useful = ['SaaS and enterprise products', 'Dashboards and internal tools', 'Product audits and redesigns', 'Startup MVPs and AI products']

function AsideVisual({ kind }: { kind: (typeof asideCards)[number]['visual'] }) {
  if (kind === 'tabs') {
    return (
      <svg className="aside-visual" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="200" height="220" fill="#5c0008" />
        <rect x="18" y="56" width="140" height="140" rx="10" fill="#fff3e6" />
        <rect x="32" y="40" width="140" height="140" rx="10" fill="#fdf9b5" />
        <rect x="46" y="24" width="140" height="140" rx="10" fill="#fbc3a6" />
        <circle cx="62" cy="46" r="5" fill="#f5522a" />
        <circle cx="78" cy="46" r="5" fill="#c4e04f" />
        <circle cx="94" cy="46" r="5" fill="#a9c7fb" />
      </svg>
    )
  }
  if (kind === 'forest') {
    return (
      <svg className="aside-visual" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="200" height="220" fill="#335c67" />
        <circle cx="48" cy="150" r="40" fill="#1b4332" />
        <circle cx="100" cy="130" r="52" fill="#2d6a4f" />
        <circle cx="156" cy="156" r="38" fill="#40916c" />
        <rect x="94" y="168" width="14" height="40" fill="#5c0008" />
      </svg>
    )
  }
  if (kind === 'reel') {
    return (
      <svg className="aside-visual" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="200" height="220" fill="#1a1410" />
        <rect x="22" y="48" width="156" height="110" rx="8" fill="#fff3e6" />
        <polygon points="84,78 126,103 84,128" fill="#e23d3d" />
        <circle cx="36" cy="34" r="6" fill="#f5522a" />
        <circle cx="164" cy="182" r="6" fill="#c4e04f" />
      </svg>
    )
  }
  if (kind === 'code') {
    return (
      <svg className="aside-visual" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="200" height="220" fill="#0f0f0f" />
        <text x="22" y="78" fill="#c4e04f" fontSize="16" fontFamily="ui-monospace, monospace">{'<nova />'}</text>
        <text x="22" y="112" fill="#a9c7fb" fontSize="15" fontFamily="ui-monospace, monospace">const vibe = true</text>
        <text x="22" y="146" fill="#f5522a" fontSize="16" fontFamily="ui-monospace, monospace">ship()</text>
      </svg>
    )
  }
  return (
    <svg className="aside-visual" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="200" height="220" fill="#fff3e6" />
      <text x="24" y="108" fill="#5c0008" fontSize="48" fontFamily="Georgia, serif">Aa</text>
      <text x="100" y="160" fill="#5c0008" fontSize="22" fontFamily="Arial, sans-serif" fontWeight="700">TYPE</text>
    </svg>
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
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    typeof window !== 'undefined' ? slugFromHash() : null,
  )
  const [returnHash, setReturnHash] = useState<string | null>(null)

  const activeProject = projectBySlug(activeSlug)

  const openProject = useCallback((slug: string) => {
    setMenu(false)
    setActiveSlug(slug)
    const next = `#work/${slug}`
    if (window.location.hash !== next) window.location.hash = next
  }, [])

  const closeProject = useCallback((hash = '#work') => {
    setActiveSlug(null)
    setReturnHash(hash)
    const path = `${window.location.pathname}${window.location.search}${hash}`
    window.history.pushState(null, '', path)
  }, [])

  useEffect(() => {
    if (activeSlug || !returnHash) return
    const id = returnHash.replace('#', '')
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
    setReturnHash(null)
  }, [activeSlug, returnHash])

  useEffect(() => {
    const sync = () => setActiveSlug(slugFromHash())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    document.title = activeProject
      ? `${activeProject.title} — Nova B. John`
      : 'Nova B. John — Product Designer'
  }, [activeProject])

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
  }, [activeSlug])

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

  if (activeProject) {
    return (
      <>
        <Cursor />
        <header className={`bar dark${navHidden && !menu ? ' is-hidden' : ''}`}>
          <a
            className="logo"
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              closeProject('#top')
            }}
          >
            nova.
          </a>
          <nav className="topnav" aria-label="Primary">
            <a href="#top" onClick={(e) => { e.preventDefault(); closeProject('#top') }}>Home</a>
            <a href="#work" onClick={(e) => { e.preventDefault(); closeProject('#work') }}>Work</a>
            <a href="#process" onClick={(e) => { e.preventDefault(); closeProject('#process') }}>Process</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); closeProject('#about') }}>About</a>
            <a href="#connect" onClick={(e) => { e.preventDefault(); closeProject('#connect') }}>Contact</a>
          </nav>
          <button className="burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>
            <span /><span /><span />
          </button>
        </header>

        <nav className={`menu${menu ? ' open' : ''}`} aria-label="Primary" aria-hidden={!menu}>
          <a href="#top" onClick={(e) => { e.preventDefault(); closeProject('#top') }}>Home</a>
          <a href="#work" onClick={(e) => { e.preventDefault(); closeProject('#work') }}>Work</a>
          <a href="#connect" onClick={(e) => { e.preventDefault(); closeProject('#connect') }}>Contact</a>
        </nav>

        <ProjectDetail project={activeProject} onOpen={openProject} />

        <footer className="footer" data-nav="dark">
          <div className="foot-brand">
            <div className="foot-big" aria-hidden="true">nova.</div>
            <p className="foot-copy">All rights reserved © {new Date().getFullYear()}</p>
          </div>
          <div className="footer-links">
            <a href="#">LinkedIn</a>
            <a href="#">Instagram</a>
            <button type="button" onClick={() => closeProject('#work')}>Back to work</button>
          </div>
        </footer>
      </>
    )
  }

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

      {/* ----------------------------------------------------------- work */}
      <section className="work" id="work" data-nav="dark">
        <div className="work-grid" style={{ '--work-cols': workCols } as CSSProperties}>
          {workCells(workCols).map((cell) =>
            cell.kind === 'text' ? (
              <a
                key={cell.key}
                className="work-cell work-cell-text"
                href={`#work/${cell.project.slug}`}
                data-cursor-label="View"
                aria-label={cell.project.title}
                onClick={(e) => {
                  e.preventDefault()
                  openProject(cell.project.slug)
                }}
              >
                <p className="work-lines">
                  <span>{cell.project.lines[0]}</span>
                  <span>{cell.project.lines[1]}</span>
                  <span>{cell.project.lines[2]}</span>
                </p>
                <span className="work-arrow" aria-hidden="true">→</span>
              </a>
            ) : (
              <a
                key={cell.key}
                className="work-cell work-cell-art"
                href={`#work/${cell.project.slug}`}
                data-cursor-label="View"
                aria-label={cell.project.title}
                onClick={(e) => {
                  e.preventDefault()
                  openProject(cell.project.slug)
                }}
              >
                <img src={cell.project.cover} alt="" />
              </a>
            ),
          )}
        </div>
      </section>

      {/* --------------------------------------------------------- about */}
      <section className="about" id="about" data-nav="light">
        <div className="about-art">
          <img src={lilies} alt="" />
        </div>
        <div className="about-panel">
          <div className="about-copy">
            <p className="script">problem first, pixels second</p>
            <h2>
              I work on SaaS, business software and AI products that people can actually use. I connect what a business needs with what people can use. I studied animation and graphic design, then spent the last two-plus years designing digital products. Along the way I picked up the parts around design too:{' '}
              <span className="scribble">
                <span className="scribble-ink" aria-hidden="true">
                  <svg className="scribble-frame f1" viewBox="0 0 420 56" preserveAspectRatio="none">
                    <path fill="#f4b4a0" d="M8 18c42-10 96-12 148-8 52 4 108 6 160 2 28-2 52 4 68 10l6 8c-18 12-48 16-86 18-58 4-122 2-178-2-48-4-92-2-118 4l-8-10c8-10 22-16 40-22z" />
                    <path fill="none" stroke="#e89a84" strokeWidth="3.2" strokeLinecap="round" d="M14 28c70-8 150-6 220 2 48 6 96 4 140-2" />
                    <path fill="none" stroke="#e89a84" strokeWidth="2.4" strokeLinecap="round" d="M22 38c60-4 140 2 210 0 50-2 100-6 140 2" />
                    <path fill="none" stroke="#f0a890" strokeWidth="2" strokeLinecap="round" d="M30 46c80 2 160-4 240-2 40 1 80 4 110 0" />
                  </svg>
                  <svg className="scribble-frame f2" viewBox="0 0 420 56" preserveAspectRatio="none">
                    <path fill="#f4b4a0" d="M6 20c48-12 102-8 154-10 50-2 110 8 162 4 30-2 56 2 70 12l4 6c-16 14-50 18-90 16-62-2-128 4-184 2-46-2-88-6-116 2l-6-12c10-8 24-14 42-20z" />
                    <path fill="none" stroke="#e89a84" strokeWidth="3.2" strokeLinecap="round" d="M12 30c76-6 148 2 224-2 46-2 98 6 138 4" />
                    <path fill="none" stroke="#e89a84" strokeWidth="2.4" strokeLinecap="round" d="M18 40c66 2 136-4 204 2 52 4 98-2 144-4" />
                    <path fill="none" stroke="#f0a890" strokeWidth="2" strokeLinecap="round" d="M28 48c74-4 158 2 236 0 42-1 84 2 116 4" />
                  </svg>
                  <svg className="scribble-frame f3" viewBox="0 0 420 56" preserveAspectRatio="none">
                    <path fill="#f4b4a0" d="M10 16c40-8 98-14 152-6 54 8 106 2 158 6 26 2 54 0 66 12v8c-20 10-46 14-82 16-60 4-126-2-184-4-44-2-90 4-112 8l-4-14c12-12 28-18 46-26z" />
                    <path fill="none" stroke="#e89a84" strokeWidth="3.2" strokeLinecap="round" d="M16 26c68-10 156-2 228 4 44 4 92 0 132-6" />
                    <path fill="none" stroke="#e89a84" strokeWidth="2.4" strokeLinecap="round" d="M24 36c58 0 148 6 216-2 46-6 102 2 136 4" />
                    <path fill="none" stroke="#f0a890" strokeWidth="2" strokeLinecap="round" d="M34 44c86 4 164-6 244-2 38 2 78 6 106-2" />
                  </svg>
                </span>
                <span className="scribble-txt">requirements, planning, client conversations and keeping projects moving</span>
              </span>
              . I don&rsquo;t pretend to know everything. I learn by trying the tool, building the thing and seeing what breaks.
            </h2>
            <h3>Where I&rsquo;m most useful</h3>
            <ul className="chips">
              {useful.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
            <a className="pill" href="#about">Know About Me</a>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- process */}
      <Flow steps={steps as [string, string, string][]} />

      {/* ---------------------------------------------------- after hours */}
      <section className="aside" data-nav="dark">
        <div className="aside-intro">
          <h2 className="aside-title">Things I do&hellip; ah&hellip; after hours</h2>
          <p className="aside-lead">
            A little obsessed with play. It&rsquo;s how the work people remember starts — late tabs, Figma jams, anime stills, and prototypes that only make sense after midnight.
          </p>
        </div>
        <div className="aside-deck">
          {asideCards.map((card) => (
            <article
              key={card.title}
              className="aside-card"
              style={{
                background: card.tone,
                ['--tilt' as string]: `${card.rotate}deg`,
                ['--tone' as string]: card.tone,
                ['--scale' as string]: card.scale,
              }}
            >
              <h3>{card.title}</h3>
              <div className="aside-media">
                <AsideVisual kind={card.visual} />
                <span className="aside-ribbon">Learn more</span>
              </div>
            </article>
          ))}
        </div>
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
