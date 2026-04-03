import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  title: string
  children: ReactNode
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-b border-neutral-200/80 py-20 last:border-b-0 lg:py-18 dark:border-neutral-800/80"
    >
      <h2 className="mb-10 text-3xl font-bold tracking-tight text-neutral-900 lg:text-4xl dark:text-neutral-50">
        {title}
      </h2>
      {children}
    </section>
  )
}
