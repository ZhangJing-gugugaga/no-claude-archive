import records from './archive.json' with { type: 'json' }

export type Entry = (typeof records)[number]
export const archive = records
export const categories = ['全部', '经典变体', '独立原创', '模型与数据', '内容创作', '联合抵制', '趣味整活']
export const creators = new Set(archive.map((entry) => owner(entry))).size
export const checked = '2026.12.23'
export const groups: Record<string, Entry[]> = Object.create(null)
for (const entry of archive) (groups[entry.base] ??= []).push(entry)
export const groupNames = Object.keys(groups)
export const templates = [
  'MIT',
  'Apache-2.0-Based',
  'BSD-2-Clause',
  'BSD-3-Clause',
  'ISC',
  'MPL-2.0-Based',
  'GPL-2.0-Based',
  'GPL-3.0-Based',
  'LGPL-2.1-Based',
  'LGPL-3.0-Based',
  'AGPL-3.0-Based',
]

export const profiles = [
  '0BSD',
  'AGPL-3.0',
  'Apache-2.0',
  'BSD-2-Clause',
  'BSD-3-Clause',
  'BSL-1.0',
  'CC-BY-4.0',
  'CC-BY-SA-4.0',
  'CC0-1.0',
  'CDDL-1.0',
  'EPL-2.0',
  'EUPL-1.2',
  'GPL-2.0',
  'GPL-3.0',
  'ISC',
  'LGPL-2.1',
  'LGPL-3.0',
  'MIT',
  'MPL-2.0',
  'ODbL-1.0',
  'Unlicense',
  'Zlib',
]
const naBases = [
  'AGPL-3.0',
  'Apache-2.0',
  'BSD-2-Clause',
  'BSD-3-Clause',
  'BSL-1.0',
  'CC0-1.0',
  'EPL-2.0',
  'GPL-2.0',
  'GPL-3.0',
  'LGPL-2.1',
  'MIT',
  'MPL-2.0',
  'Unlicense',
]
const strictBases = [
  'AGPL-3.0',
  'Apache-2.0',
  'BSD-2-Clause',
  'BSD-3-Clause',
  'BSL-1.0',
  'EPL-2.0',
  'GPL-2.0',
  'GPL-3.0',
  'ISC',
  'LGPL-3.0',
  'MIT',
  'MPL-2.0',
  'Unlicense',
]
export function editions(entry: Entry) {
  if (entry.name === 'NOCO') return ['仅排除 Anthropic', '同时排除 OpenAI']
  if (entry.name === 'All License NA') return ['NA 与 MITNA-CS', 'Strict 1.0']
  return []
}

export function templatePaths(entry: Entry, both = false): [string, string][] {
  if (entry.name === 'NOCO')
    return templates.map((base) => [
      base.replace('-Based', ''),
      'licenses/' + base + '/NoClaude' + (both ? '-OpenAI' : '') + '/LICENSE',
    ])
  if (entry.name === 'No-Anthropic Viral') return profiles.map((base) => [base, 'licenses/' + base + '.txt'])
  if (entry.name === 'All License NA') {
    const paths: [string, string][] = naBases.map((base) => [
      base,
      'licenses/' + base + (both ? '_NA_STRICT.md' : '_NA.md'),
    ])
    if (!both) paths.push(['MITNA-CS', 'licenses/MITna-cs.md'])
    return paths
  }
  if (entry.name === 'Strict NC') return strictBases.map((base) => [base, base + 'NC/LICENSE'])
  return []
}

export function owner(entry: Entry) {
  return entry.repo.split('/')[0]
}
export function number(entry: Entry) {
  return String(entry.id).padStart(3, '0')
}
export function repoUrl(entry: Entry) {
  return 'https://github.com/' + entry.repo
}
export function sourceUrl(entry: Entry, file?: string) {
  return repoUrl(entry) + '/blob/' + entry.commit + '/' + (file || entry.path + '#L' + entry.line)
}
const mdSlug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
export function mdUrl(entry: Entry, base?: string, alternate = false) {
  const suffix = alternate ? (entry.name === 'NOCO' ? '-openai' : '-strict') : ''
  return '/md/' + number(entry) + (base ? '-' + mdSlug(base) + suffix : '') + '.md'
}

const normalize = (s: string) => s.toLowerCase().replace(/[\s._\-/]/g, '')
export function search(entries: Entry[], category: string, query: string) {
  const terms = query.trim().split(/\s+/).map(normalize).filter(Boolean)
  return entries.filter((entry) => {
    if (category !== '全部' && entry.category !== category) return false
    const haystack = [
      entry.name + entry.version,
      number(entry),
      entry.repo,
      entry.base,
      entry.category,
      entry.policy,
      entry.tagline,
      entry.story,
      ...templatePaths(entry).map(([base]) => base),
      entry.base === '多协议模板' && entry.name !== 'NOCO' ? 'Boost Eclipse' : '',
    ].map(normalize)
    return terms.every((term) => haystack.some((value) => value.includes(term)))
  })
}

export function randomEntry(entries: Entry[], previous?: Entry) {
  const pool = entries.length > 1 ? entries.filter((e) => e !== previous) : entries
  return pool[Math.floor(Math.random() * pool.length)]
}

export function readSaved(): number[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem('nc-archive:saved') || '[]')
    return Array.isArray(saved) ? archive.filter((e) => saved.includes(e.id)).map((e) => e.id) : []
  } catch {
    return []
  }
}
