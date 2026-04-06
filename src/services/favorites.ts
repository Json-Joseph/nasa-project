import type { FavoriteKind, FavoriteRecord } from '@/types'

const LS_KEY = 'cosmic-academy-favorites'

function read(): FavoriteRecord[] {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as FavoriteRecord[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function write(items: FavoriteRecord[]) {
  localStorage.setItem(LS_KEY, JSON.stringify(items))
}

export function getLocalFavorites(): FavoriteRecord[] {
  return read()
}

export function toggleFavorite(item: Omit<FavoriteRecord, 'id'> & { id?: string }): FavoriteRecord[] {
  const list = read()
  const id = `${item.kind}:${item.refId}`
  const exists = list.some((x) => x.id === id)
  let next: FavoriteRecord[]
  if (exists) {
    next = list.filter((x) => x.id !== id)
  } else {
    next = [...list, { ...item, id }]
  }
  write(next)
  return next
}

export function isFavorite(kind: FavoriteKind, refId: string): boolean {
  const id = `${kind}:${refId}`
  return read().some((x) => x.id === id)
}
