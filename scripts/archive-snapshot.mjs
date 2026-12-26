import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'

// Only already-committed source documents may supply a historical snapshot.
// A repository name, immutable commit and source path must all match.
export function parseArchivedSource(markdown, identity) {
  const input = markdown.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
  const front = /^---\n([\s\S]*?)\n---\n/.exec(input)
  if (!front) return null
  const meta = {}
  for (const line of front[1].split('\n')) {
    const m = /^([a-z_][a-z0-9_]*): (.+)$/.exec(line)
    if (m) {
      try { meta[m[1]] = JSON.parse(m[2]) } catch { /* unrelated metadata */ }
    }
  }
  if ((meta.source_host ?? 'github') !== (identity.source_host ?? 'github')) return null
  if (identity.source_sha256 && meta.source_sha256 !== identity.source_sha256) return null
  if (meta.repo !== identity.repo || meta.commit !== identity.commit || meta.path !== identity.path) return null
  if (typeof meta.checked !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(meta.checked)) return null
  const original = /^## 原文\n\n(`{3,})text\n([\s\S]*?)\n\1(?:\n|$)/m.exec(input.slice(front[0].length))
  if (!original || !original[2].trim()) return null
  if (identity.source_sha256) {
    // Markdown omits terminal whitespace. Recover only a checked spelling of the original bytes.
    const text = original[2]
    const variants = [text, text + '\n', text.replace(/\n/g, '\r\n'), text.replace(/\n/g, '\r\n') + '\r\n']
    const exact = variants.find(candidate => createHash('sha256').update(candidate, 'utf8').digest('hex') === identity.source_sha256)
    if (exact === undefined) return null
    return { text: exact, verified: meta.checked }
  }
  return { text: original[2], verified: meta.checked }
}
export function readArchivedSource(root, identity) {
  function committed(path) {
    return execFileSync('git', ['show', 'HEAD:' + path], {
      cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, stdio: ['ignore','pipe','ignore'],
    })
  }
  try {
    const manifest = JSON.parse(committed('public/md/catalog.json').replace(/^\uFEFF/, ''))
    for (const d of manifest.documents || []) {
      if ((d.source_host ?? 'github') !== (identity.source_host ?? 'github')) continue
      if (identity.source_sha256 && d.source_sha256 !== identity.source_sha256) continue
      if (d.repo !== identity.repo || d.commit !== identity.commit || d.path !== identity.path) continue
      if (typeof d.url !== 'string' || !/^\/md\/[a-z0-9_./-]+\.md$/i.test(d.url) || d.url.split('/').includes('..')) continue
      const source = parseArchivedSource(committed('public' + d.url), identity)
      if (source) return source
    }
  } catch { /* no trustworthy snapshot; caller must fail */ }
  return null
}
