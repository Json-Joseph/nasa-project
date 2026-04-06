import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'outline'
  children: ReactNode
}

export function Button({ variant = 'primary', className = '', children, type = 'button', ...rest }: Props) {
  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-lg shadow-sky-900/40 hover:from-sky-500 hover:to-indigo-500'
      : variant === 'outline'
        ? 'border border-sky-400/40 bg-transparent text-sky-100 hover:bg-sky-500/10'
        : 'bg-white/5 text-slate-200 hover:bg-white/10'

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 ${styles} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
