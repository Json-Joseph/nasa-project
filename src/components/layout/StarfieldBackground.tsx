import { useEffect, useRef } from 'react'

type Star = { x: number; y: number; r: number; a: number; s: number }

export type StarfieldBackgroundProps = {
  /** Extra classes on the fixed wrapper */
  className?: string
}

/**
 * Full-viewport canvas starfield (twinkle) + subtle gradient overlay. Pointer-events none.
 */
export function StarfieldBackground({ className = '' }: StarfieldBackgroundProps) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx2d = canvas.getContext('2d')
    if (!ctx2d) return
    const ctx = ctx2d

    let stars: Star[] = []
    let w = 0
    let h = 0
    let raf = 0

    function resize() {
      const node = ref.current
      if (!node) return
      w = node.clientWidth * window.devicePixelRatio
      h = node.clientHeight * window.devicePixelRatio
      node.width = w
      node.height = h
      const count = Math.min(420, Math.floor((w * h) / 9000))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.2,
        a: Math.random() * Math.PI * 2,
        s: 0.4 + Math.random() * 1.2,
      }))
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    let t0 = performance.now()
    function frame(t: number) {
      const dt = (t - t0) / 1000
      t0 = t
      ctx.fillStyle = '#030712'
      ctx.fillRect(0, 0, w, h)
      for (const s of stars) {
        s.a += dt * s.s * 0.8
        const tw = 0.55 + Math.sin(s.a) * 0.45
        ctx.beginPath()
        ctx.fillStyle = `rgba(186, 230, 253, ${0.15 + tw * 0.85})`
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return (
    <div
      className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-100 transition-opacity duration-1000 ${className}`}
      aria-hidden
    >
      <canvas ref={ref} className="h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-sky-950/20 via-transparent to-indigo-950/30" />
    </div>
  )
}
