import { useEffect, type CSSProperties, type ReactNode } from 'react'
import { projects, type Project } from '../data/projects'
import finalDesign from '../assets/work/pharmacy-final-design.jpg'
import driverApp from '../assets/work/pharmacy-driver-app.jpg'

/** Unfilled case-study fields render only in local dev, never in the production build. */
const SHOW_PENDING = import.meta.env.DEV

function Pending({ children, block = false }: { children: ReactNode; block?: boolean }) {
  if (!SHOW_PENDING) return null
  const Tag = block ? 'p' : 'span'
  return (
    <Tag className={`cs-pending${block ? ' cs-pending-block' : ''}`}>
      <b>To add</b> {children}
    </Tag>
  )
}

function Section({ title, lead, children }: { title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <section className="cs-section" aria-label={title}>
      <header className="cs-head">
        <h2>{title}</h2>
        {lead && <p className="cs-intro">{lead}</p>}
      </header>
      <div className="cs-body">{children}</div>
    </section>
  )
}

const pains = [
  ['Pharmacies', 'No reliable way to book, see status or reconcile what they owe'],
  ['Franchise operators', 'Dispatching by phone, no view of drivers, settling fees and cash by hand'],
  ['Drivers', 'Missing buzzer codes and door notes, causing failed attempts and repeat trips'],
  ['Head office', 'No view of revenue, dues or performance across franchises'],
] as const

const solution = [
  ['Pharmacy booking', 'Made booking fast and mess-free—matching patient records by phone number within each pharmacy, merging duplicates easily, and automating repeat orders overnight.'],
  ['Franchise dispatch', 'Gave operators the ability to assign or bulk-assign drivers, see live locations on a map, and let drivers claim unassigned orders that have been sitting for over five minutes.'],
  ['Driver app', 'Kept the mobile experience simple with four core tabs (Home, Map, Report, Profile), one-tap navigation along the route, and a delivery screen that adapts to whatever happens at the door.'],
  ['Billing', 'Turned dues, invoices, and settlements into clear, trackable states—complete with PDF downloads, payment-method filters, and a 1.2% fee applied automatically to card collections.'],
  ['Roles & visibility', 'Built strict boundaries so everyone sees only what matters to them: head office gets the full picture, franchises see their network, pharmacies see their own orders, and drivers focus on their assigned stops (with franchise-wide access for delivery managers).'],
] as const

const successMetrics = [
  ['100% proof-of-delivery coverage', 'Enforced by the product.'],
  ['Dispatch time', 'Order-to-assignment time.'],
  ['Pharmacy adoption', 'Weekly active pharmacies.'],
  ['Driver adoption', 'Check-ins on shift days.'],
] as const

function BeforeDiagram() {
  return (
    <figure className="cs-diagram">
      <div className="cs-dg-row">
        <div className="cs-dg-side">
          <span className="cs-dg-node">Pharmacies</span>
          <span className="cs-dg-node">Franchise operators</span>
        </div>
        <div className="cs-dg-link" aria-hidden="true" />
        <div className="cs-dg-order">
          <span className="cs-dg-tag">One order</span>
          <ul>
            <li>Calls</li>
            <li>Paper</li>
            <li>Spreadsheets</li>
          </ul>
        </div>
        <div className="cs-dg-link" aria-hidden="true" />
        <div className="cs-dg-side">
          <span className="cs-dg-node">Drivers</span>
          <span className="cs-dg-node">Head office</span>
        </div>
      </div>
      <figcaption>Before: four parties working on the same order never see the same truth</figcaption>
    </figure>
  )
}

export default function PharmacyCaseStudy({ project }: { project: Project }) {

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [project.slug])

  const idx = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(idx + 1) % projects.length]

  return (
    <article className="pd cs" data-nav="dark" style={{ '--cs-accent': project.accent } as CSSProperties}>
      <header className="cs-hero">
        <h1 className="cs-title">
          <span className="nowrap">Last-Mile</span> Pharmacy Delivery Platform
        </h1>
        <p className="cs-desc">
          Designing a last-mile delivery platform for pharmacies: a single system where every order, driver and dollar
          is visible to the people who need it, and to no one else.
        </p>

        <dl className="cs-facts">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Platforms</dt>
            <dd>Web portal, driver mobile app (iOS and Android), marketing site</dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>Figma, Cursor</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>Product owner, engineers, franchise operators and pharmacies</dd>
          </div>
        </dl>
      </header>

      <figure className="pd-cover cs-cover">
        <img src={project.cover} alt="" />
      </figure>

      <Section
        title="What are we solving?"
        lead="Pharmacy home delivery runs on calls, paper and spreadsheets, so four parties working on the same order never see the same truth."
      >
        <p className="cs-para">
          Medication delivery is time-sensitive and involves patient data and cash at the door, so every miss is costly:
          failed deliveries, unbilled fees, unreconciled collections and privacy exposure. Each party felt a different
          pain on the same order.
        </p>
        <BeforeDiagram />
        <ol className="cs-numbered cs-numbered-2">
          {pains.map(([who, pain]) => (
            <li key={who}>
              <h3>{who}</h3>
              <p>{pain}</p>
            </li>
          ))}
        </ol>
        <blockquote className="cs-hmw">
          <span>How might we</span>
          give every party in the delivery chain a tool that fits their context, while keeping one record they all
          trust?
        </blockquote>
      </Section>

      <Section
        title="How did we solve it?"
        lead="Everyone looks at the same order, but they all need something different from it. Instead of just dumping information into data tables, I designed the experience around what each person actually needs to do next."
      >
        <ol className="cs-numbered">
          {solution.map(([label, text]) => (
            <li key={label}>
              <h3>{label}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Final designs">
        <div className="cs-final-row">
          <figure className="cs-final">
            <img src={finalDesign} alt="Admin dashboard of the pharmacy delivery platform on a laptop" />
          </figure>
          <figure className="cs-final">
            <img src={driverApp} alt="Driver app home screen with deliveries and pending orders on a phone" />
          </figure>
        </div>
      </Section>

      <Section
        title="Outcome"
        lead="Success metrics were defined up front, including 100% proof-of-delivery coverage (enforced by the product), dispatch time, pharmacy adoption (weekly active pharmacies) and driver adoption (check-ins on shift days)."
      >
        <div className="cs-cards cs-cards-2">
          {successMetrics.map(([label, text]) => (
            <article key={label} className="cs-card cs-card-metric">
              <h3>{label}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </Section>

      {next && next.slug !== project.slug && (
        <a className="cs-next" href={`#work/${next.slug}`}>
          <span>Next case study</span>
          <strong>{next.title}</strong>
          <p>{next.summary}</p>
          <dl>
            <div>
              <dt>Role</dt>
              <dd>{next.role}</dd>
            </div>
            <div>
              <dt>Scope</dt>
              <dd>{next.scope}</dd>
            </div>
          </dl>
        </a>
      )}
    </article>
  )
}
