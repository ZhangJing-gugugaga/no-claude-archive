export const PERIODIC_TABLE_HASH = '#periodic-table'

export const pages = {
  archive: '协议图鉴',
  adopters: '采用者图鉴',
  'periodic-table': '元素周期表',
  tree: '家族树',
  timeline: '时间线',
  community: '社区周边',
  agent: 'Agent 文档',
  saved: '我的收藏',
  '403': '访问受限',
}
export type Page = keyof typeof pages

export function parseRoute(hash: string): { page: Page; id?: string } {
  const [segment, id] = hash.slice(1).split('/')
  if (!segment || segment === 'browse') return { page: 'archive', id: undefined }
  if (!Object.hasOwn(pages, segment) || segment === '403') return { page: '403', id: undefined }
  return { page: segment as Page, id }
}
