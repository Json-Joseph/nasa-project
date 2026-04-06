import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { buildPlanetLifeVerdict } from '@/utils/habitability'

export function BuildPlanetPage() {
  const [size, setSize] = useState(50)
  const [temp, setTemp] = useState(280)
  const [atmo, setAtmo] = useState('N2, CO2, traces of H2O')

  const verdict = useMemo(
    () =>
      buildPlanetLifeVerdict({
        sizeFactor: size / 100,
        tempKelvin: temp,
        atmosphere: atmo,
      }),
    [size, temp, atmo],
  )

  const hue = useMemo(() => 200 + (temp - 200) * 0.15, [temp])

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-white">Build your own planet</h1>
        <p className="mt-2 text-slate-400">Tweak sliders and atmosphere — see a stylized world and a life likelihood hint.</p>

        <label className="mt-8 block text-sm text-slate-400">
          Size
          <input
            type="range"
            min={10}
            max={100}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="mt-2 w-full accent-sky-400"
          />
        </label>
        <label className="mt-6 block text-sm text-slate-400">
          Temperature (K)
          <input
            type="range"
            min={50}
            max={900}
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            className="mt-2 w-full accent-amber-400"
          />
          <span className="text-xs text-slate-500">{temp} K</span>
        </label>
        <label className="mt-6 block text-sm text-slate-400">
          Atmosphere recipe
          <input
            value={atmo}
            onChange={(e) => setAtmo(e.target.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-slate-100"
          />
        </label>
      </div>

      <motion.div
        className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-slate-950"
        style={{
          boxShadow: `0 0 80px hsla(${hue}, 80%, 50%, 0.25)`,
        }}
      >
        <motion.div
          className="rounded-full bg-gradient-to-br from-sky-400/40 via-indigo-500/30 to-fuchsia-500/30 shadow-2xl ring-4 ring-white/10"
          animate={{
            width: 120 + size * 1.6,
            height: 120 + size * 1.6,
            rotate: 360,
          }}
          transition={{ rotate: { duration: 80, repeat: Infinity, ease: 'linear' } }}
        />
        <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-slate-950/80 p-4 text-sm text-slate-200 backdrop-blur">
          <p className="font-[family-name:var(--font-display)] text-sky-100">Life (as we imagine it)</p>
          <p className="mt-1 text-lg capitalize text-white">{verdict.life}</p>
          <p className="mt-2 text-slate-400">{verdict.detail}</p>
        </div>
      </motion.div>
    </div>
  )
}
