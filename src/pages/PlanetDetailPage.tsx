import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { fetchPlanetBySlugOrId } from '@/services/strapi'
import type { Planet } from '@/types'
import { PlanetViewer3D } from '@/features/planets/PlanetViewer3D'
import { Button } from '@/components/ui/Button'
import { toggleFavorite, isFavorite } from '@/services/favorites'
import { Heart } from 'lucide-react'
import { PlanetDetailSkeleton } from '@/components/ui/Skeleton'

export function PlanetDetailPage() {
  const { id } = useParams()
  const [planet, setPlanet] = useState<Planet | null>(null)
  const [loading, setLoading] = useState(true)
  const [fav, setFav] = useState(false)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    void fetchPlanetBySlugOrId(id)
      .then(setPlanet)
      .finally(() => setLoading(false))
  }, [id])

  useEffect(() => {
    if (!planet) return
    setFav(isFavorite('planet', String(planet.id)))
  }, [planet])

  if (loading) {
    return <PlanetDetailSkeleton />
  }

  if (!planet) {
    return (
      <p className="text-slate-400">
        Loading… or not found. <Link to="/planets" className="text-sky-400">Back to planets</Link>
      </p>
    )
  }

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <Link to="/planets" className="text-sm text-sky-400 hover:underline">
            ← All planets
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <h1 className="font-[family-name:var(--font-display)] text-4xl text-white">{planet.name}</h1>
            <Button
              type="button"
              variant={fav ? 'primary' : 'outline'}
              onClick={() => {
                toggleFavorite({
                  kind: 'planet',
                  refId: String(planet.id),
                  title: planet.name,
                  meta: planet.temperature,
                })
                setFav(isFavorite('planet', String(planet.id)))
              }}
            >
              <Heart className={`h-4 w-4 ${fav ? 'fill-current' : ''}`} />
              {fav ? 'Saved' : 'Save'}
            </Button>
          </div>
          <div className="mt-4 rounded-2xl border border-white/10 bg-slate-900/30 p-5">
            <p className="text-slate-300">{planet.description}</p>
          </div>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ['Diameter', planet.diameter ?? planet.size],
              ['Gravity', planet.gravity],
              ['Temperature', planet.temperature],
              ['Day length', planet.dayLength ?? 'N/A'],
              ['Water', planet.hasWater ? 'Ice / vapor possible' : 'Very dry'],
              ['Atmosphere', planet.atmosphere ?? '—'],
              ['Oxygen level', planet.oxygenLevel ?? '—'],
            ].map(([k, v]) => (
              <motion.div
                key={String(k)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="rounded-xl border border-white/10 bg-slate-900/40 p-4 transition-colors hover:border-sky-500/40"
              >
                <dt className="text-xs uppercase tracking-wide text-slate-500">{k}</dt>
                <dd className="mt-1 text-slate-100">{v}</dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>
      </div>
      <PlanetViewer3D name={planet.name} imageUrl={planet.textureUrl ?? planet.image?.url} moons={planet.moons} />
    </div>
  )
}
