import { rng } from './util'

export function WaterfallArt() {
  const r = rng(5)
  const greens = ['#1f5a2f', '#2f7a3a', '#4a9a44', '#6cb04e', '#8fc65a', '#15402a', '#3a8a4a']
  // foliage hugging both sides of the fall
  const blobs: { x: number; y: number; r: number; c: string }[] = []
  for (let i = 0; i < 170; i++) {
    const y = 20 + r() * 640
    const side = r() > 0.5 ? 1 : -1
    const spread = 70 + (y / 700) * 40
    const x = 260 + side * (spread + r() * 170 - 20) - (r() * 30 - 15)
    blobs.push({ x, y, r: 22 + r() * 40, c: greens[Math.floor(r() * greens.length)] })
  }
  blobs.sort((a, b) => a.y - b.y)

  const ledges = [120, 230, 340, 450, 560]
  return (
    <svg viewBox="0 0 520 760" role="img" aria-label="Illustration of a waterfall through a green forest with a pavilion and a boat">
      <defs>
        <linearGradient id="fall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#cfe6ee" />
        </linearGradient>
        <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3f3e8" stopOpacity="0" />
          <stop offset="1" stopColor="#f3f3e8" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9dcd8" />
          <stop offset="1" stopColor="#d9ecea" />
        </linearGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="2" /></filter>
      </defs>

      <rect y={620} width={520} height={140} fill="url(#lake)" />
      {blobs.map((b, i) => (
        <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={b.c} opacity={0.92} />
      ))}
      {/* highlights on foliage */}
      {blobs.filter((_, i) => i % 5 === 0).map((b, i) => (
        <circle key={`h${i}`} cx={b.x - b.r * 0.25} cy={b.y - b.r * 0.3} r={b.r * 0.35} fill="#b6dc7a" opacity={0.45} />
      ))}

      {/* rock walls */}
      <path d="M170 0 H 350 L 336 640 H 184 Z" fill="#2a5a46" />
      {ledges.map((y, i) => (
        <path key={i} d={`M${176 - i * 2} ${y} q 40 -22 84 -10 q 44 -12 84 10 v 22 h -168 Z`} fill="#3c7a52" />
      ))}

      {/* water */}
      <path d="M200 0 H 320 L 330 120 L 340 230 L 346 340 L 352 450 L 358 560 L 370 650 H 150 L 162 560 L 168 450 L 174 340 L 180 230 L 190 120 Z" fill="url(#fall)" />
      <g stroke="#bcd9e2" strokeWidth={2} opacity={0.8} fill="none">
        {Array.from({ length: 14 }, (_, i) => {
          const x = 205 + i * 8.5
          return <path key={i} d={`M${x} 0 C ${x + (i % 3) - 1} 200, ${x - 4 + (i % 4)} 400, ${x + (i % 2 ? -3 : 3) + (i - 7) * 1.4} 640`} />
        })}
      </g>
      {ledges.map((y, i) => (
        <g key={i}>
          <ellipse cx={260} cy={y + 14} rx={92 + i * 4} ry={10} fill="#fff" opacity={0.95} />
          <ellipse cx={260} cy={y + 20} rx={70 + i * 4} ry={6} fill="#dff0f3" />
        </g>
      ))}
      <ellipse cx={260} cy={650} rx={130} ry={26} fill="#fff" opacity={0.9} filter="url(#soft)" />

      {/* pavilion */}
      <g transform="translate(402 238)">
        <rect x={-34} y={0} width={68} height={34} fill="#7a4a2a" />
        <rect x={-26} y={8} width={52} height={26} fill="#f3e6bd" />
        <path d="M-52 4 L0 -34 L52 4 Q 0 -6 -52 4 Z" fill="#b5442a" />
        <path d="M-40 -2 L0 -28 L40 -2" stroke="#7a2a18" strokeWidth={2} fill="none" />
        <rect x={-34} y={0} width={4} height={34} fill="#5a3018" />
        <rect x={30} y={0} width={4} height={34} fill="#5a3018" />
      </g>

      {/* boat */}
      <g transform="translate(262 700)">
        <ellipse cx={0} cy={10} rx={46} ry={7} fill="#fff" opacity={0.7} />
        <path d="M-44 0 Q 0 22 44 0 L 34 -8 H -34 Z" fill="#2a2a3a" />
        <path d="M-24 -8 q 0 -22 24 -22 q 24 0 24 22 Z" fill="#7a4a2a" />
        <circle cx={-6} cy={-34} r={5} fill="#c98a5a" />
        <path d="M-10 -28 h 8 l 2 14 h -12 Z" fill="#e8452c" />
      </g>
      <rect width={520} height={760} fill="url(#mist)" opacity={0.55} />
    </svg>
  )
}

export function GrassArt() {
  const r = rng(77)
  const blades = Array.from({ length: 360 }, (_, i) => {
    const x = (i / 360) * 1440 + (r() * 10 - 5)
    const h = 60 + r() * 130
    const lean = (r() - 0.5) * 50
    const c = ['#3c7a2f', '#5a9a3a', '#7ab648', '#2f6a2a', '#8fc65a'][Math.floor(r() * 5)]
    return { x, h, lean, c, w: 2.5 + r() * 3 }
  })
  const poppies = Array.from({ length: 22 }, () => ({ x: 40 + r() * 1360, h: 110 + r() * 110, s: 0.7 + r() * 0.8, lean: (r() - 0.5) * 26 }))
  return (
    <svg viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {blades.map((b, i) => (
        <path key={i} d={`M${b.x - b.w} 260 Q ${b.x + b.lean * 0.3} ${260 - b.h * 0.6} ${b.x + b.lean} ${260 - b.h} Q ${b.x + b.lean * 0.3 + b.w} ${260 - b.h * 0.5} ${b.x + b.w} 260 Z`} fill={b.c} />
      ))}
      {poppies.map((p, i) => (
        <g key={i}>
          <path d={`M${p.x} 260 Q ${p.x + p.lean * 0.4} ${260 - p.h * 0.5} ${p.x + p.lean} ${260 - p.h}`} stroke="#3c7a2f" strokeWidth={2.4} fill="none" />
          <g transform={`translate(${p.x + p.lean} ${260 - p.h}) scale(${p.s})`}>
            <ellipse cx={-5} cy={0} rx={7} ry={9} fill="#e8452c" />
            <ellipse cx={5} cy={0} rx={7} ry={9} fill="#d93a22" />
            <ellipse cx={0} cy={-4} rx={7} ry={8} fill="#f0553a" />
            <circle cx={0} cy={1} r={2.2} fill="#2b1a1a" />
          </g>
        </g>
      ))}
    </svg>
  )
}

export function Burst({ className }: { className?: string }) {
  const pts: string[] = []
  const n = 14
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2
    const rad = i % 2 ? 14 : 30
    pts.push(`${(32 + Math.cos(a) * rad).toFixed(1)},${(32 + Math.sin(a) * rad).toFixed(1)}`)
  }
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <polygon points={pts.join(' ')} fill="#e8452c" />
      <circle cx={32} cy={32} r={9} fill="#f4c542" />
    </svg>
  )
}

export function Blossom({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cx={32} cy={16} rx={7} ry={14} fill={i % 2 ? '#ee8fae' : '#f6b3c6'} transform={`rotate(${i * 45} 32 32)`} />
      ))}
      <circle cx={32} cy={32} r={6} fill="#f4c542" />
    </svg>
  )
}

/* Red line sketches used on the sticky notes in "Get to know me" */
const sk = { fill: 'none', stroke: '#e8452c', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export function SketchTabs() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" {...sk}>
      <rect x={30} y={26} width={72} height={46} rx={4} />
      <path d="M22 18 H 94 V 22 M14 10 H 86 V 14" />
      <path d="M40 42 H 90 M40 54 H 76" />
    </svg>
  )
}
export function SketchForest() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" {...sk}>
      <path d="M12 78 L40 28 L56 52 L72 34 L108 78 Z" />
      <path d="M40 28 l-6 12 M72 34 l-4 8" />
      <circle cx={86} cy={20} r={7} />
      <path d="M26 78 q 6 -14 14 -14 M84 78 q 4 -10 12 -10" />
    </svg>
  )
}
export function SketchClapper() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" {...sk}>
      <rect x={20} y={38} width={80} height={38} rx={3} />
      <path d="M20 38 L 28 16 L 100 24 L 100 38 M44 20 l -8 18 M64 22 l -8 16 M84 24 l -8 14" />
      <path d="M52 50 L 74 58 L 52 68 Z" />
    </svg>
  )
}
export function SketchCode() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" {...sk}>
      <path d="M44 24 L 22 46 L 44 68 M76 24 L 98 46 L 76 68 M66 18 L 54 74" />
      <path d="M92 10 q 10 4 14 14 M96 2 q 14 6 20 20" strokeWidth={2} />
    </svg>
  )
}
