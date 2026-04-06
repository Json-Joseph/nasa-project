import { motion } from 'framer-motion'
import { DashboardWidgets } from '@/features/dashboard/DashboardWidgets'

export function DashboardPage() {
  return (
    <div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-white">Space dashboard</h1>
        <p className="mt-2 max-w-2xl text-slate-400">
          Live ISS coordinates and fresh NASA imagery, plus a small chart demo powered by Recharts.
        </p>
      </motion.div>
      <div className="mt-10">
        <DashboardWidgets />
      </div>
    </div>
  )
}
