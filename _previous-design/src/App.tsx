import { useEffect, useState } from 'react'
import HeroDoodles from './components/HeroDoodles'
import Intro from './components/Intro'
import { KokoArt, LazzaArt, D2DArt, VQArt, HostelArt, JeevaArt } from './art/CardArt'
import { WaterfallArt, GrassArt, SketchTabs, SketchForest, SketchClapper, SketchCode } from './art/MoreArt'
import { tornClip } from './art/util'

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
  ['Find the problem', 'Who is stuck, what it costs them, and whether an app is the answer.'],
  ['Clarify the requirements', 'I turn stakeholder conversations into a scope everyone can agree on.'],
  ['Map the workflow', 'Roles, steps and edge cases, then the structure and user flows.'],
  ['Wireframe and prototype', "Rough first, so we can change our minds while it's still cheap."],
  ['Design the interface', 'Visual design built on tokens, variables and reusable components.'],
  ['Build and hand over', 'An AI-assisted frontend prototype where it helps, and a clean handoff.'],
]

const notes = [
  { icon: <SketchTabs />, text: 'The messy tabs open, always' },
  { icon: <SketchForest />, text: 'My winning 3D forest from Figma Jam' },
  { icon: <SketchClapper />, text: 'Anime and movies after hours' },
  { icon: <SketchCode />, text: 'Vibe coding my own prototypes' },
]

export default function App() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('top')
      setSolid(window.scrollY > (hero ? hero.offsetHeight : 600) - 80)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className={`nav${solid ? ' solid' : ''}`} aria-label="Primary">
        <a className="brand" href="#top">
          Nova B. John
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href="#about">About</a>
          <a className="pill pill-red" href="#connect">
            Let&rsquo;s connect
          </a>
        </div>
      </nav>

      <header className="hero" id="top">
        <HeroDoodles />
        <h2 className="hero-line">
          I find the <span className="hl">problem</span>
          <br />
          before I draw
          <br />
          the screen.
        </h2>
        <a className="scroll-cue" href="#intro">
          Scroll to come in
        </a>
      </header>



      <main>
        <Intro />

        <section className="work" id="work">
          <h2 className="h2">What I&rsquo;ve been building</h2>
          <p className="sub">Mostly the software businesses run on: estates, factories, deliveries, building sites, hostels and dairies.</p>
          <div className="cards">
            {projects.map((p, i) => (
              <article className="card" key={p.title}>
                <div className="card-art" style={{ clipPath: tornClip(i + 3, { amp: 3 }) }}>
                  {p.art}
                </div>
                <div className="card-body">
                  <span className="paper" style={{ clipPath: tornClip(i + 40, { top: true, amp: 2.2 }) }} />
                  <span className="card-title">{p.title}</span>
                  <h3>{p.kind}</h3>
                  <p>{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="update">
          <div className="update-copy">
            <p className="quote">&ldquo;Any update?&rdquo;</p>
            <h3>Clients keep asking because they can&rsquo;t see the answer.</h3>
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

        <section className="flow" id="process">
          <div className="flow-copy">
            <h2 className="h2">
              How a project
              <br />
              flows
            </h2>
            <ol>
              {steps.map(([t, d], i) => (
                <li key={t}>
                  <span className="num">{i + 1}</span>
                  <div>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="flow-art">
            <WaterfallArt />
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-copy">
            <h2 className="h2">Get to know me</h2>
            <p>I studied animation and graphic design, then spent the last two-plus years designing digital products. Along the way I picked up the parts around design too: requirements, planning, client conversations and keeping projects moving.</p>
            <p>I don&rsquo;t pretend to know everything. I learn by trying the tool, building the thing and seeing what breaks.</p>
            <h4>Where I&rsquo;m most useful</h4>
            <ul>
              <li>SaaS and enterprise products</li>
              <li>Dashboards and internal tools</li>
              <li>Product audits and redesigns</li>
              <li>Startup MVPs and AI products</li>
            </ul>
          </div>
          <div className="notes">
            {notes.map((n, i) => (
              <figure className={`note n${i + 1}`} key={n.text}>
                <div className="sketch">{n.icon}</div>
                <figcaption>{n.text}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="connect" id="connect">
          <div className="connect-panel" style={{ clipPath: tornClip(7, { top: true, amp: 1.4, steps: 40 }) }}>
            <h2>Let&rsquo;s connect</h2>
            <p>Got an idea, a half-built product or a process that lives in spreadsheets? Tell me what&rsquo;s getting in the way.</p>
            <a className="pill pill-yellow" href="mailto:hello@example.com">
              Start a conversation
            </a>
          </div>
          <div className="grass">
            <GrassArt />
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>Nova B. John, Kerala, India</span>
        <span className="footer-links">
          <a href="#">LinkedIn</a>
          <a href="#">Instagram</a>
          <a href="#top">Back to top</a>
        </span>
      </footer>
    </>
  )
}
