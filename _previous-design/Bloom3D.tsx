import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* A chunky 3D blossom you can grab and spin. Drag to rotate, release to let it
   coast with inertia; it settles back into a slow idle spin. Double-click to flip it. */

function blossomShape(petals = 12, outer = 1, inner = 0.74) {
  const s = new THREE.Shape()
  const n = petals * 2
  const pts: THREE.Vector2[] = []
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    const r = i % 2 === 0 ? outer : inner
    pts.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r))
  }
  // smooth, rounded petals via quadratic curves through midpoints
  const mid = (a: THREE.Vector2, b: THREE.Vector2) => new THREE.Vector2((a.x + b.x) / 2, (a.y + b.y) / 2)
  const start = mid(pts[n - 1], pts[0])
  s.moveTo(start.x, start.y)
  for (let i = 0; i < n; i++) {
    const p = pts[i]
    const m = mid(p, pts[(i + 1) % n])
    s.quadraticCurveTo(p.x, p.y, m.x, m.y)
  }
  return s
}

function Flower({ drag }: { drag: React.MutableRefObject<{ down: boolean; vx: number; vy: number; dx: number; dy: number }> }) {
  const group = useRef<THREE.Group>(null)
  const geo = useMemo(
    () =>
      new THREE.ExtrudeGeometry(blossomShape(), {
        depth: 0.34,
        bevelEnabled: true,
        bevelThickness: 0.14,
        bevelSize: 0.1,
        bevelSegments: 8,
        curveSegments: 40,
      }),
    [],
  )
  useEffect(() => {
    geo.center()
    return () => geo.dispose()
  }, [geo])

  const flip = useRef(0)
  useEffect(() => {
    const on = () => (flip.current = 1)
    window.addEventListener('bloom-flip', on)
    return () => window.removeEventListener('bloom-flip', on)
  }, [])

  useFrame((_, dt) => {
    const g = group.current
    if (!g) return
    const d = drag.current
    g.rotation.y += d.dx * 0.012
    g.rotation.x += d.dy * 0.012
    d.dx = d.dy = 0
    if (!d.down) {
      // coast, then ease back toward a gentle idle spin
      g.rotation.y += d.vx * dt
      g.rotation.x += d.vy * dt
      d.vx += (0.5 - d.vx) * Math.min(1, dt * 1.2)
      d.vy *= Math.exp(-dt * 2.4)
      // upright slowly so it never ends edge-on for long
      g.rotation.x += (Math.round(g.rotation.x / Math.PI) * Math.PI - g.rotation.x) * Math.min(1, dt * 0.8)
    }
    if (flip.current > 0) {
      g.rotation.y += 14 * dt
      flip.current = Math.max(0, flip.current - dt * 1.6)
    }
  })

  return (
    <group ref={group} rotation={[0.25, -0.5, 0.1]}>
      <mesh geometry={geo}>
        <meshStandardMaterial color="#d8a4e4" roughness={0.38} metalness={0.05} />
      </mesh>
      {/* centre disc, front and back */}
      {[1, -1].map((s) => (
        <mesh key={s} position={[0, 0, s * 0.43]} rotation={[s === 1 ? 0 : Math.PI, 0, 0]}>
          <circleGeometry args={[0.46, 48]} />
          <meshStandardMaterial color="#f5522a" roughness={0.45} />
        </mesh>
      ))}
      {[1, -1].map((s) => (
        <mesh key={'d' + s} position={[0, 0, s * 0.44]}>
          <sphereGeometry args={[0.17, 32, 24]} />
          <meshStandardMaterial color="#fdf9b5" roughness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

export default function Bloom3D() {
  const drag = useRef({ down: false, vx: 0.5, vy: 0, dx: 0, dy: 0 })
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [grabbed, setGrabbed] = useState(false)
  const [hint, setHint] = useState(true)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    if (wrap.current) io.observe(wrap.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    let lx = 0
    let ly = 0
    let lt = 0
    const down = (e: PointerEvent) => {
      el.setPointerCapture(e.pointerId)
      drag.current.down = true
      lx = e.clientX
      ly = e.clientY
      lt = performance.now()
      setGrabbed(true)
      setHint(false)
    }
    const move = (e: PointerEvent) => {
      const d = drag.current
      if (!d.down) return
      const now = performance.now()
      const dt = Math.max(1, now - lt) / 1000
      const dx = e.clientX - lx
      const dy = e.clientY - ly
      d.dx += dx
      d.dy += dy
      d.vx = THREE.MathUtils.clamp((dx * 0.012) / dt, -14, 14)
      d.vy = THREE.MathUtils.clamp((dy * 0.012) / dt, -14, 14)
      lx = e.clientX
      ly = e.clientY
      lt = now
    }
    const up = () => {
      drag.current.down = false
      setGrabbed(false)
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('dblclick', () => window.dispatchEvent(new Event('bloom-flip')))
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <div
      ref={wrap}
      className={`bloom${grabbed ? ' grabbed' : ''}`}
      data-cursor-label={grabbed ? 'Spin' : 'Drag'}
      role="img"
      aria-label="A 3D flower you can drag to spin"
    >
      <Canvas frameloop={visible ? 'always' : 'never'} dpr={[1, 2]} camera={{ position: [0, 0, 4.6], fov: 38 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[3, 4, 5]} intensity={2.4} />
        <directionalLight position={[-4, -2, 3]} intensity={0.9} color="#fbc3a6" />
        <Flower drag={drag} />
      </Canvas>
      {hint && <span className="bloom-hint">Drag me</span>}
    </div>
  )
}
