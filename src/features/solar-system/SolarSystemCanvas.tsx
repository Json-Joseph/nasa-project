import { Suspense, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { TextureLoader } from 'three'
import { PLANET_TEXTURES, SATURN_RING_TEXTURE, SUN_TEXTURE } from '@/utils/constants'
import { supportsWebGL } from '@/utils/webgl'

const BODIES = [
  { name: 'Mercury', au: 0.39, size: 0.12, orbit: 1.6, rot: 1.4 },
  { name: 'Venus', au: 0.72, size: 0.18, orbit: 1.15, rot: 0.7 },
  { name: 'Earth', au: 1.0, size: 0.2, orbit: 1, rot: 1.8 },
  { name: 'Mars', au: 1.52, size: 0.15, orbit: 0.8, rot: 1.5 },
  { name: 'Jupiter', au: 2.8, size: 0.45, orbit: 0.45, rot: 2.2 },
  { name: 'Saturn', au: 3.6, size: 0.38, orbit: 0.35, rot: 1.9 },
  { name: 'Uranus', au: 4.4, size: 0.26, orbit: 0.28, rot: 1.3 },
  { name: 'Neptune', au: 5.1, size: 0.25, orbit: 0.22, rot: 1.2 },
]

function OrbitRing({ radius }: { radius: number }) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius - 0.03, radius + 0.03, 96]} />
      <meshBasicMaterial color="#334155" transparent opacity={0.35} side={THREE.DoubleSide} />
    </mesh>
  )
}

function Sun() {
  const ref = useRef<THREE.Mesh>(null)
  const map = useLoader(TextureLoader, SUN_TEXTURE)
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.15
  })
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.65, 64, 64]} />
      <meshStandardMaterial map={map} emissive="#fbbf24" emissiveIntensity={1.15} color="#f59e0b" />
      <pointLight intensity={3.2} distance={50} decay={2} color="#fde68a" />
    </mesh>
  )
}

function PlanetBody({
  name,
  orbitRadius,
  size,
  orbitSpeed,
  rotationSpeed,
  phase,
  speedMul,
  onHit,
}: {
  name: string
  orbitRadius: number
  size: number
  orbitSpeed: number
  rotationSpeed: number
  phase: number
  speedMul: number
  onHit: (name: string) => void
}) {
  const ref = useRef<THREE.Group>(null)
  const meshRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const angle = useRef(phase)
  const map = useLoader(TextureLoader, PLANET_TEXTURES[name])
  const ringTex = useLoader(TextureLoader, SATURN_RING_TEXTURE)
  const ringInner = size * 1.5
  const ringOuter = size * 2.35

  useFrame((_, delta) => {
    angle.current += delta * orbitSpeed * speedMul * 0.35
    if (meshRef.current) meshRef.current.rotation.y += delta * rotationSpeed * 0.35
    if (ringRef.current) ringRef.current.rotation.z += delta * 0.08
    if (!ref.current) return
    const r = orbitRadius * 1.2
    ref.current.position.set(Math.cos(angle.current) * r, 0, Math.sin(angle.current) * r)
  })

  return (
    <group ref={ref}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation()
          onHit(name)
        }}
      >
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial map={map} roughness={0.6} metalness={0.04} />
      </mesh>
      {name === 'Saturn' ? (
        <mesh ref={ringRef} rotation={[Math.PI / 2.8, 0, 0]}>
          <ringGeometry args={[ringInner, ringOuter, 128]} />
          <meshStandardMaterial map={ringTex} transparent opacity={0.95} side={THREE.DoubleSide} />
        </mesh>
      ) : null}
    </group>
  )
}

function System({ speedMul, onSelect }: { speedMul: number; onSelect: (name: string) => void }) {
  return (
    <>
      <Sun />
      {BODIES.map((b, i) => (
        <group key={b.name}>
          <OrbitRing radius={b.au * 1.2} />
          <PlanetBody
            name={b.name}
            orbitRadius={b.au}
            size={b.size}
            orbitSpeed={b.orbit}
            rotationSpeed={b.rot}
            phase={i * 0.7}
            speedMul={speedMul}
            onHit={onSelect}
          />
        </group>
      ))}
    </>
  )
}

function SceneFallback() {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial color="#f59e0b" emissive="#fbbf24" emissiveIntensity={1} />
      </mesh>
    </group>
  )
}

export function SolarSystemCanvas() {
  const [speed, setSpeed] = useState(1)
  const [selected, setSelected] = useState<string | null>(null)
  const canRender3D = useMemo(() => supportsWebGL(), [])

  if (!canRender3D) {
    return (
      <div className="flex h-[min(560px,70vh)] w-full items-center justify-center rounded-2xl border border-white/10 bg-black text-sm text-slate-400">
        WebGL not available. Solar System 3D cannot render on this device.
      </div>
    )
  }

  return (
    <div className="relative h-[min(560px,70vh)] w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
      <Canvas camera={{ position: [0, 9, 14], fov: 45 }} dpr={[1, 2]}>
        <color attach="background" args={['#020617']} />
        <ambientLight intensity={0.2} />
        <Stars radius={120} depth={50} count={4000} factor={2.5} saturation={0} fade />
        <Suspense fallback={<SceneFallback />}>
          <System speedMul={speed} onSelect={setSelected} />
        </Suspense>
        <OrbitControls enablePan maxPolarAngle={Math.PI / 2.05} minDistance={7} maxDistance={32} />
      </Canvas>

      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-950/80 p-3 text-sm text-slate-200 backdrop-blur md:left-auto md:right-3 md:top-3 md:w-72 md:flex-col md:items-stretch">
        <label className="flex flex-1 flex-col gap-1 text-xs text-slate-400">
          Orbit speed
          <input
            type="range"
            min={0}
            max={3}
            step={0.05}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="accent-sky-400"
          />
        </label>
        <p className="text-xs text-slate-500">Click a planet for a quick fact.</p>
      </div>

      {selected ? (
        <div className="absolute left-3 top-3 max-w-xs rounded-xl border border-sky-500/40 bg-slate-950/90 p-4 text-sm text-slate-100 shadow-xl backdrop-blur">
          <p className="font-display text-sky-200">{selected}</p>
          <p className="mt-2 text-slate-400">
            {selected === 'Earth' && 'Only known world with oceans of liquid water and life.'}
            {selected === 'Mars' && 'Rusty surface; robots are searching for ancient microbes.'}
            {selected === 'Jupiter' && 'Gas giant — storms larger than Earth swirl for centuries.'}
            {selected === 'Saturn' && 'Thousands of icy ring particles dance around the planet.'}
            {selected === 'Mercury' && 'Sun-blasted and cratered; wild day/night temperature swings.'}
            {selected === 'Venus' && 'Thick clouds trap heat — hotter than an oven, every day.'}
            {selected === 'Uranus' && 'Tilted ice giant with a faint ring system.'}
            {selected === 'Neptune' && 'Windy blue world far from the Sun.'}
          </p>
          <button type="button" onClick={() => setSelected(null)} className="mt-3 text-xs text-sky-400 hover:underline">
            Close
          </button>
        </div>
      ) : null}
    </div>
  )
}
