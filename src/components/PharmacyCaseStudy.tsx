import { useEffect, type CSSProperties, type ReactNode } from 'react'
import { type Project } from '../data/projects'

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

const pains = [
  ['Pharmacies', 'No reliable way to book, see status or reconcile what they owe'],
  ['Franchise operators', 'Dispatching by phone, no view of drivers, settling fees and cash by hand'],
  ['Drivers', 'Missing buzzer codes and door notes, causing failed attempts and repeat trips'],
  ['Head office', 'No view of revenue, dues or performance across franchises'],
] as const

const ownership = [
  ['Workflows and information architecture', 'Requirements and scope', 'Product owner'],
  ['UX and UI for web portal and driver app', 'Billing rules', 'Engineers'],
  ['Design specs and handoff', 'Success metrics', 'Franchise operators and pharmacies'],
] as const

const constraints = [
  'Five roles with strict data boundaries: a pharmacy never sees another pharmacy’s customers, and drivers cannot use the web portal.',
  'Money moves between pharmacy, franchise and head office, including card, cash and cheque collected at the door.',
  'Drivers work one-handed, in motion, outdoors.',
  'Sensitive data: driver licence and SIN, patient addresses, live location.',
  'Scope discipline: no patient app, no online payments, no automatic pricing and no route optimisation in this release.',
]

const process: { stage: string; did: string | null; pendingDid?: string; evidence: string }[] = [
  { stage: 'Discover', did: 'Mapped the booking-to-settlement journey and each role’s pain', evidence: 'Journey map, stakeholder notes' },
  { stage: 'Define', did: 'Set goals, non-goals, personas, permissions and success metrics', evidence: 'Personas, scope slide' },
  { stage: 'Design', did: 'Order status model, flows, web portal, driver app', evidence: 'Flows, wireframes, key screens' },
  { stage: 'Validate', did: null, pendingDid: 'Reviews, prototype tests, field feedback', evidence: 'Findings and what changed' },
  { stage: 'Deliver', did: 'Specs and handoff, acceptance criteria', evidence: 'Spec excerpt, QA notes' },
]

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

const metrics = [
  'Time to book an order',
  'Order-to-assignment time',
  'First-attempt delivery rate',
  'Fee verification lag',
  'Unreconciled collections after 7 days',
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

type Block = { title: string; body: ReactNode; pendingOnly?: boolean }

export default function PharmacyCaseStudy({ project }: { project: Project }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [project.slug])

  const blocks: Block[] = [
    {
      title: 'The problem statement',
      body: (
        <>
          <p className="cs-lead">
            Pharmacy home delivery runs on calls, paper and spreadsheets, so four parties working on the same order
            never see the same truth.
          </p>
          <p>
            Medication delivery is time-sensitive and involves patient data and cash at the door, so every miss is
            costly: failed deliveries, unbilled fees, unreconciled collections and privacy exposure. Each party felt a
            different pain on the same order.
          </p>
          <div className="cs-pains">
            {pains.map(([who, pain]) => (
              <div key={who} className="cs-pain">
                <span>{who}</span>
                <p>{pain}</p>
              </div>
            ))}
          </div>
          <blockquote className="cs-hmw">
            <span>How might we</span>
            give every party in the delivery chain a tool that fits their context, while keeping one record they all
            trust?
          </blockquote>
          <Visual section="Problem">Before-state workflow or sketch of the call and spreadsheet process</Visual>
        </>
      ),
    },
    {
      title: '30-second summary',
      body: (
        <dl className="cs-summary">
          <div>
            <dt>Problem</dt>
            <dd>
              Pharmacies, franchise operators, drivers and head office coordinated one delivery through calls, paper and
              spreadsheets, so deliveries failed, fees went unbilled and cash went unreconciled.
            </dd>
          </div>
          {SHOW_PENDING && (
            <div>
              <dt>What I did</dt>
              <dd>
                <Pending>
                  Your specific contribution, e.g. mapped the order lifecycle, defined requirements and permissions,
                  designed the web portal and driver app, and handed off to engineering.
                </Pending>
              </dd>
            </div>
          )}
          {SHOW_PENDING && (
            <div>
              <dt>Result</dt>
              <dd>
                <Pending>Your headline outcome, with a number and how you measured it.</Pending>
              </dd>
            </div>
          )}
        </dl>
      ),
    },
    {
      title: 'My role and ownership',
      body: (
        <>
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
          <p className="cs-lead cs-lead-sm">
            Beyond screens, I added value by translating business rules (fee verification, commissions, doorstep
            collections) into product structure and interface states, which is where this product was hardest.
          </p>
        </>
      ),
    },
    {
      title: 'Constraints and complexity',
      body: (
        <ol className="cs-constraints">
          {constraints.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ol>
      ),
    },
    {
      title: 'How I learned about users',
      body: (
        <>
          <Pending block>
            Add the evidence: stakeholder interviews, driver ride-alongs, workflow mapping, review of existing
            spreadsheets and call logs, competitor review. Hiring managers look for what you did, not only what you
            concluded.
          </Pending>
          <div className="cs-insight">
            <span>Core insight</span>
            <p>
              Every role looks at the same order but needs to decide something different next. I designed around the
              next action per role per status, not around data tables.
            </p>
          </div>
        </>
      ),
    },
    {
      title: 'Process',
      body: (
        <>
          <ol className="cs-process">
            {process.map((s, i) => (
              <li key={s.stage}>
                <span className="cs-step">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.stage}</h3>
                {s.did ? <p>{s.did}</p> : <Pending block>{s.pendingDid}</Pending>}
                <small>
                  <b>Evidence</b> {s.evidence}
                </small>
              </li>
            ))}
          </ol>
          <Visual section="Journey">Six-stage journey with the gate at each stage</Visual>
        </>
      ),
    },
    {
      title: 'Key decisions and trade-offs',
      body: (
        <>
          <div className="cs-decisions">
            {decisions.map((d, i) => (
              <article key={d.title} className="cs-decision">
                <span className="cs-step">{String(i + 1).padStart(2, '0')}</span>
                <h3>{d.title}</h3>
                <dl>
                  {d.options && (
                    <div>
                      <dt>Options</dt>
                      <dd>{d.options}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Decision</dt>
                    <dd>{d.decision}</dd>
                  </div>
                  <div>
                    <dt>Why</dt>
                    <dd>{d.why}</dd>
                  </div>
                  <div className="cs-tradeoff">
                    <dt>Trade-off</dt>
                    <dd>{d.tradeoff}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <Visual section="Decisions">Annotated screens, option sketches, status-by-role matrix</Visual>
        </>
      ),
    },
    {
      title: 'The solution',
      body: (
        <>
          <Pending block>Insert annotated screens for each highlight. Annotate the decision, not just the interface.</Pending>
          <ul className="cs-solution">
            {solution.map(([label, text]) => (
              <li key={label}>
                <h3>{label}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <Visual section="Driver app">Home, Map, delivery update in sequence, plus a short screen recording</Visual>
          <Visual section="Billing">Fee verification screen and the resulting dues and invoice views</Visual>
        </>
      ),
    },
    {
      title: 'Impact',
      body: (
        <>
          <Pending block>
            Add measured results. Show baseline, change and how you measured it. If you do not have production data,
            say so and show how success was defined.
          </Pending>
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
          <div className="cs-success">
            <span>100%</span>
            <p>
              Success metrics were defined up front, including 100% proof-of-delivery coverage (enforced by the
              product), dispatch time, pharmacy adoption (weekly active pharmacies) and driver adoption (check-ins on
              shift days).
            </p>
          </div>
          <Visual section="Impact">Charts or before and after numbers</Visual>
        </>
      ),
    },
    {
      title: 'Collaboration and leadership',
      pendingOnly: true,
      body: (
        <Pending block>
          Add 3 to 4 lines: how you worked with the product owner and engineers, a disagreement you resolved with
          evidence, how you handled feedback from franchises and pharmacies, and anything you led.
        </Pending>
      ),
    },
    {
      title: 'Reflection',
      body: (
        <dl className="cs-reflection">
          {SHOW_PENDING && (
            <div>
              <dt>What went well</dt>
              <dd>
                <Pending>e.g. a shared status model kept five roles consistent.</Pending>
              </dd>
            </div>
          )}
          <div>
            <dt>What I would do differently</dt>
            <dd>
              Settle open product questions (automatic pricing, patient tracking, unused leave screens) before design,
              define baselines from day one so impact is provable, and test the delivery screen with real drivers
              earlier.
            </dd>
          </div>
          <div className="cs-reflection-key">
            <dt>What I learned</dt>
            <dd>In multi-role products, the hard design problem is the shared model underneath, not any single screen.</dd>
          </div>
          <div>
            <dt>What is next</dt>
            <dd>
              Complete push-notification handling, connect website forms, correct marketing copy that mentions patient
              tracking, and add success-metric reporting.
            </dd>
          </div>
        </dl>
      ),
    },
    {
      title: 'What this project demonstrates',
      body: (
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
      ),
    },
  ]

  const visible = blocks.filter((b) => !b.pendingOnly || SHOW_PENDING)

  return (
    <article className="pd cs" data-nav="dark" style={{ '--cs-accent': project.accent } as CSSProperties}>
      <header className="cs-hero">
        <p className="cs-eyebrow">Last-Mile Pharmacy Delivery Platform</p>
        <h1 className="cs-title">
          Designing a <span className="nowrap">Last-Mile</span> Delivery Platform for Pharmacies
        </h1>
        <p className="cs-sub">
          One order, five roles, three surfaces: a single system where every order, driver and dollar is visible to the
          people who need it, and to no one else.
        </p>
      </header>

      <figure className="pd-cover">
        <img src={project.cover} alt="" />
      </figure>

      <dl className="pd-meta" style={{ ['--meta-cols' as string]: 3 }}>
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
      </dl>

      {visible.map((b, i) => (
        <section key={b.title} className="cs-section">
          <header className="cs-label">
            <span className="cs-num">{String(i + 1).padStart(2, '0')}</span>
            <h2>{b.title}</h2>
          </header>
          <div className="cs-body">{b.body}</div>
        </section>
      ))}
    </article>
  )
}
