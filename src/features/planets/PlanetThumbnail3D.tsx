import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { TextureLoader } from 'three'
import * as THREE from 'three'
import { PLANET_HEX, PLANET_TEXTURES, SATURN_RING_TEXTURE } from '@/utils/constants'
import { supportsWebGL } from '@/utils/webgl'

function Sphere({
  name,
  textureUrl,
}: {
  name: string
  textureUrl?: string
}) {
  const ref = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const map = useLoader(TextureLoader, textureUrl || PLANET_TEXTURES[name])
  const ringTex = useLoader(TextureLoader, SATURN_RING_TEXTURE)

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.45
    if (ringRef.current) ringRef.current.rotation.z += delta * 0.09
  })

  return (
    <group>
      <mesh ref={ref}>
        <sphereGeometry args={[0.98, 48, 48]} />
        <meshStandardMaterial map={map} roughness={0.65} metalness={0.03} />
      </mesh>
      {name === 'Saturn' ? (
        <mesh ref={ringRef} rotation={[Math.PI / 2.8, 0, 0]}>
          <ringGeometry args={[1.25, 1.8, 96]} />
          <meshStandardMaterial map={ringTex} transparent opacity={0.92} side={THREE.DoubleSide} />
        </mesh>
      ) : null}
    </group>
  )
}

export function PlanetThumbnail3D({
  name,
  textureUrl,
}: {
  name: string
  textureUrl?: string
}) {
  const canRender3D = useMemo(() => supportsWebGL(), [])
  const fallbackColor = PLANET_HEX[name] ?? '#94a3b8'

  if (!canRender3D) {
    return (
      <div
        className="h-16 w-16 shrink-0 rounded-full shadow-lg ring-2 ring-white/10"
        style={{ background: `radial-gradient(circle at 30% 30%, ${fallbackColor}, #0f172a)` }}
      />
    )
  }

  return (
    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-white/10">
      <Canvas camera={{ position: [0, 0, 2.2], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.45} />
        <pointLight intensity={0.85} position={[2, 1, 2]} />
        <Suspense fallback={null}>
          <Sphere name={name} textureUrl={textureUrl} />
        </Suspense>
      </Canvas>
    </div>
  )
}
