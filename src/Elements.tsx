import { lazy, Suspense, useMemo, useState } from 'react'
import { Check, ChevronDown, Copy, Dice5, Link2, Minus } from 'lucide-react'
import { BASE_LICENSES, COLUMN_GROUPS, COMPANIES, PRESETS } from '../vendor/mit-minus/companies.js'
import { buildEquation, normalizeConfig } from '../vendor/mit-minus/generator.js'
import { licensePreview } from './license-preview'
import { Note } from './Note'
import { PERIODIC_TABLE_HASH } from './routes'

const companies = [...COMPANIES].sort((a, b) => a.atomic - b.atomic)
const presetNames: Record<string, string> = {
  'china-ai': '中国 AI', 'ai-coders': '编程助手', none: '清空',
}

function startingPoint() {
  const params = new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search)
  const list = params.get('ban')?.split(',') || []
  return {
    base: BASE_LICENSES.find(b => b.id === params.get('base'))?.id || 'mit',
    selectedIds: [...new Set(list)].filter(id => companies.some(c => c.id === id)),
    noAiGlobal: params.get('noai') === '1',
  }
}

const BasePicker = lazy(() => import('./BasePicker'))

function LicensePreview({ choices }: { choices: ReturnType<typeof startingPoint> }) {
  const { text, fragments } = useMemo(() => licensePreview(choices), [choices])
  const [plain, setPlain] = useState(false)
  const [message, setMessage] = useState('')
  const modified = choices.noAiGlobal || choices.selectedIds.length > 0
  async function copyText() {
    try {
      await navigator.clipboard.writeText(text)
      setMessage('已复制')
    } catch {
      setMessage('请选中下方原文复制')
    }
  }
  return (
    <section className="lab-preview" aria-label="生成的许可文本">
      <h2>生成的许可文本</h2>
      <div className="preview-tools">
        {modified ? (
          <>
            <span className="base-key">底本</span>
            <span className="change-key">新增或改写</span>
            {choices.noAiGlobal && <span className="blanket-key">全面 AI 限制</span>}
            {choices.selectedIds.length > 0 && <span className="entity-key">所选企业</span>}
            <button onClick={() => setPlain(!plain)}>{plain ? '显示分级' : '纯文本'}</button>
          </>
        ) : <span className="base-key">底本</span>}
        <button onClick={copyText} onBlur={() => setMessage('')} aria-live="polite">
          <Copy size={15} />{message || '复制全文'}
        </button>
      </div>
      <pre tabIndex={0} aria-label="生成的许可文本">{plain ? text : fragments.map(({ kind, text }, i) => (
        <span key={i} className={'license-' + kind}>{text}</span>
      ))}</pre>
    </section>
  )
}

export function Elements() {
  const [choices, set] = useState(startingPoint)
  const [copy, setCopy] = useState('')
  const { base, selectedIds, noAiGlobal } = choices
  const config = normalizeConfig(choices)
  const equation = buildEquation(config)
  const formula = equation.replace(' (Pure)', '').replace(' minus ', ' − ')
  const params = new URLSearchParams()
  if (base !== 'mit') params.set('base', base)
  if (noAiGlobal) params.set('noai', '1')
  if (selectedIds.length) params.set('ban', selectedIds.join(','))
  const search = params.toString()
  const link = 'https://nc.moonzj.com/' + (search ? '?' + search : '') + PERIODIC_TABLE_HASH
  const selected = companies.filter(c => selectedIds.includes(c.id))
  function change(part: Partial<typeof choices>) {
    setCopy('')
    set({ ...choices, ...part })
  }
  function toggle(id: string) {
    change({ selectedIds: selectedIds.includes(id) ? selectedIds.filter(v => v !== id) : [...selectedIds, id] })
  }
  function shuffle() {
    const pool = companies.slice()
    const next = Array.from({ length: 2 + Math.floor(Math.random() * 4) }, () =>
      pool.splice(Math.floor(Math.random() * pool.length), 1)[0].id)
    change({ selectedIds: next })
  }
  async function share() {
    try {
      await navigator.clipboard.writeText(link)
      setCopy('已复制')
    } catch {
      setCopy(link)
    }
  }

  return (
    <main className="wrap subpage lab">
      <div className="intro">
        <span className="eyebrow">NC ARCHIVE · 配方实验</span>
        <h1>元素周期表</h1>
        <p>如果协议也有化学式，你想减去谁？</p>
      </div>
      {!import.meta.env.SSR && (
        <div className="lab-options">
          <Suspense fallback={
            <div className="base-picker">
              底本 <button disabled>{BASE_LICENSES.find(b => b.id === base)?.label} <ChevronDown size={16} /></button>
            </div>
          }>
            <BasePicker base={base} onChange={base => change({ base })} />
          </Suspense>
          <div className="presets">
            {PRESETS.map(p => (
              <button key={p.id} onClick={() => change({ selectedIds: p.ids, noAiGlobal: false })}>
                {presetNames[p.id] || p.label}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="elements" role="group" aria-label="40 个可选企业与组织">
        {COLUMN_GROUPS.map(g => (
          <span key={g.col} className="column-group" style={{ gridColumn: g.col }}>
            <b>{g.roman}</b> {g.label}
          </span>
        ))}
        <div className="formula">
          {import.meta.env.SSR ? (
            <><strong>MIT</strong><span>开启 JavaScript 即可组合元素</span></>
          ) : (
            <>
              <strong key={formula} className={formula.length > 18 ? 'long' : ''} aria-live="polite">
                {formula}
              </strong>
              <span>{selected.length ? '已减去 ' + selected.length + ' 家' : noAiGlobal ? '限制所有主体的 AI 训练' : '尚未减去任何企业'}</span>
              <div>
                <button className="solid" onClick={shuffle}><Dice5 size={16} />随机组合</button>
                <button onClick={share} onBlur={() => { if (copy === '已复制') setCopy('') }}>
                  <Link2 size={15} />{copy === '已复制' ? copy : '分享配方'}
                </button>
              </div>
              {copy.startsWith('https:') && <input readOnly aria-label="配方链接" onFocus={e => e.target.select()} value={copy} />}
            </>
          )}
        </div>
        {companies.map(c => {
          const pressed = selectedIds.includes(c.id)
          return (
            <button key={c.id} className={'element family-' + c.family + (c.gridRow === 5 ? ' series' : '')} title={c.subtitle}
              disabled={import.meta.env.SSR} aria-label={c.shortName + ' · ' + c.code}
              aria-pressed={pressed} onClick={() => toggle(c.id)}
              style={{ gridColumn: c.gridCol, gridRow: c.gridRow + 1 }}>
              <span><span>{String(c.atomic).padStart(2, '0')}</span>{pressed ? <Check size={14} /> : c.mass}</span>
              <strong>{c.code}</strong>
              <small>{c.shortName}</small>
            </button>
          )
        })}
      </div>
      {!import.meta.env.SSR && (
        <div className="formula-result">
          <label><input type="checkbox" checked={noAiGlobal} onChange={e => change({ noAiGlobal: e.target.checked })} />禁止所有主体用于 AI 训练</label>
          {selected.map(c => <button key={c.id} onClick={() => toggle(c.id)} aria-label={'移除 ' + c.shortName}>
            <Minus size={13} />{c.shortName}
          </button>)}
        </div>
      )}
      <LicensePreview choices={choices} />
      <div className="adopt-source">
        <span>娱乐试算</span>
        <Note text="组合与估值仅作演示" />
      </div>
    </main>
  )
}
