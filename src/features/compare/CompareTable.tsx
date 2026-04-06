import type { Planet } from '@/types'

export function CompareTable({ a, b }: { a: Planet; b: Planet }) {
  const rows = [
    { label: 'Size', va: a.size, vb: b.size },
    { label: 'Gravity', va: a.gravity, vb: b.gravity },
    { label: 'Temperature', va: a.temperature, vb: b.temperature },
    { label: 'Atmosphere', va: a.atmosphere ?? '—', vb: b.atmosphere ?? '—' },
    { label: 'Water', va: a.hasWater ? 'Likely / yes' : 'Unlikely / no', vb: b.hasWater ? 'Likely / yes' : 'Unlikely / no' },
  ]

  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 bg-slate-900/60">
            <th className="p-4 font-medium text-slate-400">Property</th>
            <th className="p-4 font-[family-name:var(--font-display)] text-sky-200">{a.name}</th>
            <th className="p-4 font-[family-name:var(--font-display)] text-indigo-200">{b.name}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-white/5 hover:bg-white/[0.02]">
              <td className="p-4 text-slate-500">{r.label}</td>
              <td className="p-4 text-slate-200">{r.va}</td>
              <td className="p-4 text-slate-200">{r.vb}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
