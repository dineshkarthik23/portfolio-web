import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment, OrbitControls } from '@react-three/drei'

// ── Animated mesh scene ──────────────────────────────────────────
function SceneObjects({ mouseRef }) {
  const meshRef  = useRef(null)
  const ring1Ref = useRef(null)
  const ring2Ref = useRef(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime

    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.18
      meshRef.current.rotation.x = Math.sin(t * 0.4) * 0.12
      if (mouseRef?.current) {
        meshRef.current.rotation.x += mouseRef.current.y * 0.06
        meshRef.current.rotation.y += mouseRef.current.x * 0.06
      }
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.3) * 0.08
      ring1Ref.current.rotation.z = t * 0.12
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = Math.PI / 3 - t * 0.09
      ring2Ref.current.rotation.z = -t * 0.1
    }
  })

  return (
    <group>
      {/* Core sphere with Float */}
      <Float speed={2} rotationIntensity={0.3} floatIntensity={0.6}>
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.2, 3]} />
          <meshStandardMaterial
            color="#00d8ff"
            emissive="#0088cc"
            emissiveIntensity={0.6}
            metalness={0.7}
            roughness={0.15}
            wireframe={false}
          />
        </mesh>
      </Float>

      {/* Outer wireframe shell */}
      <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.3}>
        <mesh>
          <icosahedronGeometry args={[1.6, 1]} />
          <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.25} />
        </mesh>
      </Float>

      {/* Orbital rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.1, 0.012, 8, 120]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.65, 0.008, 8, 120]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.38} />
      </mesh>

      {/* Satellite dots */}
      {[0, 1, 2].map((i) => (
        <SatelliteDot key={i} index={i} />
      ))}
    </group>
  )
}

function SatelliteDot({ index }) {
  const ref    = useRef(null)
  const angle  = (index / 3) * Math.PI * 2
  const colors = ['#00f0ff', '#8b5cf6', '#22d3ee']

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (!ref.current) return
    const a = angle + t * (0.38 + index * 0.08)
    ref.current.position.x = Math.cos(a) * 2.15
    ref.current.position.z = Math.sin(a) * 2.15
    ref.current.position.y = Math.sin(t * 0.85 + index * 2) * 0.25
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.065, 8, 8]} />
      <meshStandardMaterial
        color={colors[index]}
        emissive={colors[index]}
        emissiveIntensity={2.5}
      />
    </mesh>
  )
}

// ── Canvas loading fallback ──────────────────────────────────────
function CanvasFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative h-32 w-32">
        <div className="absolute inset-0 rounded-full border border-accent-blue/30 animate-pulse" />
        <div className="absolute inset-4 rounded-full border border-accent-purple/30 animate-spin-slow" />
      </div>
    </div>
  )
}

// ── Export ───────────────────────────────────────────────────────
export default function HeroScene({ mouseRef }) {
  return (
    // Explicit dark bg so canvas never flashes white on load
    <div className="h-full w-full" style={{ background: 'hsl(222 40% 7% / 1)' }}>
      <Suspense fallback={<CanvasFallback />}>
        <Canvas
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          camera={{ position: [0, 0, 5.5], fov: 50 }}
          dpr={[1, 1.5]}
          style={{ width: '100%', height: '100%', background: 'transparent' }}
          onCreated={({ gl }) => {
            // Make WebGL context fully transparent so parent bg shows through
            gl.setClearColor(0x000000, 0)
          }}
        >
          <ambientLight intensity={0.35} />
          <pointLight color="#00f0ff" intensity={3} position={[3, 3, 3]} />
          <pointLight color="#8b5cf6" intensity={2} position={[-3, -2, 2]} />
          <pointLight color="#22d3ee" intensity={1.5} position={[0, 4, -3]} />
          <Environment preset="city" />
          <SceneObjects mouseRef={mouseRef} />
          <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        </Canvas>
      </Suspense>
    </div>
  )
}
