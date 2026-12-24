import { useEffect, type CSSProperties } from 'react'
import lilies from '../assets/lilies.jpg'
import expLaptop from '../assets/about/exp-laptop.png'
import expNotebook from '../assets/about/exp-notebook.png'
import expMug from '../assets/about/exp-mug.png'

type Props = {
  useful: string[]
  steps: [string, string, string][]
}

const EXPERIENCE = [
  'Web & mobile apps',
  'Complex dashboards',
  'Internal management systems',
  'Client & team coordination',
]

const SKILLS: [string, string[]][] = [
  ['Design', ['User flows', 'Information architecture', 'Wireframes & prototypes', 'Design systems']],
  ['Beyond design', ['Requirements gathering', 'Workflow mapping', 'AI-assisted frontend', 'Project coordination']],
  ['Tools', ['Figma', 'Framer', 'Webflow', 'Cursor', 'Figma Make']],
]

const INDUSTRIES = [
  'Manufacturing',
  'Logistics',
  'Healthcare',
  'E-commerce',
  'Construction',
  'Dairy & agriculture',
  'Education',
  'Hospitality',
]

/** Turns ==marked== text into scribble highlights. */
function hl(text: string) {
  return text.split('==').map((part, i) =>
    i % 2 ? (
      <span key={i} className="scribble-hl">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="ab-chips">
      {items.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </ul>
  )
}

function ExperienceCollage() {
  return (
    <div className="ab-exp-collage" aria-hidden="true">
      <img className="ab-exp-notebook" src={expNotebook} alt="" />
      <img className="ab-exp-laptop" src={expLaptop} alt="" />
      <img className="ab-exp-mug" src={expMug} alt="" />
    </div>
  )
}

export default function AboutPage({ useful, steps }: Props) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <article className="pd cs ab" data-nav="dark" style={{ '--cs-accent': '#f2a9bc' } as CSSProperties}>
      <section className="about ab-about" data-nav="light">
        <div className="about-art">
          <img src={lilies} alt="" />
        </div>
        <div className="about-panel">
          <div className="about-copy">
            <p className="script">problem first, pixels second</p>
            <h1 className="ab-sr">About me</h1>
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
          </div>
        </div>
      </section>

      <section className="ab-exp" aria-label="Experience" data-nav="light">
        <div className="ab-exp-inner">
          <ExperienceCollage />
          <p className="ab-exp-script">two years, lots of workflows</p>
          <p className="ab-exp-lead">
            {hl(
              "I've spent the last two-plus years at Woodenclouds designing ==custom business software== for clients: factory systems, logistics platforms, e-commerce stores and the dashboards that tie them together. My role grew from UI/UX into ==product design and business analysis==.",
            )}
          </p>
          <span className="ab-exp-fleur" aria-hidden="true">
            <svg viewBox="0 0 20 20">
              <path
                fill="currentColor"
                d="M10 1.6c1.5 0 2.5 1.8 1.5 3.6L10 8l-1.5-2.8C7.5 3.4 8.5 1.6 10 1.6zm8.4 8.4c0 1.5-1.8 2.5-3.6 1.5L12 10l2.8-1.5c1.8-1 3.6 0 3.6 1.5zM10 18.4c-1.5 0-2.5-1.8-1.5-3.6L10 12l1.5 2.8c1 1.8 0 3.6-1.5 3.6zM1.6 10c0-1.5 1.8-2.5 3.6-1.5L8 10l-2.8 1.5c-1.8 1-3.6 0-3.6-1.5z"
              />
            </svg>
          </span>
          <div className="ab-exp-foot">
            <h3 className="ab-exp-sub">What that looked like</h3>
            <ul className="ab-exp-items">
              <li>
                <span>{EXPERIENCE[0]}</span>
                <i aria-hidden="true">&middot;</i>
                <span>{EXPERIENCE[1]}</span>
              </li>
              <li>
                <span>{EXPERIENCE[2]}</span>
                <i aria-hidden="true">&middot;</i>
                <span>{EXPERIENCE[3]}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cs-section ab-block" aria-label="Skills">
        <p className="ab-script">the toolkit</p>
        <p className="ab-lead">{hl('I cover the whole path from ==messy requirement to working prototype==.')}</p>
        <div className="ab-groups">
          {SKILLS.map(([title, items]) => (
            <div key={title}>
              <h3 className="ab-sub">{title}</h3>
              <Chips items={items} />
            </div>
          ))}
        </div>
      </section>

      <section className="cs-section ab-block" aria-label="Industries">
        <p className="ab-script">places my work has lived</p>
        <p className="ab-lead">{hl('Each industry taught me ==a new way a business runs==.')}</p>
        <Chips items={INDUSTRIES} />
      </section>

      <section className="ab-cta" aria-label="Call to action" data-nav="light">
        <p className="ab-script">got a problem worth solving?</p>
        <p className="ab-lead">{hl("I'm always up for ==a good product conversation==.")}</p>
        <a className="pill" href="mailto:hello@example.com">
          Let&rsquo;s Connect
        </a>
      </section>

      <section className="cs-section" aria-label="How a project flows">
        <header className="cs-head">
          <h2>How a project flows</h2>
        </header>
        <ol className="cs-numbered">
          {steps.map(([label, text]) => (
            <li key={label}>
              <h3>{label}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="cs-section" aria-label="After hours">
        <header className="cs-head">
          <h2>After hours</h2>
        </header>
        <p className="cs-para">
          A little obsessed with play. It&rsquo;s how the work people remember starts &mdash; late tabs, Figma jams,
          anime stills, and prototypes that only make sense after midnight.
        </p>
      </section>

      <section className="cs-section" aria-label="Let's connect">
        <header className="cs-head">
          <h2>Let&rsquo;s connect</h2>
          <p className="cs-intro">
            Got an idea, a half-built product or a process that lives in spreadsheets? Tell me what&rsquo;s getting in
            the way.
          </p>
        </header>
        <div className="ab-actions">
          <a className="ab-btn" href="mailto:hello@example.com">
            Start a conversation
          </a>
          <a className="ab-btn ab-btn-ghost" href="/resume.pdf" download="Nova-B-John-Resume.pdf">
            Download resume
          </a>
        </div>
      </section>
    </article>
  )
}
