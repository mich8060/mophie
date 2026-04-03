type RoleTextProps = {
  text: string
}

/** Bolds the segment before the first ": " when present (role callouts). */
export function RoleText({ text }: RoleTextProps) {
  const sep = ': '
  const i = text.indexOf(sep)
  if (i === -1) {
    return <>{text}</>
  }
  const role = text.slice(0, i)
  const rest = text.slice(i + sep.length)
  return (
    <>
      <strong className="font-bold text-neutral-800 dark:text-neutral-200">{role}</strong>
      {sep}
      {rest}
    </>
  )
}
