import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { fetchPlanets } from '@/services/strapi'
import type { Planet } from '@/types'
import { CompareTable } from '@/features/compare/CompareTable'

export function ComparePage() {
  const [planets, setPlanets] = useState<Planet[]>([])
  const [a, setA] = useState('')
  const [b, setB] = useState('')

  useEffect(() => {
    void fetchPlanets().then((p) => {
      setPlanets(p)
      if (p[2]) setA(String(p[2].id))
      if (p[3]) setB(String(p[3].id))
    })
  }, [])

  const pa = planets.find((x) => String(x.id) === a)
  const pb = planets.find((x) => String(x.id) === b)

  return (
    <div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-white">Compare planets</h1>
        <p className="mt-2 max-w-2xl text-slate-400">Select two worlds side by side — great for spotting differences quickly.</p>
      </motion.div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <label className="text-sm text-slate-400">
          Planet A
          <select
            value={a}
            onChange={(e) => setA(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-slate-100"
          >
            {planets.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm text-slate-400">
          Planet B
          <select
            value={b}
            onChange={(e) => setB(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-slate-100"
          >
            {planets.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {pa && pb ? (
        <div className="mt-10">
          <CompareTable a={pa} b={pb} />
        </div>
      ) : (
        <p className="mt-8 text-slate-500">Loading planets…</p>
      )}
    </div>
  )
}
