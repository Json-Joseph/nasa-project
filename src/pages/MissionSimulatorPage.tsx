import { motion } from 'framer-motion'
import { MissionSimulator } from '@/features/mission-simulator/MissionSimulator'

export function MissionSimulatorPage() {
  return (
    <div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-[family-name:var(--font-display)] text-3xl text-white">Mission simulator</h1>
        <p className="mt-2 max-w-2xl text-slate-400">
          Pick a destination and rocket profile to estimate distance and travel time using a simplified straight-line
          model between average orbital distances.
        </p>
      </motion.div>
      <div className="mt-8">
        <MissionSimulator />
      </div>
    </div>
  )
}
