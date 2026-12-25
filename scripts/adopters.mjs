import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { summarize } from '../src/adopters.ts'

const source = 'https://mitncpulse.dev/api/v1.json'
async function download() {
  const response = await fetch(source, { signal: AbortSignal.timeout(90000) })
  if (!response.ok) throw Error('MITNC Pulse HTTP ' + response.status)
  return response.json()
}
const raw = process.argv[2] ? JSON.parse(readFileSync(process.argv[2], 'utf8')) : await download()
const date = (s) => assert.ok(typeof s === 'string' && s.endsWith('Z') && Number.isFinite(Date.parse(s)))
const revision = /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/
date(raw.updated)
const repositories = raw.repositories
  .filter((r) => r.fork === false && r.license === 'MITNC' && r.version === '1.0')
  .map(({ id, name, owner, language, stars, events, checked, stale, head, path }) => {
    const { type, date: adopted, previous, seen, sha, target } = events.at(-1)
    assert.equal(target, 'MITNC')
    assert.match(name, /^[\w.-]+\/[\w.-]+$/)
    assert.match(path, /^[\w.-]+$/)
    assert.match(head, revision)
    assert.match(sha, revision)
    assert.ok([id, owner, stars].every(Number.isSafeInteger))
    assert.ok(['Migrated', 'Added', 'Born', 'Unknown', 'Downgraded'].includes(type))
    assert.ok(typeof language === 'string' && typeof previous === 'string')
    for (const t of [checked, seen, adopted]) date(t)
    return { id, name, owner, language, stars, type, previous, adopted, seen, checked,
      stale: !!stale, head, path, sha }
  })
  .sort((a, b) => b.stars - a.stars || a.id - b.id)
assert.ok(repositories.length)
assert.equal(new Set(repositories.map(r => r.id)).size, repositories.length)
const notice = readFileSync('public/notices/mitnc-pulse.txt', 'utf8')
const summary = summarize(repositories, raw.updated)
writeFileSync('public/mitnc.json', JSON.stringify({ source, updated: raw.updated, license: 'MITNC-1.0', notice, repositories }) + '\n')
writeFileSync('src/adoption-summary.json', JSON.stringify(summary, null, 2) + '\n')
console.log(raw.updated, summary.total, 'repositories,', summary.owners, 'owners,', summary.migrated, 'migrations')
