import { lazy, Suspense, useEffect, useMemo, useState, type ReactNode } from 'react'
import { KokoArt, LazzaArt, D2DArt, VQArt, HostelArt, JeevaArt, FrameArt } from './art/CardArt'
import { Burst, Blossom } from './art/MoreArt'
import Flow from './components/Flow'
import Cursor from './components/Cursor'

const Bloom3D = lazy(() => import('./components/Bloom3D'))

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
  { title: 'Koko Spices', kind: 'Estate management', text: 'One system for the people, plots and paperwork behind a spice estate.', art: <KokoArt /> },
  { title: 'Lazza', kind: 'Factory management', text: 'Software for running an ice-cream factory, from the floor to the office.', art: <LazzaArt /> },
  { title: 'D2D', kind: 'Medical logistics', text: 'Getting medical deliveries planned, tracked and handed over.', art: <D2DArt /> },
  { title: 'VQ Buildware', kind: 'Construction and retail', text: 'Worker, owner, franchise and retailer tools that share one product.', art: <VQArt /> },
  { title: 'Hostel Mate', kind: 'Hostel management', text: "Day-to-day operations for working women's hostels.", art: <HostelArt /> },
  { title: 'Jeeva Milk', kind: 'Dairy management', text: 'The daily milk round, turned into a workflow people can follow.', art: <JeevaArt /> },
]

const status = [
  ['Finished', 'Checkout flow and product page'],
  ['Next step', 'Handoff to development'],
  ['Who has it', 'Design team'],
  ['Blocked by', 'Nothing right now'],
  ['Waiting on you', 'Approve the final copy'],
  ['Payment', 'Second milestone invoiced'],
]

const steps = [
  ['Find the problem', 'Who is stuck, what it costs them, and whether an app is the answer.', '#d8a4e4'],
  ['Clarify the requirements', 'I turn stakeholder conversations into a scope everyone can agree on.', '#f5522a'],
  ['Map the workflow', 'Roles, steps and edge cases, then the structure and user flows.', '#a9c7fb'],
  ['Wireframe and prototype', "Rough first, so we can change our minds while it's still cheap.", '#fdf9b5'],
  ['Design the interface', 'Visual design built on tokens, variables and reusable components.', '#c4e04f'],
  ['Build and hand over', 'An AI-assisted frontend prototype where it helps, and a clean handoff.', '#fbc3a6'],
]

const aside = ['The messy tabs open, always', 'My winning 3D forest from Figma Jam', 'Anime and movies after hours', 'Vibe coding my own prototypes']
const skills = ['Product design', 'SaaS', 'Enterprise software', 'Dashboards', 'Internal tools', 'Product audits', 'Redesigns', 'Startup MVPs', 'AI products', 'Prototyping']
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

function HeadsUp({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div className="modal-back" role="dialog" aria-modal="true" aria-labelledby="hu-title" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-art" aria-hidden="true">
          <Burst />
        </div>
        <div className="modal-body">
          <h2 id="hu-title">Heads up!</h2>
          <p>Caution: this portfolio may trigger an irresistible urge to ask, &ldquo;why didn&rsquo;t we start with the problem?&rdquo;</p>
          <p>Common side effects include clearer user flows, fewer &ldquo;any update?&rdquo; messages, and a sudden appetite for good software.</p>
        </div>
        <div className="modal-actions">
          <button className="ticket ticket-orange" onClick={onClose}>Understood</button>
          <a className="ticket ticket-ghost" href="#connect" onClick={onClose}>Tell me more</a>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [popup, setPopup] = useState(() => {
    try {
      return !sessionStorage.getItem('nova-heads-up')
    } catch {
      return false
    }
  })

  const closePopup = () => {
    setPopup(false)
    try {
      sessionStorage.setItem('nova-heads-up', '1')
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    const onScroll = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>('[data-nav]'))
      let t: 'dark' | 'light' = 'dark'
      for (const el of els) {
        const r = el.getBoundingClientRect()
        if (r.top <= 36 && r.bottom > 36) t = el.dataset.nav as 'dark' | 'light'
      }
      setTheme(t)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menu || popup ? 'hidden' : ''
  }, [menu, popup])

  // the full-screen menu only exists below desktop width, so close it if the window widens
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)')
    const onChange = () => wide.matches && setMenu(false)
    wide.addEventListener('change', onChange)
    return () => wide.removeEventListener('change', onChange)
  }, [])

  const go = () => setMenu(false)

  return (
    <>
      <Cursor />
      {popup && <HeadsUp onClose={closePopup} />}

      <header className={`bar ${menu ? 'dark' : theme}`}>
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
        <LiveChecker a="#335c67" b="#9e2a2b" />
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
        <a className="badge" href="#work" aria-label="See the work">
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="circ" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
            </defs>
            <circle cx="100" cy="100" r="98" fill="#fff3e6" />
            <text className="badge-text" textLength="440" lengthAdjust="spacing">
              <textPath href="#circ" startOffset="0" textLength="440" lengthAdjust="spacing">SEE THE WORK · SEE THE WORK · </textPath>
            </text>
            <path d="M82 70 L134 100 L82 130 Z" fill="#5c0008" />
          </svg>
        </a>
        <Marquee className="band" dur={34}>
          {skills.map((s, i) => (
            <span key={i}>{s}<em> — </em></span>
          ))}
        </Marquee>
      </section>

      {/* --------------------------------------------------------- about */}
      <section className="story" id="about" data-nav="dark">
        <div className="vertical" aria-hidden="true">
          {'PRODUCT DESIGNER · KERALA'.split('').map((c, i) => (
            <span key={i}>{c === ' ' ? ' ' : c}</span>
          ))}
        </div>
        <div className="story-grid">
          <div className="portrait">
            <div className="portrait-art"><FrameArt /></div>
            <span className="sticker s-blue">Problem first, pixels second</span>
            <span className="sticker s-yellow">Made in Kerala, India</span>
            <Burst className="doodle d-burst" />
            <Blossom className="doodle d-blossom" />
          </div>
          <div className="story-copy">
            <h2 className="lead">
              I work on SaaS, business software and AI products, and connect what a business needs with what people can <em>actually use.</em>
            </h2>
            <div className="two">
              <p>I studied animation and graphic design, then spent the last two-plus years designing digital products. Along the way I picked up the parts around design too: requirements, planning, client conversations and keeping projects moving.</p>
              <p>I don&rsquo;t pretend to know everything. I learn by trying the tool, building the thing and seeing what breaks.</p>
            </div>
            <h3 className="mini">Where I&rsquo;m most useful</h3>
            <ul className="chips">
              {useful.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
            <Ticket href="#work">See what I&rsquo;ve built</Ticket>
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
        <Marquee className="cards-marquee" dur={60}>
          {projects.map((p) => (
            <article className="pcard" key={p.title} data-cursor-label="View">
              <div className="pcard-art">{p.art}</div>
              <h3>{p.title}</h3>
              <span className="kind">{p.kind}</span>
              <p>{p.text}</p>
            </article>
          ))}
        </Marquee>
      </section>

      {/* --------------------------------------------------- any update */}
      <section className="update" data-nav="light">
        <div className="update-copy">
          <p className="quote">&ldquo;Any update?&rdquo;</p>
          <h2>Clients keep asking because they can&rsquo;t see the answer.</h2>
          <p>While working on Woodenclouds Connect, I noticed that most follow-up messages come from missing visibility, so this concept puts every answer on one card.</p>
        </div>
        <div className="status-card">
          <div className="status-head">
            <strong>Website redesign</strong>
            <span className="chip">On track</span>
          </div>
          <dl>
            {status.map(([k, v]) => (
              <div className={`row${k === 'Waiting on you' ? ' hl' : ''}`} key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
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
        <LiveChecker a="#335c67" b="#9e2a2b" />
        <div className="connect-bloom">
          <Suspense fallback={null}>
            <Bloom3D />
          </Suspense>
        </div>
        <div className="connect-inner">
          <h2>
            Let&rsquo;s <span>connect</span>
          </h2>
          <p>Got an idea, a half-built product or a process that lives in spreadsheets? Tell me what&rsquo;s getting in the way.</p>
          <Ticket href="mailto:hello@example.com" tone="cream">Start a conversation</Ticket>
        </div>
      </section>

      <footer className="footer" data-nav="dark">
        <div>
          <strong>Nova B. John</strong>
          <span>Product designer</span>
          <span>Kerala, India</span>
        </div>
        <div>
          <a href="#">LinkedIn</a>
          <a href="#">Instagram</a>
          <a href="#top">Back to top</a>
        </div>
        <div className="foot-big" aria-hidden="true">nova.</div>
      </footer>
    </>
  )
}
