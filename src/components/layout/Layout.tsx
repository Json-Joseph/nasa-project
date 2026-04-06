import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Header } from './Header'
import { Footer } from './Footer'
import { StarfieldBackground } from './StarfieldBackground'
import { useImmersiveSpace } from '@/context/ImmersiveSpaceContext'
import { ImmersiveSpaceOverlay } from '@/features/immersive/ImmersiveSpaceOverlay'

export function Layout() {
  const immersive = useImmersiveSpace()

  return (
    <div
      className="relative flex min-h-dvh flex-col"
      style={{
        transition: 'filter 0.6s ease',
        filter: immersive.slowMotion && immersive.active ? 'saturate(1.08) brightness(1.05)' : undefined,
      }}
    >
      <StarfieldBackground />
      <Header />
      <motion.main
        className="relative z-0 mx-auto w-full max-w-7xl flex-1 px-4 py-8 md:px-6"
        initial={{ opacity: 0, y: 8 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: immersive.active && immersive.slowMotion ? { duration: 1.2 } : { duration: 0.35 },
        }}
      >
        <Outlet />
      </motion.main>
      <Footer />
      <ImmersiveSpaceOverlay />
    </div>
  )
}
