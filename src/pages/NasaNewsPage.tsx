import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { fetchSpaceflightArticles, isFreshArticle } from '@/services/spaceNews'
import type { SpaceflightArticle } from '@/types'
import { NasaNewsCard } from '@/features/nasa-news/NasaNewsCard'
import { useDebounce } from '@/hooks/useDebounce'
import { NewsCardSkeleton } from '@/components/ui/Skeleton'

const PAGE = 6

export function NasaNewsPage() {
  const [items, setItems] = useState<SpaceflightArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState('')
  const [page, setPage] = useState(0)
  const dq = useDebounce(q, 250)

  useEffect(() => {
    fetchSpaceflightArticles(36)
      .then(setItems)
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    let list = items
    if (dq.trim()) {
      const s = dq.toLowerCase()
      list = list.filter((x) => x.title.toLowerCase().includes(s) || x.summary.toLowerCase().includes(s))
    }
    const sorted = [...list].sort((a, b) => (a.published_at < b.published_at ? 1 : -1))
    return sorted
  }, [items, dq])

  const latestDate = filtered[0]?.published_at
  const slice = filtered.slice(page * PAGE, page * PAGE + PAGE)
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE))

  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-3xl text-white">Live space news</h1>
      <p className="mt-2 max-w-2xl text-slate-400">
        Powered by Spaceflight News API v4. Articles published in the last 48 hours are marked as NEW.
      </p>

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-end">
        <label className="flex-1 text-sm text-slate-400">
          Search
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setPage(0)
            }}
            placeholder="Search titles or descriptions…"
            className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-sky-500/40"
          />
        </label>
        <p className="text-xs text-slate-500">Source: api.spaceflightnewsapi.net</p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <NewsCardSkeleton key={i} />)
          : slice.map((item, i) => (
              <NasaNewsCard
                key={item.id}
                item={item}
                index={i}
                highlight={item.published_at === latestDate}
                isNew={isFreshArticle(item.published_at)}
              />
            ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <motion.button
          type="button"
          disabled={page <= 0}
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          className="rounded-lg border border-white/15 px-4 py-2 text-sm text-slate-300 disabled:opacity-40"
        >
          Previous
        </motion.button>
        <span className="text-sm text-slate-500">
          Page {page + 1} / {pages}
        </span>
        <motion.button
          type="button"
          disabled={page >= pages - 1}
          onClick={() => setPage((p) => Math.min(pages - 1, p + 1))}
          className="rounded-lg border border-white/15 px-4 py-2 text-sm text-slate-300 disabled:opacity-40"
        >
          Next
        </motion.button>
      </div>
    </div>
  )
}
