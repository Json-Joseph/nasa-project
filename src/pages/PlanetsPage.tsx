import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { fetchPlanets } from '@/services/strapi'
import type { Planet } from '@/types'
import { PlanetCard } from '@/features/planets/PlanetCard'
import { CardSkeleton } from '@/components/ui/Skeleton'

export function PlanetsPage() {
  const [planets, setPlanets] = useState<Planet[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchPlanets()
      .then(setPlanets)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-white">Planets</h1>
        <p className="mt-2 max-w-2xl text-slate-400">
          Data from Strapi when configured; otherwise demo seed data keeps the experience alive offline.
        </p>
      </motion.div>

      {error ? <p className="mt-6 text-rose-400">{error}</p> : null}

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)
          : planets.map((p, i) => <PlanetCard key={p.id} planet={p} index={i} />)}
      </div>
    </div>
  )
}
