import { useEffect } from 'react'
import lilies from '../assets/lilies.jpg'

const EMAIL = 'hello.novab@gmail.com'
/** Banner with a notched tail and a fleur arrow tip. */
const RIBBON =
  'M10 13H236Q242 13 245 19Q250 9 264 6Q270 20 298 32Q270 44 264 58Q250 55 245 45Q242 51 236 51H10L24 32Z'
const INSTAGRAM = 'https://www.instagram.com/'

const CARDS = [
  {
    key: 'mail',
    href: `mailto:${EMAIL}`,
    external: false,
    tag: 'Replies fast',
    title: 'Mail',
    note: EMAIL,
    tone: 'mint',
    icon: (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="8" y="14" width="48" height="36" rx="5" />
        <path d="M10 18l22 17 22-17" />
      </svg>
    ),
  },
  {
    key: 'instagram',
    href: INSTAGRAM,
    external: true,
    tag: 'DMs open',
    title: 'Instagram',
    note: 'peek behind the screen',
    tone: 'pink',
    icon: (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="10" y="10" width="44" height="44" rx="13" />
        <circle cx="32" cy="32" r="10" />
        <circle cx="46" cy="18" r="2.4" className="ct-fill" />
      </svg>
    ),
  },
  {
    key: 'linkedin',
    href: 'https://www.linkedin.com/in/nova-b-john',
    external: true,
    tag: 'Work',
    title: 'LinkedIn',
    note: 'the grown-up version',
    tone: 'blue',
    icon: (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="10" y="10" width="44" height="44" rx="6" />
        <path d="M21 28v15M21 20v.5M30 43V28M30 34c0-4 3-6 6-6s6 2 6 6v9" />
      </svg>
    ),
  },
  {
    key: 'resume',
    href: '/resume.pdf',
    external: false,
    tag: 'PDF',
    title: 'Resume',
    note: 'two years, one page',
    tone: 'yellow',
    icon: (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M18 8h20l10 10v38H18z" />
        <path d="M38 8v10h10M25 30h18M25 38h18M25 46h11" />
      </svg>
    ),
  },
] as const

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="ct" data-nav="dark">
      <div className="ct-bricks ct-bricks-top" aria-hidden="true" />

      <section className="ct-stage">
        <div className="ct-art" aria-hidden="true">
          <img src={lilies} alt="" />
        </div>

        <div className="ct-copy">
          <p className="ct-script">psst, over here</p>
          <h1 className="ct-title">
            <span className="ct-l1">Let&rsquo;s make</span>
            <span className="ct-l2">the &mdash; next thing</span>
            <span className="ct-l3">together!</span>
          </h1>

          <a className="ct-ribbon" href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`}>
            <svg viewBox="0 0 310 64" aria-hidden="true">
              <path className="ct-ribbon-rim" d={RIBBON} />
              <path className="ct-ribbon-shape" d={RIBBON} />
              <text x="124" y="34" textAnchor="middle" dominantBaseline="central">
                SAY HELLO
              </text>
            </svg>
          </a>

          <ul className="ct-cards">
            {CARDS.map((c, i) => (
              <li key={c.key} className={`ct-card ct-card-${i + 1} ct-card-${c.tone}`}>
                <a
                  href={c.href}
                  {...(c.key === 'mail'
                    ? {}
                    : c.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : { download: 'Nova-B-John-Resume.pdf' })}
                >
                  <span className="ct-tape" aria-hidden="true" />
                  <span className="ct-card-tag">{c.tag}</span>
                  <span className="ct-card-icon">{c.icon}</span>
                  <span className="ct-card-title">{c.title}</span>
                  <span className="ct-card-note">{c.note}</span>
                  <span className="ct-card-line" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

      </section>

      <div className="ct-bricks ct-bricks-bottom" aria-hidden="true" />
    </main>
  )
}
