import { motion } from 'framer-motion'
import type { SpaceflightArticle } from '@/types'

export function NasaNewsCard({
  item,
  index,
  highlight,
  isNew,
}: {
  item: SpaceflightArticle
  index: number
  highlight?: boolean
  isNew?: boolean
}) {
  const hasImage = Boolean(item.image_url && item.image_url.length > 0)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className={`overflow-hidden rounded-2xl border ${
        highlight ? 'border-amber-400/50 bg-amber-500/5' : 'border-white/10 bg-slate-900/40'
      }`}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-slate-800">
        {isNew ? (
          <span className="absolute left-3 top-3 rounded-full border border-emerald-300/50 bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-emerald-200">
            NEW
          </span>
        ) : null}
        {hasImage ? (
          <img src={item.image_url ?? ''} alt="" className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-slate-500">No image</div>
        )}
      </div>
      <div className="p-4 text-left">
        <time className="text-xs text-slate-500" dateTime={item.published_at}>
          {new Date(item.published_at).toLocaleString()}
        </time>
        <h3 className="mt-1 font-[family-name:var(--font-display)] text-base text-sky-100">{item.title}</h3>
        <p className="mt-2 line-clamp-4 text-sm text-slate-400">{item.summary}</p>
        <a href={item.url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-xs text-sky-300 hover:text-sky-200">
          Read full article →
        </a>
      </div>
    </motion.article>
  )
}
