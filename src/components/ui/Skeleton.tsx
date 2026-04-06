export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg bg-slate-800/80 ${className}`}
      aria-hidden
    >
      <div className="absolute inset-0 animate-pulse bg-slate-700/40" />
      <div className="absolute inset-y-0 -left-1/2 w-1/2 animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  )
}

export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
      <Skeleton className="h-5 w-2/5" />
      <Skeleton className="mt-3 h-3 w-full" />
      <Skeleton className="mt-2 h-3 w-11/12" />
      <Skeleton className="mt-6 h-36 w-full rounded-xl" />
    </div>
  )
}

export function NewsCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40">
      <Skeleton className="aspect-video w-full rounded-none" />
      <div className="p-4">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="mt-2 h-5 w-5/6" />
        <Skeleton className="mt-2 h-3 w-full" />
        <Skeleton className="mt-1 h-3 w-11/12" />
      </div>
    </div>
  )
}

export function PlanetDetailSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="space-y-4">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-10/12" />
        <div className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      </div>
      <Skeleton className="h-[min(420px,55vh)] w-full rounded-2xl" />
    </div>
  )
}
