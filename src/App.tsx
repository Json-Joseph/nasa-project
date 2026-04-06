import { lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'

const HomePage = lazy(() => import('@/pages/HomePage').then((m) => ({ default: m.HomePage })))
const PlanetsPage = lazy(() => import('@/pages/PlanetsPage').then((m) => ({ default: m.PlanetsPage })))
const PlanetDetailPage = lazy(() => import('@/pages/PlanetDetailPage').then((m) => ({ default: m.PlanetDetailPage })))
const NasaNewsPage = lazy(() => import('@/pages/NasaNewsPage').then((m) => ({ default: m.NasaNewsPage })))
const SolarSystemPage = lazy(() => import('@/pages/SolarSystemPage').then((m) => ({ default: m.SolarSystemPage })))
const AiChatPage = lazy(() => import('@/pages/AiChatPage').then((m) => ({ default: m.AiChatPage })))
const MissionSimulatorPage = lazy(() =>
  import('@/pages/MissionSimulatorPage').then((m) => ({ default: m.MissionSimulatorPage })),
)
const ComparePage = lazy(() => import('@/pages/ComparePage').then((m) => ({ default: m.ComparePage })))
const CanYouLiveTherePage = lazy(() =>
  import('@/pages/CanYouLiveTherePage').then((m) => ({ default: m.CanYouLiveTherePage })),
)
const BuildPlanetPage = lazy(() => import('@/pages/BuildPlanetPage').then((m) => ({ default: m.BuildPlanetPage })))
const DashboardPage = lazy(() => import('@/pages/DashboardPage').then((m) => ({ default: m.DashboardPage })))
const QuizPage = lazy(() => import('@/pages/QuizPage').then((m) => ({ default: m.QuizPage })))
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage').then((m) => ({ default: m.FavoritesPage })))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="planets" element={<PlanetsPage />} />
        <Route path="planets/:id" element={<PlanetDetailPage />} />
        <Route path="news" element={<NasaNewsPage />} />
        <Route path="solar-system" element={<SolarSystemPage />} />
        <Route path="chat" element={<AiChatPage />} />
        <Route path="missions" element={<MissionSimulatorPage />} />
        <Route path="compare" element={<ComparePage />} />
        <Route path="habitability" element={<CanYouLiveTherePage />} />
        <Route path="build-planet" element={<BuildPlanetPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="quiz" element={<QuizPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
