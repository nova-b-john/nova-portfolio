import { useEffect, type CSSProperties, type ReactNode } from 'react'
import portrait from '../assets/about/portrait.png'
import sketch from '../assets/about/sketch.png'
import lilies from '../assets/lilies.jpg'
import watchlist from '../assets/about/watchlist.png'
import midSong from '../assets/about/mid-song.png'
import tabs from '../assets/about/tabs.png'

type Props = {
  useful: string[]
  steps: [string, string, string][]
}

/** Grid placement: desktop [col, span, row, height] on 12×15, phone the same on 8×18 (null hides it). */
type Place = [number, number, number, number]

type Item =
  | { kind: 'text'; lines: string[]; at: Place; m: Place }
  | { kind: 'photo'; src: string; alt: string; at: Place; m: Place | null }
  | { kind: 'swatch'; at: Place; m: Place | null }
  | { kind: 'glyph'; icon: keyof typeof glyphs; at: Place; m: Place | null }
  | { kind: 'note'; text: string; at: Place; m: Place }
  | { kind: 'tag'; text: string; at: Place; m: Place }

const glyphs: Record<string, ReactNode> = {
  cursor: <path d="M5 3l14 7-6 2-2 6z" fill="currentColor" />,
  sparkle: <path d="M12 2c.6 5 2.4 7.4 10 10-7.6 2.6-9.4 5-10 10-.6-5-2.4-7.4-10-10 7.6-2.6 9.4-5 10-10z" fill="currentColor" />,
  code: <path d="M8 6l-6 6 6 6M16 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />,
  note: (
    <path d="M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm11-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  ),
  pen: <path d="M3 21l3.5-1 11-11-2.5-2.5-11 11zM14 5l2.5-2.5 5 5L19 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />,
}

const items: Item[] = [
  { kind: 'text', lines: ['Problem', 'first,'], at: [2, 4, 2, 2], m: [1, 4, 2, 2] },
  { kind: 'photo', src: portrait, alt: 'Portrait of Nova, laughing', at: [7, 3, 2, 3], m: [6, 3, 1, 3] },
  { kind: 'glyph', icon: 'cursor', at: [11, 1, 3, 1], m: [5, 1, 4, 1] },
  { kind: 'swatch', at: [10, 1, 4, 1], m: null },
  { kind: 'swatch', at: [12, 1, 5, 1], m: [8, 1, 5, 1] },
  { kind: 'text', lines: ['Pixels', 'second.'], at: [5, 4, 6, 2], m: [4, 4, 6, 2] },
  { kind: 'photo', src: tabs, alt: 'A long list of open browser tabs', at: [10, 2, 6, 2], m: [6, 2, 9, 2] },
  { kind: 'swatch', at: [3, 1, 8, 1], m: [8, 1, 9, 1] },
  { kind: 'glyph', icon: 'sparkle', at: [4, 1, 9, 1], m: [3, 1, 9, 1] },
  { kind: 'photo', src: watchlist, alt: 'Friends cast in Halloween costumes', at: [7, 2, 9, 3], m: [1, 2, 10, 3] },
  { kind: 'photo', src: midSong, alt: 'A figure sitting alone by the sea', at: [11, 2, 9, 3], m: [1, 2, 14, 3] },
  { kind: 'note', text: 'a little obsessed with play', at: [2, 5, 10, 1], m: [3, 6, 11, 1] },
  { kind: 'text', lines: ['I learn by', 'building', 'the thing'], at: [2, 4, 11, 3], m: [4, 4, 12, 3] },
  { kind: 'glyph', icon: 'code', at: [8, 1, 12, 1], m: [8, 1, 13, 1] },
  { kind: 'text', lines: ['and seeing', 'what', 'breaks.'], at: [9, 4, 12, 3], m: [4, 4, 15, 3] },
  { kind: 'photo', src: sketch, alt: 'Close-up sketch of a face', at: [6, 2, 13, 2], m: null },
  { kind: 'glyph', icon: 'pen', at: [1, 1, 14, 1], m: [3, 1, 16, 1] },
  { kind: 'tag', text: 'nova. — product designer', at: [2, 5, 15, 1], m: [1, 6, 18, 1] },
  { kind: 'glyph', icon: 'note', at: [12, 1, 15, 1], m: [8, 1, 18, 1] },
]

function placeVars(at: Place, m: Place | null): CSSProperties {
  const [c, s, r, h] = at
  const [mc, ms, mr, mh] = m ?? at
  return { '--c': c, '--s': s, '--r': r, '--h': h, '--mc': mc, '--ms': ms, '--mr': mr, '--mh': mh } as CSSProperties
}

function Poster() {
  return (
    <figure className="ab-poster">
      <div className="ab-grid">
        {items.map((item, i) => {
          const style = placeVars(item.at, item.m)
          const hideM = item.m === null ? { 'data-hide-m': '' } : {}
          switch (item.kind) {
            case 'text':
              return (
                <div key={i} className="ab-cell ab-text" style={style}>
                  <p>
                    {item.lines.map((l) => (
                      <span key={l}>{l}</span>
                    ))}
                  </p>
                </div>
              )
            case 'photo':
              return (
                <div key={i} className="ab-cell ab-photo" style={style} {...hideM}>
                  <img src={item.src} alt={item.alt} loading="lazy" />
                </div>
              )
            case 'swatch':
              return (
                <div key={i} className="ab-cell ab-swatch" style={style} aria-hidden="true" {...hideM}>
                  <i />
                </div>
              )
            case 'glyph':
              return (
                <div key={i} className="ab-cell ab-glyph" style={style} aria-hidden="true" {...hideM}>
                  <svg viewBox="0 0 24 24">{glyphs[item.icon]}</svg>
                </div>
              )
            case 'note':
              return (
                <div key={i} className="ab-cell ab-note" style={style}>
                  <span>{item.text}</span>
                </div>
              )
            case 'tag':
              return (
                <div key={i} className="ab-cell ab-tag" style={style}>
                  <span>{item.text}</span>
                </div>
              )
          }
        })}
      </div>
    </figure>
  )
}

export default function AboutPage({ useful, steps }: Props) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <article className="pd cs ab" data-nav="dark" style={{ '--cs-accent': '#f2a9bc' } as CSSProperties}>
      <div className="ab-checker" aria-hidden="true" />
      <h1 className="ab-sr">About me</h1>
      <div className="ab-split" data-nav="light">
        <figure className="ab-side">
          <img src={lilies} alt="Lilies in warm light" />
        </figure>
        <Poster />
      </div>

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
