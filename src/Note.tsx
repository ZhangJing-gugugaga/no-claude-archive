export function Note({ text }: { text: string }) {
  return (
    <span className="note" role="note" title={text} aria-label={text} tabIndex={0}>
      !
    </span>
  )
}
