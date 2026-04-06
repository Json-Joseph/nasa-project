import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Rocket } from 'lucide-react'
import { AU_KM, PLANET_ORBIT_AU, ROCKET_SPEEDS } from '@/utils/constants'
import { formatDurationSeconds, formatNumber } from '@/utils/format'
import { Button } from '@/components/ui/Button'

const NAMES = Object.keys(PLANET_ORBIT_AU)

export function MissionSimulator() {
  const [from, setFrom] = useState('Earth')
  const [to, setTo] = useState('Mars')
  const [rocket, setRocket] = useState(ROCKET_SPEEDS[0].id)
  const [launched, setLaunched] = useState(false)

  const result = useMemo(() => {
    const a = PLANET_ORBIT_AU[from] ?? 0
    const b = PLANET_ORBIT_AU[to] ?? 0
    const km = Math.abs(b - a) * AU_KM
    const spd = ROCKET_SPEEDS.find((r) => r.id === rocket)?.kmPerS ?? 11
    const seconds = spd > 0 ? km / spd : 0
    return { km, seconds, spd }
  }, [from, to, rocket])

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <label className="block text-sm text-slate-400">
          Launch from
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-slate-100"
          >
            {NAMES.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm text-slate-400">
          Destination
          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-slate-100"
          >
            {NAMES.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm text-slate-400">
          Rocket
          <select
            value={rocket}
            onChange={(e) => setRocket(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-slate-100"
          >
            {ROCKET_SPEEDS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label} (~{r.kmPerS} km/s)
              </option>
            ))}
          </select>
        </label>
        <Button type="button" onClick={() => setLaunched(true)}>
          <Rocket className="h-4 w-4" />
          Launch mission
        </Button>
      </div>

      <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-sky-500/20 bg-gradient-to-br from-slate-950 to-indigo-950 p-6">
        <AnimatePresence mode="wait">
          {launched ? (
            <motion.div
              key="go"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <motion.div
                className="flex justify-center"
                animate={{ y: [0, -40, -10, -50, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Rocket className="h-16 w-16 text-sky-300 drop-shadow-[0_0_20px_rgba(56,189,248,0.6)]" />
              </motion.div>
              <h3 className="text-center font-[family-name:var(--font-display)] text-lg text-sky-100">Flight estimate</h3>
              <dl className="grid grid-cols-1 gap-3 text-sm md:grid-cols-2">
                <div className="rounded-xl bg-white/5 p-3">
                  <dt className="text-slate-500">Distance (circular shortcut)</dt>
                  <dd className="text-lg text-white">{formatNumber(result.km / 1e6, 2)} million km</dd>
                </div>
                <div className="rounded-xl bg-white/5 p-3">
                  <dt className="text-slate-500">Travel time (constant speed model)</dt>
                  <dd className="text-lg text-emerald-300">{formatDurationSeconds(result.seconds)}</dd>
                </div>
              </dl>
              <p className="text-xs text-slate-500">
                This is a playful straight-line estimate between average orbital distances — real missions use transfer orbits and gravity assists.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex h-full flex-col items-center justify-center text-center text-slate-500"
            >
              <Rocket className="mb-4 h-12 w-12 opacity-40" />
              <p>Pick a route and rocket, then launch to see distance and travel time.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
