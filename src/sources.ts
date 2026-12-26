// Only these explicit source hosts are supported; an unknown host must fail closed.
export type SourceRef = { repo: string; commit: string; path: string; line?: number; source_host?: string }
export function sourceHost(ref: { source_host?: string }) {
  const host = ref.source_host ?? 'github'
  if (host !== 'github' && host !== 'huggingface') throw new Error('Unsupported source host: ' + host)
  return host
}
export function repositoryUrl(ref: { repo: string; source_host?: string }) {
  return (sourceHost(ref) === 'huggingface' ? 'https://huggingface.co/' : 'https://github.com/') + ref.repo
}
export function sourceLink(ref: SourceRef, file?: string) {
  const host = sourceHost(ref)
  return repositoryUrl(ref) + '/blob/' + ref.commit + '/' + (file || ref.path) +
    (!file && ref.line && host === 'github' ? '#L' + ref.line : '')
}
export function rawSourceUrl(ref: SourceRef) {
  const file = ref.path.split('/').map(encodeURIComponent).join('/')
  return sourceHost(ref) === 'huggingface'
    ? repositoryUrl(ref) + '/resolve/' + ref.commit + '/' + file
    : 'https://raw.githubusercontent.com/' + ref.repo + '/' + ref.commit + '/' + file
}
export function sourceHostLabel(ref: { source_host?: string }) {
  return sourceHost(ref) === 'huggingface' ? 'Hugging Face' : 'GitHub'
}
export function sourceHistoryUrl(ref: SourceRef) {
  return sourceHost(ref) === 'huggingface'
    ? repositoryUrl(ref) + '/commit/' + ref.commit
    : repositoryUrl(ref) + '/commits/' + ref.commit + '/' + ref.path
}
