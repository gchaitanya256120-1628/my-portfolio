import { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Pause, Play } from 'lucide-react'
import * as THREE from 'three'

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function GlassPrism({
  position,
  rotation = [0, 0, 0],
  size = [1, 1, 1],
  edgeColor = '#d8b4fe',
  bodyColor = '#7c3aed',
  opacity = 0.24,
}) {
  const edgesGeometry = useMemo(() => {
    const box = new THREE.BoxGeometry(size[0], size[1], size[2])
    const edges = new THREE.EdgesGeometry(box)
    box.dispose()
    return edges
  }, [size[0], size[1], size[2]])

  useEffect(() => {
    return () => {
      edgesGeometry.dispose()
    }
  }, [edgesGeometry])

  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={size} />
        <meshPhysicalMaterial
          color={bodyColor}
          transparent
          opacity={opacity}
          roughness={0.14}
          metalness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.12}
          reflectivity={0.9}
          depthWrite={false}
        />
      </mesh>
      <lineSegments geometry={edgesGeometry}>
        <lineBasicMaterial color={edgeColor} transparent opacity={0.78} />
      </lineSegments>
    </group>
  )
}

function GeometricSculpture({ isPlaying, pointerTarget, isCompact }) {
  const clusterRef = useRef(null)
  const coreRef = useRef(null)
  const ringOneRef = useRef(null)
  const ringTwoRef = useRef(null)
  const shardsRef = useRef(null)

  const particleGeo = useMemo(() => {
    const count = isCompact ? 34 : 60
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + (i % 5) * 0.4
      const radius = 1.65 + (i % 7) * 0.26
      const y = ((i % 9) - 4) * 0.34
      positions[i * 3] = Math.cos(angle) * radius
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = Math.sin(angle) * radius
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geometry
  }, [isCompact])

  useEffect(() => {
    return () => {
      particleGeo.dispose()
    }
  }, [particleGeo])

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05)

    if (clusterRef.current) {
      const targetRotY = pointerTarget.current.x * 0.55 + pointerTarget.current.dragX
      const targetRotX = pointerTarget.current.y * 0.25 + pointerTarget.current.dragY
      clusterRef.current.rotation.y = THREE.MathUtils.lerp(
        clusterRef.current.rotation.y,
        targetRotY,
        clampedDelta * 4.5,
      )
      clusterRef.current.rotation.x = THREE.MathUtils.lerp(
        clusterRef.current.rotation.x,
        targetRotX,
        clampedDelta * 4.5,
      )

      if (isPlaying) {
        const t = state.clock.elapsedTime
        clusterRef.current.position.y = 0.12 + Math.sin(t * 1.1) * 0.08
      }
    }

    if (!isPlaying) return

    if (coreRef.current) {
      coreRef.current.rotation.y += clampedDelta * 0.52
      coreRef.current.rotation.x += clampedDelta * 0.22
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += clampedDelta * 0.28
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= clampedDelta * 0.2
    }
    if (shardsRef.current) {
      shardsRef.current.rotation.y -= clampedDelta * 0.16
    }
  })

  return (
    <group>
      {/* Sleek metallic circular pedestal with purple rim light */}
      <group position={[0, -1.68, 0]}>
        <mesh position={[0, -0.06, 0]}>
          <cylinderGeometry args={[1.55, 1.76, 0.14, 56]} />
          <meshStandardMaterial color="#0e0d1a" metalness={0.86} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[1.25, 1.36, 0.1, 56]} />
          <meshStandardMaterial color="#171529" metalness={0.82} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.11, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.26, 0.018, 16, 80]} />
          <meshStandardMaterial
            color="#d8b4fe"
            emissive="#a855f7"
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0, -0.01, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.66, 0.012, 12, 80]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#7c3aed"
            emissiveIntensity={1.4}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Interactive floating geometric cluster */}
      <group ref={clusterRef} position={[0, 0.12, 0]}>
        {/* Primary glass cube & inner glowing core */}
        <group position={[0.36, 0.38, 0.08]} rotation={[0.42, 0.58, -0.22]}>
          <GlassPrism
            position={[0, 0, 0]}
            size={[1.38, 1.38, 1.38]}
            bodyColor="#8b5cf6"
            edgeColor="#e9d5ff"
            opacity={0.26}
          />
          <mesh ref={coreRef}>
            <octahedronGeometry args={[0.52, 0]} />
            <meshStandardMaterial
              color="#c084fc"
              emissive="#9333ea"
              emissiveIntensity={1.6}
              metalness={0.45}
              roughness={0.18}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Companion translucent geometric cubes */}
        <GlassPrism
          position={[-0.88, -0.42, 0.44]}
          rotation={[0.3, -0.5, 0.25]}
          size={[0.88, 0.88, 0.88]}
          bodyColor="#6d28d9"
          edgeColor="#c084fc"
          opacity={0.2}
        />

        <GlassPrism
          position={[-1.02, 1.04, -0.35]}
          rotation={[0.48, 0.35, -0.36]}
          size={[0.78, 0.78, 0.18]}
          bodyColor="#4c1d95"
          edgeColor="#a855f7"
          opacity={0.24}
        />

        <GlassPrism
          position={[0.86, -0.64, -0.18]}
          rotation={[-0.28, 0.62, 0.18]}
          size={[0.92, 0.64, 0.92]}
          bodyColor="#5b21b6"
          edgeColor="#c084fc"
          opacity={0.18}
        />

        {/* Orbital rings */}
        <group ref={ringOneRef} rotation={[1.22, 0.28, -0.24]} scale={[1.1, 0.76, 1]}>
          <mesh>
            <torusGeometry args={[2.06, 0.012, 12, 120]} />
            <meshStandardMaterial
              color="#e9d5ff"
              emissive="#a855f7"
              emissiveIntensity={1.7}
              transparent
              opacity={0.85}
              toneMapped={false}
            />
          </mesh>
        </group>

        <group ref={ringTwoRef} rotation={[0.76, -0.52, 0.42]} scale={[0.96, 1.08, 1]}>
          <mesh>
            <torusGeometry args={[1.72, 0.009, 12, 100]} />
            <meshStandardMaterial
              color="#c4b5fd"
              emissive="#7c3aed"
              emissiveIntensity={1.2}
              transparent
              opacity={0.62}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Orbiting crystal shards & starlight dust */}
        <group ref={shardsRef}>
          <mesh position={[-1.78, 0.18, 0.32]} rotation={[0.4, 0.7, 0.2]}>
            <octahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial
              color="#d8b4fe"
              emissive="#9333ea"
              emissiveIntensity={1.1}
              metalness={0.5}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[1.82, 0.42, -0.45]} rotation={[0.9, 0.2, 0.6]}>
            <octahedronGeometry args={[0.13, 0]} />
            <meshStandardMaterial
              color="#c084fc"
              emissive="#7c3aed"
              emissiveIntensity={1.0}
              metalness={0.5}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0.15, 1.68, -0.4]} rotation={[0.2, 0.8, 0.5]}>
            <octahedronGeometry args={[0.11, 0]} />
            <meshStandardMaterial
              color="#e9d5ff"
              emissive="#a855f7"
              emissiveIntensity={1.2}
              metalness={0.4}
              roughness={0.2}
            />
          </mesh>

          <points geometry={particleGeo}>
            <pointsMaterial
              color="#e9d5ff"
              size={0.034}
              transparent
              opacity={0.75}
              sizeAttenuation
            />
          </points>
        </group>
      </group>
    </group>
  )
}

function StaticFallbackArt() {
  return (
    <div className="hero-3d-fallback" aria-hidden="true">
      <div className="hero-3d-fallback__ring hero-3d-fallback__ring--outer" />
      <div className="hero-3d-fallback__ring hero-3d-fallback__ring--inner" />
      <div className="hero-3d-fallback__cube" />
      <div className="hero-3d-fallback__pedestal" />
    </div>
  )
}

export default function HeroScene3D() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isCompact, setIsCompact] = useState(false)
  const pointerTarget = useRef({ x: 0, y: 0, dragX: 0, dragY: 0 })
  const draggingRef = useRef(false)
  const lastPointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const compactQuery = window.matchMedia('(max-width: 767px)')

    const syncMotion = () => {
      setPrefersReducedMotion(motionQuery.matches)
      if (motionQuery.matches) {
        setIsPlaying(false)
      }
    }
    const syncCompact = () => setIsCompact(compactQuery.matches)

    syncMotion()
    syncCompact()
    motionQuery.addEventListener('change', syncMotion)
    compactQuery.addEventListener('change', syncCompact)

    return () => {
      motionQuery.removeEventListener('change', syncMotion)
      compactQuery.removeEventListener('change', syncCompact)
    }
  }, [])

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1

    if (!prefersReducedMotion) {
      pointerTarget.current.x = nx * 0.65
      pointerTarget.current.y = ny * 0.45
    }

    if (draggingRef.current) {
      const dx = event.clientX - lastPointerRef.current.x
      const dy = event.clientY - lastPointerRef.current.y
      pointerTarget.current.dragX += dx * 0.008
      pointerTarget.current.dragY = THREE.MathUtils.clamp(
        pointerTarget.current.dragY + dy * 0.005,
        -0.55,
        0.55,
      )
      lastPointerRef.current = { x: event.clientX, y: event.clientY }
    }
  }

  const handlePointerDown = (event) => {
    draggingRef.current = true
    lastPointerRef.current = { x: event.clientX, y: event.clientY }
  }

  const handlePointerEnd = () => {
    draggingRef.current = false
  }

  return (
    <div
      className="hero-3d-stage"
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerEnd}
      onPointerLeave={() => {
        draggingRef.current = false
        pointerTarget.current.x = 0
        pointerTarget.current.y = 0
      }}
      role="region"
      aria-label="Interactive 3D geometric composition"
    >
      <div className="hero-3d-stage__glow" aria-hidden="true" />

      <SceneErrorBoundary fallback={<StaticFallbackArt />}>
        <Canvas
          className="hero-3d-canvas"
          dpr={isCompact ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 0.25, 6.1], fov: 40 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.5} />
          <directionalLight position={[4, 6, 4]} intensity={1.35} color="#f5f3ff" />
          <pointLight position={[2.2, 2.4, 3.2]} intensity={16} color="#c084fc" />
          <pointLight position={[-2.8, 0.6, 2.0]} intensity={9} color="#818cf8" />
          <pointLight position={[0, -1.35, 1.4]} intensity={11} color="#9333ea" />

          <GeometricSculpture
            isPlaying={isPlaying}
            pointerTarget={pointerTarget}
            isCompact={isCompact}
          />
        </Canvas>
      </SceneErrorBoundary>

      <div className="hero-3d-controls">
        <span className="hero-3d-hint">Drag or move pointer to tilt</span>
        <button
          type="button"
          className="hero-3d-toggle"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? 'Pause 3D animation' : 'Play 3D animation'}
        >
          {isPlaying ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          <span>{isPlaying ? 'Pause' : 'Play'}</span>
        </button>
      </div>
    </div>
  )
}
