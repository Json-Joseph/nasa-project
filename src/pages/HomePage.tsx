import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Newspaper, Sparkles } from 'lucide-react'
import { GlowPanel } from '@/components/ui/GlowPanel'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useEffect, useState } from 'react'
import { fetchPlanets } from '@/services/strapi'
import { fetchSpaceflightArticles, isFreshArticle } from '@/services/spaceNews'
import type { Planet } from '@/types'
import type { SpaceflightArticle } from '@/types'
import { PlanetCard } from '@/features/planets/PlanetCard'
import { CardSkeleton } from '@/components/ui/Skeleton'

export function HomePage() {
  const [planets, setPlanets] = useState<Planet[]>([])
  const [news, setNews] = useState<SpaceflightArticle[]>([])
  const [loadingPlanets, setLoadingPlanets] = useState(true)
  const [loadingNews, setLoadingNews] = useState(true)

  useEffect(() => {
    void fetchPlanets()
      .then(setPlanets)
      .finally(() => setLoadingPlanets(false))
    void fetchSpaceflightArticles(3)
      .then(setNews)
      .finally(() => setLoadingNews(false))
  }, [])

  const featured = planets.slice(0, 3)

  return (
    <div className="space-y-20 pb-12">
      <GlowPanel className="text-center md:text-left">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm font-medium uppercase tracking-[0.2em] text-sky-300/90"
            >
              Explore · Learn · Imagine
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mt-4 font-[family-name:var(--font-display)] text-4xl font-bold leading-tight text-white md:text-5xl"
            >
              Your advanced space campus for curious minds
            </motion.h1>
            <p className="mt-4 max-w-xl text-slate-400">
              Discover NASA science, roam a 3D solar system, compare worlds, and chat with an AI co-pilot — built as a
              portfolio-grade experience with React, Three.js, and Strapi.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/planets">
                <Button type="button">
                  Start exploring <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/solar-system">
                <Button type="button" variant="outline">
                  Open 3D solar system
                </Button>
              </Link>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="relative mx-auto h-56 w-56 rounded-full bg-gradient-to-br from-sky-500/30 via-indigo-500/20 to-fuchsia-500/20 p-[2px] shadow-[0_0_80px_rgba(56,189,248,0.25)] md:h-72 md:w-72"
          >
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-slate-950/90 p-6 text-center">
              <Sparkles className="h-10 w-10 text-amber-300" />
              <p className="mt-3 font-[family-name:var(--font-display)] text-lg text-sky-100">Mission ready</p>
              <p className="mt-2 text-xs text-slate-500">Immersive mode · AI guide · Live dashboards</p>
            </div>
          </motion.div>
        </div>
      </GlowPanel>

      <section>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-white">What you will learn</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: BookOpen,
              title: 'Planetary science',
              body: 'Size, gravity, temperature, and water — with interactive 3D previews.',
            },
            {
              icon: Newspaper,
              title: 'Real NASA data',
              body: 'Picture of the Day feeds and mission-style dashboards with live ISS tracking.',
            },
            {
              icon: Sparkles,
              title: 'Future skills',
              body: 'API integration, headless CMS, AI assistance, and performance-minded React architecture.',
            },
          ].map((item, idx) => (
            <Card key={item.title} glow={idx === 0}>
              <item.icon className="h-8 w-8 text-sky-400" />
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg text-sky-100">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{item.body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-white">Featured planets</h2>
          <Link to="/planets" className="text-sm text-sky-400 hover:text-sky-300">
            View all
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {loadingPlanets
            ? Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)
            : featured.map((p, i) => <PlanetCard key={p.id} planet={p} index={i} />)}
        </div>
      </section>

      <section>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-white">Latest space headlines</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {loadingNews
            ? Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)
            : news.map((n, i) => (
                <Card key={n.id} glow={i === 0}>
                  <div className="relative">
                    {isFreshArticle(n.published_at) ? (
                      <span className="absolute left-2 top-2 z-10 rounded-full border border-emerald-300/50 bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-200">
                        NEW
                      </span>
                    ) : null}
                    <img src={n.image_url ?? ''} alt="" className="mb-3 aspect-video w-full rounded-lg object-cover" loading="lazy" />
                  </div>
                  <time className="text-xs text-slate-500" dateTime={n.published_at}>
                    {new Date(n.published_at).toLocaleDateString()}
                  </time>
                  <h3 className="mt-1 line-clamp-2 font-[family-name:var(--font-display)] text-base text-sky-100">
                    {n.title}
                  </h3>
                </Card>
              ))}
        </div>
        <div className="mt-6 text-center">
          <Link to="/news">
            <Button type="button" variant="outline">
              Browse NASA news
            </Button>
          </Link>
        </div>
      </section>

      <section className="rounded-2xl border border-sky-500/25 bg-gradient-to-r from-sky-950/40 to-indigo-950/40 p-8 text-center md:p-12">
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-white">AI assistant preview</h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-400">
          Switch between kid-friendly explanations and deeper answers — wire your OpenAI key via environment variables
          for full responses.
        </p>
        <Link to="/chat" className="mt-6 inline-block">
          <Button type="button">
            Open AI chat <Sparkles className="h-4 w-4" />
          </Button>
        </Link>
      </section>
    </div>
  )
}
