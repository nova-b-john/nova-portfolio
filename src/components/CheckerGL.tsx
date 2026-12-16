import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/* Interactive checkerboard: the cursor bulges the grid, flips the tiles around it,
   and clicks send a shockwave through the pattern. Drawn in a single fragment shader. */

const vert = /* glsl */ `
varying vec2 vUv;
void main(){
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`

const frag = /* glsl */ `
uniform vec2 uRes;
uniform vec2 uCell;
uniform vec2 uMouse;
uniform float uTime;
uniform float uAmp;
uniform vec3 uClick;
uniform vec3 uColA;
uniform vec3 uColB;
varying vec2 vUv;
void main(){
  vec2 p = vec2(vUv.x, 1.0 - vUv.y) * uRes;      // CSS pixels, origin top-left

  // lens bulge following the cursor
  vec2 d = p - uMouse;
  float r = length(d);
  float bulge = exp(-r*r / (2.0*150.0*150.0));
  p -= d * bulge * (0.10 + 0.38*uAmp);

  // slow idle sway so the board always feels alive
  p.x += sin(p.y*0.006 + uTime*0.6) * 4.0;
  p.y += sin(p.x*0.005 + uTime*0.5) * 4.0;

  // click shockwave
  float age = uTime - uClick.z;
  if(age > 0.0 && age < 2.6){
    vec2 dc = p - uClick.xy;
    float rc = length(dc);
    float w = exp(-pow((rc - age*650.0)/70.0, 2.0)) * exp(-age*1.3);
    p += normalize(dc + vec2(0.0001)) * w * 46.0;
  }

  vec2 cell = floor(p / uCell);
  vec2 center = (cell + 0.5) * uCell;
  float flipR = 70.0 + 120.0*uAmp;
  float flip = 1.0 - smoothstep(flipR - 1.0, flipR, length(center - uMouse));
  float par = abs(mod(cell.x + cell.y, 2.0) - flip);

  vec3 col = mix(uColA, uColB, par);
  gl_FragColor = linearToOutputTexel(vec4(col, 1.0));
}`

function Board({ a, b }: { a: string; b: string }) {
  const { size } = useThree()
  const m = useRef({ x: -9999, y: -9999, tx: -9999, ty: -9999, amp: 0, last: 0 })
  const click = useRef(new THREE.Vector3(0, 0, -100))
  const uniforms = useMemo(
    () => ({
      uRes: { value: new THREE.Vector2(1, 1) },
      uCell: { value: new THREE.Vector2(100, 190) },
      uMouse: { value: new THREE.Vector2(-9999, -9999) },
      uTime: { value: 0 },
      uAmp: { value: 0 },
      uClick: { value: new THREE.Vector3(0, 0, -100) },
      uColA: { value: new THREE.Color(a) },
      uColB: { value: new THREE.Color(b) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )
  const clock = useThree((s) => s.clock)

  useEffect(() => {
    const el = document.querySelector('canvas.checker-gl') as HTMLCanvasElement | null
    const local = (e: PointerEvent) => {
      const b = (el ?? document.body).getBoundingClientRect()
      return { x: e.clientX - b.left, y: e.clientY - b.top, inside: e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom }
    }
    const move = (e: PointerEvent) => {
      const p = local(e)
      if (!p.inside) return
      const s = m.current
      if (s.tx < -9000) {
        s.x = p.x
        s.y = p.y
      }
      const speed = Math.hypot(p.x - s.tx, p.y - s.ty)
      s.tx = p.x
      s.ty = p.y
      s.amp = Math.min(1, s.amp + speed * 0.01)
    }
    const down = (e: PointerEvent) => {
      const p = local(e)
      if (p.inside) click.current.set(p.x, p.y, clock.elapsedTime)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', down)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
    }
  }, [clock])

  useFrame(({ clock }, dt) => {
    const s = m.current
    s.x += (s.tx - s.x) * Math.min(1, dt * 9)
    s.y += (s.ty - s.y) * Math.min(1, dt * 9)
    s.amp *= Math.exp(-dt * 2.2)
    const W = size.width
    uniforms.uRes.value.set(size.width, size.height)
    uniforms.uCell.value.set(Math.min(92, Math.max(46, W * 0.056)), Math.min(170, Math.max(84, W * 0.104)))
    uniforms.uMouse.value.set(s.x, s.y)
    uniforms.uTime.value = clock.elapsedTime
    uniforms.uAmp.value = s.amp
    uniforms.uClick.value.copy(click.current)
  })

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial uniforms={uniforms} vertexShader={vert} fragmentShader={frag} depthTest={false} depthWrite={false} />
    </mesh>
  )
}

export default function CheckerGL({ a = '#d8a4e4', b = '#f5522a' }: { a?: string; b?: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    if (wrap.current) io.observe(wrap.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={wrap} className="checker-gl-wrap" aria-hidden="true">
      <Canvas className="checker-gl" frameloop={visible ? 'always' : 'never'} dpr={[1, 1.75]} gl={{ antialias: false, alpha: false }} camera={{ position: [0, 0, 1] }}>
        <Board a={a} b={b} />
      </Canvas>
    </div>
  )
}
