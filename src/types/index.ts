export type Planet = {
  id: number
  documentId?: string
  name: string
  description: string
  size: string
  diameter?: string
  gravity: string
  temperature: string
  dayLength?: string
  hasWater: boolean
  atmosphere?: string
  oxygenLevel?: string
  textureUrl?: string
  moons?: Moon[]
  image?: { url: string } | null
  modelUrl?: string | null
}

export type Moon = {
  name: string
  orbitRadius: number
  size: number
  speed: number
  color?: string
}

export type StrapiMedia = {
  data?: { attributes?: { url?: string } } | null
}

export type NewsItem = {
  id: number
  documentId?: string
  title: string
  content: string
  date: string
  image?: { url: string } | null
  category?: string
}

export type NasaApodItem = {
  title: string
  date: string
  url: string
  hdurl?: string
  explanation: string
  media_type?: string
}

export type SpaceflightArticle = {
  id: number
  title: string
  summary: string
  image_url: string | null
  published_at: string
  url: string
}

export type QuizQuestion = {
  id: number
  documentId?: string
  question: string
  options: string[]
  correctAnswer: number
}

export type ChatMessage = {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export type FavoriteKind = 'planet' | 'news'

export type FavoriteRecord = {
  id: string
  kind: FavoriteKind
  refId: string
  title: string
  meta?: string
}
