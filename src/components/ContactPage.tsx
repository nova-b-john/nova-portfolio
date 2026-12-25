import { useEffect } from 'react'
import lilies from '../assets/lilies.jpg'

const EMAIL = 'hello.novab@gmail.com'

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
            <svg viewBox="0 0 300 56" aria-hidden="true">
              <path
                className="ct-ribbon-shape"
                d="M10 8H232L250 2L246 18L292 28L246 38L250 54L232 48H10L24 28Z"
              />
              <text x="128" y="29" textAnchor="middle" dominantBaseline="central">
                SAY HELLO
              </text>
            </svg>
          </a>

          <ul className="ct-tags">
            <li className="ct-tag ct-tag-1">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li className="ct-tag ct-tag-2">
              <a href="https://www.linkedin.com/in/nova-b-john" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
            </li>
            <li className="ct-tag ct-tag-3">
              <a href="/resume.pdf" download="Nova-B-John-Resume.pdf">
                Resume ↓
              </a>
            </li>
          </ul>
        </div>

        <svg className="ct-stamp" viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <path id="ct-stamp-path" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
          </defs>
          <circle cx="60" cy="60" r="58" className="ct-stamp-disc" />
          <text className="ct-stamp-text">
            <textPath href="#ct-stamp-path" textLength="286" lengthAdjust="spacing">
              open to new work · say hi · open to new work · say hi ·
            </textPath>
          </text>
          <text x="60" y="61" textAnchor="middle" dominantBaseline="central" className="ct-stamp-star">
            ✶
          </text>
        </svg>
      </section>

      <div className="ct-bricks ct-bricks-bottom" aria-hidden="true" />
    </main>
  )
}
