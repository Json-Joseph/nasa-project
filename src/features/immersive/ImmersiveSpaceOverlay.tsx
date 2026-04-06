import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useImmersiveSpace } from '@/context/ImmersiveSpaceContext'
import { Maximize2, Volume2, VolumeX, Gauge } from 'lucide-react'

export function ImmersiveSpaceOverlay() {
  const { active, toggle, soundOn, setSoundOn, slowMotion, setSlowMotion } = useImmersiveSpace()
  const audioCtxRef = useRef<AudioContext | null>(null)
  const oscRef = useRef<OscillatorNode | null>(null)
  const gainRef = useRef<GainNode | null>(null)

  useEffect(() => {
    if (!active || !soundOn) {
      oscRef.current?.stop()
      oscRef.current = null
      gainRef.current = null
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close()
      }
      audioCtxRef.current = null
      return
    }
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new Ctx()
    audioCtxRef.current = ctx
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = 55
    gain.gain.value = 0.02
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    oscRef.current = osc
    gainRef.current = gain
    return () => {
      osc.stop()
      void ctx.close()
    }
  }, [active, soundOn])

  useEffect(() => {
    if (!active) return
    const el = document.documentElement
    const prev = el.style.overflow
    el.style.overflow = 'hidden'
    return () => {
      el.style.overflow = prev
    }
  }, [active])

  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[60] flex items-end justify-end p-4 md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="pointer-events-auto glass max-w-sm rounded-2xl border border-sky-500/30 p-4 text-left shadow-xl shadow-sky-900/40">
            <div className="flex items-center justify-between gap-3">
              <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-sky-100">Immersive Space</p>
              <button
                type="button"
                onClick={toggle}
                className="rounded-lg border border-white/15 px-2 py-1 text-xs text-slate-300 hover:bg-white/5"
              >
                Exit
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-400">Fullscreen focus, soft motion, and optional ambient hum.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  if (!document.fullscreenElement) void document.documentElement.requestFullscreen()
                  else void document.exitFullscreen()
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-slate-900/60 px-3 py-1.5 text-xs text-slate-200"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Fullscreen
              </button>
              <button
                type="button"
                onClick={() => setSoundOn(!soundOn)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-slate-900/60 px-3 py-1.5 text-xs text-slate-200"
              >
                {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                Sound
              </button>
              <button
                type="button"
                onClick={() => setSlowMotion(!slowMotion)}
                className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs ${
                  slowMotion ? 'border-amber-400/50 bg-amber-500/10 text-amber-100' : 'border-white/15 bg-slate-900/60 text-slate-200'
                }`}
              >
                <Gauge className="h-3.5 w-3.5" />
                Slow motion
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
