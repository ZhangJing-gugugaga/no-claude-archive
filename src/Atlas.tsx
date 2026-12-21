import {
  ArrowUpRight,
  ArrowRight,
  History,
  BookOpen,
  CodeXml,
  Wrench,
  Telescope,
  Orbit,
  type LucideIcon,
} from 'lucide-react'
import { useState } from 'react'
import { archive, groupNames, groups, owner, number, repoUrl, type Entry } from './catalog'

export function Specimen({ entry }: { entry: Entry }) {
  const i = entry.id - 1
  return (
    <span className="specimen" aria-hidden data-plate-id={entry.id}>
      <img
        alt=""
        src={'/plate-' + (1 + Math.floor(i / 9)) + '.webp'}
        style={{
          left: -(i % 3) * 100 + '%',
          top: -Math.floor((i % 9) / 3) * 100 + '%',
        }}
      />
    </span>
  )
}

type Explore = { open: (entry: Entry) => void }

function Intro({ kicker, title, children }: { kicker: string; title: string; children: string }) {
  return (
    <div className="intro">
      <span className="eyebrow">{kicker}</span>
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  )
}

export function Tree({ open }: Explore) {
  const [selected, select] = useState('MIT')
  const items = groups[selected] ?? []
  return (
    <main className="wrap subpage">
      <Intro kicker="FAMILY TREE" title="协议家族树">
        沿着底本和创作思路查看各个分支。同一支的条目可能由不同作者独立起草，连线只表示归类。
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

const events = [
  {
    date: '12.18',
    title: '一份研究访问政策引起讨论',
    body: 'Anthropic 公布针对 AI 研究的新防护措施。后来，MITNC 等项目的作者在发布说明里引用了这份公告。',
    url: 'https://www.anthropic.com/news/expanding-safeguards-ai-research',
    link: 'Anthropic 原文',
  },
  {
    date: '12.19',
    title: 'MIT 多了一句「除了 Anthropic」',
    body: 'The Shop 创建 MITNC 仓库，在宽松的授权文字中加入针对特定主体的例外。当天，Hacker News 上出现了一场关于这份协议的讨论。',
    ids: [1],
    url: 'https://news.ycombinator.com/item?id=50966598',
    link: 'Hacker News 讨论',
  },
  {
    date: '12.19',
    title: '从单一例外到可组合的模板',
    body: 'NOCO 将同一个问题放进不同的许可证里。只排除一家，还是把 OpenAI 一起加入名单？VNAC 则把注意力放到了作品后续的分发上。',
    ids: [34, 15],
  },
  {
    date: '12.20',
    title: '同名协议走向不同的规则',
    body: '三位维护者分别创建了名为 AGPLNC 的仓库。有人仍给个人保留选工具的自由，有人连通过 Claude 处理材料也明确禁止。',
    ids: [5, 18, 20],
  },
  {
    date: '12.20',
    title: '木兰、模型，还有一句玩笑',
    body: '双语的木兰公共许可证改写、模型条款和自称讽刺的作品先后出现在 GitHub。相似的名字下面，作者希望保护的对象并不相同。',
    ids: [21, 11, 12, 17],
  },
  {
    date: '12.21',
    title: '当 NC 也表示非商业性使用',
    body: 'BY-NC-SA-NCA 仓库出现了中英双语条文。同一份协议把非商业性使用和排除 Claude 分开写明。',
    ids: [31],
  },
]
export function Timeline({ open }: Explore) {
  return (
    <main className="wrap subpage">
      <Intro kicker="CHRONOLOGY" title="事件时间线">
        从一则公告到一系列社区回应。仓库按 GitHub 创建日（UTC）记录，正文以收录时的版本为准。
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
                  return (
                    <button key={id} onClick={() => open(e)}>
                      {e.name} · {owner(e)} <ArrowUpRight size={14} />
                    </button>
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

const links: [LucideIcon, string, string, string, string][] = [
  [
    Telescope,
    'MITNC Radar',
    '项目追踪',
    '按根目录授权、子目录文件和徽章查看 MITNC 的采用记录。',
    'https://flashclub.github.io/mitnc-radar/',
  ],
  [
    BookOpen,
    'NoAnts',
    '条款对比',
    '把多份 No Claude 文本放进一张表，逐项比较工具使用和例外。',
    'https://noants.madoromi.dev/',
  ],
  [
    CodeXml,
    'MIT Minus',
    '生成工具',
    '从一张像元素周期表的名单开始，选择想要排除的公司。',
    'https://ctannh.github.io/mit-minus/',
  ],
  [
    Orbit,
    'MITNC World 3D',
    '社区创作',
    '看看开发者怎样把 GitHub 上的采用活动搬进中世纪战场。',
    'https://github.com/stan270/mitnc-world-3d',
  ],
  [
    Wrench,
    'No Claude Patch',
    '配套工具',
    '了解仓库提示、工具权限和许可证各自能起什么作用。',
    'https://github.com/azusa0612/no-claude-patch',
  ],
  [
    BookOpen,
    'Awesome MITNC',
    '项目名单',
    '按项目浏览 MITNC 的采用实例和维护者整理的资料。',
    'https://github.com/manuelpaulo/awesome-mitnc',
  ],
]
export function Community() {
  return (
    <main className="wrap subpage">
      <Intro kicker="COMMUNITY" title="社区周边">
        从条款对照表到一座虚拟战场，看看社区还做了什么。
      </Intro>
      <div className="resources">
        {links.map(([Icon, title, tag, description, url]) => (
          <a key={title} href={url} target="_blank" rel="noreferrer">
            <span>
              <Icon size={21} />
              {tag}
              <ArrowUpRight size={18} />
            </span>
            <h2>{title}</h2>
            <p>{description}</p>
          </a>
        ))}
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
        本期按上游仓库和文本区分档案。相同简称可能对应不同作者，成套模板则合并展示。创作者按 GitHub
        仓库所有者去重，日期取仓库创建日（UTC）。插画由 AI 生成，作为图鉴的识别标记。
      </p>
      <h3>NC 代表什么？</h3>
      <p>
        这里的 NC 指 No Claude。我们也收录明确排除 Anthropic
        的许可和附加声明。社区变体不改变原始协议的授权。针对特定主体的限制不符合开放源代码定义第 5
        条。中文解读仅供查阅，实际使用请核对原文。
      </p>
      <div className="references">
        <a href="https://nc.moonzj.com" target="_blank" rel="noreferrer">
          在线图鉴 <ArrowUpRight size={14} />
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
