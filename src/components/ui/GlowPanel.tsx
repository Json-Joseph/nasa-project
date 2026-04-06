import type { ReactNode } from 'react'

export function GlowPanel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-sky-500/25 bg-gradient-to-br from-slate-900/90 to-indigo-950/50 p-6 shadow-[0_0_60px_-12px_rgba(56,189,248,0.35)] ${className}`}
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
