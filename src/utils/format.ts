export function formatNumber(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '—'
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: digits }).format(n)
}

export function formatDurationSeconds(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '—'
  const days = seconds / 86400
  if (days < 1) {
    const hours = seconds / 3600
    return `${formatNumber(hours, 1)} hours`
  }
  if (days < 365) return `${formatNumber(days, 1)} days`
  const years = days / 365.25
  return `${formatNumber(years, 2)} years`
}
