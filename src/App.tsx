import { lazy, Suspense, useCallback, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import lilies from './assets/lilies.jpg'
import midSong from './assets/aside/mid-song-sos.png'
import watchlist from './assets/aside/watchlist-friends.jpg'
import vibeCoding from './assets/aside/vibe-coding.png'
import linkedin from './assets/aside/linkedin.jpg'
import tabsShot from './assets/aside/tabs.png'
import { projects, projectBySlug, type Project } from './data/projects'
import Flow from './components/Flow'
import Cursor from './components/Cursor'
import ProjectDetail from './components/ProjectDetail'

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
  { title: 'Too many tabs open, always exploring something new.', tone: '#86a6d7', rotate: -6, scale: 0.94, visual: 'tabs' as const, image: tabsShot },
  { title: 'My watchlist takes over once the work is done.', tone: '#f5522a', rotate: 5, scale: 1.1, visual: 'reel' as const, image: watchlist },
  { title: "If you catch me quiet, I'm probably mid-song.", tone: '#7b7748', rotate: -5, scale: 0.98, visual: 'music' as const, image: midSong },
  { title: "Exploring LinkedIn for ideas, people and what's new.", tone: '#f482b5', rotate: 3, scale: 1.04, visual: 'network' as const, image: linkedin },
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

        <ProjectDetail project={activeProject} />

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
            <span className="hero-aside">
              <span className="small">
                <span>before I draw</span>
                <span>the screen.</span>
              </span>
              <a
                className="resume-stamp"
                href="/resume.pdf"
                download="Nova-B-John-Resume.pdf"
                data-cursor-label="CV"
              >
                <svg className="resume-stamp-svg" viewBox="0 0 168 86" aria-hidden="true">
                  <defs>
                    <mask id="resume-stamp-perf" maskUnits="userSpaceOnUse">
                      <rect width="168" height="86" fill="#fff" />
                      {Array.from({ length: 14 }, (_, i) => (
                        <circle key={`t${i}`} cx={12 + i * 12} cy={0} r={5} fill="#000" />
                      ))}
                      {Array.from({ length: 14 }, (_, i) => (
                        <circle key={`b${i}`} cx={12 + i * 12} cy={86} r={5} fill="#000" />
                      ))}
                      {Array.from({ length: 6 }, (_, i) => (
                        <circle key={`l${i}`} cx={0} cy={12 + i * 12} r={5} fill="#000" />
                      ))}
                      {Array.from({ length: 6 }, (_, i) => (
                        <circle key={`r${i}`} cx={168} cy={12 + i * 12} r={5} fill="#000" />
                      ))}
                    </mask>
                    <pattern id="resume-stamp-grain" width="24" height="24" patternUnits="userSpaceOnUse">
                      <rect width="24" height="24" fill="#2a4f9c" />
                      <path
                        d="M12 2c2.2 3.2 2.2 6.8 0 10-2.2-3.2-2.2-6.8 0-10zm0 10c2.2 3.2 2.2 6.8 0 10-2.2-3.2-2.2-6.8 0-10zM2 12c3.2-2.2 6.8-2.2 10 0-3.2 2.2-6.8 2.2-10 0zm10 0c3.2-2.2 6.8-2.2 10 0-3.2 2.2-6.8 2.2-10 0z"
                        fill="#3d6bb8"
                        fillOpacity=".55"
                      />
                      <circle cx="4" cy="5" r=".7" fill="#1e3f7a" fillOpacity=".45" />
                      <circle cx="18" cy="7" r=".55" fill="#f4ecc0" fillOpacity=".12" />
                      <circle cx="9" cy="16" r=".6" fill="#1e3f7a" fillOpacity=".35" />
                      <circle cx="20" cy="19" r=".5" fill="#f4ecc0" fillOpacity=".1" />
                      <circle cx="14" cy="4" r=".45" fill="#1e3f7a" fillOpacity=".3" />
                      <path d="M0 12h24M12 0v24" stroke="#24488f" strokeOpacity=".35" strokeWidth=".4" />
                    </pattern>
                    <filter id="resume-stamp-noise" x="0%" y="0%" width="100%" height="100%">
                      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" result="n" />
                      <feColorMatrix type="matrix" values="0 0 0 0 0.12  0 0 0 0 0.22  0 0 0 0 0.45  0 0 0 0.18 0" />
                      <feBlend in="SourceGraphic" in2="n" mode="multiply" />
                    </filter>
                  </defs>
                  <rect width="168" height="86" fill="#fff3e5" mask="url(#resume-stamp-perf)" />
                  <rect x="11" y="10" width="146" height="66" fill="url(#resume-stamp-grain)" filter="url(#resume-stamp-noise)" />
                  <rect x="15" y="14" width="138" height="58" fill="none" stroke="#f4ecc0" strokeOpacity=".35" strokeWidth="1" />
                </svg>
                <span className="resume-stamp-face">
                  <span className="resume-stamp-cap" aria-hidden="true">nova b. john · cv</span>
                  <span className="resume-stamp-copy">
                    <svg className="resume-stamp-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M11 3h2v10.2l3.1-3.1 1.4 1.4L12 17l-5.5-5.5 1.4-1.4L11 13.2V3zM5 19h14v2H5v-2z"
                      />
                    </svg>
                    <span>my resume</span>
                  </span>
                  <span className="resume-stamp-denom" aria-hidden="true">pdf</span>
                </span>
              </a>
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
