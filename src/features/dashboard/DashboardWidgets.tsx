import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { fetchApodBatch, fetchIssPosition } from '@/services/nasa'
import type { NasaApodItem } from '@/types'
import { NewsCardSkeleton, Skeleton } from '@/components/ui/Skeleton'

export function DashboardWidgets() {
  const [iss, setIss] = useState<{ lat: number; lon: number } | null>(null)
  const [apod, setApod] = useState<NasaApodItem[]>([])
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    let alive = true
    fetchIssPosition()
      .then((p) => {
        if (alive) setIss({ lat: p.lat, lon: p.lon })
      })
      .catch(() => {
        if (alive) setIss({ lat: 51.5, lon: -0.1 })
      })
    fetchApodBatch(6)
      .then((d) => {
        if (alive) setApod(d.filter((x) => x.media_type !== 'video'))
      })
      .catch((e: Error) => {
        if (alive) setErr(e.message)
      })
    const t = window.setInterval(() => {
      fetchIssPosition()
        .then((p) => {
          if (alive) setIss({ lat: p.lat, lon: p.lon })
        })
        .catch(() => undefined)
    }, 15000)
    return () => {
      alive = false
      window.clearInterval(t)
    }
  }, [])

  const chartData = apod
    .slice()
    .reverse()
    .map((a, i) => ({
      name: a.date.slice(5),
      interest: (a.title.length % 12) + i * 1.2 + 40,
    }))

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl border border-sky-500/20 p-5"
      >
        <h3 className="font-[family-name:var(--font-display)] text-lg text-sky-100">ISS position (live)</h3>
        <p className="mt-1 text-xs text-slate-500">Updates every 15s via wheretheiss.at</p>
        {iss ? (
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-white/5 p-3">
              <dt className="text-slate-500">Latitude</dt>
              <dd className="font-mono text-lg text-white">{iss.lat.toFixed(4)}°</dd>
            </div>
            <div className="rounded-xl bg-white/5 p-3">
              <dt className="text-slate-500">Longitude</dt>
              <dd className="font-mono text-lg text-white">{iss.lon.toFixed(4)}°</dd>
            </div>
          </dl>
        ) : (
          <Skeleton className="mt-4 h-24 w-full" />
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-2xl border border-indigo-500/20 p-5"
      >
        <h3 className="font-[family-name:var(--font-display)] text-lg text-indigo-100">Exploration pulse (demo chart)</h3>
        <p className="mt-1 text-xs text-slate-500">Synthetic trend from recent NASA APOD titles (portfolio demo)</p>
        <div className="mt-4 h-56">
          {chartData.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ background: '#0f172a', border: '1px solid #334155' }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Line type="monotone" dataKey="interest" stroke="#38bdf8" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <Skeleton className="h-full w-full" />
          )}
        </div>
      </motion.div>

      <div className="lg:col-span-2">
        <h3 className="mb-3 font-[family-name:var(--font-display)] text-lg text-sky-100">Latest NASA imagery</h3>
        {err ? <p className="text-sm text-rose-400">{err}</p> : null}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {apod.length
            ? apod.map((item) => (
                <motion.div
                  key={item.date + item.title}
                  layout
                  className="overflow-hidden rounded-xl border border-white/10 bg-slate-900/40"
                >
                  <img src={item.url} alt="" className="aspect-video w-full object-cover" loading="lazy" />
                  <div className="p-3">
                    <p className="text-xs text-slate-500">{item.date}</p>
                    <p className="line-clamp-2 text-sm text-slate-200">{item.title}</p>
                  </div>
                </motion.div>
              ))
            : Array.from({ length: 3 }).map((_, i) => <NewsCardSkeleton key={i} />)}
        </div>
      </div>
    </div>
  )
}
