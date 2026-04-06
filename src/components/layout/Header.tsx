import { NavLink } from 'react-router-dom'
import { Rocket, Sparkles, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useImmersiveSpace } from '@/context/ImmersiveSpaceContext'
import { useTranslation } from 'react-i18next'

/**
 * App header: brand, primary navigation, mobile drawer, immersive toggle.
 */
export function Header() {
  const [open, setOpen] = useState(false)
  const immersive = useImmersiveSpace()
  const { t, i18n } = useTranslation()
  const currentLang = i18n.language.startsWith('ar') ? 'ar' : 'en'

  const localizedLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/planets', label: t('nav.planets') },
    { to: '/news', label: t('nav.news') },
    { to: '/solar-system', label: t('nav.solar') },
    { to: '/chat', label: t('nav.chat') },
    { to: '/missions', label: t('nav.missions') },
    { to: '/compare', label: t('nav.compare') },
    { to: '/habitability', label: t('nav.liveThere') },
    { to: '/build-planet', label: t('nav.buildPlanet') },
    { to: '/dashboard', label: t('nav.dashboard') },
    { to: '/quiz', label: t('nav.quiz') },
    { to: '/favorites', label: t('nav.favorites') },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <NavLink
          to="/"
          className="group flex items-center gap-2 font-[family-name:var(--font-display)] text-lg font-semibold tracking-wide text-sky-200"
        >
          <span className="inline-flex rounded-lg border border-sky-400/30 bg-sky-500/10 p-1.5 text-sky-300 transition-transform group-hover:scale-105 group-hover:-rotate-6">
            <Rocket className="h-5 w-5" aria-hidden />
          </span>
          <span className="text-glow">{t('brand')}</span>
        </NavLink>

        <nav className="hidden flex-wrap items-center justify-end gap-1 lg:flex" aria-label="Main">
          {localizedLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-lg px-2.5 py-1.5 text-sm transition-colors ${
                  isActive ? 'bg-sky-500/20 text-sky-200' : 'text-slate-400 hover:text-white'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => void i18n.changeLanguage(currentLang === 'en' ? 'ar' : 'en')}
            className="ml-2 inline-flex items-center rounded-lg border border-white/15 px-2 py-1 text-xs text-slate-200 hover:border-sky-400/40"
          >
            {t('lang.toggle')}
          </button>
          <button
            type="button"
            onClick={() => immersive.toggle()}
            className={`ml-2 inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-sm ${
              immersive.active
                ? 'border-amber-400/50 bg-amber-500/15 text-amber-200'
                : 'border-white/15 text-slate-300 hover:border-sky-400/40'
            }`}
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            Immersive
          </button>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => void i18n.changeLanguage(currentLang === 'en' ? 'ar' : 'en')}
            className="rounded-lg border border-white/15 px-2 py-2 text-xs text-slate-200"
            aria-label="Toggle language"
          >
            {t('lang.toggle')}
          </button>
          <button
            type="button"
            onClick={() => immersive.toggle()}
            className="rounded-lg border border-white/15 p-2 text-slate-200"
            aria-label="Toggle immersive mode"
          >
            <Sparkles className="h-5 w-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="rounded-lg border border-white/15 p-2 text-slate-200"
            aria-expanded={open}
            aria-label="Open menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          className="border-t border-white/10 bg-slate-950/95 lg:hidden"
          aria-label="Mobile"
        >
          <div className="flex max-h-[70vh] flex-col gap-1 overflow-y-auto px-4 py-3">
            {localizedLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-sky-500/20 text-sky-100' : 'text-slate-300'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  )
}
