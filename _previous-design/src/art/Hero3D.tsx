import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { rng } from './util'

/* ------------------------------------------------------------------ */
/* Style: Chinese-ink watercolour on warm paper.                        */
/* The 3D scene is kept flat-shaded and translucent so it reads as      */
/* painted, while ripples, sway and parallax keep it alive.             */
/* ------------------------------------------------------------------ */

type Ripple = { x: number; z: number; t: number; s: number }
const ripples: Ripple[] = []
const MAX_RIPPLES = 8
function addRipple(x: number, z: number, t: number, s = 1) {
  ripples.push({ x, z, t, s })
  if (ripples.length > MAX_RIPPLES) ripples.shift()
}
function disturbance(x: number, z: number, now: number) {
  let a = 0
  for (const r of ripples) {
    const age = now - r.t
    if (age < 0 || age > 4) continue
    const d = Math.hypot(x - r.x, z - r.z)
    const front = age * 2.2
    a += Math.exp(-Math.pow((d - front) * 0.9, 2)) * Math.exp(-age * 0.8) * r.s
  }
  return a
}
const ptr = { x: 0, y: 0 }
const POOL = { x: 5.4, z: 2.7 } // the still pool with ink rings, as in the reference

/* ---------------------------------------------------------------- water */
const waterVert = /* glsl */ `
varying vec2 vP;
void main(){
  vP = (modelMatrix * vec4(position,1.0)).xz;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position,1.0);
}`
const waterFrag = /* glsl */ `
uniform float uTime;
uniform vec4 uR[${MAX_RIPPLES}];
uniform vec2 uPool;
varying vec2 vP;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
}
float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }
void main(){
  vec3 paper = vec3(0.957,0.949,0.905);
  float n = fbm(vP*0.22 + vec2(uTime*0.01, 0.0));
  vec3 col = mix(paper, vec3(0.86,0.90,0.92), smoothstep(0.45,0.8,n)*0.35);
  // paper fibres
  col -= (fbm(vP*9.0)-0.5)*0.025;

  // the quiet pool with thin ink rings
  float d = distance(vP, uPool);
  col = mix(col, vec3(0.97,0.98,0.97), smoothstep(2.6,0.4,d)*0.7);
  float rings = pow(abs(sin(d*4.2 - uTime*0.25 + sin(vP.x*1.5)*0.15)), 38.0) * smoothstep(2.9,0.9,d);
  col = mix(col, vec3(0.50,0.60,0.68), rings*0.55);

  // pointer / koi ripples, drawn as fine ink rings
  float rip = 0.0;
  for(int i=0;i<${MAX_RIPPLES};i++){
    float age = uTime - uR[i].z;
    if(age < 0.0 || age > 4.5) continue;
    float dd = distance(vP, uR[i].xy);
    float front = age*2.2;
    float w  = exp(-pow((dd-front)*6.0,2.0));
    float w2 = exp(-pow((dd-front*0.78)*6.0,2.0));
    rip += (w + w2*0.7) * exp(-age*0.75) * uR[i].w;
  }
  col = mix(col, vec3(0.45,0.56,0.66), clamp(rip*0.7,0.0,0.7));
  gl_FragColor = vec4(col,1.0);
}`

function Water() {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPool: { value: new THREE.Vector2(POOL.x, POOL.z) },
      uR: { value: Array.from({ length: MAX_RIPPLES }, () => new THREE.Vector4(0, 0, -100, 0)) },
    }),
    [],
  )
  useFrame(({ clock }) => {
    uniforms.uTime.value = clock.elapsedTime
    for (let i = 0; i < MAX_RIPPLES; i++) {
      const r = ripples[i]
      uniforms.uR.value[i].set(r ? r.x : 0, r ? r.z : 0, r ? r.t : -100, r ? r.s : 0)
    }
  })
  return (
    <mesh rotation-x={-Math.PI / 2} position-y={-0.05}>
      <planeGeometry args={[80, 50]} />
      <shaderMaterial uniforms={uniforms} vertexShader={waterVert} fragmentShader={waterFrag} />
    </mesh>
  )
}

/* ------------------------------------------------------- painted textures */
function canvasTex(c: HTMLCanvasElement) {
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

/** Blue watercolour blossom/leaf: wobbly edge, pooled pigment, fine veins. */
function makeBlossomTexture(seed: number, pale: boolean) {
  const S = 512
  const r = rng(seed)
  const c = document.createElement('canvas')
  c.width = c.height = S
  const g = c.getContext('2d')!
  const a = r() * 6, b = r() * 6, cc = r() * 6
  const lobes = 7 + Math.floor(r() * 3)
  const R = (th: number) =>
    S * 0.44 * (1 + 0.05 * Math.sin(3 * th + a) + 0.035 * Math.sin(5 * th + b) + 0.025 * Math.sin(9 * th + cc) + 0.04 * Math.cos(lobes * th))
  const path = () => {
    g.beginPath()
    for (let i = 0; i <= 120; i++) {
      const th = (i / 120) * Math.PI * 2
      const x = S / 2 + Math.cos(th) * R(th)
      const y = S / 2 + Math.sin(th) * R(th)
      i ? g.lineTo(x, y) : g.moveTo(x, y)
    }
    g.closePath()
  }
  const [c0, c1, c2] = pale ? ['#9db4cf', '#b4c7dc', '#cfdbe8'] : ['#234a9c', '#3a66b6', '#7aa0da']
  path()
  g.save()
  g.clip()
  const base = g.createRadialGradient(S / 2, S / 2, 6, S / 2, S / 2, S / 2)
  base.addColorStop(0, c0)
  base.addColorStop(0.6, c1)
  base.addColorStop(1, c2)
  g.fillStyle = base
  g.fillRect(0, 0, S, S)
  // pigment mottling
  for (let i = 0; i < 46; i++) {
    const x = S / 2 + (r() - 0.5) * S * 0.8
    const y = S / 2 + (r() - 0.5) * S * 0.8
    const rad = 30 + r() * 90
    const gr = g.createRadialGradient(x, y, 0, x, y, rad)
    const dark = r() > 0.5
    gr.addColorStop(0, dark ? 'rgba(20,45,120,.16)' : 'rgba(235,242,252,.20)')
    gr.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = gr
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2)
  }
  // lobes: lighter gaps between petals
  g.strokeStyle = pale ? 'rgba(255,255,255,.45)' : 'rgba(215,230,250,.5)'
  g.lineCap = 'round'
  for (let i = 0; i < lobes * 2; i++) {
    const th = (i / (lobes * 2)) * Math.PI * 2 + a
    g.lineWidth = i % 2 ? 1.2 : 2.6
    g.beginPath()
    g.moveTo(S / 2, S / 2)
    g.quadraticCurveTo(S / 2 + Math.cos(th + 0.15) * S * 0.2, S / 2 + Math.sin(th + 0.15) * S * 0.2, S / 2 + Math.cos(th) * R(th) * (0.9 + r() * 0.08), S / 2 + Math.sin(th) * R(th) * (0.9 + r() * 0.08))
    g.stroke()
  }
  // darker pigment where water pools at the rim
  path()
  g.strokeStyle = pale ? 'rgba(90,120,160,.35)' : 'rgba(18,40,110,.5)'
  g.lineWidth = 14
  g.stroke()
  g.restore()
  // thin ink contour
  path()
  g.strokeStyle = pale ? 'rgba(80,105,140,.45)' : 'rgba(16,34,96,.6)'
  g.lineWidth = 1.6
  g.stroke()
  // heart
  g.fillStyle = pale ? 'rgba(210,205,150,.8)' : '#d6cf7a'
  g.beginPath()
  g.arc(S / 2, S / 2, 10, 0, Math.PI * 2)
  g.fill()
  g.fillStyle = pale ? 'rgba(120,110,70,.5)' : '#2a3d1f'
  g.beginPath()
  g.arc(S / 2, S / 2, 4, 0, Math.PI * 2)
  g.fill()
  return canvasTex(c)
}

/** Soft grey-blue ink wash. */
function makeWashTexture(seed: number, rgb: string) {
  const S = 256
  const r = rng(seed)
  const c = document.createElement('canvas')
  c.width = c.height = S
  const g = c.getContext('2d')!
  for (let i = 0; i < 28; i++) {
    const ang = r() * 6.28
    const dist = r() * S * 0.26
    const x = S / 2 + Math.cos(ang) * dist
    const y = S / 2 + Math.sin(ang) * dist
    const rad = 30 + r() * 62
    const gr = g.createRadialGradient(x, y, 0, x, y, rad)
    gr.addColorStop(0, `rgba(${rgb},${0.1 + r() * 0.12})`)
    gr.addColorStop(0.7, `rgba(${rgb},${0.04})`)
    gr.addColorStop(1, `rgba(${rgb},0)`)
    g.fillStyle = gr
    g.fillRect(0, 0, S, S)
  }
  return canvasTex(c)
}

/** Fine ink twigs with tiny leaves and the odd pink bud. */
function makeSprigTexture(seed: number) {
  const S = 512
  const r = rng(seed)
  const c = document.createElement('canvas')
  c.width = c.height = S
  const g = c.getContext('2d')!
  g.lineCap = 'round'
  const branch = (x: number, y: number, ang: number, len: number, depth: number) => {
    if (depth > 4 || len < 14) return
    const segs = 6
    let px = x, py = y, a = ang
    for (let i = 0; i < segs; i++) {
      a += (r() - 0.5) * 0.3
      const nx = px + Math.cos(a) * (len / segs)
      const ny = py + Math.sin(a) * (len / segs)
      g.strokeStyle = `rgba(48,72,66,${0.85 - depth * 0.1})`
      g.lineWidth = Math.max(0.8, 3.2 - depth * 0.7)
      g.beginPath()
      g.moveTo(px, py)
      g.lineTo(nx, ny)
      g.stroke()
      if (depth >= 2 && r() > 0.45) {
        g.fillStyle = 'rgba(62,98,84,.8)'
        g.save()
        g.translate(nx, ny)
        g.rotate(a + (r() > 0.5 ? 1.2 : -1.2))
        g.beginPath()
        g.ellipse(7, 0, 8, 2.6, 0, 0, Math.PI * 2)
        g.fill()
        g.restore()
      }
      if (i === 2 && r() > 0.4) branch(nx, ny, a + (r() > 0.5 ? 0.7 : -0.7), len * 0.55, depth + 1)
      px = nx
      py = ny
    }
    if (depth >= 2 && r() > 0.55) {
      g.fillStyle = 'rgba(232,120,150,.9)'
      g.beginPath()
      g.arc(px, py, 5, 0, Math.PI * 2)
      g.fill()
    }
  }
  branch(S * 0.5, S * 0.95, -Math.PI / 2 + (r() - 0.5) * 0.4, S * 0.5, 0)
  branch(S * 0.5, S * 0.95, -Math.PI / 2 + 0.5, S * 0.4, 1)
  return canvasTex(c)
}

function makePetalTexture() {
  const W = 128, H = 256
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const g = c.getContext('2d')!
  g.beginPath()
  g.moveTo(W / 2, H - 4)
  g.bezierCurveTo(W * 0.02, H * 0.72, W * 0.02, H * 0.3, W / 2, 4)
  g.bezierCurveTo(W * 0.98, H * 0.3, W * 0.98, H * 0.72, W / 2, H - 4)
  const gr = g.createLinearGradient(0, 0, 0, H)
  gr.addColorStop(0, '#fde9ef')
  gr.addColorStop(0.55, '#f6b4c7')
  gr.addColorStop(1, '#e27a9c')
  g.fillStyle = gr
  g.fill()
  g.strokeStyle = 'rgba(214,88,128,.75)'
  g.lineWidth = 2
  g.stroke()
  g.strokeStyle = 'rgba(214,88,128,.35)'
  g.lineWidth = 1
  for (const dx of [-0.18, 0, 0.18]) {
    g.beginPath()
    g.moveTo(W / 2, H - 10)
    g.quadraticCurveTo(W / 2 + dx * W * 1.4, H * 0.5, W / 2 + dx * W * 0.5, 22)
    g.stroke()
  }
  return canvasTex(c)
}

/* ---------------------------------------------------------------- scene */
type LeafSpec = { x: number; z: number; r: number; pale?: boolean }
const leafSpecs: LeafSpec[] = [
  { x: -5.2, z: 1.0, r: 1.35 }, { x: -3.6, z: -0.6, r: 1.1 }, { x: -6.4, z: -1.8, r: 1.15 },
  { x: -4.2, z: 2.8, r: 1.15 }, { x: -2.3, z: 1.6, r: 0.95 }, { x: -6.6, z: 2.6, r: 1.0 },
  { x: -3.1, z: -2.5, r: 0.95 }, { x: -5.4, z: -3.6, r: 0.8 }, { x: -1.6, z: -1.0, r: 0.75 },
  { x: -7.5, z: 0.1, r: 0.9 }, { x: -2.0, z: 3.7, r: 0.7 }, { x: -4.9, z: 4.3, r: 0.8 },
  { x: -2.6, z: 0.3, r: 1.0, pale: true }, { x: -6.1, z: 4.0, r: 1.0, pale: true },
  { x: -4.0, z: -3.8, r: 0.9, pale: true }, { x: -0.6, z: 2.2, r: 0.7, pale: true },
]

function Leaf({ spec, index, tex }: { spec: LeafSpec; index: number; tex: THREE.Texture }) {
  const g = useRef<THREE.Group>(null!)
  const rot = useMemo(() => (index * 2.399) % (Math.PI * 2), [index])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const d = disturbance(spec.x, spec.z, t)
    g.current.rotation.x = Math.sin(t * 0.8 + index) * 0.02 + d * Math.sin(t * 8 + index) * 0.1
    g.current.rotation.z = Math.cos(t * 0.7 + index * 2) * 0.02 + d * Math.cos(t * 7 + index) * 0.1
    g.current.position.y = 0.03 + (spec.pale ? 0 : 0.02) + Math.sin(t * 0.9 + index) * 0.008 + d * 0.04
  })
  return (
    <group ref={g} position={[spec.x, 0.03, spec.z]}>
      <group rotation-y={rot}>
        <mesh rotation-x={-Math.PI / 2} renderOrder={2}>
          <circleGeometry args={[spec.r, 64]} />
          <meshBasicMaterial map={tex} transparent opacity={spec.pale ? 0.75 : 0.96} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  )
}

function Wash({ x, z, size, tex, rot }: { x: number; z: number; size: number; tex: THREE.Texture; rot: number }) {
  return (
    <mesh position={[x, 0.005, z]} rotation={[-Math.PI / 2, 0, rot]} renderOrder={1}>
      <planeGeometry args={[size, size]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  )
}

function Sprig({ x, z, size, rot, tex, index }: { x: number; z: number; size: number; rot: number; tex: THREE.Texture; index: number }) {
  const m = useRef<THREE.Mesh>(null!)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const d = disturbance(x, z, t)
    m.current.rotation.z = rot + Math.sin(t * 0.6 + index) * 0.03 + d * Math.sin(t * 6 + index) * 0.06
  })
  return (
    <mesh ref={m} position={[x, 0.1, z]} rotation={[-Math.PI / 2, 0, rot]} renderOrder={3}>
      <planeGeometry args={[size, size]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  )
}

const petalGeo = (() => {
  const g = new THREE.PlaneGeometry(1, 2)
  g.translate(0, 1, 0)
  g.rotateX(-Math.PI / 2) // lies flat on XZ, tip toward -z
  return g
})()

function Flower({ x, z, s, phase, tex }: { x: number; z: number; s: number; phase: number; tex: THREE.Texture }) {
  const root = useRef<THREE.Group>(null!)
  const rings = useRef<THREE.Group[]>([])
  const defs = [
    { n: 9, tilt: 0.55, len: 0.5, w: 0.3, y: 0 },
    { n: 8, tilt: 0.95, len: 0.42, w: 0.28, y: 0.03 },
    { n: 6, tilt: 1.35, len: 0.32, w: 0.26, y: 0.06 },
  ]
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const open = Math.min(1, Math.max(0, (t - 0.3 - phase * 0.25) / 2.4))
    const e = 1 - Math.pow(1 - open, 3)
    rings.current.forEach((r, i) => {
      if (r) r.children.forEach((c) => (c.rotation.x = defs[i].tilt * (0.2 + 0.8 * e)))
    })
    const d = disturbance(x, z, t)
    root.current.position.y = 0.12 + Math.sin(t * 0.9 + phase) * 0.012 + d * 0.05
    root.current.rotation.z = Math.sin(t * 0.7 + phase) * 0.03 + d * Math.sin(t * 7 + phase) * 0.08
  })
  return (
    <group ref={root} position={[x, 0.12, z]} scale={s} rotation-y={phase}>
      {defs.map((rd, ri) => (
        <group key={ri} ref={(el) => { if (el) rings.current[ri] = el }} position-y={rd.y}>
          {Array.from({ length: rd.n }, (_, i) => (
            <group key={i} rotation-y={(i / rd.n) * Math.PI * 2 + ri * 0.4}>
              <group>
                <mesh geometry={petalGeo} scale={[rd.w * 2, 1, rd.len * 1.6]} renderOrder={4}>
                  <meshBasicMaterial map={tex} transparent depthWrite={false} side={THREE.DoubleSide} />
                </mesh>
              </group>
            </group>
          ))}
        </group>
      ))}
      <mesh position-y={0.1} renderOrder={5}>
        <sphereGeometry args={[0.09, 14, 10]} />
        <meshBasicMaterial color="#e8c24a" />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------------- koi */
type KoiSpec = { cx: number; cz: number; rx: number; rz: number; w: number; ph: number; scale: number; pattern: number }
const SEG_W = [0.17, 0.22, 0.23, 0.2, 0.16, 0.12, 0.08]
const RED = '#e23a22'
const RED2 = '#ec5532'
const CREAM = '#f7efe3'
const patterns = [
  [RED, RED, CREAM, RED, RED2, RED2, RED2],
  [RED2, CREAM, RED, RED, RED, RED2, RED2],
  [CREAM, RED, RED, CREAM, RED2, RED2, RED2],
]
const koiSpecs: KoiSpec[] = [
  { cx: 5.3, cz: 2.6, rx: 2.2, rz: 1.7, w: 0.42, ph: 0, scale: 1.0, pattern: 0 },
  { cx: 5.0, cz: 2.9, rx: 1.4, rz: 1.1, w: -0.55, ph: 2, scale: 0.85, pattern: 1 },
  { cx: 6.4, cz: 1.2, rx: 1.8, rz: 1.5, w: 0.36, ph: 4, scale: 0.9, pattern: 2 },
  { cx: 3.8, cz: 1.2, rx: 1.3, rz: 1.0, w: -0.48, ph: 1, scale: 0.75, pattern: 0 },
  { cx: 7.2, cz: 3.4, rx: 1.5, rz: 1.1, w: 0.5, ph: 3, scale: 0.8, pattern: 1 },
  { cx: 3.0, cz: 3.6, rx: 1.2, rz: 0.9, w: 0.4, ph: 5, scale: 0.7, pattern: 2 },
]
const tailShape = (() => {
  const s = new THREE.Shape()
  s.moveTo(0, 0)
  s.bezierCurveTo(0.25, 0.04, 0.5, 0.28, 0.66, 0.4)
  s.bezierCurveTo(0.52, 0.12, 0.58, -0.12, 0.66, -0.4)
  s.bezierCurveTo(0.5, -0.28, 0.25, -0.04, 0, 0)
  return new THREE.ShapeGeometry(s)
})()
const bodyGeo = new THREE.SphereGeometry(1, 18, 14)

function Koi({ spec, index }: { spec: KoiSpec; index: number }) {
  const segs = useRef<THREE.Group[]>([])
  const tail = useRef<THREE.Group>(null!)
  const lastRipple = useRef(0)
  const lag = 0.4 / (Math.abs(spec.w) * Math.max(spec.rx, spec.rz) * 0.8)
  const colors = patterns[spec.pattern]

  const pathAt = (t: number, out: THREE.Vector3) => {
    const a = spec.w * t + spec.ph
    out.set(spec.cx + spec.rx * Math.cos(a), 0, spec.cz + spec.rz * Math.sin(a * 1.27))
    return out
  }

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const p = new THREE.Vector3()
    const q = new THREE.Vector3()
    segs.current.forEach((g, i) => {
      if (!g) return
      const ti = t - i * lag * 0.5
      pathAt(ti, p)
      pathAt(ti + 0.02, q)
      const dx = q.x - p.x
      const dz = q.z - p.z
      const len = Math.hypot(dx, dz) || 1
      const wiggle = Math.sin(t * 5 - i * 0.7) * 0.05 * (i / 6 + 0.15)
      g.position.set(p.x + (-dz / len) * wiggle, -0.02, p.z + (dx / len) * wiggle)
      g.rotation.y = Math.atan2(dx, dz) + Math.sin(t * 5 - i * 0.7 - 0.6) * 0.1 * (i / 6)
    })
    if (tail.current) tail.current.rotation.y = Math.sin(t * 5 + 4.5) * 0.45
    if (t - lastRipple.current > 2.6 + index * 0.8) {
      lastRipple.current = t
      const h = segs.current[0]
      if (h) addRipple(h.position.x, h.position.z, t, 0.4)
    }
  })

  return (
    <group scale={spec.scale * 0.9}>
      {SEG_W.map((w, i) => (
        <group key={i} ref={(el) => { if (el) segs.current[i] = el }}>
          <mesh geometry={bodyGeo} scale={[w, w * 0.5, 0.34]}>
            <meshBasicMaterial color={colors[i]} />
          </mesh>
          {i === 1 && (
            <>
              <mesh geometry={bodyGeo} position={[0.26, 0, 0.05]} rotation-y={-0.55} scale={[0.19, 0.012, 0.09]} renderOrder={6}>
                <meshBasicMaterial color="#f58a66" transparent opacity={0.85} />
              </mesh>
              <mesh geometry={bodyGeo} position={[-0.26, 0, 0.05]} rotation-y={0.55} scale={[0.19, 0.012, 0.09]} renderOrder={6}>
                <meshBasicMaterial color="#f58a66" transparent opacity={0.85} />
              </mesh>
            </>
          )}
          {i === SEG_W.length - 1 && (
            <group ref={tail} position-z={-0.28}>
              <mesh geometry={tailShape} rotation-x={-Math.PI / 2} rotation-z={Math.PI / 2} renderOrder={6}>
                <meshBasicMaterial color="#f06a48" transparent opacity={0.85} side={THREE.DoubleSide} />
              </mesh>
            </group>
          )}
        </group>
      ))}
    </group>
  )
}

/* ------------------------------------------------------ camera + pointer */
function Rig() {
  const { camera, gl, clock } = useThree()
  const raycaster = useMemo(() => new THREE.Raycaster(), [])
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), [])
  const last = useRef(new THREE.Vector3(999, 0, 999))

  useEffect(() => {
    const hit = (e: PointerEvent, strength: number, minDist: number) => {
      const rect = gl.domElement.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1
      if (Math.abs(nx) > 1 || Math.abs(ny) > 1) return
      ptr.x = nx
      ptr.y = ny
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera)
      const p = new THREE.Vector3()
      if (raycaster.ray.intersectPlane(plane, p) && p.distanceTo(last.current) > minDist) {
        last.current.copy(p)
        addRipple(p.x, p.z, clock.elapsedTime, strength)
      }
    }
    const move = (e: PointerEvent) => hit(e, 0.55, 0.9)
    const down = (e: PointerEvent) => hit(e, 1.4, 0)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', down)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
    }
  }, [camera, gl, clock, raycaster, plane])

  useFrame(() => {
    camera.position.x += (ptr.x * 0.7 - camera.position.x) * 0.04
    camera.position.z += (4.5 - ptr.y * 0.4 - camera.position.z) * 0.04
    camera.lookAt(0, 0, 0)
  })
  return null
}

function Scene() {
  const blossoms = useMemo(() => [1, 2, 3, 4].map((s) => makeBlossomTexture(s * 17, false)), [])
  const pales = useMemo(() => [5, 6].map((s) => makeBlossomTexture(s * 17, true)), [])
  const petal = useMemo(makePetalTexture, [])
  const washes = useMemo(() => [makeWashTexture(3, '108,128,150'), makeWashTexture(9, '120,140,170'), makeWashTexture(21, '70,100,150')], [])
  const sprigs = useMemo(() => [1, 2, 3, 4, 5].map((s) => makeSprigTexture(s * 13)), [])

  return (
    <>
      <Rig />
      <Water />

      {/* ink washes */}
      <Wash x={-6.4} z={3.6} size={6} tex={washes[0]} rot={0.4} />
      <Wash x={-2.4} z={-3.8} size={5} tex={washes[1]} rot={1.2} />
      <Wash x={-3.4} z={4.4} size={4.5} tex={washes[2]} rot={2.1} />
      <Wash x={-1.0} z={1.4} size={3.6} tex={washes[0]} rot={3.0} />
      <Wash x={-7.0} z={-2.8} size={5} tex={washes[1]} rot={0.9} />
      <Wash x={-4.2} z={-0.4} size={6} tex={washes[2]} rot={1.7} />
      <Wash x={7.0} z={-3.8} size={4.5} tex={washes[1]} rot={0.2} />

      {leafSpecs.map((s, i) => (
        <Leaf key={i} spec={s} index={i} tex={s.pale ? pales[i % 2] : blossoms[i % 4]} />
      ))}

      {/* twigs */}
      <Sprig x={-3.4} z={-2.2} size={4.4} rot={0.5} tex={sprigs[0]} index={0} />
      <Sprig x={-5.8} z={-1.4} size={3.8} rot={-0.9} tex={sprigs[1]} index={1} />
      <Sprig x={-2.0} z={2.6} size={4.0} rot={2.3} tex={sprigs[2]} index={2} />
      <Sprig x={-5.0} z={3.6} size={4.2} rot={3.6} tex={sprigs[3]} index={3} />
      <Sprig x={-3.0} z={-4.2} size={3.4} rot={1.4} tex={sprigs[4]} index={4} />
      <Sprig x={-7.0} z={1.4} size={3.6} rot={-2.0} tex={sprigs[1]} index={5} />

      {/* pink lotus */}
      <Flower x={-4.6} z={0.2} s={1.25} phase={0} tex={petal} />
      <Flower x={-3.3} z={2.3} s={0.9} phase={1.3} tex={petal} />
      <Flower x={-5.9} z={-0.9} s={0.8} phase={2.1} tex={petal} />
      <Flower x={-3.5} z={-1.9} s={0.7} phase={3.4} tex={petal} />
      <Flower x={-2.1} z={0.3} s={0.6} phase={4.2} tex={petal} />
      <Flower x={-4.7} z={-3.0} s={0.55} phase={5.1} tex={petal} />

      {koiSpecs.map((k, i) => (
        <Koi key={i} spec={k} index={i} />
      ))}
    </>
  )
}

export default function Hero3D() {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    if (wrap.current) io.observe(wrap.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={wrap} style={{ position: 'absolute', inset: 0 }}>
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 2]}
        camera={{ fov: 35, position: [0, 16.5, 4.5], near: 0.1, far: 100 }}
        gl={{ antialias: true }}
        aria-label="Interactive watercolour lotus pond with koi. Move the cursor over it to make ripples."
      >
        <Scene />
      </Canvas>
    </div>
  )
}
