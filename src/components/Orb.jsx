import { Component, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Icosahedron, OrbitControls, Stars, Torus } from '@react-three/drei'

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

function GeodesicWireframeCore({ paused = false, hovered = false }) {
  const groupRef = useRef()
  const outerRef = useRef()
  const innerRef = useRef()
  const ringOneRef = useRef()
  const ringTwoRef = useRef()
  const pointerLightRef = useRef()

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)

    // Move dynamic light with cursor so wireframe edges shimmer as you hover
    if (pointerLightRef.current) {
      const lx = state.pointer.x * 3.4
      const ly = state.pointer.y * 3.4
      pointerLightRef.current.position.x += (lx - pointerLightRef.current.position.x) * dt * 8
      pointerLightRef.current.position.y += (ly - pointerLightRef.current.position.y) * dt * 8
    }

    // Cursor-reactive tilt, position drift, and hover scale
    if (groupRef.current) {
      const targetScale = hovered ? 1.08 : 1.0
      const s = groupRef.current.scale.x + (targetScale - groupRef.current.scale.x) * dt * 6
      groupRef.current.scale.setScalar(s)

      const targetX = hovered ? state.pointer.x * 0.28 : state.pointer.x * 0.1
      const targetY = hovered ? state.pointer.y * 0.28 : state.pointer.y * 0.1
      groupRef.current.position.x += (targetX - groupRef.current.position.x) * dt * 6
      groupRef.current.position.y += (targetY - groupRef.current.position.y) * dt * 6

      const tiltX = -state.pointer.y * (hovered ? 0.55 : 0.22)
      const tiltY = state.pointer.x * (hovered ? 0.55 : 0.22)
      groupRef.current.rotation.x += (tiltX - groupRef.current.rotation.x) * dt * 5
      groupRef.current.rotation.y += (tiltY - groupRef.current.rotation.y) * dt * 5
    }

    if (paused) return

    if (outerRef.current) {
      outerRef.current.rotation.y += dt * (hovered ? 0.36 : 0.18)
      outerRef.current.rotation.x += dt * 0.08
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.28
      innerRef.current.rotation.z += dt * 0.16
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += dt * 0.24
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= dt * 0.19
    }
  })

  return (
    <>
      <pointLight ref={pointerLightRef} position={[0, 0, 3.5]} intensity={hovered ? 42 : 24} color="#EAAA00" />
      <Float speed={paused ? 0 : 1.2} rotationIntensity={paused ? 0 : 0.25} floatIntensity={paused ? 0 : 0.55}>
        <group ref={groupRef}>
          {/* Outer Geodesic Wireframe */}
          <Icosahedron ref={outerRef} args={[1.34, 2]}>
            <meshStandardMaterial
              color="#DDE3E8"
              emissive="#EAAA00"
              emissiveIntensity={hovered ? 0.42 : 0.24}
              wireframe
              roughness={0.25}
              metalness={0.75}
            />
          </Icosahedron>

          {/* Inner Aubergine-Marigold Wireframe Core */}
          <Icosahedron ref={innerRef} args={[0.78, 1]}>
            <meshStandardMaterial
              color="#EAAA00"
              emissive="#3A0F34"
              emissiveIntensity={0.9}
              wireframe
              roughness={0.3}
              metalness={0.8}
            />
          </Icosahedron>

          {/* Dual Orbital Rings */}
          <Torus ref={ringOneRef} args={[1.66, 0.012, 12, 96]} rotation={[Math.PI / 2.6, 0.35, 0]}>
            <meshStandardMaterial color="#EAAA00" emissive="#EAAA00" emissiveIntensity={0.6} metalness={0.8} roughness={0.2} />
          </Torus>
          <Torus ref={ringTwoRef} args={[1.82, 0.01, 12, 96]} rotation={[-Math.PI / 3.2, -0.45, 0]}>
            <meshStandardMaterial color="#DDE3E8" emissive="#3A0F34" emissiveIntensity={0.5} metalness={0.7} roughness={0.3} />
          </Torus>
        </group>
      </Float>
    </>
  )
}

export default function Orb({ paused = false }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`orb-canvas ${hovered ? 'is-hovered' : ''}`}
      aria-label="Interactive 3D geodesic wireframe orb. Hover or drag to rotate."
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <WebGLErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 5.1], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={1.15} />
          <pointLight position={[3, 3, 4]} intensity={28} color="#DDE3E8" />
          <pointLight position={[-3, -2, 2]} intensity={16} color="#3A0F34" />
          <Stars radius={65} depth={28} count={420} factor={2} saturation={0} fade speed={paused ? 0 : 0.35} />
          <GeodesicWireframeCore paused={paused} hovered={hovered} />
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
