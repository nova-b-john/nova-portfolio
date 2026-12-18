import { useEffect, type CSSProperties } from 'react'
import lilies from '../assets/lilies.jpg'

type Props = {
  useful: string[]
  steps: [string, string, string][]
}

export default function AboutPage({ useful, steps }: Props) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <article className="pd cs ab" data-nav="dark" style={{ '--cs-accent': '#f2a9bc' } as CSSProperties}>
      <header className="cs-hero">
        <p className="ab-script">problem first, pixels second</p>
        <h1 className="cs-title">About me</h1>
        <p className="cs-desc">
          I work on SaaS, business software and AI products that people can actually use. I connect what a business
          needs with what people can use.
        </p>
      </header>

      <figure className="pd-cover cs-cover ab-cover">
        <img src={lilies} alt="" />
      </figure>

      <section className="cs-section" aria-label="Background">
        <header className="cs-head">
          <h2>Background</h2>
        </header>
        <div className="cs-body">
          <p className="cs-para">
            I studied animation and graphic design, then spent the last two-plus years designing digital products.
            Along the way I picked up the parts around design too: requirements, planning, client conversations and
            keeping projects moving.
          </p>
          <p className="cs-para">
            I don&rsquo;t pretend to know everything. I learn by trying the tool, building the thing and seeing what
            breaks.
          </p>
        </div>
      </section>

      <section className="cs-section" aria-label="Where I'm most useful">
        <header className="cs-head">
          <h2>Where I&rsquo;m most useful</h2>
        </header>
        <ul className="ab-chips">
          {useful.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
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
