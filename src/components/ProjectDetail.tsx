import { useEffect } from 'react'
import { type Project } from '../data/projects'
import PharmacyCaseStudy from './PharmacyCaseStudy'

type Props = {
  project: Project
  onNavigate?: (hash: string) => void
}

export default function ProjectDetail({ project, onNavigate }: Props) {
  if (project.slug === 'pharmacy-delivery') return <PharmacyCaseStudy project={project} onNavigate={onNavigate} />
  return <StandardDetail project={project} />
}

function StandardDetail({ project }: Props) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [project.slug])

  return (
    <article className="pd" data-nav="dark">
      <header className="pd-hero">
        <h1 className="pd-title">{project.title}</h1>
        <p className="pd-tagline">
          {project.lines[0]} {project.lines[1]} {project.lines[2]}
        </p>
      </header>

      <figure className="pd-cover">
        <img src={project.cover} alt="" />
      </figure>

      <dl className="pd-meta" style={{ ['--meta-cols' as string]: project.year ? 4 : 3 }}>
        <div>
          <dt>Role</dt>
          <dd>{project.role}</dd>
        </div>
        {project.year && (
          <div>
            <dt>Year</dt>
            <dd>{project.year}</dd>
          </div>
        )}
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
    </article>
  )
}
