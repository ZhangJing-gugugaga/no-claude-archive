import assert from 'node:assert/strict'
import { test } from 'node:test'
import { existsSync, readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { build } from 'vite'
import { initialFilters, selectRepos, summarize, trendLabelIndices } from '../src/adopters.ts'
import { BASE_LICENSES, COMPANIES } from '../vendor/mit-minus/companies.js'
import { buildEquation, generateLicense, normalizeConfig } from '../vendor/mit-minus/generator.js'
import { licensePreview, localizeLicense } from '../src/license-preview.ts'
import { parseRoute, PERIODIC_TABLE_HASH } from '../src/routes.ts'
import { rawSourceUrl, sourceHost, sourceHistoryUrl } from '../src/sources.ts'
import {
  archive,
  categories,
  editions,
  mdUrl,
  number,
  owner,
  randomEntry,
  search,
  sourceUrl,
  templatePaths,
} from '../src/catalog.ts'

test('生产 HTML 直接呈现图鉴并保留正式站点的 Agent 入口', async () => {
  const { output } = await build({ logLevel: 'error', build: { write: false } })
  const html = output.find((file) => file.fileName === 'index.html').source.toString()
  assert.ok(html.includes('<style>') && html.includes('.hero{'))
  assert.ok(html.includes('class="crab" src="/archivist.webp"'))
  assert.equal(html.match(/<article class="card"/g)?.length, archive.length)
  assert.ok(html.includes('href="#agent"') && html.includes('id="agent"'))
  assert.ok(html.includes('id="adopters"') && html.includes('id="periodic-table"'))
  assert.ok(!html.includes('id="zjt"') && !html.includes('id="elements"'))
  assert.ok(html.includes('id="403"') && html.includes('档案入口已封存'))
  assert.ok(html.includes('href="#periodic-table"') && !html.includes('href="#zjt"') && !html.includes('href="#elements"'))
  assert.ok(!html.includes('MIT Minus') && !html.includes('mit-minus'))
  assert.ok(html.includes('生成的许可文本'))
  assert.equal(html.match(/class="element family-/g)?.length, COMPANIES.length)
  assert.equal(html.match(/<details name="navigation"/g)?.length, 2)
  assert.ok(html.includes('href="/llms.txt"') && html.includes('https://nc.moonzj.com/llms.txt'))
  assert.ok(!/localhost|127\.0\.0\.1|以下站内资料可直接读取/.test(html))
  for (const e of archive) {
    assert.ok(html.includes('id="archive/' + number(e) + '"'))
    assert.ok(html.includes('href="' + mdUrl(e) + '"'))
  }
})

test('元素周期表仅保留标准英文路由，失效入口进入 403', () => {
  for (const old of ['#elements', '#zjt', '#unknown']) {
    assert.deepEqual(parseRoute(old), { page: '403', id: undefined })
  }
  assert.deepEqual(parseRoute(PERIODIC_TABLE_HASH), { page: 'periodic-table', id: undefined })
  assert.deepEqual(parseRoute('#403'), { page: '403', id: undefined })
  assert.deepEqual(parseRoute('#archive/001'), { page: 'archive', id: '001' })
  assert.deepEqual(parseRoute('#browse'), { page: 'archive', id: undefined })
  assert.deepEqual(parseRoute(''), { page: 'archive', id: undefined })
})

test('采用者快照可重算，仓库、账号、迁移、复查口径一致', () => {
  const { updated, repositories, notice } = JSON.parse(readFileSync('public/mitnc.json', 'utf8'))
  const summary = JSON.parse(readFileSync('src/adoption-summary.json', 'utf8'))
  assert.equal(notice, readFileSync('public/notices/mitnc-pulse.txt', 'utf8'))
  assert.equal(new Set(repositories.map(r => r.id)).size, repositories.length)
  assert.deepEqual(summarize(repositories, updated), summary)
  assert.equal(summary.discoveries.reduce((n, d) => n + d.count, 0), summary.total)
  assert.equal(summary.licenses.reduce((n, l) => n + l.count, 0), summary.migrated)
  for (const r of repositories) {
    for (const sha of [r.head, r.sha]) assert.match(sha, /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/)
  }
  const first = repositories.find(r => r.type === 'Migrated' && r.stars)
  const filters = { ...initialFilters, minimum: first.stars, language: first.language,
    day: first.adopted.slice(0, 10), query: first.name.toUpperCase(), previous: first.previous, owner: first.owner }
  assert.ok(selectRepos(repositories, filters).includes(first))
  assert.ok(!selectRepos(repositories, { ...filters, minimum: first.stars + 1 }).includes(first))
  const sorted = selectRepos(repositories, { ...initialFilters, sort: 'latest' })
  assert.ok(sorted.every((r, i) => !i || r.adopted <= sorted[i - 1].adopted))
})

test('累计发现趋势标签始终保留首末日期并避免尾端重叠', () => {
  assert.deepEqual(trendLabelIndices(0), [])
  assert.deepEqual(trendLabelIndices(1), [0])
  assert.deepEqual(trendLabelIndices(11), [0, 3, 5, 8, 10])
  for (let n = 2; n <= 366; n++) {
    for (const minGap of [64, 86]) {
      const labels = trendLabelIndices(n, minGap)
      assert.equal(labels[0], 0)
      assert.equal(labels.at(-1), n - 1)
      assert.ok(labels.length <= 5)
      for (let i = 1; i < labels.length; i++)
        assert.ok((labels[i] - labels[i - 1]) * 336 / (n - 1) >= minGap,
          `${n} points: ${labels.join(',')}`)
    }
  }
})

test('周期表的 40 个位置和 9 种底本可用，同首字母正确合并', () => {
  assert.equal(new Set(COMPANIES.map(c => c.gridCol + ',' + c.gridRow)).size, 40)
  assert.equal(BASE_LICENSES.length, 9)
  const selectedIds = ['anthropic', 'apple', 'alibaba', 'openai']
  assert.equal(buildEquation(normalizeConfig({ selectedIds })), 'MIT minus 3AO')
  for (const { id } of BASE_LICENSES) {
    const text = generateLicense(normalizeConfig({ base: id, selectedIds }))
    assert.ok(text.includes('Anthropic') && text.includes('OpenAI'), id)
  }
})

test('许可预览只改变颜色，不使用参考实现品牌，保留九种底本的每个字符和换行', () => {
  for (const { id: base } of BASE_LICENSES) {
    for (const selectedIds of [[], ['anthropic', 'openai'], COMPANIES.map(c => c.id)]) {
      for (const noAiGlobal of [false, true]) {
        const choices = { base, selectedIds, noAiGlobal }
        const { fragments, text } = licensePreview(choices)
        assert.equal(text, localizeLicense(generateLicense(normalizeConfig(choices))))
        assert.ok(!/MIT minus|-minus-/.test(text))
        assert.equal(fragments.map(f => f.text).join(''), text)
        assert.equal(fragments.some(f => f.kind === 'addition'), !!selectedIds.length || noAiGlobal)
        assert.equal(fragments.some(f => f.kind === 'blanket'), noAiGlobal)
        const entities = fragments.filter(f => f.kind === 'entity').map(f => f.text).join(' ')
        if (selectedIds.length) assert.ok(entities.includes('OpenAI') && entities.includes('Anthropic'))
        else assert.equal(entities, '')
      }
    }
  }
})

test('档案编号和上游来源唯一，每份档案都有对应图版和提交记录', () => {
  assert.equal(new Set(archive.map(number)).size, archive.length)
  const names = [...new Set(archive.map(e => e.base))]
  assert.equal(new Set(names.map(name => name.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g, ''))).size, names.length)
  assert.equal(new Set(archive.map((e) => sourceHost(e) + ':' + e.repo + '/' + e.path)).size, archive.length)
  for (const e of archive) {
    assert.ok(categories.slice(1).includes(e.category))
    assert.match(e.commit, /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/)
    if (sourceHost(e) === 'github') assert.match(sourceUrl(e), /^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/[0-9a-f]{40}(?:[0-9a-f]{24})?\/.+#L[1-9]\d*$/)
    else assert.match(sourceUrl(e), /^https:\/\/huggingface\.co\/[^/]+\/[^/]+\/blob\/[0-9a-f]{40}\/.+$/)
    assert.equal(new URL(sourceUrl(e)).pathname, '/' + e.repo + '/blob/' + e.commit + '/' + e.path)
    assert.ok(existsSync('public/plate-' + Math.ceil(e.id / 9) + '.webp'))
    assert.ok(e.name && e.story && e.policy && e.tagline)
  }
})
test('同名协议保留作者差异，支持作者、版本和多个关键词组合', () => {
  const matches = search(archive, '全部', 'agplnc-1.0').filter((e) => e.name === 'AGPLNC')
  const tools = new Map(matches.map((e) => [owner(e), e.policy]))
  assert.equal(tools.get('PerryLink'), '限制工具')
  assert.equal(tools.get('l1n80x'), '自主选用')
  assert.equal(search(archive, '全部', 'agplnc PerryLink').length, 1)
  assert.deepEqual(search(archive, '趣味整活', 'DeepSeek'), [])
})
test('专门的许可附录与声明均指向实际文件', () => {
  assert.equal(archive.find((e) => e.name === 'NAA').path, 'ADDENDUM')
  assert.equal(archive.find((e) => e.name === 'PNAL').path, 'LICENSES/LicenseRef-PNAL-1.0.txt')
  assert.equal(archive.find((e) => e.name === 'MulanPubL-NC').path, 'MulanPubL-2.0-NC.txt')
})
test('模板按上游目录去重，检索可找到只存在于套装中的底本', () => {
  const urls = new Set(
    archive.flatMap((e) =>
      [...templatePaths(e), ...templatePaths(e, true)].map(([, path]) => sourceUrl(e, path)),
    ),
  )
  assert.equal(urls.size, 302)
  for (const [name, count] of [
    ['NOCO', 22],
    ['No-Anthropic Viral', 22],
    ['All License NA', 27],
    ['Strict NC', 13],
    ['CIC-NA', 11],
    ['NC-X', 46],
    ['NOCLAUDE License Collection', 140],
  ]) {
    const entry = archive.find((e) => e.name === name)
    const paths = [false, true].flatMap((alt) => templatePaths(entry, alt).map(([, path]) => path))
    assert.equal(new Set(paths).size, count)
  }
  const nca = archive.find(e => e.id === 73)
  assert.equal(templatePaths(nca).length, 21)
  assert.equal(new Set(templatePaths(nca).map(([, path]) => sourceUrl(nca, path))).size, 21)
  assert.ok(sourceUrl(nca).includes(nca.commit))
  assert.ok(templatePaths(nca).every(([, path]) => sourceUrl(nca, path).includes(nca.template_commit)))
  assert.ok([...urls].every((url) => !url.includes('/NoOpenAI/')))
  for (const term of ['CC0', 'Unlicense', 'EPL-2.0', 'BSL-1.0', 'Zlib'])
    assert.ok(search(archive, '全部', term).some((e) => e.name === 'No-Anthropic Viral'))
})
test('随机浏览尊重筛选，不连续重复，有且仅有一条时仍可浏览', () => {
  const pool = search(archive, '趣味整活', '')
  assert.ok(pool.length > 1)
  for (let i = 0; i < 20; i++) {
    const pick = randomEntry(pool, pool[0])
    assert.ok(pool.includes(pick))
    assert.notEqual(pick, pool[0])
  }
  assert.equal(randomEntry(pool.slice(0, 1), pool[0]), pool[0])
})

test('各版本模板与独立档案的 MD 路径唯一，内容对应指定提交、文件和证据行', () => {
  const documents = new Set()
  function verify(entry, url, file) {
    assert.ok(!documents.has(url), url)
    documents.add(url)
    const text = readFileSync('public' + url, 'utf8').replaceAll('\r\n', '\n')
    assert.ok(text.includes('source: "' + sourceUrl(entry, file) + '"'), url)
    const body = text.split(/\n`{4,5}text\n/)[1]
    assert.match(body, /anthropic|claude/i, url)
    if (!file) assert.ok(body.split('\n')[entry.line - 1]?.trim(), url)
  }
  for (const entry of archive) {
    verify(entry, mdUrl(entry))
    for (const alt of editions(entry).length ? [false, true] : [false]) {
      for (const [base, file] of templatePaths(entry, alt)) verify(entry, mdUrl(entry, base, alt), file)
    }
  }
  assert.equal(documents.size, archive.length + 302)
})

test('Agent 从 llms.txt 仅沿站内路径能到达全部文档和组件', () => {
  const read = (url) => new TextDecoder('utf-8', { fatal: true }).decode(readFileSync('public' + url))
  const catalog = JSON.parse(read('/md/catalog.json'))
  const { documents, components, guides } = catalog
  assert.equal(documents.length, 492)
  assert.equal(components.length, 19)
  const paths = [...guides, ...documents.map((d) => d.url), ...components.map((r) => r.url)]
  assert.equal(new Set(paths).size, paths.length)
  const seen = new Set(['/llms.txt'])
  for (const url of seen) {
    const body = read(url)
    if (!url.endsWith('.md') && url !== '/llms.txt') continue
    const guide = body.replace(/^(\x60{4,})text\r?\n[\s\S]*?^\1\r?$/gm, '')
    for (const [, href] of guide.matchAll(/\]\((\/[^)]+)\)/g)) {
      if (!href.startsWith('/#')) seen.add(href)
    }
  }
  const all = read('/llms-full.txt')
  for (const path of paths) {
    assert.ok(seen.has(path), path)
    assert.ok(all.includes('## ' + path + '\n\n' + read(path).trimEnd()), path)
  }
  for (const url of ['/md/catalog.json', '/llms-full.txt', catalog.adopters]) assert.ok(seen.has(url))
  for (const d of documents) {
    const md = read(d.url)
    assert.ok(md.includes('source: ' + JSON.stringify(d.source)), d.url)
    assert.ok(d.source.includes('/' + d.repo + '/blob/' + d.commit + '/' + d.path), d.url)
    if (d.source_sha256) assert.ok(md.includes('source_sha256: ' + JSON.stringify(d.source_sha256)), d.url)
    assert.match(md, /^## 原文\r?\n\r?\n\x60{4,}text\r?\n[\s\S]+/m)
  }
})

test('网页与文档使用相同的组件、家族和时间线数据', async () => {
  const { events } = await import('../src/events.ts')
  const read = (url) => readFileSync('public' + url, 'utf8')
  const catalog = JSON.parse(read('/md/catalog.json'))
  const resources = JSON.parse(readFileSync('src/resources.json', 'utf8'))
  assert.equal(catalog.events.length, events.length)
  assert.deepEqual(
    catalog.components.map((c) => c.slug),
    resources.map((c) => c.slug),
  )
  for (const event of events) assert.ok(read('/md/timeline.md').includes(event.body))
  for (const e of archive)
    for (const file of ['index', 'families', 'timeline']) {
      assert.ok(read('/md/' + file + '.md').includes('(' + mdUrl(e) + ')'), e.name)
    }
  for (const r of resources) {
    const doc = read('/md/components/' + r.slug + '.md')
    assert.ok(doc.includes(r.usage) && doc.includes(r.commit), r.slug)
    for (const loc of r.locations) assert.ok(doc.includes(r.repo + '/blob/' + r.commit + '/' + loc))
    for (const id of r.related) assert.ok(doc.includes('(' + mdUrl(archive.find((e) => e.id === id)) + ')'))
  }
})

test('静态服务器缺少 charset 时仍可识别中文，JSON 保持标准 UTF-8', () => {
  const raw = readFileSync('public/md/catalog.json', 'utf8')
  const { guides, documents, components } = JSON.parse(raw)
  for (const url of [
    ...guides,
    '/llms.txt',
    '/llms-full.txt',
    ...[...documents, ...components].map((d) => d.url),
  ]) {
    const text = readFileSync('public' + url, 'utf8')
    assert.equal(text.charCodeAt(0), 0xfeff, url)
    assert.notEqual(text.charCodeAt(1), 0xfeff, url)
  }
})

test('原始来源下线时仅接受可追溯到同一固定提交和路径的已归档原文', async () => {
  const { parseArchivedSource, readArchivedSource } = await import('../scripts/archive-snapshot.mjs')
  const entry = archive.find((e) => e.id === 16)
  const identity = { repo: entry.repo, commit: entry.commit, path: entry.path }
  const md = readFileSync('public/md/016.md', 'utf8')
  const snapshot = parseArchivedSource(md, identity)
  assert.ok(snapshot.text.includes('MITNCOAI'))
  assert.match(snapshot.verified, /^\d{4}-\d{2}-\d{2}$/)
  assert.equal(parseArchivedSource(md, { ...identity, commit: '0'.repeat(40) }), null)
  assert.equal(parseArchivedSource(md, { ...identity, path: 'README.md' }), null)
  assert.equal(parseArchivedSource(md, { ...identity, repo: 'unrelated/repository' }), null)
  assert.equal(parseArchivedSource(md, { ...identity, source_host: 'huggingface' }), null)
  assert.equal(parseArchivedSource('# 缺少来源元数据', identity), null)
  const committed = readArchivedSource(process.cwd(), identity)
  if (existsSync('.git')) assert.ok(committed && committed.text === snapshot.text)
})


test('跨来源模型许可保持固定链接、校验指纹与主机隔离；合集 141 个文件按一套归档', async () => {
  const { parseArchivedSource } = await import('../scripts/archive-snapshot.mjs')
  const entry = archive.find(e => e.id === 105)
  assert.equal(sourceHost(entry), 'huggingface')
  assert.equal(rawSourceUrl(entry), 'https://huggingface.co/LoyalAI/Loyal-Puli-30B/resolve/75c00d400dfd904dec1863482e2ccaa988502300/LICENSE-NAL.txt')
  assert.equal(sourceHistoryUrl(entry), 'https://huggingface.co/LoyalAI/Loyal-Puli-30B/commit/75c00d400dfd904dec1863482e2ccaa988502300')
  assert.throws(() => rawSourceUrl({ ...entry, source_host: 'other' }), /Unsupported source host/)
  const md = readFileSync('public/md/105.md', 'utf8')
  assert.ok(parseArchivedSource(md, entry)?.text.includes('Model attribution'))
  assert.equal(parseArchivedSource(md, { ...entry, source_host: 'github' }), null)
  assert.equal(parseArchivedSource(md, { ...entry, source_sha256: '0'.repeat(64) }), null)
  assert.equal(parseArchivedSource(md.replace('Model attribution.', 'Modified attribution.'), entry), null)
  const base = readFileSync('public/md/001.md', 'utf8')
  const section = /^2\. NO CLAUDE[\s\S]*?(?=^3\. DISCLAIMER)/m.exec(base)?.[0]
  assert.ok(section)
  assert.equal(createHash('sha256').update(section.replace(/\s+/g, ' ').trim()).digest('hex'), '50f278c88ac08acfabff004c795c58701bb031246ab908c7f6a151572288d360')
  const docs = JSON.parse(readFileSync('public/md/catalog.json', 'utf8')).documents
  const manifest = JSON.parse(readFileSync('src/collection-manifest.json', 'utf8'))
  assert.equal(manifest.length, 141)
  assert.equal(new Set(manifest.map(e => e.sha256)).size, 141)
  const series = docs.filter(d => d.id === 106)
  assert.equal(series.length, 141)
  for (const item of manifest) {
    const doc = series.find(d => d.path === item.path)
    assert.equal(doc?.source_sha256, item.sha256)
    const raw = parseArchivedSource(readFileSync('public' + doc.url, 'utf8'), doc)
    assert.equal(createHash('sha256').update(raw?.text || '', 'utf8').digest('hex'), item.sha256)
  }
})

test('NCA 更名后旧主档和21份不同配置模板保留各自固定提交及原文指纹', async () => {
  const { parseArchivedSource } = await import('../scripts/archive-snapshot.mjs')
  const entry = archive.find(e => e.id === 73)
  assert.equal(entry.repo_id, 1506168698)
  assert.notEqual(entry.commit, entry.template_commit)
  const docs = JSON.parse(readFileSync('public/md/catalog.json', 'utf8')).documents
  const manifest = JSON.parse(readFileSync('src/nca-manifest.json', 'utf8'))
  assert.equal(manifest.length, 21)
  assert.equal(new Set(manifest.map(e => e.sha256)).size, 21)
  for (const item of manifest) {
    const doc = docs.find(d => d.id === 73 && d.path === item.path)
    assert.equal(doc?.commit, entry.template_commit)
    assert.equal(doc?.source_sha256, item.sha256)
    const raw = parseArchivedSource(readFileSync('public' + doc.url, 'utf8'), doc)
    assert.equal(createHash('sha256').update(raw?.text || '', 'utf8').digest('hex'), item.sha256)
  }
  assert.equal(docs.find(d => d.id === 73 && d.kind === '档案').commit, entry.commit)
})

test('同名更新沿用原编号，相关 No Capture 资源不计为独立主档', async () => {
  const { supplements } = await import('../src/supplements.ts')
  const resources = JSON.parse(readFileSync('src/resources.json', 'utf8'))
  assert.equal(archive.find(e => e.id === 114).path, 'LICENSE-OMNAL-1.0')
  assert.equal(archive.find(e => e.id === 115).repo, '45gfg9/mitnch')
  assert.equal(archive.find(e => e.id === 117).repo, 'hugging/agplnc')
  assert.ok(!archive.some(e => e.repo === 'ZTJun/NCRL'))
  assert.equal(resources.find(r => r.slug === 'ncrl').tag, '相关 No Capture')
  assert.equal(archive.find(e => e.id === 113).repo_id, 1513625578)
  assert.equal(supplements.find(s => s.url === '/md/113-declauded.md').id, 113)
  assert.equal(supplements.find(s => s.url === '/md/112-v1-2.md').id, 112)
})

test('JMHenri 两版本为一个主档，实验只关联 1.0；MCXNA 保留历史版本', async () => {
  const { supplements } = await import('../src/supplements.ts')
  const resources = JSON.parse(readFileSync('src/resources.json', 'utf8'))
  assert.equal(archive.filter(e => e.repo === 'JMHenri/no-anthropic-license').length, 1)
  assert.equal(archive.find(e => e.id === 120).version, '1.0')
  assert.equal(supplements.find(s => s.url === '/md/120-v1-1.md').id, 120)
  assert.equal(supplements.find(s => s.url === '/md/112-v1-3.md').id, 112)
  assert.equal(resources.find(r => r.slug === 'no-anthropic-license-bench').related[0], 120)
  assert.ok(!archive.some(e => e.repo === 'PerryLink/nc-licenses'))
})

test('Magnesium 四配置保留固定英文正文，MITNC 同名变体与专有附录不计普通采用', async () => {
  const { supplements } = await import('../src/supplements.ts')
  const variants = archive.filter(e => e.id >= 121 && e.id <= 124)
  assert.equal(variants.length, 4)
  assert.equal(new Set(variants.map(e => e.repo_id)).size, 4)
  assert.equal(new Set(variants.map(e => e.source_sha256)).size, 4)
  assert.ok(variants.every(e => e.path === '1.0/LICENSE-1.0.txt'))
  assert.equal(archive.find(e => e.id === 125).repo, 'GuthrieHaute/anti-thropic-system')
  assert.equal(archive.find(e => e.id === 126).repo, 'weiyangzen/mit-zen-no-claude')
  assert.equal(supplements.find(s => s.url === '/md/126-proprietary-addendum.md').id, 126)
  assert.equal(archive.filter(e => e.repo === 'weiyangzen/mit-zen-no-claude').length, 1)
})

test('待核验分卷不计主档，PerryLink 采用快照和 PR 复核工具只作资源', () => {
  const resources = JSON.parse(readFileSync('src/resources.json', 'utf8'))
  const perry = resources.find(r => r.slug === 'perrylink-nc-family')
  const detector = resources.find(r => r.slug === 'claude-pr-detector')
  const candidate = resources.find(r => r.slug === 'mncl-pending')
  assert.equal(perry.commit, 'f48e1e46f119f1e88fe3a2a65b5a397f75537fc0')
  assert.ok(perry.usage.includes('38 个不同项目'))
  assert.ok(perry.usage.includes('39 个固定许可路径'))
  assert.equal(detector.related[0], 1)
  assert.deepEqual(candidate.related, [])
  assert.ok(candidate.description.includes('非已核验全本'))
  assert.ok(!archive.some(e => [candidate.repo, detector.repo].includes(e.repo)))
})

test('点名排除衍生版与限制性模板保留不同原文，普通采用不新编号', async () => {
  const { parseArchivedSource } = await import('../scripts/archive-snapshot.mjs')
  const rows = archive.filter(e => e.id >= 127 && e.id <= 129)
  assert.deepEqual(rows.map(e => e.repo_id), [1520119020, 1517960320, 1520404949])
  assert.equal(new Set(rows.map(e => e.source_sha256)).size, 3)
  assert.deepEqual(rows.map(e => e.policy), ['自主选用', '自主选用', '限制工具'])
  const docs = JSON.parse(readFileSync('public/md/catalog.json', 'utf8')).documents
  for (const row of rows) {
    const doc = docs.find(d => d.id === row.id)
    assert.equal(doc?.source_sha256, row.source_sha256)
    const raw = parseArchivedSource(readFileSync('public' + doc.url, 'utf8'), doc)
    assert.equal(createHash('sha256').update(raw?.text || '', 'utf8').digest('hex'), row.source_sha256)
  }
  assert.ok(!archive.some(e => e.repo === 'ShabbirHasan1/ApacheNC-2.0' || e.repo === 'cjbdev/No-Capture-License'))
})

test('MITNA 2.0 双配置作为同一主档的后续文本保留固定正文', async () => {
  const { supplements } = await import('../src/supplements.ts')
  const { parseArchivedSource } = await import('../scripts/archive-snapshot.mjs')
  const rows = supplements.filter(s => s.id === 58)
  assert.equal(archive.filter(e => e.repo === 'hwkims/mitna').length, 1)
  assert.deepEqual(rows.map(s => s.path), ['LICENSE', 'LICENSE-STRICT'])
  assert.ok(rows.every(s => s.commit === 'aa563627d220a914aa387f11e411d9da0ad43dd4'))
  const hashes = ['c2988c67727cce029a0fe6680f9bfadf40fc76545bfd38da9ddc55edc4c4ae16', 'af573868cadc1a5e5361e010f31e6168e45fe0ffb18400c85d0d1efc5b4f4267']
  for (const [i, row] of rows.entries()) {
    const raw = parseArchivedSource(readFileSync('public' + row.url, 'utf8'), row)
    assert.ok(raw)
    assert.ok([raw.text, raw.text + '\n', raw.text.replace(/\n/g, '\r\n'), raw.text.replace(/\n/g, '\r\n') + '\r\n'].some(text => createHash('sha256').update(text, 'utf8').digest('hex') === hashes[i]))
  }
})
