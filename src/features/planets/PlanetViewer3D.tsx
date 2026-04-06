import { Suspense, useLayoutEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { TextureLoader } from 'three'
import { useLoader } from '@react-three/fiber'
import type { Moon } from '@/types'
import { EARTH_CLOUD_TEXTURE, PLANET_HEX, PLANET_TEXTURES, SATURN_RING_TEXTURE } from '@/utils/constants'
import { supportsWebGL } from '@/utils/webgl'

function ColoredSphere({ name }: { name: string }) {
  const color = useMemo(() => PLANET_HEX[name] ?? '#64748b', [name])
  const ref = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.18
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1.2, 64, 64]} />
      <meshStandardMaterial
        color={color}
        roughness={0.45}
        metalness={0.08}
        emissive={color}
        emissiveIntensity={0.15}
      />
    </mesh>
  )
}

function TexturedSphere({ name, url }: { name: string; url: string }) {
  const map = useLoader(TextureLoader, url)
  const clouds = useLoader(TextureLoader, EARTH_CLOUD_TEXTURE)
  const ringTex = useLoader(TextureLoader, SATURN_RING_TEXTURE)
  const ref = useRef<THREE.Mesh>(null)
  const cloudRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.22
    if (cloudRef.current) cloudRef.current.rotation.y += delta * 0.28
    if (ringRef.current) ringRef.current.rotation.z += delta * 0.05
  })

  useLayoutEffect(() => {
    map.colorSpace = THREE.SRGBColorSpace
    clouds.colorSpace = THREE.SRGBColorSpace
    ringTex.colorSpace = THREE.SRGBColorSpace
  }, [clouds, map, ringTex])

  return (
    <group>
      <mesh ref={ref}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshStandardMaterial map={map} roughness={0.5} metalness={0.05} />
      </mesh>

      {name === 'Earth' ? (
        <mesh ref={cloudRef}>
          <sphereGeometry args={[1.235, 64, 64]} />
          <meshStandardMaterial map={clouds} transparent opacity={0.35} depthWrite={false} />
        </mesh>
      ) : null}

      {name === 'Saturn' ? (
        <mesh ref={ringRef} rotation={[Math.PI / 2.7, 0, 0]}>
          <ringGeometry args={[1.45, 2.15, 128]} />
          <meshStandardMaterial map={ringTex} transparent opacity={0.9} side={THREE.DoubleSide} />
        </mesh>
      ) : null}
    </group>
  )
}

function MoonOrbit({ moon, phase }: { moon: Moon; phase: number }) {
  const ref = useRef<THREE.Mesh>(null)
  const angle = useRef(phase)
  const baseY = useMemo(() => (Math.random() - 0.5) * 0.08, [])

  useFrame((_, delta) => {
    angle.current += delta * moon.speed
    if (!ref.current) return
    ref.current.position.set(
      Math.cos(angle.current) * moon.orbitRadius,
      baseY,
      Math.sin(angle.current) * moon.orbitRadius,
    )
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[moon.size, 24, 24]} />
      <meshStandardMaterial color={moon.color ?? '#d1d5db'} roughness={0.8} />
    </mesh>
  )
}

export function PlanetViewer3D({
  name,
  imageUrl,
  moons = [],
}: {
  name: string
  imageUrl?: string
  moons?: Moon[]
}) {
  const resolvedTexture = imageUrl || PLANET_TEXTURES[name]
  const canRender3D = supportsWebGL()

  if (!canRender3D) {
    return (
      <div className="flex h-[min(420px,55vh)] w-full items-center justify-center rounded-2xl border border-white/10 bg-slate-950/80 text-sm text-slate-400">
        3D preview unavailable on this device.
      </div>
    )
  }

  return (
    <div className="h-[min(420px,55vh)] w-full rounded-2xl border border-white/10 bg-slate-950/80">
      <Canvas camera={{ position: [0, 0, 3.8], fov: 45 }} dpr={[1, 2]}>
        <color attach="background" args={['#020617']} />
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 3, 4]} intensity={1.4} color="#fbbf24" />
        <pointLight position={[-5, -2, 2]} intensity={0.9} color="#38bdf8" />
        <Suspense fallback={<ColoredSphere name={name} />}>
          {resolvedTexture ? <TexturedSphere name={name} url={resolvedTexture} /> : <ColoredSphere name={name} />}
          {moons.map((moon, i) => (
            <MoonOrbit key={`${moon.name}-${i}`} moon={moon} phase={i * 0.9} />
          ))}
          <Stars radius={80} depth={40} count={3500} factor={3} saturation={0} fade speed={0.3} />
        </Suspense>
        <OrbitControls enableZoom enablePan={false} minDistance={2.2} maxDistance={6} />
      </Canvas>
      <p className="px-3 py-2 text-center text-xs text-slate-500">Drag to rotate · Scroll to zoom</p>
    </div>
  )
}
