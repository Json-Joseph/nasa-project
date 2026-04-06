import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getLocalFavorites, toggleFavorite } from '@/services/favorites'
import type { FavoriteRecord } from '@/types'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function FavoritesPage() {
  const [items, setItems] = useState<FavoriteRecord[]>([])

  useEffect(() => {
    setItems(getLocalFavorites())
  }, [])

  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-3xl text-white">Favorites</h1>
      <p className="mt-2 max-w-2xl text-slate-400">
        Saved locally in your browser. Connect Strapi users + JWT to sync favorites per account (see backend README).
      </p>

      <ul className="mt-10 space-y-3">
        {items.length === 0 ? (
          <p className="text-slate-500">No favorites yet — save a planet from its detail page.</p>
        ) : (
          items.map((f) => (
            <motion.li
              key={f.id}
              layout
              className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3"
            >
              <div>
                <p className="font-medium text-sky-100">{f.title}</p>
                <p className="text-xs uppercase text-slate-500">{f.kind}</p>
                {f.meta ? <p className="text-sm text-slate-400">{f.meta}</p> : null}
              </div>
              <div className="flex items-center gap-2">
                {f.kind === 'planet' ? (
                  <Link to={`/planets/${f.refId}`} className="text-sm text-sky-400 hover:underline">
                    Open
                  </Link>
                ) : null}
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    toggleFavorite({ kind: f.kind, refId: f.refId, title: f.title, meta: f.meta })
                    setItems(getLocalFavorites())
                  }}
                >
                  <Heart className="h-4 w-4 fill-rose-400 text-rose-400" />
                </Button>
              </div>
            </motion.li>
          ))
        )}
      </ul>
    </div>
  )
}
