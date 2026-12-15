import { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Icosahedron, OrbitControls, Stars, Torus } from '@react-three/drei'
import * as THREE from 'three'

const PARTICLE_COUNT = typeof window !== 'undefined' && window.innerWidth < 768 ? 3200 : 5200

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
  grad.addColorStop(0.24, 'rgba(255, 245, 218, 0.92)')
  grad.addColorStop(0.6, 'rgba(234, 170, 0, 0.25)')
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

/**
 * Draws text with custom letter spacing on an offscreen 2D canvas for crisp particle sampling.
 */
function drawSpacedText(ctx, text, centerX, y, spacing) {
  const chars = text.split('')
  const widths = chars.map((ch) => ctx.measureText(ch).width)
  const totalWidth = widths.reduce((a, b) => a + b, 0) + spacing * Math.max(0, chars.length - 1)
  let cursorX = centerX - totalWidth / 2
  chars.forEach((ch, idx) => {
    ctx.fillText(ch, cursorX + widths[idx] / 2, y)
    cursorX += widths[idx] + spacing
  })
}

/**
 * Generates Fibonacci sphere points + high-res "JAY NAVADIYA" 3D text points + burst offsets.
 */
function buildParticleTargets(count) {
  const sphere = new Float32Array(count * 3)
  const text = new Float32Array(count * 3)
  const burst = new Float32Array(count * 3)
  const sphereColors = new Float32Array(count * 3)
  const textColors = new Float32Array(count * 3)

  const gold = new THREE.Color('#EAAA00')
  const warmGold = new THREE.Color('#FFD25A')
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

    // Burst vector (smooth radial expansion)
    const burstR = 1.95 + (i % 9) * 0.16
    burst[i * 3] = Math.cos(theta) * radiusAtY * burstR
    burst[i * 3 + 1] = y * burstR
    burst[i * 3 + 2] = Math.sin(theta) * radiusAtY * burstR

    const sc = i % 5 === 0 ? gold : i % 13 === 0 ? aubergineGlow : silver
    sphereColors[i * 3] = sc.r
    sphereColors[i * 3 + 1] = sc.g
    sphereColors[i * 3 + 2] = sc.b
  }

  // 2. High-res offscreen canvas for "JAY" + "NAVADIYA"
  const w = 960
  const h = 380
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  // Top line: JAY (bold architectural Syne)
  ctx.font = '800 156px "Syne", "Space Grotesk", sans-serif'
  drawSpacedText(ctx, 'JAY', w / 2, 128, 18)

  // Bottom line: NAVADIYA (clean geometric Space Grotesk with refined tracking)
  ctx.font = '700 84px "Space Grotesk", "Syne", sans-serif'
  drawSpacedText(ctx, 'NAVADIYA', w / 2, 266, 12)

  const imgData = ctx.getImageData(0, 0, w, h).data
  const hits = []
  const step = 2
  for (let py = 0; py < h; py += step) {
    for (let px = 0; px < w; px += step) {
      const idx = (py * w + px) * 4
      if (imgData[idx] > 125) {
        hits.push([px, py])
      }
    }
  }

  if (hits.length > 0) {
    for (let i = 0; i < count; i++) {
      const [px, py] = hits[Math.floor((i / count) * hits.length) % hits.length]
      const nx = (px / w - 0.5) * 4.05
      const ny = (0.5 - py / h) * 1.78
      const nz = Math.sin(i * 0.65) * 0.045
      text[i * 3] = nx
      text[i * 3 + 1] = ny
      text[i * 3 + 2] = nz

      // Color "JAY" in warm marigold gold and "NAVADIYA" in crisp ice silver
      const isTopWord = py < 198
      const tc = isTopWord ? (i % 3 === 0 ? warmGold : gold) : silver
      textColors[i * 3] = tc.r
      textColors[i * 3 + 1] = tc.g
      textColors[i * 3 + 2] = tc.b
    }
  } else {
    text.set(sphere)
    textColors.set(sphereColors)
  }

  return { sphere, text, burst, sphereColors, textColors }
}

function damp(current, target, lambda, dt) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt))
}

function smoothstep(t) {
  const c = Math.max(0, Math.min(1, t))
  return c * c * (3 - 2 * c)
}

function ParticleWireframeScene({ paused = false, hovered = false, mode = 'auto', fontVersion = 0 }) {
  const groupRef = useRef()
  const pointsRef = useRef()
  const wireframeRef = useRef()
  const innerWireRef = useRef()
  const ringOneRef = useRef()
  const ringTwoRef = useRef()
  const pointerLightRef = useRef()

  const { sphere, text, burst, sphereColors, textColors } = useMemo(
    () => buildParticleTargets(PARTICLE_COUNT),
    // Re-sample text positions once web fonts finish loading
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [fontVersion]
  )

  const glowTex = useMemo(() => createGlowTexture(), [])
  const currentPositions = useMemo(() => new Float32Array(sphere), [sphere])
  const currentColors = useMemo(() => new Float32Array(sphereColors), [sphereColors])

  const morphLinearRef = useRef(mode === 'text' ? 1 : 0)
  const clockAccum = useRef(0)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)

    // Determine target morph factor: 7s Wireframe Sphere (0) <-> 5s "JAY NAVADIYA" (1) in a 12s loop
    let targetMorph = 0
    if (mode === 'text') {
      targetMorph = 1
    } else if (mode === 'sphere') {
      targetMorph = 0
    } else if (!paused) {
      clockAccum.current += dt
      const cycle = clockAccum.current % 12.0
      targetMorph = cycle >= 7.0 ? 1 : 0
    }

    morphLinearRef.current = damp(morphLinearRef.current, targetMorph, 2.6, dt)
    const m = smoothstep(morphLinearRef.current)
    const burstFactor = Math.sin(m * Math.PI) * 0.34

    // Update dynamic pointer light smoothly
    if (pointerLightRef.current) {
      pointerLightRef.current.position.x = damp(pointerLightRef.current.position.x, state.pointer.x * 3.6, 8, dt)
      pointerLightRef.current.position.y = damp(pointerLightRef.current.position.y, state.pointer.y * 3.6, 8, dt)
    }

    // Cursor-reactive tilt & hover scale with exponential damping
    if (groupRef.current) {
      const targetScale = hovered ? 1.055 : 1.0
      const nextScale = damp(groupRef.current.scale.x, targetScale, 6.5, dt)
      groupRef.current.scale.setScalar(nextScale)

      const tiltX = -state.pointer.y * (hovered ? 0.32 : 0.12)
      const tiltY = state.pointer.x * (hovered ? 0.38 : 0.14)
      groupRef.current.rotation.x = damp(groupRef.current.rotation.x, tiltX, 5.5, dt)
      groupRef.current.rotation.y = damp(groupRef.current.rotation.y, tiltY, 5.5, dt)
    }

    // Animate particles + smooth color blend between Sphere and "JAY NAVADIYA"
    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.attributes.position
      const colAttr = pointsRef.current.geometry.attributes.color
      const posArr = posAttr.array
      const colArr = colAttr.array

      const px = state.pointer.x * 2.15
      const py = state.pointer.y * 1.45
      const t = state.clock.elapsedTime
      const invM = 1 - m

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3
        const baseX = sphere[i3] * invM + text[i3] * m + burst[i3] * burstFactor
        const baseY = sphere[i3 + 1] * invM + text[i3 + 1] * m + burst[i3 + 1] * burstFactor
        const baseZ = sphere[i3 + 2] * invM + text[i3 + 2] * m + burst[i3 + 2] * burstFactor

        const shimmer = paused ? 0 : Math.sin(t * 1.4 + i * 0.12) * 0.011
        const organicDrift = paused ? 0 : invM * 0.032
        const driftX = organicDrift ? Math.sin(t * 0.85 + i * 0.37) * organicDrift : 0
        const driftY = organicDrift ? Math.cos(t * 0.72 + i * 0.53) * organicDrift : 0
        const driftZ = organicDrift ? Math.sin(t * 0.94 + i * 0.29) * organicDrift : 0

        let repelX = 0
        let repelY = 0
        let repelZ = 0
        if (hovered) {
          const dx = baseX - px
          const dy = baseY - py
          const distSq = dx * dx + dy * dy
          if (distSq < 0.68 && distSq > 0.0001) {
            const force = (1 - distSq / 0.68) * 0.22
            const dist = Math.sqrt(distSq)
            repelX = (dx / dist) * force
            repelY = (dy / dist) * force
            repelZ = force * 0.55
          }
        }

        const tx = baseX + shimmer + driftX + repelX
        const ty = baseY + shimmer + driftY + repelY
        const tz = baseZ + driftZ + repelZ

        const k = 1 - Math.exp(-8.5 * dt)
        posArr[i3] += (tx - posArr[i3]) * k
        posArr[i3 + 1] += (ty - posArr[i3 + 1]) * k
        posArr[i3 + 2] += (tz - posArr[i3 + 2]) * k

        colArr[i3] = sphereColors[i3] * invM + textColors[i3] * m
        colArr[i3 + 1] = sphereColors[i3 + 1] * invM + textColors[i3 + 1] * m
        colArr[i3 + 2] = sphereColors[i3 + 2] * invM + textColors[i3 + 2] * m
      }

      posAttr.needsUpdate = true
      colAttr.needsUpdate = true

      if (!paused) {
        if (m > 0.25) {
          // Shortest-angle wrap so text always aligns upright without unwinding multiple turns
          const wrappedY = Math.atan2(Math.sin(pointsRef.current.rotation.y), Math.cos(pointsRef.current.rotation.y))
          pointsRef.current.rotation.y = damp(wrappedY, 0, 4.5, dt)
          pointsRef.current.rotation.x = damp(pointsRef.current.rotation.x, 0, 4.5, dt)
          pointsRef.current.rotation.z = damp(pointsRef.current.rotation.z, 0, 4.5, dt)
        } else {
          pointsRef.current.rotation.y += dt * 0.22
          pointsRef.current.rotation.x = damp(pointsRef.current.rotation.x, Math.sin(t * 0.42) * 0.22, 2.5, dt)
          pointsRef.current.rotation.z = damp(pointsRef.current.rotation.z, Math.cos(t * 0.31) * 0.12, 2.5, dt)
        }
      }
    }

    // Smoothly breathe & fade geodesic wireframe shells
    if (wireframeRef.current) {
      const wfScale = damp(wireframeRef.current.scale.x, 1 + m * 0.34, 4.5, dt)
      wireframeRef.current.scale.setScalar(wfScale)
      wireframeRef.current.material.opacity = damp(wireframeRef.current.material.opacity, THREE.MathUtils.lerp(0.44, 0.09, m), 5, dt)
      if (!paused) {
        wireframeRef.current.rotation.y += dt * 0.14
        wireframeRef.current.rotation.x += dt * 0.06
      }
    }

    if (innerWireRef.current) {
      innerWireRef.current.material.opacity = damp(innerWireRef.current.material.opacity, THREE.MathUtils.lerp(0.32, 0.04, m), 5, dt)
      if (!paused) {
        innerWireRef.current.rotation.y -= dt * 0.18
        innerWireRef.current.rotation.z += dt * 0.09
      }
    }

    if (!paused) {
      if (ringOneRef.current) ringOneRef.current.rotation.z += dt * 0.18
      if (ringTwoRef.current) ringTwoRef.current.rotation.z -= dt * 0.14
    }
  })

  return (
    <>
      <pointLight ref={pointerLightRef} position={[0, 0, 3.5]} intensity={hovered ? 40 : 24} color="#EAAA00" />
      <Float speed={paused ? 0 : 0.9} rotationIntensity={paused ? 0 : 0.12} floatIntensity={paused ? 0 : 0.3}>
        <group ref={groupRef}>
          {/* 5,200 Smooth Morphing Particles */}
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
                array={currentColors}
                itemSize={3}
              />
            </bufferGeometry>
            <pointsMaterial
              size={0.042}
              map={glowTex}
              vertexColors
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              sizeAttenuation
            />
          </points>

          {/* Outer Geodesic Wireframe Shell */}
          <Icosahedron ref={wireframeRef} args={[1.44, 2]}>
            <meshStandardMaterial
              color="#DDE3E8"
              emissive="#EAAA00"
              emissiveIntensity={hovered ? 0.45 : 0.25}
              wireframe
              transparent
              opacity={0.44}
              roughness={0.25}
              metalness={0.75}
            />
          </Icosahedron>

          {/* Inner Counter-Rotating Wireframe Core */}
          <Icosahedron ref={innerWireRef} args={[0.92, 1]}>
            <meshStandardMaterial
              color="#EAAA00"
              emissive="#3A0F34"
              emissiveIntensity={0.85}
              wireframe
              transparent
              opacity={0.32}
              roughness={0.3}
              metalness={0.8}
            />
          </Icosahedron>

          {/* Dual High-Segment Orbital Rings */}
          <Torus ref={ringOneRef} args={[1.82, 0.007, 16, 128]} rotation={[Math.PI / 2.6, 0.35, 0]}>
            <meshStandardMaterial color="#EAAA00" emissive="#EAAA00" emissiveIntensity={0.55} transparent opacity={0.5} />
          </Torus>
          <Torus ref={ringTwoRef} args={[1.98, 0.006, 16, 128]} rotation={[-Math.PI / 3.2, -0.45, 0]}>
            <meshStandardMaterial color="#DDE3E8" emissive="#3A0F34" emissiveIntensity={0.45} transparent opacity={0.32} />
          </Torus>
        </group>
      </Float>
    </>
  )
}

export default function Orb({ paused = false, mode = 'auto' }) {
  const containerRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [inView, setInView] = useState(true)
  const [tabVisible, setTabVisible] = useState(
    typeof document !== 'undefined' ? document.visibilityState !== 'hidden' : true
  )
  const [fontVersion, setFontVersion] = useState(0)

  useEffect(() => {
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        setFontVersion((v) => v + 1)
      })
    }
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (typeof document === 'undefined') return
    const onVisibility = () => setTabVisible(document.visibilityState !== 'hidden')
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const effectivePaused = paused || !inView || !tabVisible

  return (
    <div
      ref={containerRef}
      className={`orb-canvas ${hovered ? 'is-hovered' : ''}`}
      aria-label="Interactive 3D particle and wireframe sculpture morphing into Jay Navadiya"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <WebGLErrorBoundary>
        <Canvas
          frameloop={effectivePaused ? 'demand' : 'always'}
          camera={{ position: [0, 0, 5.2], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={1.15} />
          <pointLight position={[3, 3, 4]} intensity={26} color="#DDE3E8" />
          <pointLight position={[-3, -2, 2]} intensity={16} color="#3A0F34" />
          <Stars radius={65} depth={28} count={420} factor={2} saturation={0} fade speed={effectivePaused ? 0 : 0.35} />
          <ParticleWireframeScene
            paused={effectivePaused}
            hovered={hovered}
            mode={mode}
            fontVersion={fontVersion}
          />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.055}
            rotateSpeed={0.8}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  )
}
