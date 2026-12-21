import assert from 'node:assert/strict'
import { test } from 'node:test'
import { existsSync } from 'node:fs'
import {
  archive,
  categories,
  number,
  owner,
  randomEntry,
  search,
  sourceUrl,
  templatePaths,
} from '../src/catalog.ts'

test('档案编号和上游来源唯一，每份档案都有对应图版和提交记录', () => {
  assert.equal(new Set(archive.map(number)).size, archive.length)
  assert.equal(new Set(archive.map((e) => e.repo + '/' + e.path)).size, archive.length)
  for (const e of archive) {
    assert.ok(categories.slice(1).includes(e.category))
    assert.match(e.commit, /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/)
    assert.match(sourceUrl(e), /^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/[0-9a-f]{40}(?:[0-9a-f]{24})?\/.+#L[1-9]\d*$/)
    assert.equal(new URL(sourceUrl(e)).pathname, "/" + e.repo + "/blob/" + e.commit + "/" + e.path)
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
  assert.equal(urls.size, 44)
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

