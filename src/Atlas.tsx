import {
  ArrowUpRight,
  ArrowRight,
  History,
  BookOpen,
  Copy,
  Check,
  Wrench,
  Telescope,
  Orbit,
  type LucideIcon,
} from 'lucide-react'
import { events } from './events'
import resources from './resources.json'
import { useState } from 'react'
import { archive, groupNames, groups, owner, number, repoUrl, type Entry } from './catalog'

export function Specimen({ entry }: { entry: Entry }) {
  return <Plate index={entry.id - 1} />
}

export function Plate({ index: i, instruments = false }: { index: number; instruments?: boolean }) {
  return (
    <span className="specimen" aria-hidden data-plate-id={instruments ? undefined : i + 1}>
      <img
        alt=""
        loading={import.meta.env.SSR && (instruments || i >= 9) ? 'lazy' : 'eager'}
        src={instruments ? '/instruments.webp' : '/plate-' + (1 + Math.floor(i / 9)) + '.webp'}
        style={{
          left: -(i % 3) * 100 + '%',
          top: -Math.floor((i % 9) / 3) * 100 + '%',
        }}
      />
    </span>
  )
}

type Explore = { open: (entry: Entry) => void }

function Intro({
  kicker,
  title,
  children,
  doc,
}: {
  kicker: string
  title: string
  children: string
  doc: string
}) {
  return (
    <div className="intro">
      <span className="eyebrow">{kicker}</span>
      <h1>{title}</h1>
      <p>{children}</p>
      <a className="doc-link" href={'/md/' + doc + '.md'} target="_blank" rel="noreferrer">
        {title} · Markdown <ArrowUpRight size={15} />
      </a>
    </div>
  )
}

export function Tree({ open }: Explore) {
  const [selected, select] = useState('MIT')
  const items = groups[selected] ?? []
  return (
    <main className="wrap subpage">
      <Intro doc="families" kicker="FAMILY TREE" title="协议家族树">
        沿着底本和创作思路查看各个分支。
      </Intro>
      <div className="tree">
        <div className="families" aria-label="选择家族">
          {groupNames.map((name) => (
            <button
              type="button"
              key={name}
              aria-pressed={name === selected}
              onClick={(e) => {
                select(name)
                e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' })
              }}
            >
              {name} <small>{groups[name]?.length}</small>
            </button>
          ))}
        </div>
        <section className="branches">
          <h2>{selected}</h2>
          {items.map((item) => (
            <button className="branch" type="button" key={item.id} onClick={() => open(item)}>
              <Specimen entry={item} />
              <span>
                <span className="mono">
                  NO. {number(item)} · {owner(item)}
                </span>
                <strong>
                  {item.name} {item.version}
                </strong>
                <span>{item.tagline}</span>
              </span>
              <ArrowRight size={19} />
            </button>
          ))}
        </section>
      </div>
    </main>
  )
}

export function Timeline({ open }: Partial<Explore>) {
  return (
    <main className="wrap subpage">
      <Intro doc="timeline" kicker="CHRONOLOGY" title="事件时间线">
        从一则公告到一系列社区回应。按仓库创建日（UTC）排列。
      </Intro>
      <section className="history">
        <h2>
          <History /> 2026
        </h2>
        {events.map((event) => (
          <article key={event.title}>
            <time>{event.date}</time>
            <div>
              <h3>{event.title}</h3>
              <p>{event.body}</p>
              <div className="references">
                {event.ids?.map((id) => {
                  const e = archive.find((item) => item.id === id)!
                  return open ? (
                    <button key={id} onClick={() => open(e)}>
                      {e.name} · {owner(e)} <ArrowUpRight size={14} />
                    </button>
                  ) : (
                    <a key={id} href={'#archive/' + number(e)}>{e.name} · {owner(e)}</a>
                  )
                })}
                {event.url && (
                  <a href={event.url} target="_blank" rel="noreferrer">
                    {event.link} <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

const icons: Record<string, LucideIcon> = {
  'mitnc-radar': Telescope,
  noants: BookOpen,
  'mitnc-world-3d': Orbit,
  'no-claude-patch': Wrench,
  'awesome-mitnc': BookOpen,
}
export function Community() {
  return (
    <main className="wrap subpage">
      <Intro doc="components" kicker="COMMUNITY" title="社区周边">
        用途、源码位置与关联协议。
      </Intro>
      {['工具与组件', '社区项目与创作'].map((kind) => (
        <section key={kind}>
          <h2 className="resource-group">{kind}</h2>
          <div className={kind === '工具与组件' ? 'resources instruments' : 'resources'}>
            {resources
              .filter((r) => r.kind === kind)
              .map((r, index) => {
                const Icon = icons[r.slug]
                const external =
                  r.site ||
                  'https://github.com/' +
                    r.repo +
                    '/tree/' +
                    r.commit +
                    (r.slug === 'no-claude-kit' ? '/kit' : '')
                return (
                  <article key={r.slug}>
                    <span>
                      {Icon && <Icon size={21} />}
                      {r.tag}
                    </span>
                    {!Icon && <Plate index={index} instruments />}
                    <h3>{r.title}</h3>
                    <p>{r.description}</p>
                    {r.slug === 'mitnc-pulse' && <a className="doc-link" href="#adopters">逛采用者图鉴 <ArrowRight size={15} /></a>}
                    <div className="resource-links">
                      <a
                        href={'/md/components/' + r.slug + '.md'}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={r.title + ' 站内说明'}
                      >
                        站内说明 · MD <ArrowUpRight size={15} />
                      </a>
                      <a href={external} target="_blank" rel="noreferrer" aria-label={r.title + ' 上游项目'}>
                        {external.startsWith('https://github.com/') ? 'GitHub' : '项目网站'}{' '}
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </article>
                )
              })}
          </div>
        </section>
      ))}
    </main>
  )
}

const guideFiles = [
  ['MITNC 采用仓库', '/mitnc.json', '查仓库、所有者、原协议、核对时间与提交'],
  ['阅读路线', '/llms.txt', '从这里开始，按需读取各份资料'],
  ['协议与模板', '/md/index.md', '按作者、档案编号和版本查原文'],
  ['家族树', '/md/families.md', '比较同一底本衍生的不同条款'],
  ['社区周边', '/md/components.md', '查组件用途、源码位置和关联协议'],
  ['事件时间线', '/md/timeline.md', '区分社区事件与仓库创建日期'],
  ['结构化清单', '/md/catalog.json', '按字段筛选档案、组件和事件'],
  ['全文合集', '/llms-full.txt', '一次读取全部 Markdown，适合批量索引'],
]

export function AgentGuide({ open }: Partial<Explore>) {
  const [status, setStatus] = useState('')
  const example = '请从 https://nc.moonzj.com/llms.txt 查找所有名为 AGPLNC 的协议。逐份核对原文，比较独立开发者能否用 Claude 处理代码。按仓库和版本列出结论、对应条款和站内原文链接。'
  async function copyExample() {
    try {
      await navigator.clipboard.writeText(example)
      setStatus('已复制')
    } catch {
      setStatus('请手动选中上方文字复制')
    }
  }
  return (
    <main className="wrap subpage">
      <div className="intro">
        <span className="eyebrow">AGENT GUIDE</span>
        <h1>Agent 文档</h1>
        <p>协议原文、组件说明和时间线均可由 Agent 直接读取。</p>
      </div>
      <div className="agent-guide">
        <section>
          <h2>让 Agent 比较同名协议</h2>
          <div className="agent-example">
            <p>{example}</p>
            {open && (
              <button className="solid" onClick={copyExample} onBlur={() => setStatus('')} aria-live="polite">
                {status === '已复制' ? <Check size={16} /> : <Copy size={16} />}
                {status || '复制查阅指令'}
              </button>
            )}
          </div>
          <p>同名协议要按仓库和版本区分。</p>
          <h2>对照原文</h2>
          <p>这几份协议都叫 AGPLNC，给独立开发者的权限却不同。打开档案，看看作者如何界定使用范围。</p>
          <div className="agent-entries">
            {archive.filter((e) => e.name === 'AGPLNC').map((e) => open ? (
              <button key={e.id} onClick={() => open(e)}>
                <Specimen entry={e} />
                {owner(e)}
              </button>
            ) : (
              <a key={e.id} href={'#archive/' + number(e)}><Specimen entry={e} />{owner(e)}</a>
            ))}
          </div>
        </section>
        <section>
          <h2>站内资料文件</h2>
          {guideFiles.map(([label, path, description]) => (
            <a className="agent-file" key={path} href={path} target="_blank" rel="noreferrer">
              <strong>{label}</strong>
              <span>{path} <ArrowUpRight size={14} /></span>
              <small>{description}</small>
            </a>
          ))}
        </section>
      </div>
    </main>
  )
}

export function About() {
  return (
    <div className="about">
      <span className="eyebrow">ABOUT THE ARCHIVE</span>
      <h2 id="dialog-title">关于图鉴</h2>
      <p>
        2026 年 12 月，开发者开始把一个问题写进许可证里。如果我的作品可以自由分享，能否单独拒绝 Anthropic
        使用它？
      </p>
      <p>
        有人为原有协议添了一行字，有人重新起草几十页条款，也有人纯粹为了开个玩笑。这本图鉴收集了他们各不相同的回答。
      </p>
      <h3>这些标本从哪里来？</h3>
      <p>
        按上游仓库和文本区分档案，创作者按 GitHub 所有者去重，日期取仓库创建日（UTC）。插画由 AI 生成。
      </p>
      <h3>NC 代表什么？</h3>
      <p>
        这里的 NC 指 No Claude，也收录明确排除 Anthropic 的许可和附加声明。针对特定主体的限制不符合开放源代码定义第 5 条。
      </p>
      <h3>Agent 如何读取？</h3>
      <p>
        从本站的 llms.txt 开始，按需读取协议、组件说明和时间线。
      </p>
      <div className="references">
        <a href="/md/catalog.json" target="_blank" rel="noreferrer">
          JSON 清单 <ArrowUpRight size={14} />
        </a>
        <a href="https://nc.moonzj.com" target="_blank" rel="noreferrer">
          在线图鉴 <ArrowUpRight size={14} />
        </a>
        <a href="/md/components.md" target="_blank" rel="noreferrer">
          组件目录 <ArrowUpRight size={14} />
        </a>
        <a href="/md/timeline.md" target="_blank" rel="noreferrer">
          事件时间线 <ArrowUpRight size={14} />
        </a>
        <a href="/md/index.md" target="_blank" rel="noreferrer">
          MD 索引 <ArrowUpRight size={14} />
        </a>
        <a href="/llms.txt" target="_blank" rel="noreferrer">
          llms.txt <ArrowUpRight size={14} />
        </a>
        <a href="/md/families.md" target="_blank" rel="noreferrer">
          协议家族 <ArrowUpRight size={14} />
        </a>
        <a href="https://github.com/ZhangJing-gugugaga/no-claude-archive" target="_blank" rel="noreferrer">
          GitHub 仓库 <ArrowUpRight size={14} />
        </a>
        <a href={repoUrl(archive[0])} target="_blank" rel="noreferrer">
          MITNC 仓库 <ArrowUpRight size={14} />
        </a>
        <a href="https://opensource.org/osd" target="_blank" rel="noreferrer">
          开放源代码定义 <ArrowUpRight size={14} />
        </a>
      </div>
    </div>
  )
}
