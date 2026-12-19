import { useEffect, type CSSProperties } from 'react'
import { type Project } from '../data/projects'
import { NextCase, Pending, SHOW_PENDING, Section } from './CaseStudyKit'

const pains = [
  ['Counter staff', 'Lose time billing every walk-in at a busy counter'],
  ['Floor staff', 'Cannot see basket capacity or what to process next'],
  ['Store managers', 'Cannot see pending payments across stores'],
  ['Customers', 'Phone the store to ask whether their clothes are ready'],
] as const

const decisions = [
  ['Counter billing in one short flow', 'Customer, category, service, bill, then a receipt with a barcode, for speed at a busy counter.', 'A larger price list to set up.'],
  ['Baskets grouped by process', 'Item limits and full warnings, because floor staff think in loads, not orders.', 'One more concept to learn.'],
  ['Payment tied to status', 'An order moves to ready automatically when paid and cannot close with a balance, so staff never calculate handover eligibility.', 'Less flexibility at the counter.'],
  ['Store-scoped access', 'Role-fit dashboards keep each person focused and protect finance and settings. The owner sees every store; staff see only their own.', 'More role variations to design.'],
  ['Customer tracking without a login', 'Customers track by order ID and send pickup enquiries from a web app, which removes status calls without needing accounts.', 'No online payment in this release.'],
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
        <img src={project.cover} alt="" />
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
          {decisions.map(([label, text, tradeOff]) => (
            <li key={label}>
              <h3>{label}</h3>
              <p>
                {text} <span className="cs-tradeoff">Trade-off: {tradeOff}</span>
              </p>
            </li>
          ))}
        </ol>
        <p className="cs-para">The system also covers stock, purchasing, deliveries, ledgers and GST reports.</p>
      </Section>

      {SHOW_PENDING && (
        <Section title="Final designs">
          <Pending block>Insert 3 to 5 annotated screens: billing, baskets, order detail, customer tracking, finance.</Pending>
        </Section>
      )}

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
