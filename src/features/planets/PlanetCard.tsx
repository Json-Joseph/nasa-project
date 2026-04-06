import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Planet } from '@/types'
import { Droplets } from 'lucide-react'
import { PlanetThumbnail3D } from '@/features/planets/PlanetThumbnail3D'

export function PlanetCard({ planet, index }: { planet: Planet; index: number }) {
  const img = planet.textureUrl ?? planet.image?.url

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 transition-colors hover:border-sky-500/40"
    >
      <Link to={`/planets/${planet.id}`} className="block p-5 text-left">
        <div className="flex items-start gap-4">
          <PlanetThumbnail3D name={planet.name} textureUrl={img} />
          <div>
            <h3 className="font-display text-lg text-sky-100">{planet.name}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-slate-400">{planet.description}</p>
            <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-slate-500">
              <div>
                <dt className="text-slate-600">Size</dt>
                <dd className="text-slate-300">{planet.size}</dd>
              </div>
              <div>
                <dt className="text-slate-600">Temp</dt>
                <dd className="text-slate-300">{planet.temperature}</dd>
              </div>
            </dl>
            <div className="mt-2 flex items-center gap-1 text-xs text-cyan-300/90">
              <Droplets className="h-3.5 w-3.5" />
              {planet.hasWater ? 'Water ice or vapor possible' : 'Very dry'}
            </div>
          </div>
        </div>
        <span className="mt-4 inline-block text-sm font-medium text-sky-400 group-hover:text-sky-300">
          Explore →
        </span>
      </Link>
    </motion.article>
  )
}
