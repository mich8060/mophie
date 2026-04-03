import { RoleText } from './RoleText'

type ListProps = {
  items: string[]
  className?: string
}

export function List({ items, className = '' }: ListProps) {
  return (
    <ul
      className={`list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400 ${className}`}
    >
      {items.map((item, index) => (
        <li key={`${index}-${item}`}>
          <RoleText text={item} />
        </li>
      ))}
    </ul>
  )
}
