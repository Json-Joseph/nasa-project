import type { NewsItem, Planet, QuizQuestion } from '@/types'
import { fetchJson } from '@/services/http'
import { FALLBACK_PLANETS, PLANET_MOONS, PLANET_TEXTURES } from '@/utils/constants'

const base = () => (import.meta.env.VITE_STRAPI_URL ?? '').replace(/\/$/, '')

function mediaUrl(path?: string | null): string | undefined {
  if (!path) return undefined
  if (path.startsWith('http')) return path
  const b = base()
  return b ? `${b}${path}` : path
}

function authHeaders(): HeadersInit {
  const t = import.meta.env.VITE_STRAPI_TOKEN
  if (!t) return {}
  return { Authorization: `Bearer ${t}` }
}

/** Strapi v4 uses `attributes`; Strapi v5 REST often flattens fields onto the entry */
function getAttrs(entry: Record<string, unknown>): Record<string, unknown> {
  const a = entry.attributes
  if (a && typeof a === 'object') return a as Record<string, unknown>
  const skip = new Set(['id', 'documentId', 'meta', 'createdAt', 'updatedAt', 'publishedAt', 'locale', 'localizations'])
  const rest: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(entry)) {
    if (!skip.has(k)) rest[k] = v
  }
  return rest
}

function pickMediaUrl(image: unknown): string | undefined {
  if (!image || typeof image !== 'object') return undefined
  const o = image as Record<string, unknown>
  if (typeof o.url === 'string') return mediaUrl(o.url)
  const data = o.data as Record<string, unknown> | null | undefined
  if (data && typeof data === 'object') {
    const inner = data.attributes as { url?: string } | undefined
    if (inner?.url) return mediaUrl(inner.url)
    if (typeof (data as { url?: string }).url === 'string') return mediaUrl((data as { url: string }).url)
  }
  return undefined
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

type StrapiList = { data: Record<string, unknown>[] }

function mapPlanet(entry: Record<string, unknown> & { id: number; documentId?: string }): Planet {
  const a = getAttrs(entry)
  const url = pickMediaUrl(a.image)
  const name = String(a.name ?? '')
  return {
    id: entry.id,
    documentId: typeof entry.documentId === 'string' ? entry.documentId : undefined,
    name,
    description: String(a.description ?? ''),
    size: String(a.size ?? ''),
    diameter: a.diameter != null ? String(a.diameter) : String(a.size ?? ''),
    gravity: String(a.gravity ?? ''),
    temperature: String(a.temperature ?? ''),
    dayLength: a.dayLength != null ? String(a.dayLength) : undefined,
    hasWater: Boolean(a.hasWater),
    atmosphere: a.atmosphere != null ? String(a.atmosphere) : undefined,
    oxygenLevel: a.oxygenLevel != null ? String(a.oxygenLevel) : undefined,
    textureUrl: a.textureUrl != null ? String(a.textureUrl) : PLANET_TEXTURES[name],
    moons: Array.isArray(a.moons) ? (a.moons as Planet['moons']) : PLANET_MOONS[name],
    image: url ? { url } : null,
    modelUrl: a.modelUrl != null ? String(a.modelUrl) : null,
  }
}

export async function fetchPlanets(): Promise<Planet[]> {
  const b = base()
  if (!b) {
    return FALLBACK_PLANETS.map((p, i) => ({
      ...p,
      id: i + 1,
      atmosphere: 'atmosphere' in p ? p.atmosphere : undefined,
      oxygenLevel: 'oxygenLevel' in p ? p.oxygenLevel : undefined,
    })) as Planet[]
  }
  const url = `${b}/api/planets?populate=*`
  const res = await fetchJson<StrapiList>(url, { headers: authHeaders() })
  return res.data.map((e) => mapPlanet(e as Record<string, unknown> & { id: number; documentId?: string }))
}

export async function fetchPlanetBySlugOrId(param: string): Promise<Planet | null> {
  const planets = await fetchPlanets()
  const byName = planets.find((p) => p.name.toLowerCase() === param.toLowerCase())
  if (byName) return byName
  const id = Number(param)
  if (!Number.isNaN(id)) return planets.find((p) => p.id === id) ?? null
  return null
}

function mapNews(entry: Record<string, unknown> & { id: number; documentId?: string }): NewsItem {
  const a = getAttrs(entry)
  const u = pickMediaUrl(a.image)
  const rawContent = String(a.content ?? '')
  const content = rawContent.includes('<') ? stripHtml(rawContent) : rawContent
  const dateRaw = a.date
  const date =
    typeof dateRaw === 'string'
      ? dateRaw
      : dateRaw && typeof dateRaw === 'object' && dateRaw !== null && '$d' in dateRaw
        ? String((dateRaw as { $d?: string }).$d ?? '')
        : String(dateRaw ?? '')
  return {
    id: entry.id,
    documentId: typeof entry.documentId === 'string' ? entry.documentId : undefined,
    title: String(a.title ?? ''),
    content,
    date,
    image: u ? { url: u } : null,
    category: a.category != null ? String(a.category) : undefined,
  }
}

export async function fetchNews(): Promise<NewsItem[]> {
  const b = base()
  if (!b) return []
  const url = `${b}/api/articles?populate=*&sort=date:desc`
  const res = await fetchJson<StrapiList>(url, { headers: authHeaders() }).catch(() => ({
    data: [],
  }))
  return res.data.map((e) => mapNews(e as Record<string, unknown> & { id: number; documentId?: string }))
}

function mapQuiz(entry: Record<string, unknown> & { id: number; documentId?: string }): QuizQuestion {
  const a = getAttrs(entry)
  let options: string[] = []
  if (Array.isArray(a.options)) options = a.options as string[]
  else if (typeof a.options === 'string') {
    try {
      options = JSON.parse(a.options) as string[]
    } catch {
      options = []
    }
  }
  return {
    id: entry.id,
    documentId: typeof entry.documentId === 'string' ? entry.documentId : undefined,
    question: String(a.question ?? ''),
    options,
    correctAnswer: Number(a.correctAnswer ?? 0),
  }
}

export async function fetchQuizQuestions(): Promise<QuizQuestion[]> {
  const b = base()
  if (!b) return []
  const url = `${b}/api/quizzes?populate=*`
  const res = await fetchJson<StrapiList>(url, { headers: authHeaders() }).catch(() => ({
    data: [],
  }))
  return res.data.map((e) => mapQuiz(e as Record<string, unknown> & { id: number; documentId?: string }))
}

export async function postQuizScore(payload: { score: number; total: number; nickname?: string }): Promise<void> {
  const b = base()
  if (!b) return
  const url = `${b}/api/quiz-scores`
  await fetch(`${url}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify({ data: payload }),
  }).catch(() => undefined)
}
