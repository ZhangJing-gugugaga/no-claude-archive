import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Dice5,
  ExternalLink,
  LayoutGrid,
  List,
  Search,
  X,
  Shuffle,
  ArrowUp,
  GitFork,
} from 'lucide-react'
import { supplements } from './supplements'
import { About, AgentGuide, Community, Specimen, Timeline, Tree } from './Atlas'
import { Adopters } from './Adoption'
import { Elements } from './Elements'
import {
  archive,
  categories,
  checked,
  editions,
  creators,
  groupNames,
  number,
  owner,
  mdUrl,
  randomEntry,
  readSaved,
  repoUrl,
  search,
  sourceUrl,
  templatePaths,
  groups,
  type Entry,
} from './catalog'

const pages = {
  archive: '协议图鉴',
  adopters: '采用者图鉴',
  zjt: '元素周期表',
  tree: '家族树',
  timeline: '时间线',
  community: '社区周边',
  agent: 'Agent 文档',
  saved: '我的收藏',
}
type Page = keyof typeof pages
const menus = [
  { label: '探索', items: ['tree', 'timeline', 'zjt'] },
  { label: '资料', items: ['community', 'agent'] },
] as const

function readRoute() {
  if (location.hash === '#elements') return { page: 'zjt' as const, id: undefined }
  const [segment, id] = location.hash.slice(1).split('/')
  const page = Object.hasOwn(pages, segment) ? (segment as Page) : 'archive'
  return { page, id }
}

function GithubMark({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  )
}

const githubUrl = 'https://github.com/ZhangJing-gugugaga/no-claude-archive'

function Logo() {
  return (
    <a className="logo" href="#archive" aria-label="NC Archive 首页">
      <img width="32" height="32" src="/favicon.svg" alt="" />
      NC Archive
    </a>
  )
}

export function Header({ page, count }: { page?: Page; count?: number }) {
  const navigation = useRef<HTMLElement>(null)
  function collapse(restoreFocus = false) {
    const group = navigation.current?.querySelector<HTMLDetailsElement>('details[open]')
    if (!group) return
    group.open = false
    if (restoreFocus) group.querySelector('summary')?.focus()
  }
  useEffect(() => {
    function outside(event: Event) {
      if (!navigation.current?.contains(event.target as Node)) collapse()
    }
    function dismiss(event: KeyboardEvent) {
      if (event.key === 'Escape') collapse(true)
    }
    function changed() { collapse() }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', dismiss)
    window.addEventListener('hashchange', changed)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', dismiss)
      window.removeEventListener('hashchange', changed)
    }
  }, [])
  function link(key: Page) {
    return (
      <a key={key} href={'#' + key} aria-current={page === key ? 'page' : undefined} onClick={() => collapse()}>
        {pages[key]}
      </a>
    )
  }
  return (
    <header>
      <div className="wrap mast">
        <Logo />
        <nav aria-label="主导航" ref={navigation}>
          {link('archive')}
          {link('adopters')}
          {menus.map(({ label, items }) => (
            <details key={label} name="navigation">
              <summary data-active={items.some((key) => key === page)}>
                {label} <ChevronDown size={15} />
              </summary>
              <div className="nav-menu">{items.map(link)}</div>
            </details>
          ))}
        </nav>
        <div className="mast-actions">
          <a
            className="gh-link"
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub 仓库"
            title="GitHub 仓库"
          >
            <GithubMark />
          </a>
          {count !== undefined && (
            <a className="saved-link" href="#saved" aria-current={page === 'saved' ? 'page' : undefined}>
              <Bookmark size={17} fill={page === 'saved' ? 'currentColor' : 'none'} /> 我的收藏
              {count > 0 && <span>{count}</span>}
            </a>
          )}
        </div>
      </div>
    </header>
  )
}

export function Hero({ discover, about }: { discover?: () => void; about?: () => void }) {
  return (
    <section className="hero">
      <div className="cover">
        <span className="eyebrow">全球 NO CLAUDE 协议图鉴</span>
        <h1>
          NO CLAUDE<span className="stamp">ARCHIVE</span>
        </h1>
        <p>
          已收录 <b>{archive.length}</b> 份协议与变体，来自 <b>{creators}</b> 个社区账号。
        </p>
        <div className="actions">
          {discover ? (
            <button className="solid" onClick={discover}>
              <Dice5 size={19} />
              随机发现
            </button>
          ) : (
            <a className="solid" href="#browse">浏览图鉴 <ArrowRight size={17} /></a>
          )}
          {about ? (
            <button className="subtle" onClick={about}>
              关于图鉴 <ArrowUpRight size={17} />
            </button>
          ) : (
            <a className="subtle" href="#archive/about">关于图鉴 <ArrowUpRight size={17} /></a>
          )}
        </div>
      </div>
      <img className="crab" src="/archivist.webp" alt="背着一柜档案的寄居蟹" width="1774" height="887" />
    </section>
  )
}

type SaveProps = { entry: Entry; saved: boolean; toggle: () => void }
function Save({ entry, saved, toggle }: SaveProps) {
  const label = saved ? '取消收藏' : '收藏'
  return (
    <button
      className="save icon"
      aria-pressed={saved}
      onClick={toggle}
      title={label}
      aria-label={label + ' ' + entry.name + ' ' + owner(entry)}
    >
      <Bookmark size={19} strokeWidth={1.65} fill={saved ? 'currentColor' : 'none'} />
    </button>
  )
}

type CardProps = (SaveProps & { open: () => void }) | { entry: Entry; open?: never }
export function Card(props: CardProps) {
  const { entry, open } = props
  const title = <>{entry.name}{entry.version && <span className="version">v{entry.version}</span>}</>
  return (
    <article className="card" id={open ? undefined : 'archive/' + number(entry)}>
      <span className="serial mono">NO. {number(entry)}</span>
      {open && <Save entry={entry} saved={props.saved} toggle={props.toggle} />}
      <div className="illustration">
        <Specimen entry={entry} />
      </div>
      <div className="card-body">
        <h2>
          {open ? (
            <button className="open-card" onClick={open}>{title}</button>
          ) : (
            <a className="open-card" href={'#archive/' + number(entry)}>{title}</a>
          )}
        </h2>
        <p>{entry.tagline}</p>
        {!open && (
          <div className="print-detail">
            <p>{entry.story}</p>
            <a className="doc-link" href={mdUrl(entry)} target="_blank" rel="noreferrer">
              站内原文 · MD <ArrowUpRight size={14} />
            </a>
          </div>
        )}
      </div>
      <div className="byline">
        <span data-cat={entry.category} className="tag">
          {entry.category}
        </span>
        <span className="owner">{owner(entry)}</span>
      </div>
    </article>
  )
}

function Modal({ children, close }: { children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="sheet">
        <button className="close icon" aria-label="关闭" onClick={close}>
          <X size={21} />
        </button>
        {children}
      </div>
    </dialog>
  )
}

function Details({
  entry,
  saved,
  toggle,
  pool,
  move,
}: SaveProps & { pool: Entry[]; move: (item: Entry) => void }) {
  const [copied, setCopied] = useState(false)
  const [manual, setManual] = useState(false)
  const [both, setBoth] = useState(false)
  const index = pool.indexOf(entry)
  const shareUrl = 'https://nc.moonzj.com/#archive/' + number(entry)
  const author = owner(entry)
  const options = templatePaths(entry, both)
  const extras = supplements.filter((s) => s.id === entry.id)
  const siblings = archive.filter((other) => other.name === entry.name && other.id !== entry.id)
  async function copy() {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
    } catch {
      setManual(true)
    }
  }
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(timer)
  }, [copied])
  return (
    <div className="detail">
      <div className="detail-top">
        <Specimen entry={entry} />
        <div>
          <span className="mono">
            NO. {number(entry)}　/　{entry.category}
          </span>
          <h2 id="dialog-title">
            {entry.name} <small>{entry.version && 'v' + entry.version}</small>
          </h2>
          <p>{entry.tagline}</p>
        </div>
      </div>
      <dl>
        <div>
          <dt>仓库作者</dt>
          <dd>
            <a href={repoUrl(entry)} target="_blank" rel="noreferrer">
              {author} <ArrowUpRight size={14} />
            </a>
          </dd>
        </div>
        <div>
          <dt>仓库创建日 · UTC</dt>
          <dd>{entry.created}</dd>
        </div>
        <div>
          <dt>底本或类型</dt>
          <dd>{entry.base}</dd>
        </div>
        <div>
          <dt>{entry.base === 'Elemental Formation' ? '被排除方使用作品' : '个人使用 Claude'}</dt>
          <dd className="accent">{entry.policy}</dd>
        </div>
      </dl>
      <p className="story">{entry.story}</p>
      {options.length > 0 && (
        <section className="noco">
          <h3>模板原文 · 本站 MD</h3>
          {editions(entry).length > 0 && (
            <div className="switch">
              {editions(entry).map((text, i) => (
                <button key={text} aria-pressed={both === !!i} onClick={() => setBoth(!!i)}>
                  {text}
                </button>
              ))}
            </div>
          )}
          <div className="references">
            {options.map(([base]) => (
              <a href={mdUrl(entry, base, both)} target="_blank" rel="noreferrer" key={base}>
                {base} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </section>
      )}
      {siblings.length > 0 && (
        <div className="references related">
          同名档案
          {siblings.map((e) => (
            <button key={e.id} onClick={() => move(e)}>
              {owner(e)} · {e.version}
              <ArrowRight size={14} />
            </button>
          ))}
        </div>
      )}
      {extras.length > 0 && (
        <div className="references related">
          {extras[0].kind}
          {extras.map((s) => (
            <span className="extra-links" key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.title} · MD
              </a>
              <a
                href={
                  s.repo
                    ? 'https://github.com/' + s.repo + '/blob/' + s.commit + '/' + s.path
                    : sourceUrl(entry, s.path)
                }
                aria-label={s.title + ' 上游原文'}
                title="上游原文"
                target="_blank"
                rel="noreferrer"
              >
                <ArrowUpRight size={15} />
              </a>
            </span>
          ))}
        </div>
      )}
      <div className="detail-actions">
        <a className="solid" href={sourceUrl(entry)} target="_blank" rel="noreferrer">
          上游原文 <ExternalLink size={16} />
        </a>
        <a
          className="history-link"
          aria-label="Markdown 原文"
          href={mdUrl(entry)}
          target="_blank"
          rel="noreferrer"
        >
          站内 MD <ArrowUpRight size={15} />
        </a>
        <a
          className="history-link"
          aria-label="原文版本记录"
          href={repoUrl(entry) + '/commits/' + entry.commit + '/' + entry.path}
          target="_blank"
          rel="noreferrer"
        >
          版本记录 <ArrowUpRight size={15} />
        </a>
        <button className="icon" aria-label="复制档案链接" title="复制档案链接" onClick={copy}>
          {copied ? (
            <>
              <Check size={17} /> 已复制
            </>
          ) : (
            <Copy size={17} />
          )}
        </button>
        <Save entry={entry} saved={saved} toggle={toggle} />
      </div>
      {manual && (
        <input
          readOnly
          autoFocus
          aria-label="档案链接"
          onFocus={(e) => e.target.select()}
          value={shareUrl}
        />
      )}
      {pool.length > 1 && (
        <div className="stepper">
          <button onClick={() => move(pool[(index + pool.length - 1) % pool.length])}>
            <ChevronLeft size={16} />
            上一份
          </button>
          <button onClick={() => move(randomEntry(pool, entry))}>
            <Shuffle size={16} /> 随机发现
          </button>
          <button onClick={() => move(pool[(index + 1) % pool.length])}>
            下一份
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [route, setRoute] = useState(readRoute)
  const [saved, setSaved] = useState(readSaved)
  const [temporary, setTemporary] = useState(false)
  const [category, select] = useState('全部')
  const [query, setQuery] = useState('')
  const [list, setList] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const page = route.page
  const favorites = page === 'saved'
  const current = archive.find((e) => number(e) === route.id)
  const entries = favorites ? archive.filter((e) => saved.includes(e.id)) : archive
  const results = search(entries, category, query)
  const about = route.id === 'about'
  const modal = !!route.id
  const clear = () => {
    setQuery('')
    select('全部')
  }

  useEffect(() => {
    function navigate() {
      const next = readRoute()
      if (next.page !== page) {
        setQuery('')
        select('全部')
        window.scrollTo(0, 0)
      }
      if (location.hash === '#elements') history.replaceState(history.state, '', '#zjt')
      setRoute(next)
    }
    function shortcuts(e: KeyboardEvent) {
      if (
        !modal &&
        e.key === '/' &&
        !e.ctrlKey &&
        !e.metaKey &&
        input.current &&
        document.activeElement !== input.current
      ) {
        e.preventDefault()
        input.current.focus()
      }
    }
    if (location.hash === '#elements') navigate()
    window.addEventListener('hashchange', navigate)
    window.addEventListener('keydown', shortcuts)
    return () => {
      window.removeEventListener('hashchange', navigate)
      window.removeEventListener('keydown', shortcuts)
    }
  }, [page, modal])

  useEffect(() => {
    document.title =
      (current
        ? current.name + ' · ' + owner(current)
        : about
          ? '关于图鉴'
          : page === 'archive'
            ? '全球 No Claude 协议图鉴'
            : pages[page]) + ' — NC Archive'
  }, [page, current, about])

  function toggle(entry: Entry) {
    const next = saved.includes(entry.id) ? saved.filter((id) => id !== entry.id) : [...saved, entry.id]
    setSaved(next)
    try {
      localStorage.setItem('nc-archive:saved', JSON.stringify(next))
    } catch {
      setTemporary(true)
    }
  }
  function show(id: string) {
    const url = '#' + page + '/' + id
    if (modal) history.replaceState(history.state, '', url)
    else history.pushState({ fromArchive: true }, '', url)
    setRoute(readRoute())
  }
  const open = (entry: Entry) => show(number(entry))
  function close() {
    if (history.state?.fromArchive) history.back()
    else {
      history.replaceState(null, '', '#' + page)
      setRoute(readRoute())
    }
  }

  return (
    <>
      <Header page={page} count={saved.length} />
      {page === 'adopters' ? (
        <Adopters />
      ) : page === 'zjt' ? (
        <Elements />
      ) : page === 'tree' ? (
        <Tree open={open} />
      ) : page === 'community' ? (
        <Community />
      ) : page === 'agent' ? (
        <AgentGuide open={open} />
      ) : page === 'timeline' ? (
        <Timeline open={open} />
      ) : (
        <main className="wrap">
          {favorites ? (
            <div className="intro">
              <span className="eyebrow">MY COLLECTION</span>
              <h1>我的收藏</h1>
              <p>共 {saved.length} 份档案</p>
            </div>
          ) : (
            <Hero
              discover={() => open(randomEntry(results.length ? results : archive))}
              about={() => show('about')}
            />
          )}
          <section aria-label="协议目录" className="collection">
            <div className="toolbar">
              <div className="categories" aria-label="按分类筛选">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    aria-pressed={category === cat}
                    onClick={(e) => {
                      select(cat)
                      e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' })
                    }}
                  >
                    {cat}
                    {cat === '全部' && <small>{entries.length}</small>}
                  </button>
                ))}
              </div>
              <div className="tools">
                <label className="search">
                  <Search size={17} />
                  <input
                    aria-label="搜索协议或作者"
                    placeholder="搜索协议、作者…"
                    value={query}
                    ref={input}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') {
                        setQuery('')
                        input.current?.blur()
                      }
                    }}
                  />
                  {query ? (
                    <button aria-label="清空搜索" onClick={() => setQuery('')}>
                      <X size={16} />
                    </button>
                  ) : (
                    <kbd>/</kbd>
                  )}
                </label>
                <div className="views">
                  <button
                    className="icon"
                    title="图鉴视图"
                    aria-label="图鉴视图"
                    aria-pressed={!list}
                    onClick={() => setList(false)}
                  >
                    <LayoutGrid size={18} />
                  </button>
                  <button
                    className="icon"
                    title="列表视图"
                    aria-label="列表视图"
                    aria-pressed={list}
                    onClick={() => setList(true)}
                  >
                    <List size={20} />
                  </button>
                </div>
              </div>
            </div>
            {temporary && <p role="status">当前浏览器无法保存收藏</p>}
            {(category !== '全部' || query) && results.length > 0 && (
              <div className="filter-info" role="status">
                <span>找到 {results.length} 份档案</span>
                <button onClick={clear}>
                  清除筛选 <X size={13} />
                </button>
              </div>
            )}
            <div className={list ? 'cards list' : 'cards'}>
              {results.map((e) => (
                <Card
                  key={e.id}
                  entry={e}
                  saved={saved.includes(e.id)}
                  open={() => open(e)}
                  toggle={() => toggle(e)}
                />
              ))}
            </div>
            {!results.length && (
              <div className="empty">
                {entries.length === 0 ? (
                  <>
                    <Bookmark size={30} />
                    <h2>还没有收藏</h2>
                    <p>点击档案右上角的书签，就能在这里再次找到它。</p>
                    <a className="solid" href="#archive">
                      去逛图鉴 <ArrowRight size={17} />
                    </a>
                  </>
                ) : (
                  <>
                    <Search size={30} />
                    <h2>没有找到匹配的档案</h2>
                    <button className="solid" onClick={clear}>
                      清除筛选
                    </button>
                  </>
                )}
              </div>
            )}
          </section>
        </main>
      )}
      <footer className="wrap">
        <button onClick={() => show('about')}>
          关于图鉴 <ArrowUpRight size={14} />
        </button>
        <a className="gh-foot" href={githubUrl} target="_blank" rel="noreferrer">
          <GithubMark size={14} />
          GitHub 仓库
        </a>
        <span>
          <GitFork size={14} />
          {groupNames.length} 个家族与类型 · 最近核对 {checked}
        </span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
          回到顶部 <ArrowUp size={14} />
        </button>
      </footer>
      {modal && (
        <Modal close={close}>
          {about ? (
            <About />
          ) : current ? (
            <Details
              key={current.id}
              entry={current}
              saved={saved.includes(current.id)}
              toggle={() => toggle(current)}
              pool={
                page === 'tree'
                  ? (groups[current.base] ?? archive)
                  : results.includes(current)
                    ? results
                    : archive
              }
              move={open}
            />
          ) : (
            <div className="empty">
              <h2 id="dialog-title">未找到这份档案</h2>
              <button className="solid" onClick={close}>
                返回浏览
              </button>
            </div>
          )}
        </Modal>
      )}
    </>
  )
}
