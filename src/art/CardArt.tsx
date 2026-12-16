import { rng } from './util'

const W = 300
const H = 330

function Svg({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

export function KokoArt() {
  const r = rng(11)
  const colors = ['#c4e04f', '#9fae10', '#c4e04f', '#9fae10', '#9fae10', '#9fae10', '#9fae10', '#9fae10']
  const bands = Array.from({ length: 9 }, (_, i) => {
    const y = 40 + i * 34
    const a = 14 + r() * 18
    const dir = i % 2 ? 1 : -1
    return (
      <path
        key={i}
        d={`M-10 ${y} C 60 ${y - a * dir}, 120 ${y + a * dir}, 190 ${y - a * 0.4 * dir} S 290 ${y + a * dir} 320 ${y} V ${H + 10} H -10 Z`}
        fill={colors[i % colors.length]}
      />
    )
  })
  const dots = Array.from({ length: 40 }, (_, i) => (
    <circle key={i} cx={r() * W} cy={50 + r() * 270} r={1.6 + r() * 1.8} fill={i % 3 ? '#f5522a' : '#fdf9b5'} opacity={0.8} />
  ))
  return (
    <Svg label="Terraced spice estate">
      <rect width={W} height={H} fill="#c4e04f" />
      {bands}
      <g opacity={0.35} stroke="#5c0008" strokeWidth={1}>
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={`M${-10 + i * 24} ${H} q 10 -60 40 -140`} fill="none" />
        ))}
      </g>
      {dots}
      <g transform="translate(212 188)">
        <circle cx={0} cy={-18} r={6} fill="#f5522a" />
        <path d="M-8 -12 h16 l4 26 h-24 Z" fill="#f5522a" />
        <path d="M-10 -22 q10 -12 20 0 Z" fill="#fdf9b5" />
      </g>
    </Svg>
  )
}

export function LazzaArt() {
  return (
    <Svg label="Hills with an ice-cream factory">
      <defs>
        <linearGradient id="lzSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9c7fb" />
          <stop offset="1" stopColor="#fff3e6" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#lzSky)" />
      <circle cx={236} cy={70} r={26} fill="#fdf9b5" opacity={0.9} />
      <g fill="#fff3e6" opacity={0.85}>
        <ellipse cx={70} cy={60} rx={34} ry={10} />
        <ellipse cx={92} cy={52} rx={22} ry={9} />
        <ellipse cx={190} cy={110} rx={28} ry={8} />
      </g>
      <path d="M-10 200 C 40 120 130 110 190 190 S 280 190 320 170 V 340 H -10 Z" fill="#fbc3a6" />
      <path d="M-10 230 C 60 170 140 180 210 230 S 290 220 320 210 V 340 H -10 Z" fill="#c4e04f" />
      <path d="M-10 270 C 80 230 150 260 320 240 V 340 H -10 Z" fill="#c4e04f" />
      {/* factory */}
      <g transform="translate(120 160)">
        <rect x={0} y={20} width={64} height={38} fill="#f5522a" />
        <path d="M-4 20 L16 4 L36 20 L56 4 L68 20 Z" fill="#f5522a" />
        <rect x={50} y={-14} width={10} height={34} fill="#fbc3a6" />
        <rect x={9} y={32} width={10} height={14} fill="#fff3e6" />
        <rect x={28} y={32} width={10} height={14} fill="#fff3e6" />
        <rect x={47} y={32} width={10} height={14} fill="#fff3e6" />
        <path d="M54 -20 q 6 -10 14 -6 q 8 -8 14 -2" stroke="#fff3e6" strokeWidth={4} fill="none" opacity={0.8} strokeLinecap="round" />
      </g>
      <path d="M60 330 C 100 290 140 280 150 230" stroke="#fdf9b5" strokeWidth={8} fill="none" strokeLinecap="round" />
      <g fill="#9fae10">
        {[40, 62, 250, 272].map((x, i) => (
          <g key={i} transform={`translate(${x} ${i < 2 ? 250 : 236})`}>
            <rect x={-1.5} y={0} width={3} height={14} fill="#9fae10" />
            <circle cx={0} cy={-4} r={11} />
          </g>
        ))}
      </g>
    </Svg>
  )
}

export function D2DArt() {
  return (
    <Svg label="Coastal road with a delivery van">
      <defs>
        <linearGradient id="dSea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5f93c2" />
          <stop offset="1" stopColor="#5050c8" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="#fff3e6" />
      <rect y={60} width={W} height={150} fill="url(#dSea)" />
      <path d="M0 100 C 70 90 150 120 300 96 V 120 H 0 Z" fill="#fff3e6" opacity={0.25} />
      <path d="M170 60 C 215 54 270 66 300 60 V 70 C 260 78 210 72 170 74 Z" fill="#9fae10" />
      <g fill="#fff3e6" opacity={0.9}>
        <ellipse cx={60} cy={34} rx={36} ry={10} />
        <ellipse cx={86} cy={26} rx={24} ry={9} />
      </g>
      <path d="M-10 190 C 60 170 140 200 190 160 S 290 90 320 100 V 340 H -10 Z" fill="#9fae10" />
      <path d="M-10 240 C 70 215 150 250 210 205 S 290 150 320 150 V 340 H -10 Z" fill="#c4e04f" />
      <path d="M20 340 C 90 290 150 280 200 240 S 260 190 310 180" stroke="#fff3e6" strokeWidth={20} fill="none" strokeLinecap="round" />
      <path d="M20 340 C 90 290 150 280 200 240 S 260 190 310 180" stroke="#fbc3a6" strokeWidth={2} strokeDasharray="8 8" fill="none" />
      {/* van */}
      <g transform="translate(150 262) rotate(-26)">
        <rect x={-18} y={-14} width={36} height={22} rx={4} fill="#fff3e6" stroke="#d8a4e4" />
        <rect x={6} y={-10} width={10} height={9} fill="#a9c7fb" />
        <rect x={-14} y={-8} width={14} height={4} fill="#f5522a" />
        <circle cx={-9} cy={9} r={4.5} fill="#5c0008" />
        <circle cx={10} cy={9} r={4.5} fill="#5c0008" />
      </g>
      <g fill="#fff3e6">
        <path d="M40 140 l10 -6 l10 6 l-3 4 h-14 Z" />
        <path d="M120 120 l8 -5 l8 5 l-2 3 h-12 Z" />
      </g>
    </Svg>
  )
}

export function VQArt() {
  const bricks = Array.from({ length: 6 }, (_, row) =>
    Array.from({ length: 5 }, (_, col) => (
      <rect key={`${row}-${col}`} x={150 + col * 26 + (row % 2) * 8} y={178 + row * 22} width={24} height={20} fill={(row + col) % 3 === 0 ? '#f5522a' : '#f5522a'} />
    ))
  )
  return (
    <Svg label="Crane over a building site">
      <defs>
        <linearGradient id="vqSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9c7fb" />
          <stop offset="1" stopColor="#fff3e6" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#vqSky)" />
      <g fill="#fff3e6" opacity={0.95}>
        <ellipse cx={230} cy={60} rx={50} ry={14} />
        <ellipse cx={260} cy={48} rx={30} ry={12} />
        <ellipse cx={60} cy={150} rx={44} ry={12} />
        <ellipse cx={90} cy={140} rx={26} ry={10} />
      </g>
      {/* crane */}
      <g stroke="#c4e04f" strokeWidth={4} fill="none">
        <path d="M70 330 V 40" strokeWidth={10} />
        <path d="M30 56 H 250" strokeWidth={7} />
        <path d="M70 40 L 30 56 M70 40 L 250 56" />
        <path d="M70 330 L 70 40" strokeDasharray="1 14" strokeWidth={12} stroke="#9fae10" />
      </g>
      <path d="M200 58 V 120" stroke="#5c0008" strokeWidth={2} />
      <rect x={190} y={120} width={20} height={12} fill="#f5522a" />
      <rect x={44} y={48} width={20} height={14} fill="#c4e04f" stroke="#9fae10" />
      {/* building */}
      <rect x={140} y={170} width={140} height={160} fill="#f5522a" />
      {bricks}
      <g stroke="#c4e04f" strokeWidth={2}>
        {[150, 190, 230, 270].map((x) => (
          <path key={x} d={`M${x} 120 V 330`} />
        ))}
        {[130, 150, 170].map((y) => (
          <path key={y} d={`M150 ${y} H 270`} />
        ))}
      </g>
      <rect y={300} width={W} height={40} fill="#fbc3a6" />
      <rect y={300} width={W} height={5} fill="#c4e04f" />
    </Svg>
  )
}

export function HostelArt() {
  const r = rng(99)
  const windows = Array.from({ length: 5 }, (_, row) =>
    Array.from({ length: 5 }, (_, col) => (
      <rect key={`${row}-${col}`} x={86 + col * 28} y={140 + row * 32} width={16} height={20} fill={r() > 0.25 ? '#c4e04f' : '#f5522a'} />
    ))
  )
  const burst = (cx: number, cy: number, rad: number, c: string) => (
    <g stroke={c} strokeWidth={2.5} strokeLinecap="round">
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2
        return <line key={i} x1={cx + Math.cos(a) * rad * 0.35} y1={cy + Math.sin(a) * rad * 0.35} x2={cx + Math.cos(a) * rad} y2={cy + Math.sin(a) * rad} />
      })}
    </g>
  )
  return (
    <Svg label="Hostel building at night with fireworks">
      <defs>
        <linearGradient id="hsSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5050c8" />
          <stop offset="1" stopColor="#5050c8" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#hsSky)" />
      <g fill="#fff3e6" opacity={0.8}>
        {Array.from({ length: 26 }, (_, i) => (
          <circle key={i} cx={r() * W} cy={r() * 160} r={0.8 + r() * 1.2} />
        ))}
      </g>
      <path d="M232 36 a22 22 0 1 0 24 30 a17 17 0 1 1 -24 -30 Z" fill="#fbc3a6" />
      {burst(70, 60, 30, '#fbc3a6')}
      {burst(200, 78, 24, '#c4e04f')}
      {burst(130, 36, 18, '#a9c7fb')}
      <rect x={70} y={118} width={160} height={190} fill="#f5522a" />
      <rect x={62} y={108} width={176} height={14} fill="#f5522a" />
      {windows}
      <rect x={138} y={282} width={24} height={26} fill="#5c0008" />
      <rect y={306} width={W} height={34} fill="#5050c8" />
      <g fill="#c4e04f">
        {[30, 262].map((x) => (
          <g key={x}>
            <rect x={x} y={278} width={3} height={28} fill="#9fae10" />
            <circle cx={x + 1.5} cy={276} r={6} />
          </g>
        ))}
      </g>
    </Svg>
  )
}

function Cow({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-20} y={-14} width={40} height={22} rx={8} fill="#fff3e6" />
      <path d="M-12 -14 q 6 -2 8 6 q -6 4 -10 -2 Z M6 -10 q 8 -2 9 6 q -8 4 -11 -2 Z" fill="#5c0008" />
      <rect x={-18} y={6} width={5} height={13} fill="#fff3e6" />
      <rect x={-8} y={6} width={5} height={13} fill="#fff3e6" />
      <rect x={6} y={6} width={5} height={13} fill="#fff3e6" />
      <rect x={14} y={6} width={5} height={13} fill="#fff3e6" />
      <rect x={17} y={-22} width={15} height={15} rx={5} fill="#fff3e6" />
      <rect x={25} y={-12} width={8} height={7} rx={2} fill="#fbc3a6" />
      <rect x={19} y={-25} width={4} height={5} fill="#5c0008" />
      <circle cx={22} cy={-17} r={1.3} fill="#5c0008" />
    </g>
  )
}

export function JeevaArt() {
  return (
    <Svg label="Cows grazing on green hills at sunrise">
      <defs>
        <linearGradient id="jvSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5522a" />
          <stop offset="1" stopColor="#fbc3a6" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#jvSky)" />
      <circle cx={210} cy={96} r={30} fill="#fdf9b5" opacity={0.9} />
      <g fill="#fff3e6" opacity={0.6}>
        <ellipse cx={70} cy={70} rx={40} ry={9} />
        <ellipse cx={120} cy={110} rx={30} ry={7} />
      </g>
      <path d="M-10 150 C 80 100 160 130 320 100 V 340 H -10 Z" fill="#9fae10" />
      <path d="M-10 200 C 90 150 190 200 320 160 V 340 H -10 Z" fill="#9fae10" />
      <path d="M-10 260 C 100 220 200 270 320 230 V 340 H -10 Z" fill="#c4e04f" />
      <Cow x={80} y={206} s={0.9} />
      <Cow x={210} y={246} s={1.2} />
      <Cow x={150} y={290} s={1.05} />
      <g stroke="#9fae10" strokeWidth={3}>
        <path d="M0 176 H 60 M10 168 V 190 M40 168 V 190" />
      </g>
    </Svg>
  )
}

export function FrameArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a designer's desk by a window">
      <defs>
        <linearGradient id="frSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5f93c2" />
          <stop offset="1" stopColor="#a9c7fb" />
        </linearGradient>
      </defs>
      <rect width={400} height={300} fill="#fbc3a6" />
      <rect x={70} y={20} width={260} height={170} fill="url(#frSky)" />
      <g fill="#fff3e6" opacity={0.9}>
        <ellipse cx={130} cy={70} rx={36} ry={10} />
        <ellipse cx={270} cy={50} rx={30} ry={9} />
      </g>
      <path d="M70 190 C 120 120 180 150 220 130 S 300 110 330 140 V 190 Z" fill="#5f93c2" />
      <path d="M70 20 H 330 M200 20 V 190" stroke="#5050c8" strokeWidth={6} />
      {/* curtains */}
      <path d="M30 0 H 100 C 90 60 110 120 80 210 H 30 Z" fill="#f5522a" />
      <path d="M370 0 H 300 C 310 60 290 120 320 210 H 370 Z" fill="#f5522a" />
      <path d="M50 0 V 210 M70 0 C 70 60 80 120 66 210" stroke="#f5522a" strokeWidth={3} fill="none" />
      <path d="M350 0 V 210 M330 0 C 330 60 320 120 334 210" stroke="#f5522a" strokeWidth={3} fill="none" />
      {/* desk */}
      <rect y={200} width={400} height={100} fill="#f5522a" />
      <rect y={196} width={400} height={10} fill="#9fae10" />
      {/* monitor */}
      <rect x={140} y={120} width={130} height={84} rx={6} fill="#5c0008" />
      <rect x={146} y={126} width={118} height={70} rx={3} fill="#fff3e6" />
      <rect x={152} y={132} width={34} height={58} fill="#a9c7fb" />
      <rect x={192} y={132} width={66} height={14} fill="#c4e04f" />
      <rect x={192} y={152} width={30} height={38} fill="#fbc3a6" />
      <rect x={226} y={152} width={32} height={38} fill="#a9c7fb" />
      <rect x={196} y={204} width={22} height={10} fill="#5c0008" />
      {/* mug */}
      <rect x={298} y={168} width={26} height={30} rx={4} fill="#fff3e6" />
      <path d="M324 176 q 12 4 0 14" stroke="#fff3e6" strokeWidth={4} fill="none" />
      <path d="M306 160 q -4 -8 2 -14 M316 160 q -4 -8 2 -14" stroke="#fff3e6" strokeWidth={2} fill="none" opacity={0.8} />
      {/* plant */}
      <path d="M96 196 q -20 -40 6 -60 q 6 30 -2 60 Z" fill="#9fae10" />
      <path d="M96 196 q 16 -34 -2 -56 q -12 30 2 56 Z" fill="#9fae10" />
      <rect x={84} y={190} width={26} height={14} rx={3} fill="#f5522a" />
    </svg>
  )
}
