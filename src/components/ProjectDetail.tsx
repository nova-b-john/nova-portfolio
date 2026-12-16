import { useEffect } from 'react'
import { nextProject, type Project } from '../data/projects'

type Props = {
  project: Project
  onClose: () => void
  onOpen: (slug: string) => void
}

export default function ProjectDetail({ project, onClose, onOpen }: Props) {
  const next = nextProject(project.slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [project.slug])

  return (
    <article className="pd" data-nav="dark">
      <div className="pd-top">
        <button type="button" className="pd-back" onClick={onClose}>
          ← All work
        </button>
        <p className="pd-services">{project.services.join(' · ')}</p>
      </div>

      <header className="pd-hero">
        <h1 className="pd-title">{project.title}</h1>
        <p className="pd-tagline">
          {project.lines[0]} {project.lines[1]} {project.lines[2]}
        </p>
      </header>

      <figure className="pd-cover">
        <img src={project.cover} alt="" />
      </figure>

      <dl className="pd-meta">
        <div>
          <dt>Role</dt>
          <dd>{project.role}</dd>
        </div>
        <div>
          <dt>Year</dt>
          <dd>{project.year}</dd>
        </div>
        <div>
          <dt>Scope</dt>
          <dd>{project.scope}</dd>
        </div>
        <div>
          <dt>Tools</dt>
          <dd>{project.tools.join(', ')}</dd>
        </div>
      </dl>

      <section className="pd-story">
        <div className="pd-story-lead">
          <h2>Overview</h2>
          <p>{project.summary}</p>
        </div>
        <div className="pd-story-grid">
          <div>
            <h3>The challenge</h3>
            <p>{project.challenge}</p>
          </div>
          <div>
            <h3>The approach</h3>
            <p>{project.approach}</p>
          </div>
        </div>
      </section>

      <section className="pd-gallery" aria-label={project.galleryNote}>
        <div className="pd-gal-pair">
          <figure className="pd-gal-shot">
            <img src={project.cover} alt="" style={{ objectPosition: '20% 30%' }} />
          </figure>
          <figure className="pd-gal-shot">
            <img src={project.cover} alt="" style={{ objectPosition: '80% 70%' }} />
          </figure>
        </div>
        <figure className="pd-gal-wide" style={{ background: project.accent }}>
          <blockquote className="pd-pull">{project.pull}</blockquote>
        </figure>
        <figure className="pd-gal-shot pd-gal-tall">
          <img src={project.cover} alt="" style={{ objectPosition: '50% 50%' }} />
        </figure>
      </section>

      <section className="pd-outcome">
        <h2>Outcome</h2>
        <p>{project.outcome}</p>
      </section>

      <nav className="pd-next" aria-label="Next project">
        <button type="button" className="pd-next-link" onClick={() => onOpen(next.slug)}>
          <span className="pd-next-label">Next project</span>
          <span className="pd-next-title">{next.title}</span>
          <span className="pd-next-arrow" aria-hidden="true">→</span>
        </button>
        <button type="button" className="pd-next-thumb" onClick={() => onOpen(next.slug)} aria-hidden="true" tabIndex={-1}>
          <img src={next.cover} alt="" />
        </button>
      </nav>
    </article>
  )
}
