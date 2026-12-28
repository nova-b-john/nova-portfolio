import midSong from '../assets/aside/mid-song-sos.png'
import watchlist from '../assets/aside/watchlist-friends.jpg'
import vibeCoding from '../assets/aside/vibe-coding.png'
import linkedin from '../assets/aside/linkedin.jpg'
import tabsShot from '../assets/aside/tabs.png'

const cards = [
  { title: 'Too many tabs open, always exploring something new.', tone: '#86a6d7', rotate: -6, scale: 0.94, visual: 'tabs' as const, image: tabsShot },
  { title: 'My watchlist takes over once the work is done.', tone: '#f5522a', rotate: 5, scale: 1.1, visual: 'reel' as const, image: watchlist },
  { title: "Exploring LinkedIn for ideas, people and what's new.", tone: '#f482b5', rotate: -5, scale: 0.98, visual: 'network' as const, image: linkedin },
  { title: "If you catch me quiet, I'm probably mid-song.", tone: '#7b7748', rotate: 3, scale: 1.04, visual: 'music' as const, image: midSong },
  { title: 'Vibe coding prototypes to see what AI can really do.', tone: '#e9a93d', rotate: 7, scale: 1.14, visual: 'code' as const, image: vibeCoding },
]

function AsideVisual({ kind }: { kind: (typeof cards)[number]['visual'] }) {
  if (kind === 'tabs') {
    return (
      <svg className="aside-visual" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="200" height="220" fill="#5c0008" />
        <rect x="18" y="56" width="140" height="140" rx="10" fill="#fff3e6" />
        <rect x="32" y="40" width="140" height="140" rx="10" fill="#fdf9b5" />
        <rect x="46" y="24" width="140" height="140" rx="10" fill="#fbc3a6" />
        <circle cx="62" cy="46" r="5" fill="#f5522a" />
        <circle cx="78" cy="46" r="5" fill="#c4e04f" />
        <circle cx="94" cy="46" r="5" fill="#a9c7fb" />
      </svg>
    )
  }
  if (kind === 'reel') {
    return (
      <svg className="aside-visual" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="200" height="220" fill="#1a1410" />
        <rect x="22" y="48" width="156" height="110" rx="8" fill="#fff3e6" />
        <polygon points="84,78 126,103 84,128" fill="#e23d3d" />
        <circle cx="36" cy="34" r="6" fill="#f5522a" />
        <circle cx="164" cy="182" r="6" fill="#c4e04f" />
      </svg>
    )
  }
  if (kind === 'music') {
    return (
      <svg className="aside-visual" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="200" height="220" fill="#1a1410" />
        <rect x="48" y="36" width="18" height="120" fill="#fff3e6" />
        <circle cx="42" cy="156" r="28" fill="#f5522a" />
        <path d="M66 36c28 8 52 18 78 40v78c-26-14-50-24-78-28V36z" fill="#c4e04f" />
        <circle cx="158" cy="154" r="24" fill="#a9c7fb" />
      </svg>
    )
  }
  if (kind === 'network') {
    return (
      <svg className="aside-visual" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="200" height="220" fill="#0f2a44" />
        <line x1="60" y1="70" x2="140" y2="90" stroke="#7eb6ff" strokeWidth="3" />
        <line x1="60" y1="70" x2="100" y2="150" stroke="#7eb6ff" strokeWidth="3" />
        <line x1="140" y1="90" x2="100" y2="150" stroke="#7eb6ff" strokeWidth="3" />
        <line x1="140" y1="90" x2="160" y2="160" stroke="#7eb6ff" strokeWidth="3" />
        <circle cx="60" cy="70" r="18" fill="#fff3e6" />
        <circle cx="140" cy="90" r="22" fill="#a9c7fb" />
        <circle cx="100" cy="150" r="16" fill="#c4e04f" />
        <circle cx="160" cy="160" r="14" fill="#fbc3a6" />
      </svg>
    )
  }
  return (
    <svg className="aside-visual" viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="200" height="220" fill="#0f0f0f" />
      <text x="22" y="78" fill="#c4e04f" fontSize="16" fontFamily="ui-monospace, monospace">{'<nova />'}</text>
      <text x="22" y="112" fill="#a9c7fb" fontSize="15" fontFamily="ui-monospace, monospace">const vibe = true</text>
      <text x="22" y="146" fill="#f5522a" fontSize="16" fontFamily="ui-monospace, monospace">ship()</text>
    </svg>
  )
}

export default function AfterHoursDeck() {
  return (
    <div className="aside-deck">
      {cards.map((card) => (
        <article
          key={card.title}
          className="aside-card"
          style={{
            background: card.tone,
            ['--tilt' as string]: `${card.rotate}deg`,
            ['--tone' as string]: card.tone,
            ['--scale' as string]: card.scale,
          }}
        >
          <h3>{card.title}</h3>
          <div className="aside-media">
            {card.image ? (
              <img
                className={`aside-visual aside-photo${card.visual === 'reel' ? ' aside-photo-low' : ''}${card.visual === 'network' ? ' aside-photo-left' : ''}${card.visual === 'tabs' ? ' aside-photo-top' : ''}`}
                src={card.image}
                alt=""
              />
            ) : (
              <AsideVisual kind={card.visual} />
            )}
          </div>
        </article>
      ))}
    </div>
  )
}
