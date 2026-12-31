export type Repository = {
  id: number
  name: string
  owner: number
  language: string
  stars: number
  type: string
  previous: string
  adopted: string
  seen: string
  checked: string
  stale: boolean
  head: string
  path: string
  sha: string
}

export const pageSize = 12

export function summarize(rows: Repository[], updated: string) {
  const days = new Map<string, number>()
  const licenses = new Map<string, number>()
  let migrated = 0
  for (const r of rows) {
    const day = r.seen.slice(0, 10)
    days.set(day, (days.get(day) || 0) + 1)
    if (r.type === 'Migrated') {
      migrated++
      licenses.set(r.previous, (licenses.get(r.previous) || 0) + 1)
    }
  }
  return {
    updated,
    total: rows.length,
    owners: new Set(rows.map(r => r.owner)).size,
    migrated,
    stale: rows.filter(r => r.stale).length,
    discoveries: [...days].sort().map(([day, count]) => ({ day, count })),
    licenses: [...licenses].sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count })),
    featured: rows.slice(0, pageSize),
  }
}

export const initialFilters = {
  query: '', language: '', minimum: 0, previous: '', day: '', sort: 'stars', owner: 0,
}
export type Filters = typeof initialFilters

export function selectRepos(rows: Repository[], filter: Filters) {
  const q = filter.query.toLowerCase().trim()
  const result = rows.filter(r =>
    (!q || r.name.toLowerCase().includes(q)) &&
    (!filter.owner || filter.owner === r.owner) &&
    (!filter.language || filter.language === r.language) &&
    (!filter.previous || (r.type === 'Migrated' && r.previous === filter.previous)) &&
    r.stars >= filter.minimum && r.adopted.startsWith(filter.day))
  if (filter.sort === 'latest') result.sort((a, b) => b.adopted.localeCompare(a.adopted))
  if (filter.sort === 'earliest') result.sort((a, b) => a.adopted.localeCompare(b.adopted))
  return result
}

// Spread visible labels over the full plot, retaining both endpoints. A fixed
// stride followed by the final index can leave the last pair just one day apart.
export function trendLabelIndices(pointCount: number, minGap = 64) {
  if (pointCount <= 1) return pointCount === 1 ? [0] : []
  const span = 336
  for (let count = Math.min(pointCount, 5); count >= 2; count--) {
    const indices = Array.from({ length: count }, (_, i) =>
      Math.round(i * (pointCount - 1) / (count - 1)))
    if (indices.every((index, i) =>
      i === 0 || (index - indices[i - 1]) * span / (pointCount - 1) >= minGap))
      return indices
  }
  return [0, pointCount - 1]
}
