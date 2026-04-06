import type { NasaApodItem } from '@/types'
import { fetchJson } from '@/services/http'

const key = () => import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY'

export async function fetchApodBatch(count = 20): Promise<NasaApodItem[]> {
  const url = `https://api.nasa.gov/planetary/apod?api_key=${key()}&count=${count}`
  const data = await fetchJson<NasaApodItem | NasaApodItem[]>(url)
  return Array.isArray(data) ? data : [data]
}

/** ISS position — open public API (not NASA) */
export async function fetchIssPosition(): Promise<{ lat: number; lon: number; timestamp: number }> {
  const url = 'https://api.wheretheiss.at/v1/satellites/25544'
  return fetchJson<{ latitude: number; longitude: number; timestamp: number }>(url).then((r) => ({
    lat: r.latitude,
    lon: r.longitude,
    timestamp: r.timestamp * 1000,
  }))
}
