import { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Icosahedron, OrbitControls, Stars, Torus } from '@react-three/drei'
import * as THREE from 'three'

const PARTICLE_COUNT = 3400

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="orb-fallback" role="img" aria-label="Abstract aubergine and marigold wireframe orb">
          <div className="orb-fallback-ring" />
          <span>WEBGL FALLBACK</span>
        </div>
      )
    }
    return this.props.children
  }
}

/**
 * Generates a soft circular glow sprite texture in memory for crisp WebGL particles.
 */
function createGlowTexture() {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)')
  grad.addColorStop(0.28, 'rgba(255, 244, 214, 0.88)')
  grad.addColorStop(0.65, 'rgba(234, 170, 0, 0.28)')
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

/**
 * Generates Fibonacci sphere points + "JAY NAVADIYA" 3D text points + burst offsets.
 */
function buildParticleTargets(count) {
  const sphere = new Float32Array(count * 3)
  const text = new Float32Array(count * 3)
  const burst = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)

  const gold = new THREE.Color('#EAAA00')
  const silver = new THREE.Color('#DDE3E8')
  const aubergineGlow = new THREE.Color('#D99BFF')

  // 1. Fibonacci Sphere
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = goldenAngle * i
    const r = 1.42
    sphere[i * 3] = Math.cos(theta) * radiusAtY * r
    sphere[i * 3 + 1] = y * r
    sphere[i * 3 + 2] = Math.sin(theta) * radiusAtY * r

    // Burst vector (outward radial scatter)
    const burstR = 2.1 + (i % 7) * 0.22
    burst[i * 3] = Math.cos(theta) * radiusAtY * burstR
    burst[i * 3 + 1] = y * burstR
    burst[i * 3 + 2] = Math.sin(theta) * radiusAtY * burstR

    // Color mix (mostly Marigold & Ice Silver with subtle violet accents)
    const c = i % 5 === 0 ? gold : i % 11 === 0 ? aubergineGlow : silver
    colors[i * 3] = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b
  }

  // 2. Sample "JAY" + "NAVADIYA" from an offscreen canvas
  const w = 640
  const h = 260
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  ctx.font = '800 108px "Syne", "Space Grotesk", sans-serif'
  ctx.fillText('JAY', w / 2, 86)

  ctx.font = '700 66px "Syne", "Space Grotesk", sans-serif'
  ctx.fillText('NAVADIYA', w / 2, 182)

  const imgData = ctx.getImageData(0, 0, w, h).data
  const hits = []
  const step = 3
  for (let py = 0; py < h; py += step) {
    for (let px = 0; px < w; px += step) {
      const idx = (py * w + px) * 4
      if (imgData[idx] > 110) {
        hits.push([px, py])
      }
    }
  }

  if (hits.length > 0) {
    for (let i = 0; i < count; i++) {
      const [px, py] = hits[Math.floor((i / count) * hits.length) % hits.length]
      const nx = ((px / w) - 0.5) * 3.85
      const ny = (0.5 - py / h) * 1.65
      const nz = (Math.sin(i * 0.7) * 0.09)
      text[i * 3] = nx
      text[i * 3 + 1] = ny
      text[i * 3 + 2] = nz
    }
  } else {
    text.set(sphere)
  }

  return { sphere, text, burst, colors }
}

function ParticleWireframeScene({ paused = false, hovered = false, mode = 'auto' }) {
  const groupRef = useRef()
  const pointsRef = useRef()
  const wireframeRef = useRef()
  const ringOneRef = useRef()
  const ringTwoRef = useRef()
  const pointerLightRef = useRef()

  const { sphere, text, burst, colors } = useMemo(() => buildParticleTargets(PARTICLE_COUNT), [])
  const glowTex = useMemo(() => createGlowTexture(), [])
  const currentPositions = useMemo(() => new Float32Array(sphere), [sphere])

  const morphRef = useRef(0) // 0 = Sphere, 1 = Text
  const clockAccum = useRef(0)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)

    // Determine target morph factor: 0 (Wireframe Sphere) <-> 1 ("JAY NAVADIYA" Particles)
    let targetMorph = 0
    if (mode === 'text') {
      targetMorph = 1
    } else if (mode === 'sphere') {
      targetMorph = 0
    } else if (!paused) {
      clockAccum.current += dt
      const cycle = clockAccum.current % 10.5
      // 0..4.2s = Sphere, 4.2..9.5s = Jay Navadiya Text, 9.5..10.5s = transition back
      targetMorph = cycle >= 4.0 && cycle <= 9.2 ? 1 : 0
    }

    morphRef.current += (targetMorph - morphRef.current) * dt * 2.6
    const m = morphRef.current
    // Mid-transition burst curve peaks at m = 0.5
    const burstFactor = Math.sin(m * Math.PI) * 0.42

    // Update dynamic pointer light
    if (pointerLightRef.current) {
      const lx = state.pointer.x * 3.6
      const ly = state.pointer.y * 3.6
      pointerLightRef.current.position.x += (lx - pointerLightRef.current.position.x) * dt * 8
      pointerLightRef.current.position.y += (ly - pointerLightRef.current.position.y) * dt * 8
    }

    // Cursor-reactive tilt & hover scale
    if (groupRef.current) {
      const targetScale = hovered ? 1.06 : 1.0
      const s = groupRef.current.scale.x + (targetScale - groupRef.current.scale.x) * dt * 6
      groupRef.current.scale.setScalar(s)

      const tiltX = -state.pointer.y * (hovered ? 0.36 : 0.14)
      const tiltY = state.pointer.x * (hovered ? 0.42 : 0.16)
      groupRef.current.rotation.x += (tiltX - groupRef.current.rotation.x) * dt * 5
      groupRef.current.rotation.y += (tiltY - groupRef.current.rotation.y) * dt * 5
    }

    // Animate particles smoothly between Sphere, Burst, and "JAY NAVADIYA" Text
    if (pointsRef.current) {
      const attr = pointsRef.current.geometry.attributes.position
      const arr = attr.array
      const px = state.pointer.x * 2.1
      const py = state.pointer.y * 1.4
      const t = state.clock.elapsedTime

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3
        const baseX = sphere[i3] * (1 - m) + text[i3] * m + burst[i3] * burstFactor
        const baseY = sphere[i3 + 1] * (1 - m) + text[i3 + 1] * m + burst[i3 + 1] * burstFactor
        const baseZ = sphere[i3 + 2] * (1 - m) + text[i3 + 2] * m + burst[i3 + 2] * burstFactor

        // Subtle organic shimmer
        const shimmer = paused ? 0 : Math.sin(t * 1.6 + i * 0.15) * 0.015

        // Cursor repulsion when hovered
        let repelX = 0
        let repelY = 0
        let repelZ = 0
        if (hovered) {
          const dx = baseX - px
          const dy = baseY - py
          const distSq = dx * dx + dy * dy
          if (distSq < 0.72 && distSq > 0.0001) {
            const force = (1 - distSq / 0.72) * 0.24
            const dist = Math.sqrt(distSq)
            repelX = (dx / dist) * force
            repelY = (dy / dist) * force
            repelZ = force * 0.6
          }
        }

        const tx = baseX + shimmer + repelX
        const ty = baseY + shimmer + repelY
        const tz = baseZ + repelZ

        arr[i3] += (tx - arr[i3]) * dt * 7.5
        arr[i3 + 1] += (ty - arr[i3 + 1]) * dt * 7.5
        arr[i3 + 2] += (tz - arr[i3 + 2]) * dt * 7.5
      }
      attr.needsUpdate = true

      // Rotate particle cloud only while in Sphere mode; keep readable when showing "JAY NAVADIYA"
      if (!paused) {
        const rotTarget = m > 0.5 ? 0 : pointsRef.current.rotation.y + dt * 0.18
        if (m > 0.5) {
          pointsRef.current.rotation.y += (0 - pointsRef.current.rotation.y) * dt * 4
        } else {
          pointsRef.current.rotation.y = rotTarget
        }
      }
    }

    // Geodesic Wireframe fades/expands gently when text forms, and shines in Sphere mode
    if (wireframeRef.current) {
      const wfScale = 1 + m * 0.32
      wireframeRef.current.scale.setScalar(wfScale)
      wireframeRef.current.material.opacity = THREE.MathUtils.lerp(0.42, 0.1, m)
      if (!paused) {
        wireframeRef.current.rotation.y += dt * 0.16
        wireframeRef.current.rotation.x += dt * 0.07
      }
    }

    if (!paused) {
      if (ringOneRef.current) ringOneRef.current.rotation.z += dt * 0.22
      if (ringTwoRef.current) ringTwoRef.current.rotation.z -= dt * 0.16
    }
  })

  return (
    <>
      <pointLight ref={pointerLightRef} position={[0, 0, 3.5]} intensity={hovered ? 42 : 24} color="#EAAA00" />
      <Float speed={paused ? 0 : 1.0} rotationIntensity={paused ? 0 : 0.15} floatIntensity={paused ? 0 : 0.35}>
        <group ref={groupRef}>
          {/* 3,400 Morphing Particles */}
          <points ref={pointsRef}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={PARTICLE_COUNT}
                array={currentPositions}
                itemSize={3}
              />
              <bufferAttribute
                attach="attributes-color"
                count={PARTICLE_COUNT}
                array={colors}
                itemSize={3}
              />
            </bufferGeometry>
            <pointsMaterial
              size={0.052}
              map={glowTex}
              vertexColors
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              sizeAttenuation
            />
          </points>

          {/* Geodesic Wireframe Shell */}
          <Icosahedron ref={wireframeRef} args={[1.44, 2]}>
            <meshStandardMaterial
              color="#DDE3E8"
              emissive="#EAAA00"
              emissiveIntensity={hovered ? 0.45 : 0.25}
              wireframe
              transparent
              opacity={0.42}
              roughness={0.25}
              metalness={0.75}
            />
          </Icosahedron>

          {/* Dual Orbital Rings */}
          <Torus ref={ringOneRef} args={[1.82, 0.008, 12, 96]} rotation={[Math.PI / 2.6, 0.35, 0]}>
            <meshStandardMaterial color="#EAAA00" emissive="#EAAA00" emissiveIntensity={0.55} transparent opacity={0.55} />
          </Torus>
          <Torus ref={ringTwoRef} args={[1.98, 0.007, 12, 96]} rotation={[-Math.PI / 3.2, -0.45, 0]}>
            <meshStandardMaterial color="#DDE3E8" emissive="#3A0F34" emissiveIntensity={0.45} transparent opacity={0.35} />
          </Torus>
        </group>
      </Float>
    </>
  )
}

export default function Orb({ paused = false, mode = 'auto' }) {
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    // Ensure clean state on mount
  }, [])

  return (
    <div
      className={`orb-canvas ${hovered ? 'is-hovered' : ''}`}
      aria-label="Interactive 3D particle and wireframe sculpture morphing into Jay Navadiya"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <WebGLErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={1.15} />
          <pointLight position={[3, 3, 4]} intensity={26} color="#DDE3E8" />
          <pointLight position={[-3, -2, 2]} intensity={16} color="#3A0F34" />
          <Stars radius={65} depth={28} count={420} factor={2} saturation={0} fade speed={paused ? 0 : 0.35} />
          <ParticleWireframeScene paused={paused} hovered={hovered} mode={mode} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            rotateSpeed={0.85}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  )
}
