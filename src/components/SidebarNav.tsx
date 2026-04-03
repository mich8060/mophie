export type SidebarNavLink = { id: string; label: string }

type SidebarNavProps = {
  activeId: string
  links: readonly SidebarNavLink[]
}

export function SidebarNav({ activeId, links }: SidebarNavProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav
      aria-label="Section navigation"
      className="lg:sticky lg:top-10 lg:self-start"
    >
      <p className="mb-4 hidden text-xs font-semibold uppercase tracking-wider text-neutral-500 lg:block dark:text-neutral-400">
        On this page
      </p>
      <ul className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:pb-0">
        {links.map(({ id, label }) => {
          const active = activeId === id
          return (
            <li key={id} className="shrink-0">
              <button
                type="button"
                onClick={() => scrollTo(id)}
                className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors lg:px-3 ${
                  active
                    ? 'bg-neutral-900 font-medium text-white dark:bg-neutral-100 dark:text-neutral-900'
                    : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100'
                }`}
              >
                {label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
