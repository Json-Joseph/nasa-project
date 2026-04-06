import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { fetchPlanets } from '@/services/strapi'
import type { Planet } from '@/types'
import { analyzeHabitability } from '@/utils/habitability'

export function CanYouLiveTherePage() {
  const [planets, setPlanets] = useState<Planet[]>([])
  const [id, setId] = useState('')

  useEffect(() => {
    void fetchPlanets().then((p) => {
      setPlanets(p)
      if (p[2]) setId(String(p[2].id))
    })
  }, [])

  const p = planets.find((x) => String(x.id) === id)
  const result = p ? analyzeHabitability(p) : null

  return (
    <div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-white">Can you live there?</h1>
        <p className="mt-2 max-w-2xl text-slate-400">
          A playful habitability score from temperature, gravity, water hints, and oxygen — for learning, not
          colonization planning.
        </p>
      </motion.div>

      <label className="mt-8 block max-w-md text-sm text-slate-400">
        Choose a planet
        <select
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-slate-100"
        >
          {planets.map((pl) => (
            <option key={pl.id} value={pl.id}>
              {pl.name}
            </option>
          ))}
        </select>
      </label>

      {result && p ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-10 max-w-xl rounded-2xl border border-white/10 bg-slate-900/50 p-6"
        >
          <p className="text-sm text-slate-500">Habitability score (fun model)</p>
          <p className="mt-2 font-[family-name:var(--font-display)] text-5xl text-white">{result.score}</p>
          <p
            className={`mt-4 inline-flex rounded-full px-3 py-1 text-sm font-medium ${
              result.verdict === 'habitable'
                ? 'bg-emerald-500/15 text-emerald-300'
                : result.verdict === 'marginal'
                  ? 'bg-amber-500/15 text-amber-200'
                  : 'bg-rose-500/15 text-rose-200'
            }`}
          >
            {result.verdict === 'habitable' && 'Looks most Earth-friendly'}
            {result.verdict === 'marginal' && 'Maybe with advanced habitats'}
            {result.verdict === 'uninhabitable' && 'Hostile for humans on the surface'}
          </p>
          <ul className="mt-6 list-disc space-y-2 pl-5 text-sm text-slate-300">
            {result.reasons.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </motion.div>
      ) : null}
    </div>
  )
}
