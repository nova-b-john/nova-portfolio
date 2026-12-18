import { useEffect, type CSSProperties, type ReactNode } from 'react'
import { projects, type Project } from '../data/projects'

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

function Visual({ section, children }: { section: string; children: ReactNode }) {
  if (!SHOW_PENDING) return null
  return (
    <figure className="cs-visual">
      <span>Visual · {section}</span>
      <p>{children}</p>
    </figure>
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

const process: { stage: string; did: string | null; pendingDid?: string; evidence: string }[] = [
  { stage: 'Discover', did: 'Mapped the booking-to-settlement journey and each role’s pain', evidence: 'Journey map, stakeholder notes' },
  { stage: 'Define', did: 'Set goals, non-goals, personas, permissions and success metrics', evidence: 'Personas, scope slide' },
  { stage: 'Design', did: 'Order status model, flows, web portal, driver app', evidence: 'Flows, wireframes, key screens' },
  { stage: 'Validate', did: null, pendingDid: 'Reviews, prototype tests, field feedback', evidence: 'Findings and what changed' },
  { stage: 'Deliver', did: 'Specs and handoff, acceptance criteria', evidence: 'Spec excerpt, QA notes' },
]

const ownership = [
  ['Workflows and information architecture', 'Requirements and scope', 'Product owner'],
  ['UX and UI for web portal and driver app', 'Billing rules', 'Engineers'],
  ['Design specs and handoff', 'Success metrics', 'Franchise operators and pharmacies'],
] as const

const constraints = [
  ['Five roles', 'Five roles with strict data boundaries: a pharmacy never sees another pharmacy’s customers, and drivers cannot use the web portal.'],
  ['Money at the door', 'Money moves between pharmacy, franchise and head office, including card, cash and cheque collected at the door.'],
  ['On the move', 'Drivers work one-handed, in motion, outdoors.'],
  ['Sensitive data', 'Sensitive data: driver licence and SIN, patient addresses, live location.'],
] as const

const leftOut = ['Patient app', 'Online payments', 'Automatic pricing', 'Route optimisation']

const decisions: { title: string; options?: string; decision: string; why: string; tradeoff: string }[] = [
  {
    title: 'Status-driven actions, not a generic order menu',
    decision: 'Each role sees only the actions valid for the order’s current status.',
    why: 'It prevents costly mistakes, such as reassigning a delivered order, and keeps screens small.',
    tradeoff: 'More state logic to design and test; I documented a status-by-role matrix with engineering.',
  },
  {
    title: 'Fee verification stays a human step',
    options: 'Price automatically from plan area rates, or let the franchise verify each fee.',
    decision: 'Manual verification. One confirmation updates dues, both commission records and collections.',
    why: 'Franchises keep control over exceptions, and every invoice figure traces to a deliberate action.',
    tradeoff: 'More manual work; automatic pricing is a later candidate once rules are proven.',
  },
  {
    title: 'Evidence is mandatory at the door',
    decision: 'Delivery needs a signature or photo, and an attempt needs a photo. One adaptive screen changes its requirements by outcome.',
    why: 'It gives pharmacies and franchises a defensible record when a delivery is disputed.',
    tradeoff: 'Slightly slower stops, offset by a prompt when the driver is within about 100 m of the destination.',
  },
  {
    title: 'A check-in gate before any delivery action',
    decision: 'Drivers check in at shift start before pickup or delivery.',
    why: 'Keeps attendance and availability accurate for dispatch.',
    tradeoff: 'One extra step, kept to a single action.',
  },
]

const solution = [
  ['Pharmacy booking', 'Patient records matched by phone inside the pharmacy, duplicate merge, nightly repeat orders.'],
  ['Franchise dispatch', 'Assign or bulk-assign drivers, delivery managers and drivers claim unassigned orders older than five minutes, live driver tracking on a map.'],
  ['Driver app', 'Four tabs (Home, Map, Report, Profile), route and one-tap navigation, adaptive delivery update screen.'],
  ['Billing', 'Dues, invoices and settlements as visible states, PDF invoices, payment-method filters, 1.2% card fee applied to card collections only.'],
  ['Roles', 'Head office sees all, franchises their network, pharmacies their own data, drivers their assigned orders, delivery managers franchise-wide.'],
] as const

const successMetrics = [
  ['100% proof-of-delivery coverage', 'Enforced by the product.'],
  ['Dispatch time', 'Order-to-assignment time.'],
  ['Pharmacy adoption', 'Weekly active pharmacies.'],
  ['Driver adoption', 'Check-ins on shift days.'],
] as const

const metrics = [
  'Time to book an order',
  'Order-to-assignment time',
  'First-attempt delivery rate',
  'Fee verification lag',
  'Unreconciled collections after 7 days',
]

const reflection: { label: string; text: string | null; pending?: string }[] = [
  { label: 'What went well', text: null, pending: 'e.g. a shared status model kept five roles consistent.' },
  {
    label: 'What I would do differently',
    text: 'Settle open product questions (automatic pricing, patient tracking, unused leave screens) before design, define baselines from day one so impact is provable, and test the delivery screen with real drivers earlier.',
  },
  { label: 'What I learned', text: 'In multi-role products, the hard design problem is the shared model underneath, not any single screen.' },
  {
    label: 'What is next',
    text: 'Complete push-notification handling, connect website forms, correct marketing copy that mentions patient tracking, and add success-metric reporting.',
  },
]

const demonstrates: { q: string; a: string | null; pending?: string }[] = [
  { q: 'Can you frame ambiguous problems?', a: 'Turned a four-party coordination problem into one order lifecycle' },
  { q: 'Do you think in systems?', a: 'Status model, permissions matrix and billing states shared across web and mobile' },
  { q: 'Can you make and defend trade-offs?', a: 'Manual fee verification, mandatory proof, check-in gate' },
  { q: 'Do you understand the business?', a: 'Commissions, dues, doorstep collections, HST, subscription plans' },
  { q: 'Can you design across devices?', a: 'Desk-based web portal and one-handed driver app' },
  { q: 'Do you work with engineers and stakeholders?', a: null, pending: 'Add your evidence' },
  { q: 'Can you prove impact?', a: 'Defined metrics and targets', pending: 'Add measured results' },
]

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
        <p className="cs-eyebrow">Last-Mile Pharmacy Delivery Platform</p>
        <h1 className="cs-title">{project.title}</h1>
        <p className="cs-type">One order, five roles, three surfaces</p>
        <p className="cs-desc">
          Designing a last-mile delivery platform for pharmacies: a single system where every order, driver and dollar
          is visible to the people who need it, and to no one else.
        </p>

        <div className="cs-outcome">
          <span className="cs-outcome-label">Outcome</span>
          <p>
            Success metrics were defined up front, including 100% proof-of-delivery coverage, enforced by the product.
          </p>
          <Pending>Result: your headline outcome, with a number and how you measured it.</Pending>
        </div>

        <dl className="cs-facts">
          <div>
            <dt>Role</dt>
            <dd>
              {project.role} <Pending>Your title and what you owned end to end</Pending>
            </dd>
          </div>
          <div>
            <dt>Platforms</dt>
            <dd>Web portal, driver mobile app (iOS and Android), marketing site</dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>
              Figma <Pending>add others</Pending>
            </dd>
          </div>
          {SHOW_PENDING && (
            <div>
              <dt>Team</dt>
              <dd>
                <Pending>e.g. Product owner, engineers, franchise operators and pharmacies</Pending>
              </dd>
            </div>
          )}
        </dl>
      </header>

      <figure className="pd-cover cs-cover">
        <img src={project.cover} alt="" />
      </figure>

      <Section
        title="The problem"
        lead="Pharmacy home delivery runs on calls, paper and spreadsheets, so four parties working on the same order never see the same truth."
      >
        <BeforeDiagram />
        <p className="cs-para">
          Medication delivery is time-sensitive and involves patient data and cash at the door, so every miss is costly:
          failed deliveries, unbilled fees, unreconciled collections and privacy exposure. Each party felt a different
          pain on the same order.
        </p>
        <div className="cs-cards cs-cards-2">
          {pains.map(([who, pain]) => (
            <article key={who} className="cs-card">
              <h3>{who}</h3>
              <p>{pain}</p>
            </article>
          ))}
        </div>
        <blockquote className="cs-hmw">
          <span>How might we</span>
          give every party in the delivery chain a tool that fits their context, while keeping one record they all
          trust?
        </blockquote>
        <Visual section="Problem">Before-state workflow or sketch of the call and spreadsheet process</Visual>
      </Section>

      <Section
        title="What I did"
        lead="Beyond screens, I added value by translating business rules (fee verification, commissions, doorstep collections) into product structure and interface states, which is where this product was hardest."
      >
        <Pending block>
          What I did: your specific contribution, e.g. mapped the order lifecycle, defined requirements and permissions,
          designed the web portal and driver app, and handed off to engineering.
        </Pending>
        <ul className="cs-did">
          {process.map((s) => (
            <li key={s.stage}>
              <h3>{s.stage}</h3>
              <div>
                {s.did ? <p>{s.did}</p> : <Pending block>{s.pendingDid}</Pending>}
                <small>Evidence: {s.evidence}</small>
              </div>
            </li>
          ))}
        </ul>
        {SHOW_PENDING && (
          <div className="cs-table-wrap">
            <table className="cs-table">
              <thead>
                <tr>
                  <th>I owned</th>
                  <th>I contributed to</th>
                  <th>Worked with</th>
                </tr>
              </thead>
              <tbody>
                {ownership.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => (
                      <td key={cell}>
                        <Pending>e.g. {cell}</Pending>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Visual section="Journey">Six-stage journey with the gate at each stage</Visual>
      </Section>

      <Section title="How I learned about users">
        <Pending block>
          Add the evidence: stakeholder interviews, driver ride-alongs, workflow mapping, review of existing spreadsheets
          and call logs, competitor review. Hiring managers look for what you did, not only what you concluded.
        </Pending>
        <div className="cs-insight">
          <span>Core insight</span>
          <p>
            Every role looks at the same order but needs to decide something different next. I designed around the next
            action per role per status, not around data tables.
          </p>
        </div>
      </Section>

      <Section title="Constraints" lead="What made this product hard to design.">
        <div className="cs-cards cs-cards-2">
          {constraints.map(([label, text]) => (
            <article key={label} className="cs-card">
              <h3>{label}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="cs-leftout">
          <h3>What we left out of this release</h3>
          <p>Scope discipline: no patient app, no online payments, no automatic pricing and no route optimisation in this release.</p>
          <ul>
            {leftOut.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="The decisions" lead="Four decisions and the trade-off behind each.">
        <ol className="cs-decisions">
          {decisions.map((d, i) => (
            <li key={d.title} className="cs-decision">
              <span className="cs-dec-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{d.title}</h3>
              {d.options && (
                <div className="cs-dec-step">
                  <span>The options</span>
                  <p>{d.options}</p>
                </div>
              )}
              <div className="cs-dec-step cs-dec-chosen">
                <span>What we decided</span>
                <p>{d.decision}</p>
              </div>
              <div className="cs-dec-split">
                <div className="cs-dec-step">
                  <span>Why</span>
                  <p>{d.why}</p>
                </div>
                <div className="cs-dec-step">
                  <span>Trade-off</span>
                  <p>{d.tradeoff}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <Visual section="Decisions">Annotated screens, option sketches, status-by-role matrix</Visual>
      </Section>

      <Section title="How it works" lead="One system across a web portal and a driver app, shaped around each role.">
        <Pending block>Insert annotated screens for each highlight. Annotate the decision, not just the interface.</Pending>
        <div className="cs-cards cs-cards-3">
          {solution.map(([label, text]) => (
            <article key={label} className="cs-card cs-card-feature">
              <h3>{label}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </Section>

      {SHOW_PENDING && (
        <Section title="Key flows" lead="Screens for each part of the product.">
          <div className="cs-cards cs-cards-2">
            <Visual section="Driver app">Home, Map, delivery update in sequence, plus a short screen recording</Visual>
            <Visual section="Billing">Fee verification screen and the resulting dues and invoice views</Visual>
          </div>
        </Section>
      )}

      <Section
        title="The impact"
        lead="Success metrics were defined up front, including 100% proof-of-delivery coverage (enforced by the product), dispatch time, pharmacy adoption (weekly active pharmacies) and driver adoption (check-ins on shift days)."
      >
        <Pending block>
          Add measured results. Show baseline, change and how you measured it. If you do not have production data, say
          so and show how success was defined.
        </Pending>
        <div className="cs-cards cs-cards-2">
          {successMetrics.map(([label, text]) => (
            <article key={label} className="cs-card cs-card-metric">
              <h3>{label}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        {SHOW_PENDING && (
          <div className="cs-table-wrap">
            <table className="cs-table">
              <thead>
                <tr>
                  <th>Metric</th>
                  <th>Before</th>
                  <th>After</th>
                  <th>How measured</th>
                </tr>
              </thead>
              <tbody>
                {metrics.map((m) => (
                  <tr key={m}>
                    <td>{m}</td>
                    <td>
                      <Pending>—</Pending>
                    </td>
                    <td>
                      <Pending>—</Pending>
                    </td>
                    <td>
                      <Pending>—</Pending>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Visual section="Impact">Charts or before and after numbers</Visual>
      </Section>

      {SHOW_PENDING && (
        <Section title="Collaboration and leadership">
          <Pending block>
            Add 3 to 4 lines: how you worked with the product owner and engineers, a disagreement you resolved with
            evidence, how you handled feedback from franchises and pharmacies, and anything you led.
          </Pending>
        </Section>
      )}

      <Section
        title="Reflection"
        lead="In multi-role products, the hard design problem is the shared model underneath, not any single screen."
      >
        <div className="cs-cards cs-cards-2">
          {reflection
            .filter((r) => r.text || SHOW_PENDING)
            .map((r) => (
              <article key={r.label} className="cs-card">
                <h3>{r.label}</h3>
                {r.text ? <p>{r.text}</p> : <Pending>{r.pending}</Pending>}
              </article>
            ))}
        </div>
      </Section>

      <Section title="What this project demonstrates">
        <dl className="cs-demonstrates">
          {demonstrates
            .filter((r) => r.a || SHOW_PENDING)
            .map((r) => (
              <div key={r.q}>
                <dt>{r.q}</dt>
                <dd>
                  {r.a}
                  {r.a && r.pending && SHOW_PENDING ? '; ' : null}
                  {r.pending && <Pending>{r.pending}</Pending>}
                </dd>
              </div>
            ))}
        </dl>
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
