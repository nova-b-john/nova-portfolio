import { type ReactNode } from 'react'
import { projects, type Project } from '../data/projects'

/** Unfilled case-study fields render only in local dev, never in the production build. */
export const SHOW_PENDING = import.meta.env.DEV

export function Pending({ children, block = false }: { children: ReactNode; block?: boolean }) {
  if (!SHOW_PENDING) return null
  const Tag = block ? 'p' : 'span'
  return (
    <Tag className={`cs-pending${block ? ' cs-pending-block' : ''}`}>
      <b>To add</b> {children}
    </Tag>
  )
}

export function Section({ title, lead, children }: { title: string; lead?: ReactNode; children: ReactNode }) {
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

export function NextCase({ project }: { project: Project }) {
  const idx = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(idx + 1) % projects.length]
  if (!next || next.slug === project.slug) return null
  return (
    <a className="cs-next" href={`#work/${next.slug}`}>
      <span>Next case study</span>
      <strong>{next.title}</strong>
      <p>{next.summary}</p>
    </a>
  )
}
