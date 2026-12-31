import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Search, Star } from 'lucide-react'
import summary from './adoption-summary.json'
import { initialFilters, pageSize, selectRepos, trendLabelIndices, type Filters, type Repository } from './adopters'
import { Plate } from './Atlas'
import { Note } from './Note'

const format = (n: number) => n.toLocaleString('en-US')
const utc = (time: string) => time.replace('T', ' ').replace('Z', ' UTC')
const transitions: Record<string, string> = {
  Born: '初始提交', Added: '新增许可文件', Unknown: '原协议未定', Downgraded: '从 1.1 回退至 1.0',
}
const dataUrl = '/mitnc.json'

function trendPoints() {
  const days = summary.discoveries
  let total = 0
  return days.map(({ day, count }, i) => {
    total += count
    return { day, count, total, x: 42 + i * 336 / Math.max(days.length - 1, 1), y: 104 - 78 * total / summary.total }
  })
}
const points = trendPoints()
// SVG text uses a 13px monospace font. Reserve extra width for larger totals.
const trendLabels = new Set(trendLabelIndices(
  points.length,
  Math.max(64, ...points.map(p => format(p.total).length * 8 + 14)),
))
function Trend() {
  const path = points.map(({ x, y }) => x + ',' + y).join(' ')
  return (
    <figure className="trend">
      <figcaption>累计发现仓库</figcaption>
      <svg viewBox="0 0 420 138" role="img" aria-label={points.map(p => p.day + ' 累计 ' + p.total).join('，')}>
        <defs>
          <linearGradient id="wash" x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity=".18" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon fill="url(#wash)" points={'42,110 ' + path + ' 378,110'} />
        <polyline points={path} fill="none" stroke="currentColor" strokeWidth="2.4" pathLength="1" />
        {points.map(({ x, y, day, count, total }, i) => (
          <g key={day}>
            <title>{day} · 累计 {format(total)} 个 · 当天发现 {format(count)} 个</title>
            <circle cx={x} cy={y} r="4.5" fill="currentColor" />
            {trendLabels.has(i) && (
              <>
                <text x={x} y={y - 12}>{format(total)}</text>
                <text x={x} y={126}>{day.slice(5).replace('-', '.')}</text>
              </>
            )}
          </g>
        ))}
      </svg>
    </figure>
  )
}

function Project({ row: r }: { row: Repository }) {
  const repo = 'https://github.com/' + r.name
  return (
    <details className="project">
      <summary>
        <span className="repo-name">{r.name}
          {r.name === 'the-shop/mitnc' && <small>协议原仓库</small>}
          {r.stale && <small>待复查</small>}
        </span>
        <span>{r.language === 'Unknown' ? '未标注' : r.language}</span>
        <span>{transitions[r.type] || r.previous}</span>
        <time>{r.adopted.slice(0, 10)}</time>
        <span className="repo-stars"><Star size={14} />{format(r.stars)}</span>
        <ChevronDown size={16} />
      </summary>
      <div className="evidence">
        <p>采用提交时间 {utc(r.adopted)} · 快照检查时间 {utc(r.checked)}</p>
        <div className="references">
          <a href={repo} target="_blank" rel="noreferrer">GitHub 仓库 <ArrowUpRight size={13} /></a>
          <a href={repo + '/blob/' + r.head + '/' + r.path} target="_blank" rel="noreferrer">
            原文 · {r.path} <ArrowUpRight size={13} />
          </a>
          <a href={repo + '/commit/' + r.sha} target="_blank" rel="noreferrer">
            采用提交 · {r.sha.slice(0, 7)} <ArrowUpRight size={13} />
          </a>
          <a href="#archive/001">站内 MITNC 底本</a>
        </div>
      </div>
    </details>
  )
}

function listOwners(rows: Repository[]) {
  const owners = new Map<number, { id: number; name: string; count: number; stars: number }>()
  for (const r of rows) {
    const owner = owners.get(r.owner) || { id: r.owner, name: r.name.split('/')[0], count: 0, stars: 0 }
    owner.count++
    owner.stars += r.stars
    owners.set(r.owner, owner)
  }
  return [...owners.values()].sort((a, b) => b.stars - a.stars || b.count - a.count)
}

export function Adopters() {
  const [data, load] = useState<Repository[] | null>(null)
  const [attempt, retry] = useState(0)
  const [failed, fail] = useState(false)
  const [filter, setFilter] = useState(initialFilters)
  const [owners, showOwners] = useState(false)
  const [page, setPage] = useState(0)
  const directory = useRef<HTMLElement>(null)
  useEffect(() => {
    const controller = new AbortController()
    fetch(dataUrl, { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw Error('HTTP ' + response.status)
        const result = await response.json()
        if (result.updated !== summary.updated || result.repositories.length !== summary.total)
          throw Error('Snapshot mismatch')
        load(result.repositories)
      })
      .catch(() => { if (!controller.signal.aborted) fail(true) })
    return () => controller.abort()
  }, [attempt])
  const options = useMemo(() => ({
    languages: [...new Set(data?.map(r => r.language))].sort(),
    days: [...new Set(data?.map(r => r.adopted.slice(0, 10)))].sort().reverse(),
  }), [data])
  const rows = useMemo(() => data ? selectRepos(data, filter) : summary.featured, [data, filter])
  const accounts = useMemo(() => owners ? listOwners(rows) : [], [rows, owners])
  const count = owners ? accounts.length : rows.length
  const pages = Math.ceil(count / pageSize)
  const start = page * pageSize
  function change(part: Partial<Filters>) {
    setPage(0)
    setFilter({ ...filter, ...part })
  }
  function turn(next: number) {
    setPage(next)
    directory.current?.scrollIntoView({ block: 'start' })
  }
  return (
    <main className="wrap subpage adoption">
      <div className="adopt-overview">
        <div>
          <div className="intro">
            <span className="eyebrow">MITNC · ADOPTION</span>
            <h1>采用者图鉴</h1>
            <p>哪些项目采用了 MITNC-1.0？按 GitHub 仓库 ID 去重，排除 Fork。</p>
            <Plate index={2} instruments />
          </div>
          <dl className="adopt-counts">
            <div><dt>采用仓库</dt><dd>{format(summary.total)}</dd></div>
            <div><dt>所有者账号</dt><dd>{format(summary.owners)}</dd></div>
            <div><dt>从其他协议迁移</dt><dd>{format(summary.migrated)}</dd></div>
          </dl>
        </div>
        <Trend />
      </div>
      <div className="adopt-source">
        <span>快照取自 <a href="https://mitncpulse.dev/" target="_blank" rel="noreferrer">MITNC Pulse ↗</a> · {utc(summary.updated)}</span>
        <Note text={'含 ' + summary.stale + ' 个待复查仓库，最后一天统计到快照时刻'} />
      </div>
      <section className="migrations">
        <h2>迁移前用的是什么协议？</h2>
        <div>
          {summary.licenses.slice(0, 3).map(({ name, count }) => (
            <button key={name} disabled={!data} aria-pressed={filter.previous === name}
              onClick={() => change({ previous: filter.previous === name ? '' : name })}>
              {name} <strong>{format(count)}</strong>
              <span>{(100 * count / summary.migrated).toFixed(1)}%</span>
            </button>
          ))}
          <span>其余 {summary.licenses.length - 3} 种 · {format(summary.licenses.slice(3).reduce((sum, l) => sum + l.count, 0))}</span>
        </div>
      </section>
      <section className="directory" ref={directory} aria-label="采用仓库目录">
        {!data ? (
          <p role="status">
            {import.meta.env.SSR ? '按 Star 展示前 12 个仓库'
              : failed ? '清单加载失败' : '读取清单…'}
            {failed && <button onClick={() => { fail(false); retry(attempt + 1) }}>重试</button>}
          </p>
        ) : (
          <>
            <div className="directory-bar">
              <div className="directory-tabs">
                {['项目', '开发者与组织'].map((label, i) => (
                  <button key={label} aria-pressed={owners === !!i} onClick={() => {
                    showOwners(!!i)
                    change({ owner: 0, sort: 'stars' })
                  }}>{label}</button>
                ))}
              </div>
              <label className="search">
                <Search size={17} />
                <input placeholder="搜索仓库或账号…" aria-label="搜索仓库或账号" type="search" value={filter.query}
                  onChange={e => change({ query: e.target.value, owner: 0 })} />
              </label>
            </div>
            <div className="repo-filters">
              <select aria-label="编程语言" value={filter.language} onChange={e => change({ language: e.target.value })}>
                <option value="">所有语言</option>
                {options.languages.map(l => <option key={l} value={l}>{l === 'Unknown' ? '未标注' : l}</option>)}
              </select>
              <select aria-label="最低 Star 数" value={filter.minimum} onChange={e => change({ minimum: +e.target.value })}>
                <option value={0}>全部 Star</option>
                {[1, 10, 100, 1000, 10000].map(n => <option key={n} value={n}>≥ {format(n)} Star</option>)}
              </select>
              <select aria-label="原协议" value={filter.previous} onChange={e => change({ previous: e.target.value })}>
                <option value="">所有来源</option>
                {summary.licenses.map(l => <option key={l.name} value={l.name}>{l.name} · {l.count}</option>)}
              </select>
              <select aria-label="采用提交日期" value={filter.day} onChange={e => change({ day: e.target.value })}>
                <option value="">全部日期</option>
                {options.days.map(d => <option key={d}>{d}</option>)}
              </select>
              {!owners && <select aria-label="排序" value={filter.sort} onChange={e => change({ sort: e.target.value })}>
                <option value="stars">Star 从高到低</option>
                <option value="latest">最近采用</option>
                <option value="earliest">最早采用</option>
              </select>}
              <button onClick={() => change(initialFilters)}>重置</button>
            </div>
            <p role="status">
              {filter.owner ? '所有者 ID ' + filter.owner + ' · ' : ''}
              {count ? format(count) + (owners ? ' 个账号' : ' 个仓库') : '没有匹配结果'}
            </p>
          </>
        )}
        {owners ? accounts.slice(start, start + pageSize).map(a => (
          <button key={a.id} className="owner-rank" onClick={() => { showOwners(false); change({ owner: a.id }) }}>
            <strong>{a.name}</strong><span>{format(a.count)} 个仓库</span>
            <span className="repo-stars"><Star size={14} />{format(a.stars)}</span><ChevronRight size={16} />
          </button>
        )) : <>
          <div className="project-head" aria-hidden>
            <span>仓库</span><span>语言</span><span>原协议 / 来源</span><span>采用日期 · UTC</span><span>Star</span>
          </div>
          {rows.slice(start, start + pageSize).map(r => <Project row={r} key={r.id} />)}
        </>}
        {pages > 1 && <div className="pagination">
          <button disabled={!page} onClick={() => turn(page - 1)} aria-label="上一页"><ChevronLeft size={17} /></button>
          <form onSubmit={e => {
            e.preventDefault()
            turn(Number(new FormData(e.currentTarget).get('page')) - 1)
          }}>
            <input key={page} name="page" type="number" aria-label="页码，回车跳转" min={1} max={pages} required defaultValue={page + 1} /> / {pages}
          </form>
          <button disabled={page + 1 >= pages} onClick={() => turn(page + 1)} aria-label="下一页"><ChevronRight size={17} /></button>
        </div>}
      </section>
      <div className="adopt-source">
        <a href={dataUrl} target="_blank" rel="noreferrer">完整清单 · JSON ↗</a>
        <a href="/notices/mitnc-pulse.txt" target="_blank" rel="noreferrer">数据许可 · MITNC-1.0 ↗</a>
      </div>
    </main>
  )
}
