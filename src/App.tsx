import { lazy, Suspense, useCallback, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import lilies from './assets/lilies.jpg'
import midSong from './assets/aside/mid-song-sos.png'
import watchlist from './assets/aside/watchlist-friends.jpg'
import vibeCoding from './assets/aside/vibe-coding.png'
import linkedin from './assets/aside/linkedin.jpg'
import tabsShot from './assets/aside/tabs.png'
import { projects, projectBySlug, type Project, type WorkKind } from './data/projects'
import Flow from './components/Flow'
import Cursor from './components/Cursor'
import ProjectDetail from './components/ProjectDetail'
import AboutPage from './components/AboutPage'

const CheckerGL = lazy(() => import('./components/CheckerGL'))

/** Interactive WebGL checkerboard, falling back to the plain CSS one beneath it.
 *  Mobile/touch: CSS checker only — no interactive pointer bulge/click. */
function LiveChecker({ a, b }: { a?: string; b?: string }) {
  const ok = useMemo(() => {
    try {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const mobile = window.matchMedia('(max-width: 860px), (pointer: coarse)').matches
      if (reduce || mobile) return false
      const c = document.createElement('canvas')
      return !!(c.getContext('webgl2') || c.getContext('webgl'))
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

const ABOUT_HASH = '#about-me'
function aboutFromHash() {
  return window.location.hash === ABOUT_HASH
}

/** How many projects appear in the work grid. */
const WORK_LIMIT = 4

/** Merge the three display lines into two, picking the most even split (phones). */
function twoLines(lines: readonly string[]): [string, string] {
  if (lines.length < 3) return [lines[0], lines[1] ?? '']
  const a: [string, string] = [`${lines[0]} ${lines[1]}`, lines[2]]
  const b: [string, string] = [lines[0], `${lines[1]} ${lines[2]}`]
  const gap = (l: [string, string]) => Math.abs(l[0].length - l[1].length)
  return gap(a) <= gap(b) ? a : b
}

/** Checkerboard cells: text | art on even rows, art | text on odd rows. */
function workCells(cols: number, kind: WorkKind) {
  const cells: { key: string; kind: 'text' | 'art'; project: Project }[] = []
  projects.filter((p) => p.kind === kind).slice(0, WORK_LIMIT).forEach((project, i) => {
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
  { title: 'Too many tabs open, always exploring something new.', tone: '#86a6d7', rotate: -6, scale: 0.94, visual: 'tabs' as const, image: tabsShot },
  { title: 'My watchlist takes over once the work is done.', tone: '#f5522a', rotate: 5, scale: 1.1, visual: 'reel' as const, image: watchlist },
  { title: "Exploring LinkedIn for ideas, people and what's new.", tone: '#f482b5', rotate: -5, scale: 0.98, visual: 'network' as const, image: linkedin },
  { title: "If you catch me quiet, I'm probably mid-song.", tone: '#7b7748', rotate: 3, scale: 1.04, visual: 'music' as const, image: midSong },
  { title: 'Vibe coding prototypes to see what AI can really do.', tone: '#e9a93d', rotate: 7, scale: 1.14, visual: 'code' as const, image: vibeCoding },
]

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
  if (kind === 'music') {
    return (
      <svg className="aside-visual" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="200" height="220" fill="#1a1410" />
        <rect x="48" y="36" width="18" height="120" fill="#fff3e6" />
        <circle cx="42" cy="156" r="28" fill="#f5522a" />
        <path d="M66 36c28 8 52 18 78 40v78c-26-14-50-24-78-28V36z" fill="#c4e04f" />
        <circle cx="158" cy="154" r="24" fill="#a9c7fb" />
      </svg>
    )
  }
  if (kind === 'network') {
    return (
      <svg className="aside-visual" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="200" height="220" fill="#0f2a44" />
        <line x1="60" y1="70" x2="140" y2="90" stroke="#7eb6ff" strokeWidth="3" />
        <line x1="60" y1="70" x2="100" y2="150" stroke="#7eb6ff" strokeWidth="3" />
        <line x1="140" y1="90" x2="100" y2="150" stroke="#7eb6ff" strokeWidth="3" />
        <line x1="140" y1="90" x2="160" y2="160" stroke="#7eb6ff" strokeWidth="3" />
        <circle cx="60" cy="70" r="18" fill="#fff3e6" />
        <circle cx="140" cy="90" r="22" fill="#a9c7fb" />
        <circle cx="100" cy="150" r="16" fill="#c4e04f" />
        <circle cx="160" cy="160" r="14" fill="#fbc3a6" />
      </svg>
    )
  }
  return (
    <svg className="aside-visual" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="200" height="220" fill="#0f0f0f" />
      <text x="22" y="78" fill="#c4e04f" fontSize="16" fontFamily="ui-monospace, monospace">{'<nova />'}</text>
      <text x="22" y="112" fill="#a9c7fb" fontSize="15" fontFamily="ui-monospace, monospace">const vibe = true</text>
      <text x="22" y="146" fill="#f5522a" fontSize="16" fontFamily="ui-monospace, monospace">ship()</text>
    </svg>
  )
}

const WORK_KINDS: { id: WorkKind; label: string }[] = [
  { id: 'software', label: 'software' },
  { id: 'creative', label: 'creative' },
]

function WorkSwitch({ value, onChange }: { value: WorkKind; onChange: (kind: WorkKind) => void }) {
  const [hover, setHover] = useState<WorkKind | null>(null)
  const at = WORK_KINDS.findIndex((k) => k.id === (hover ?? value))
  return (
    <div className="work-switch" role="tablist" aria-label="Type of work" onMouseLeave={() => setHover(null)}>
      <span className="work-switch-knob" style={{ transform: `translateX(${at * 100}%)` }} aria-hidden="true" />
      {WORK_KINDS.map((k, i) => (
        <button
          key={k.id}
          type="button"
          role="tab"
          aria-selected={value === k.id}
          className={`work-switch-opt${at === i ? ' is-on' : ''}`}
          onMouseEnter={() => setHover(k.id)}
          onFocus={() => setHover(k.id)}
          onBlur={() => setHover(null)}
          onClick={() => onChange(k.id)}
        >
          {k.label}
        </button>
      ))}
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
  const [workKind, setWorkKind] = useState<WorkKind>('software')
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    typeof window !== 'undefined' ? slugFromHash() : null,
  )
  const [aboutOpen, setAboutOpen] = useState(() => (typeof window !== 'undefined' ? aboutFromHash() : false))
  const [returnHash, setReturnHash] = useState<string | null>(null)

  const activeProject = projectBySlug(activeSlug)

  const openAbout = useCallback(() => {
    setMenu(false)
    setActiveSlug(null)
    setAboutOpen(true)
    if (window.location.hash !== ABOUT_HASH) window.location.hash = ABOUT_HASH
  }, [])

  const openProject = useCallback((slug: string) => {
    setMenu(false)
    setAboutOpen(false)
    setActiveSlug(slug)
    const next = `#work/${slug}`
    if (window.location.hash !== next) window.location.hash = next
  }, [])

  const closeProject = useCallback((hash = '#work') => {
    setActiveSlug(null)
    setAboutOpen(false)
    setReturnHash(hash)
    const path = `${window.location.pathname}${window.location.search}${hash}`
    window.history.pushState(null, '', path)
  }, [])

  useEffect(() => {
    if (activeSlug || aboutOpen || !returnHash) return
    const id = returnHash.replace('#', '')
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
    setReturnHash(null)
  }, [activeSlug, aboutOpen, returnHash])

  useEffect(() => {
    const sync = () => {
      setActiveSlug(slugFromHash())
      setAboutOpen(aboutFromHash())
    }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    document.title = activeProject
      ? `${activeProject.title} — Nova B. John`
      : aboutOpen
        ? 'About — Nova B. John'
        : 'Nova B. John — Product Designer'
  }, [activeProject, aboutOpen])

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
  }, [activeSlug, aboutOpen])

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

  if (activeProject || aboutOpen) {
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
            <a href={ABOUT_HASH} onClick={(e) => { e.preventDefault(); openAbout() }}>About</a>
            <a href="#connect" onClick={(e) => { e.preventDefault(); closeProject('#connect') }}>Contact</a>
          </nav>
          <button className="burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>
            <span /><span /><span />
          </button>
        </header>

        <nav className={`menu${menu ? ' open' : ''}`} aria-label="Primary" aria-hidden={!menu}>
          <a href="#top" onClick={(e) => { e.preventDefault(); closeProject('#top') }}>Home</a>
          <a href="#work" onClick={(e) => { e.preventDefault(); closeProject('#work') }}>Work</a>
          <a href={ABOUT_HASH} onClick={(e) => { e.preventDefault(); openAbout() }}>About</a>
          <a href="#connect" onClick={(e) => { e.preventDefault(); closeProject('#connect') }}>Contact</a>
        </nav>

        {activeProject ? (
          <ProjectDetail project={activeProject} />
        ) : (
          <AboutPage useful={useful} steps={steps as [string, string, string][]} />
        )}

        <footer className="footer" data-nav="dark">
          <div className="foot-brand">
            <div className="foot-big" aria-hidden="true">nova.</div>
            <p className="foot-copy">All rights reserved © {new Date().getFullYear()}</p>
          </div>
          <div className="footer-links">
            <a href="#">LinkedIn</a>
            <a href="#">Instagram</a>
            <button type="button" className="foot-top" onClick={() => closeProject('#work')}>Back to work</button>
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
          <a href={ABOUT_HASH} onClick={(e) => { e.preventDefault(); openAbout() }}>About</a>
          <a href="#connect">Contact</a>
        </nav>
        <button className="burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>
          <span /><span /><span />
        </button>
      </header>

      <nav className={`menu${menu ? ' open' : ''}`} aria-label="Primary" aria-hidden={!menu}>
        <a href="#top" onClick={go}>Home</a>
        <a href="#work" onClick={go}>Work</a>
        <a href={ABOUT_HASH} onClick={(e) => { e.preventDefault(); openAbout() }}>About</a>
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
            <span className="hero-aside">
              <span className="small">
                <span>before I draw</span>
                <span>the screen.</span>
              </span>
              <a
                className="resume-ribbon"
                href="/resume.pdf"
                download="Nova-B-John-Resume.pdf"
                aria-label="Download resume"
                data-cursor-label="CV"
              >
                <svg className="resume-ribbon-svg" viewBox="0 20 270 56" aria-hidden="true">
                  <path
                    className="rr-rim"
                    d="M12 26H232Q248 26 252 40Q254 46 258 48Q254 50 252 56Q248 70 232 70H12L34 48Z"
                  />
                  <path
                    className="rr-fill"
                    d="M12 26H232Q248 26 252 40Q254 46 258 48Q254 50 252 56Q248 70 232 70H12L34 48Z"
                  />
                  <text className="rr-text" x="122" y="49" textAnchor="middle" dominantBaseline="central">
                    RESUME
                  </text>
                  {/* Fleur-style download arrow + tray, inside the ribbon */}
                  <g className="rr-icon" transform="translate(220 48) scale(.42) translate(-290 -56)">
                    <path d="M290 80C286 71 272 65 268 54C266 46 274 44 279 48C282 50 285 50 285 46V16H295V46C295 50 298 50 301 48C306 44 314 46 312 54C308 65 294 71 290 80Z" />
                    <rect x="262" y="88" width="56" height="8" rx="4" />
                  </g>
                </svg>
              </a>
            </span>
          </span>
        </h1>
      </section>

      {/* ----------------------------------------------------------- work */}
      <section className="work" id="work" data-nav="dark">
        <div className="work-switch-wrap">
          <WorkSwitch value={workKind} onChange={setWorkKind} />
        </div>
        <div className="work-grid" key={workKind} style={{ '--work-cols': workCols } as CSSProperties}>
          {workCells(workCols, workKind).map((cell, idx, all) => {
            const wide = workCols === 4 && all.length % 4 === 2 && idx >= all.length - 2
            return cell.kind === 'text' ? (
              <a
                key={cell.key}
                className={`work-cell work-cell-text${wide ? ' work-cell-wide' : ''}`}
                href={`#work/${cell.project.slug}`}
                data-cursor-label="View"
                aria-label={cell.project.title}
                onClick={(e) => {
                  e.preventDefault()
                  openProject(cell.project.slug)
                }}
              >
                <p className="work-lines">
                  {cell.project.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </p>
                <p className="work-lines work-lines-2" aria-hidden="true">
                  {twoLines(cell.project.lines).map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </p>
                <span className="work-arrow" aria-hidden="true">→</span>
              </a>
            ) : (
              <a
                key={cell.key}
                className={`work-cell work-cell-art${wide ? ' work-cell-wide' : ''}`}
                href={`#work/${cell.project.slug}`}
                data-cursor-label="View"
                aria-label={cell.project.title}
                onClick={(e) => {
                  e.preventDefault()
                  openProject(cell.project.slug)
                }}
              >
                <img src={cell.project.card ?? cell.project.cover} alt="" />
              </a>
            )
          })}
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
              I work on{' '}
              <span className="scribble-hl">SaaS, business software and AI products</span>
              {' '}that people can actually use. I connect what a business needs with what people can use. I studied animation and graphic design, then spent the last two-plus years designing digital products. Along the way I picked up the parts around design too:{' '}
              <span className="scribble-hl">requirements, planning, client conversations and keeping projects moving</span>
              . I don&rsquo;t pretend to know everything. I learn by trying the tool, building the thing and seeing what breaks.
            </h2>
            <h3>Where I&rsquo;m most useful</h3>
            <ul className="chips">
              {useful.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
            <a className="pill" href={ABOUT_HASH} onClick={(e) => { e.preventDefault(); openAbout() }}>Know About Me</a>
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
                {card.image ? (
                  <img
                    className={`aside-visual aside-photo${card.visual === 'reel' ? ' aside-photo-low' : ''}${card.visual === 'network' ? ' aside-photo-left' : ''}${card.visual === 'tabs' ? ' aside-photo-top' : ''}`}
                    src={card.image}
                    alt=""
                  />
                ) : (
                  <AsideVisual kind={card.visual} />
                )}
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
          <a className="foot-top" href="#top">Back to top</a>
        </div>
      </footer>
    </>
  )
}
