import { useEffect, type CSSProperties } from 'react'
import lilies from '../assets/lilies.jpg'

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
    <svg className="ab-exp-collage" viewBox="0 0 320 172" aria-hidden="true">
      <defs>
        <linearGradient id="ab-mug" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f9ec9f" />
          <stop offset="55%" stopColor="#eed572" />
          <stop offset="100%" stopColor="#d5b54c" />
        </linearGradient>
        <linearGradient id="ab-mug-in" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a3426" />
          <stop offset="100%" stopColor="#7a4936" />
        </linearGradient>
        <linearGradient id="ab-cup" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b8aea1" />
          <stop offset="28%" stopColor="#f1ece3" />
          <stop offset="58%" stopColor="#cec5b8" />
          <stop offset="82%" stopColor="#f5f0e7" />
          <stop offset="100%" stopColor="#9a8f82" />
        </linearGradient>
        <filter id="ab-drop" x="-18%" y="-18%" width="140%" height="145%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#3d1216" floodOpacity=".15" />
        </filter>
      </defs>

      {/* Left: tilted wireframe & workflow sketchbook */}
      <g transform="translate(88 92) rotate(-13) translate(-52 -54)" filter="url(#ab-drop)">
        {/* Pink page tab */}
        <rect x="88" y="22" width="16" height="14" rx="2" fill="#f2a9bc" stroke="#6d232c" strokeWidth="1" />
        {/* Sketchbook cover & cream page */}
        <rect x="4" y="6" width="94" height="98" rx="4" fill="#f7eedc" stroke="#6d232c" strokeWidth="1.2" />
        <rect x="4" y="6" width="12" height="98" rx="2" fill="#7d222c" />
        {/* Wireframe blocks & workflow connector */}
        <rect x="24" y="18" width="62" height="12" rx="2" fill="#e9d8be" stroke="#7d222c" strokeWidth=".9" />
        <rect x="24" y="38" width="27" height="24" rx="2" fill="#f2a9bc" fillOpacity=".5" stroke="#7d222c" strokeWidth=".9" />
        <rect x="59" y="38" width="27" height="24" rx="2" fill="#d3e0f4" stroke="#356899" strokeWidth=".9" />
        <path d="M51 50 H59" stroke="#7d222c" strokeWidth="1.1" />
        <rect x="24" y="70" width="62" height="20" rx="2" fill="#ecdcc4" stroke="#7d222c" strokeWidth=".9" />
        <line x1="30" y1="77" x2="68" y2="77" stroke="#7d222c" strokeWidth="1" opacity=".55" />
        <line x1="30" y1="83" x2="56" y2="83" stroke="#7d222c" strokeWidth="1" opacity=".4" />
      </g>

      {/* Center: butter-yellow ceramic studio coffee mug with cobalt band */}
      <g transform="translate(157 102) rotate(-2) translate(-58 -46)" filter="url(#ab-drop)">
        {/* Ceramic handle */}
        <path
          d="M16 32 C -5 32, -5 66, 19 68"
          fill="none"
          stroke="#e4ca63"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        <path
          d="M16 32 C -5 32, -5 66, 19 68"
          fill="none"
          stroke="#8c7328"
          strokeWidth="1"
          opacity=".55"
        />
        <ellipse cx="60" cy="83" rx="33" ry="6" fill="#cbb04c" />
        <path
          d="M14 20 C 15 60, 26 82, 60 82 C 94 82, 105 60, 106 20 Z"
          fill="url(#ab-mug)"
          stroke="#8c7328"
          strokeWidth="1"
        />
        {/* Cobalt & cream heritage bands */}
        <path d="M19 50 Q 60 59 101 50 L 99.5 56 Q 60 65 20.5 56 Z" fill="#2f6396" />
        <path d="M18 45.5 Q 60 54.5 102 45.5 L 101.2 48.5 Q 60 57.5 18.8 48.5 Z" fill="#fbf3e2" opacity=".92" />
        <ellipse cx="60" cy="20" rx="46" ry="10.5" fill="#e6cd68" stroke="#8c7328" strokeWidth="1" />
        <ellipse cx="60" cy="21.5" rx="40" ry="7.5" fill="url(#ab-mug-in)" />
      </g>

      {/* Right: tilted brushed-pewter studio pen tumbler with ruler, pencil & fineliner */}
      <g transform="translate(226 88) rotate(8) translate(-38 -64)" filter="url(#ab-drop)">
        {/* Brass ruler */}
        <g transform="translate(16 2) rotate(-7)">
          <rect x="0" y="0" width="12" height="58" rx="1.5" fill="#e6ba5e" stroke="#6b4e1b" strokeWidth="1" />
          <path d="M0 8h4M0 15h6.5M0 22h4M0 29h6.5M0 36h4M0 43h6.5" stroke="#6b4e1b" strokeWidth="1" />
        </g>
        {/* Red drafting pencil */}
        <g transform="translate(38 0) rotate(5)">
          <rect x="0" y="9" width="7" height="50" rx="1.5" fill="#cc352b" stroke="#5c0008" strokeWidth=".9" />
          <polygon points="0,9 3.5,0 7,9" fill="#f3d6ad" stroke="#5c0008" strokeWidth=".8" />
          <polygon points="2.2,3.2 3.5,0 4.8,3.2" fill="#5c0008" />
        </g>
        {/* Black fineliner pen */}
        <g transform="translate(50 8) rotate(12)">
          <rect x="0" y="5" width="6" height="46" rx="2" fill="#322c2a" />
          <rect x="1.2" y="0" width="3.6" height="6.5" rx="1" fill="#d5cdc0" />
          <line x1="6.5" y1="8" x2="6.5" y2="22" stroke="#9e9488" strokeWidth="1.2" strokeLinecap="round" />
        </g>
        {/* Brushed pewter tumbler */}
        <path
          d="M12 36 L 17 110 C 18 115, 54 115, 55 110 L 60 36 Z"
          fill="url(#ab-cup)"
          stroke="#7c7267"
          strokeWidth="1.1"
        />
        <path d="M13.5 52 Q 36 56 58.5 52" fill="none" stroke="#8b8074" strokeWidth=".9" opacity=".65" />
        <path d="M16.2 98 Q 36 102 55.8 98" fill="none" stroke="#8b8074" strokeWidth=".9" opacity=".65" />
        <ellipse cx="36" cy="36" rx="24" ry="5.5" fill="#9c9286" stroke="#7c7267" strokeWidth="1.1" />
      </g>
    </svg>
  )
}

function ExperienceTicket() {
  return (
    <div className="ab-exp-ticket" aria-hidden="true">
      <svg viewBox="0 0 148 84">
        {/* Die-cut scalloped corner + edge notches */}
        <path
          d="M14 4 H67 A7 7 0 0 0 81 4 H134 A10 10 0 0 0 144 14 V35 A7 7 0 0 0 144 49 V70 A10 10 0 0 0 134 80 H81 A7 7 0 0 0 67 80 H14 A10 10 0 0 0 4 70 V49 A7 7 0 0 0 4 35 V14 A10 10 0 0 0 14 4 Z"
          fill="#cc352b"
        />
        <path
          d="M18 10 H130 A4 4 0 0 0 138 18 V66 A4 4 0 0 0 130 74 H18 A4 4 0 0 0 10 66 V18 A4 4 0 0 0 18 10 Z"
          fill="none"
          stroke="#fff3e5"
          strokeWidth="1.1"
          opacity=".72"
        />
        <text x="74" y="37" textAnchor="middle" className="ab-exp-ticket-t1">
          2+ YEARS
        </text>
        <text x="74" y="54" textAnchor="middle" className="ab-exp-ticket-t2">
          EXPERIENCE
        </text>
      </svg>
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
        <ExperienceTicket />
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
