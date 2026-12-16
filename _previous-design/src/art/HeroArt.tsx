import { rng } from './util'

function Leaf({ cx, cy, r, ry, rot, id, tone }: { cx: number; cy: number; r: number; ry: number; rot: number; id: number; tone: number }) {
  const veins = 26
  const rand = rng(id * 31 + 7)
  const lines = Array.from({ length: veins }, (_, i) => {
    const a = (i / veins) * Math.PI * 2
    const len = 0.78 + rand() * 0.2
    return <line key={i} x1={0} y1={0} x2={Math.cos(a) * r * len} y2={Math.sin(a) * ry * len} />
  })
  // notch in the leaf like a lotus leaf
  const notch = rand() * 360
  const dark = ['#1b3f9a', '#23479f', '#2a55b0', '#1f4aa8'][tone % 4]
  const light = ['#79a2dc', '#8db2e4', '#6e9ad8', '#9bbbe6'][tone % 4]
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      <ellipse cx={4} cy={6} rx={r * 1.02} ry={ry * 1.02} fill="#9db7d8" opacity={0.35} />
      <ellipse rx={r} ry={ry} fill={`url(#leaf${tone % 4})`} />
      <ellipse rx={r * 0.92} ry={ry * 0.92} fill="none" stroke={light} strokeWidth={2} opacity={0.5} strokeDasharray="6 5" />
      <g stroke={light} strokeWidth={1.1} opacity={0.55} strokeLinecap="round">
        {lines}
      </g>
      <circle r={r * 0.07} fill={dark} />
      <path d={`M0 0 L${Math.cos((notch * Math.PI) / 180) * r * 1.1} ${Math.sin((notch * Math.PI) / 180) * ry * 1.1}`} stroke="#eaf1f7" strokeWidth={r * 0.06} opacity={0.9} />
    </g>
  )
}

function Lotus({ x, y, s, rot = 0 }: { x: number; y: number; s: number; rot?: number }) {
  const petals = Array.from({ length: 10 }, (_, i) => (i / 10) * 360)
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx={3} cy={5} rx={34} ry={30} fill="#7d94c4" opacity={0.25} />
      {petals.map((a, i) => (
        <ellipse key={i} cx={0} cy={-18} rx={8.5} ry={19} fill={i % 2 ? '#ee9bb5' : '#f6b9cb'} stroke="#e57c9d" strokeWidth={0.8} transform={`rotate(${a})`} />
      ))}
      {petals.map((a, i) => (
        <ellipse key={`i${i}`} cx={0} cy={-10} rx={5} ry={11} fill={i % 2 ? '#f8d0dc' : '#fbe3ea'} transform={`rotate(${a + 18})`} />
      ))}
      <circle r={5} fill="#f4c542" />
      <circle r={2.4} fill="#e99a1e" />
    </g>
  )
}

function Koi({ x, y, s, rot, flip = 1 }: { x: number; y: number; s: number; rot: number; flip?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * flip} ${s})`}>
      {/* shadow */}
      <ellipse cx={4} cy={9} rx={44} ry={13} fill="#7e9fb8" opacity={0.25} />
      {/* tail */}
      <path d="M-34 0 C-52 -12 -68 -14 -78 -8 C-70 -2 -70 4 -78 10 C-66 16 -50 12 -34 2 Z" fill="#f08a52" stroke="#e1532c" strokeWidth={1} />
      {/* pectoral fins */}
      <path d="M8 -9 C16 -24 30 -26 34 -22 C26 -14 20 -8 14 -6 Z" fill="#f7a272" stroke="#e1532c" strokeWidth={0.8} />
      <path d="M8 9 C16 24 30 26 34 22 C26 14 20 8 14 6 Z" fill="#f7a272" stroke="#e1532c" strokeWidth={0.8} />
      {/* body */}
      <path d="M-40 0 C-34 -13 -8 -15 18 -12 C38 -9 50 -3 52 0 C50 3 38 9 18 12 C-8 15 -34 13 -40 0 Z" fill="#fbf3e6" stroke="#e1532c" strokeWidth={1} />
      <path d="M-20 -13 C-6 -16 8 -14 14 -11 C8 -4 -6 -2 -18 -6 Z" fill="#e8472a" />
      <path d="M22 -10 C34 -8 42 -4 46 0 C38 -2 30 -1 24 -4 Z" fill="#ee6d3a" />
      <path d="M-30 4 C-22 10 -10 12 0 9 C-6 4 -18 2 -30 4 Z" fill="#ee6d3a" />
      <circle cx={40} cy={-3} r={1.6} fill="#2b2b2b" />
    </g>
  )
}

export default function HeroArt() {
  const r = rng(42)
  const wash = Array.from({ length: 14 }, (_, i) => ({
    cx: r() * 1440,
    cy: 80 + r() * 700,
    rx: 160 + r() * 260,
    ry: 80 + r() * 160,
    o: 0.18 + r() * 0.25,
    c: ['#bcd3ea', '#cfe0ee', '#a9c4e3', '#dfe9f2'][i % 4],
  }))

  const leaves = [
    { cx: 90, cy: 120, r: 120, ry: 100, rot: 20, t: 0 },
    { cx: 300, cy: 180, r: 135, ry: 112, rot: -15, t: 1 },
    { cx: 520, cy: 140, r: 105, ry: 90, rot: 40, t: 2 },
    { cx: 120, cy: 360, r: 150, ry: 125, rot: 10, t: 3 },
    { cx: 380, cy: 400, r: 125, ry: 108, rot: -30, t: 1 },
    { cx: 600, cy: 360, r: 95, ry: 80, rot: 15, t: 0 },
    { cx: 760, cy: 190, r: 70, ry: 58, rot: 5, t: 2 },
    { cx: 70, cy: 610, r: 110, ry: 90, rot: -10, t: 2 },
    { cx: 280, cy: 620, r: 130, ry: 106, rot: 25, t: 0 },
    { cx: 520, cy: 600, r: 100, ry: 84, rot: -20, t: 3 },
    { cx: 700, cy: 540, r: 76, ry: 62, rot: 30, t: 1 },
    { cx: 200, cy: 800, r: 100, ry: 80, rot: 0, t: 1 },
    { cx: 430, cy: 790, r: 90, ry: 70, rot: 12, t: 2 },
  ]

  const ripples = [
    { cx: 1010, cy: 420, rx: 90, ry: 30 },
    { cx: 1010, cy: 420, rx: 140, ry: 46 },
    { cx: 930, cy: 560, rx: 60, ry: 20 },
    { cx: 1190, cy: 300, rx: 70, ry: 24 },
  ]

  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Watercolour pond with lotus leaves, pink lotus flowers and koi">
      <defs>
        <linearGradient id="pond" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e8eff5" />
          <stop offset="0.5" stopColor="#dbe7f1" />
          <stop offset="1" stopColor="#eef3f4" />
        </linearGradient>
        <linearGradient id="fadeBottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.82" stopColor="#f3f3e8" stopOpacity="0" />
          <stop offset="1" stopColor="#f3f3e8" stopOpacity="1" />
        </linearGradient>
        {['#1b3f9a', '#23479f', '#2a55b0', '#1f4aa8'].map((c, i) => (
          <radialGradient key={i} id={`leaf${i}`} cx="0.5" cy="0.5" r="0.55">
            <stop offset="0" stopColor={c} />
            <stop offset="0.7" stopColor={['#3a68bd', '#4a78c8', '#3d6bc0', '#5584cf'][i]} />
            <stop offset="1" stopColor={['#8fb2e2', '#9dbde8', '#86aade', '#a8c5ec'][i]} />
          </radialGradient>
        ))}
        <filter id="blur40" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="38" />
        </filter>
        <filter id="paper">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
          <feColorMatrix values="0 0 0 0 0.4  0 0 0 0 0.45  0 0 0 0 0.5  0 0 0 0.07 0" />
        </filter>
      </defs>

      <rect width="1440" height="900" fill="url(#pond)" />
      <g filter="url(#blur40)">
        {wash.map((w, i) => (
          <ellipse key={i} cx={w.cx} cy={w.cy} rx={w.rx} ry={w.ry} fill={w.c} opacity={w.o} />
        ))}
      </g>

      {/* ripples */}
      <g fill="none" stroke="#fff" strokeWidth={2} opacity={0.75}>
        {ripples.map((p, i) => (
          <ellipse key={i} cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} />
        ))}
      </g>

      {/* koi */}
      <Koi x={1080} y={360} s={1.25} rot={-35} />
      <Koi x={1010} y={470} s={1.35} rot={160} flip={-1} />
      <Koi x={1230} y={470} s={0.95} rot={-80} />
      <Koi x={930} y={590} s={0.75} rot={20} />
      <Koi x={1330} y={250} s={0.6} rot={140} />

      {leaves.map((l, i) => (
        <Leaf key={i} id={i + 1} cx={l.cx} cy={l.cy} r={l.r} ry={l.ry} rot={l.rot} tone={l.t} />
      ))}

      {/* lotus flowers */}
      <Lotus x={140} y={235} s={1.5} rot={10} />
      <Lotus x={430} y={260} s={1.15} rot={-20} />
      <Lotus x={70} y={470} s={0.9} rot={30} />
      <Lotus x={560} y={500} s={1.05} rot={0} />
      <Lotus x={330} y={540} s={0.8} rot={40} />
      <Lotus x={650} y={250} s={0.7} rot={-10} />

      {/* small buds */}
      {[[690, 430], [780, 330], [250, 720], [610, 700], [820, 640]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse rx={7} ry={11} fill="#e57c9d" transform="rotate(-18)" />
          <ellipse rx={5} ry={9} fill="#f4b3c6" transform="rotate(16)" />
        </g>
      ))}

      <rect width="1440" height="900" filter="url(#paper)" />
      <rect width="1440" height="900" fill="url(#fadeBottom)" />
    </svg>
  )
}
