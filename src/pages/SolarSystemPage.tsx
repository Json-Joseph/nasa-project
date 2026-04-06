import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Skeleton } from '@/components/ui/Skeleton'

const SolarSystemCanvas = lazy(() =>
  import('@/features/solar-system/SolarSystemCanvas').then((m) => ({ default: m.SolarSystemCanvas })),
)

export function SolarSystemPage() {
  return (
    <div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-white">3D solar system</h1>
        <p className="mt-2 max-w-2xl text-slate-400">
          Stylized orbits for learning — not to scale. Click planets for quick facts; adjust speed and orbit the scene
          with the mouse.
        </p>
      </motion.div>
      <div className="mt-8">
        <Suspense fallback={<Skeleton className="h-[min(560px,70vh)] w-full rounded-2xl" />}>
          <SolarSystemCanvas />
        </Suspense>
      </div>
    </div>
  )
}
