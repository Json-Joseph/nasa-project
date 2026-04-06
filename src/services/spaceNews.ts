import type { SpaceflightArticle } from '@/types'
import { fetchJson } from '@/services/http'

type SpaceflightResponse = {
  count: number
  next: string | null
  previous: string | null
  results: SpaceflightArticle[]
}

export async function fetchSpaceflightArticles(limit = 24): Promise<SpaceflightArticle[]> {
  const url = `https://api.spaceflightnewsapi.net/v4/articles/?limit=${limit}&ordering=-published_at`
  const data = await fetchJson<SpaceflightResponse>(url)
  return data.results
}

export function isFreshArticle(publishedAt: string, hours = 48): boolean {
  const ts = new Date(publishedAt).getTime()
  if (!Number.isFinite(ts)) return false
  return Date.now() - ts <= hours * 60 * 60 * 1000
}
