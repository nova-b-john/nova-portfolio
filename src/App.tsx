import { lazy, Suspense, useCallback, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import lilies from './assets/lilies.jpg'
import { projects, projectBySlug, type WorkKind } from './data/projects'
import Flow from './components/Flow'
import AfterHoursDeck from './components/AfterHoursDeck'
import Cursor from './components/Cursor'
import ProjectDetail from './components/ProjectDetail'
import AboutPage from './components/AboutPage'
import WorkGrid from './components/WorkGrid'
import WorksPage from './components/WorksPage'
import ContactPage from './components/ContactPage'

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

const CONTACT_HASH = '#contact'
function contactFromHash() {
  return window.location.hash === CONTACT_HASH
}

const WORKS_HASH = '#works'
/** `null` when the works page is closed, '' for the picker alone, else the chosen kind. */
function worksFromHash(): WorkKind | '' | null {
  const m = window.location.hash.match(/^#works(?:\/(software|creative))?$/)
  return m ? ((m[1] as WorkKind | undefined) ?? '') : null
}

/** How many projects appear in the home work grid. */
const WORK_LIMIT = 4

const steps = [
  ['Find the problem', 'Who is stuck, what it costs them, and whether an app is the answer.', '#d8a4e4'],
  ['Clarify the requirements', 'I turn stakeholder conversations into a scope everyone can agree on.', '#f5522a'],
  ['Map the workflow', 'Roles, steps and edge cases, then the structure and user flows.', '#a9c7fb'],
  ['Wireframe and prototype', "Rough first, so we can change our minds while it's still cheap.", '#fdf9b5'],
  ['Design the interface', 'Visual design built on tokens, variables and reusable components.', '#c4e04f'],
  ['Build and hand over', 'An AI-assisted frontend prototype where it helps, and a clean handoff.', '#fbc3a6'],
]

const useful = ['SaaS and enterprise products', 'Dashboards and internal tools', 'Product audits and redesigns', 'Startup MVPs and AI products']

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
  const [aboutOpen, setAboutOpen] = useState(() => (typeof window !== 'undefined' ? aboutFromHash() : false))
  const [contactOpen, setContactOpen] = useState(() => (typeof window !== 'undefined' ? contactFromHash() : false))
  const [works, setWorks] = useState<WorkKind | '' | null>(() => (typeof window !== 'undefined' ? worksFromHash() : null))
  const [returnHash, setReturnHash] = useState<string | null>(null)

  const activeProject = projectBySlug(activeSlug)

  const openWorks = useCallback((kind: WorkKind | '' = '') => {
    setMenu(false)
    setActiveSlug(null)
    setAboutOpen(false)
    setContactOpen(false)
    setWorks(kind)
    const next = kind ? `${WORKS_HASH}/${kind}` : WORKS_HASH
    if (window.location.hash !== next) window.location.hash = next
  }, [])

  const openContact = useCallback(() => {
    setMenu(false)
    setActiveSlug(null)
    setAboutOpen(false)
    setWorks(null)
    setContactOpen(true)
    if (window.location.hash !== CONTACT_HASH) window.location.hash = CONTACT_HASH
  }, [])

  const openAbout = useCallback(() => {
    setMenu(false)
    setActiveSlug(null)
    setWorks(null)
    setContactOpen(false)
    setAboutOpen(true)
    if (window.location.hash !== ABOUT_HASH) window.location.hash = ABOUT_HASH
  }, [])

  const openProject = useCallback((slug: string) => {
    setMenu(false)
    setAboutOpen(false)
    setContactOpen(false)
    setWorks(null)
    setActiveSlug(slug)
    const next = `#work/${slug}`
    if (window.location.hash !== next) window.location.hash = next
  }, [])

  const closeProject = useCallback((hash = '#work') => {
    setActiveSlug(null)
    setAboutOpen(false)
    setContactOpen(false)
    setWorks(null)
    setReturnHash(hash)
    const path = `${window.location.pathname}${window.location.search}${hash}`
    window.history.pushState(null, '', path)
  }, [])

  useEffect(() => {
    if (activeSlug || aboutOpen || contactOpen || works !== null || !returnHash) return
    const id = returnHash.replace('#', '')
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
    setReturnHash(null)
  }, [activeSlug, aboutOpen, contactOpen, works, returnHash])

  useEffect(() => {
    const sync = () => {
      setActiveSlug(slugFromHash())
      setAboutOpen(aboutFromHash())
      setWorks(worksFromHash())
      setContactOpen(contactFromHash())
    }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    document.title = activeProject
      ? `${activeProject.title} — Nova B. John`
      : aboutOpen
        ? 'About — Nova B. John'
        : contactOpen
          ? 'Contact — Nova B. John'
          : works !== null
          ? 'Work — Nova B. John'
          : 'Nova B. John — Product Designer'
  }, [activeProject, aboutOpen, contactOpen, works])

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
  }, [activeSlug, aboutOpen, contactOpen, works])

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

  if (activeProject || aboutOpen || contactOpen || works !== null) {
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
            <a href={WORKS_HASH} onClick={(e) => { e.preventDefault(); openWorks() }}>Work</a>
            <a href={ABOUT_HASH} onClick={(e) => { e.preventDefault(); openAbout() }}>About</a>
            <a href={CONTACT_HASH} onClick={(e) => { e.preventDefault(); openContact() }}>Contact</a>
          </nav>
          <button className="burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>
            <span /><span /><span />
          </button>
        </header>

        <nav className={`menu${menu ? ' open' : ''}`} aria-label="Primary" aria-hidden={!menu}>
          <a href="#top" onClick={(e) => { e.preventDefault(); closeProject('#top') }}>Home</a>
          <a href={WORKS_HASH} onClick={(e) => { e.preventDefault(); openWorks() }}>Work</a>
          <a href={ABOUT_HASH} onClick={(e) => { e.preventDefault(); openAbout() }}>About</a>
          <a href={CONTACT_HASH} onClick={(e) => { e.preventDefault(); openContact() }}>Contact</a>
        </nav>

        {activeProject ? (
          <ProjectDetail project={activeProject} />
        ) : contactOpen ? (
          <ContactPage />
        ) : works !== null ? (
          <WorksPage kind={works || null} onPick={openWorks} onOpen={openProject} />
        ) : (
          <AboutPage useful={useful} steps={steps as [string, string, string][]} />
        )}

        <footer className="footer" data-nav="dark">
          <div className="foot-brand">
            <div className="foot-big" aria-hidden="true">nova.</div>
            <p className="foot-copy">All rights reserved © {new Date().getFullYear()}</p>
          </div>
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/nova-b-john" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="#">Instagram</a>
            {works === null && !contactOpen && (
              <button type="button" className="foot-top" onClick={() => openWorks(activeProject?.kind ?? '')}>Back to work</button>
            )}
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
          <a href={WORKS_HASH} onClick={(e) => { e.preventDefault(); openWorks() }}>Work</a>
          <a href={ABOUT_HASH} onClick={(e) => { e.preventDefault(); openAbout() }}>About</a>
          <a href={CONTACT_HASH} onClick={(e) => { e.preventDefault(); openContact() }}>Contact</a>
        </nav>
        <button className="burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>
          <span /><span /><span />
        </button>
      </header>

      <nav className={`menu${menu ? ' open' : ''}`} aria-label="Primary" aria-hidden={!menu}>
        <a href="#top" onClick={go}>Home</a>
        <a href={WORKS_HASH} onClick={(e) => { e.preventDefault(); openWorks() }}>Work</a>
        <a href={ABOUT_HASH} onClick={(e) => { e.preventDefault(); openAbout() }}>About</a>
        <a href={CONTACT_HASH} onClick={(e) => { e.preventDefault(); openContact() }}>Contact</a>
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
        <WorkGrid projects={projects.slice(0, WORK_LIMIT)} cols={workCols} onOpen={openProject} />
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
        <AfterHoursDeck />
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
          <Ticket href="mailto:hello.novab@gmail.com" tone="cream">Start a conversation</Ticket>
        </div>
      </section>

      <footer className="footer" data-nav="dark">
        <div className="foot-brand">
          <div className="foot-big" aria-hidden="true">nova.</div>
          <p className="foot-copy">All rights reserved © {new Date().getFullYear()}</p>
        </div>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/nova-b-john" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="#">Instagram</a>
        </div>
      </footer>
    </>
  )
}
