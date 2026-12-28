import { useEffect, type CSSProperties } from 'react'
import { type Project } from '../data/projects'
import { NextCase, Section } from './CaseStudyKit'
import baskets from '../assets/work/laundry-baskets.jpg'
import orders from '../assets/work/laundry-orders.jpg'

/** Drop images in here. Leave src empty until the file is ready. */
const finals: { src: string; alt: string; className?: string }[] = [
  { src: baskets, alt: 'Harbor Laundry baskets screen on a tablet' },
  { src: orders, alt: 'Harbor Laundry order management screen on a laptop', className: 'cs-final-zoom' },
]

const pains = [
  ['Counter staff', 'Lose time billing every walk-in at a busy counter'],
  ['Floor staff', 'Cannot see basket capacity or what to process next'],
  ['Store managers', 'Cannot see pending payments across stores'],
  ['Customers', 'Phone the store to ask whether their clothes are ready'],
] as const

const decisions = [
  ['Counter billing in one short flow', 'Customer, category, service, bill, then a receipt with a barcode, for speed at a busy counter.'],
  ['Baskets grouped by process', 'Item limits and full warnings, because floor staff think in loads, not orders.'],
  ['Payment tied to status', 'An order moves to ready automatically when paid and cannot close with a balance, so staff never calculate handover eligibility.'],
  ['Store-scoped access', 'Role-fit dashboards keep each person focused and protect finance and settings. The owner sees every store; staff see only their own.'],
  ['Customer tracking without a login', 'Customers track by order ID and send pickup enquiries from a web app, which removes status calls without needing accounts.'],
] as const

const metrics = [
  ['Time to bill an order', 'At the counter, from customer lookup to printed receipt.'],
  ['Status enquiry calls', 'Calls asking whether an order is ready.'],
  ['Enquiry-to-order conversion', 'Pickup enquiries from the web app that become orders.'],
] as const

export default function LaundryCaseStudy({ project }: { project: Project }) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [project.slug])

  return (
    <article className="pd cs" data-nav="dark" style={{ '--cs-accent': project.accent } as CSSProperties}>
      <header className="cs-hero">
        <h1 className="cs-title">Laundry Management System</h1>
        <p className="cs-desc">
          For multi-store laundry businesses: one system from counter to doorstep, plus a simple way for customers to
          track their laundry.
        </p>

        <dl className="cs-facts">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Platforms</dt>
            <dd>Desktop and tablet admin system, customer web app (mobile, tablet, desktop)</dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>{project.tools.join(', ')}</dd>
          </div>
          <div>
            <dt>Users</dt>
            <dd>Owner, store manager, employee, delivery staff and customer</dd>
          </div>
        </dl>
      </header>

      <figure className="pd-cover cs-cover">
        <img className="cs-cover-laptop" src={project.cover} alt="Harbor Laundry dashboard on a laptop" />
      </figure>

      <Section
        title="What are we solving?"
        lead="A laundry order crosses billing, processing, payment and delivery, and nobody can see where it is or what is still owed."
      >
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
          run a whole laundry from one system, with every order&rsquo;s status, balance and next step clear to the people
          who need it?
        </blockquote>
      </Section>

      <Section
        title="How did we solve it?"
        lead="An order is a promise with a state. I designed each role’s view around the order’s stage and the balance due, not around separate modules."
      >
        <ol className="cs-numbered">
          {decisions.map(([label, text]) => (
            <li key={label}>
              <h3>{label}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="cs-para">The system also covers stock, purchasing, deliveries, ledgers and GST reports.</p>
      </Section>

      <Section title="Final designs">
        <div className="cs-final-row">
          {finals.map((item) => (
            <figure key={item.alt} className="cs-final">
              {item.src ? (
                <img className={item.className} src={item.src} alt={item.alt} />
              ) : (
                <div className="cs-final-slot">Add image</div>
              )}
            </figure>
          ))}
        </div>
      </Section>

      <Section title="Outcome" lead="Success is measured by how fast the counter bills, how few customers need to call, and how many enquiries become orders.">
        <div className="cs-cards cs-cards-3">
          {metrics.map(([label, text]) => (
            <article key={label} className="cs-card cs-card-metric">
              <h3>{label}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </Section>

      <NextCase project={project} />
    </article>
  )
}
