import { diffWords } from 'diff'
import { COMPANIES } from '../vendor/mit-minus/companies.js'
import { generateLicense, normalizeConfig } from '../vendor/mit-minus/generator.js'

type Choices = Parameters<typeof normalizeConfig>[0]
type Kind = 'base' | 'addition' | 'entity' | 'blanket'
type Fragment = { kind: Kind; text: string }

// 站内不使用参考实现的品牌字段，展示文本与复制内容保持一致
export function localizeLicense(value: string) {
  return value.replace(/([A-Za-z0-9.-]+) minus /g, '$1-Ex ').replace(/-minus-/g, '-Ex-')
}

const BLANKET_RULE =
  /(\b(?:UNIVERSAL AI(?:\/ML)?|ALL persons and entities worldwide|ANY person or entity worldwide|Universal Excluded AI Use|Excluded AI Uses? \(Universal[^)]*\)|Blanket AI \+)\b)/g

function push(fragments: Fragment[], kind: Kind, value: string) {
  if (value) fragments.push({ kind, text: value })
}

export function licensePreview(choices: Choices) {
  const local = (raw: Choices) => localizeLicense(generateLicense(normalizeConfig(raw)))
  const text = local(choices)
  const original = local({ base: choices.base, selectedIds: [], noAiGlobal: false })
  const names = COMPANIES.filter(c => choices.selectedIds.includes(c.id))
    .flatMap(c => [c.shortName, ...c.legalEntities])
    .sort((a, b) => b.length - a.length)
    .map(name => name.replace(/[.*+?^$()|[\]{}\\]/g, '\\$&').replace(/ +/g, '\\s+'))
  const entities = names.length ? new RegExp('(?<!\\w)(' + names.join('|') + ')(?!\\w)', 'g') : null
  const blanket = choices.noAiGlobal ? BLANKET_RULE : null
  const fragments: Fragment[] = []
  for (const part of diffWords(original, text)) {
    if (part.removed) continue
    const outer = entities && part.added ? part.value.split(entities) : [part.value]
    outer.forEach((chunk, index) => {
      const kind: Kind = index % 2 ? 'entity' : part.added ? 'addition' : 'base'
      if (kind === 'addition' && blanket) {
        chunk.split(blanket).forEach((sub, i) => push(fragments, i % 2 ? 'blanket' : 'addition', sub))
      } else {
        push(fragments, kind, chunk)
      }
    })
  }
  return { text, fragments }
}
