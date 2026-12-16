// Deterministic pseudo-random so illustrations are stable between renders.
export function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

// Jagged "torn paper" clip-path along the bottom (and optionally top) edge.
export function tornClip(seed: number, opts: { top?: boolean; amp?: number; steps?: number } = {}) {
  const { top = false, amp = 1.6, steps = 28 } = opts
  const r = rng(seed)
  const bottom: string[] = []
  for (let i = steps; i >= 0; i--) bottom.push(`${((i / steps) * 100).toFixed(2)}% ${(100 - r() * amp).toFixed(2)}%`)
  const topPts: string[] = []
  for (let i = 0; i <= steps; i++) topPts.push(`${((i / steps) * 100).toFixed(2)}% ${top ? (r() * amp).toFixed(2) : 0}%`)
  return `polygon(${topPts.join(',')},${bottom.join(',')})`
}
