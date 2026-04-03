import type { ReactNode } from 'react'
import type { SidebarNavLink } from './SidebarNav'
import { SidebarNav } from './SidebarNav'

type PageProps = {
  activeId: string
  links: readonly SidebarNavLink[]
  children: ReactNode
}

export function Page({ activeId, links, children }: PageProps) {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800 dark:bg-neutral-950 dark:text-neutral-200">
      <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-x-6 gap-y-10 px-5 py-8 lg:gap-x-10 lg:px-8 lg:py-12">
        <aside className="col-span-12 lg:col-span-3 xl:col-span-2">
          <SidebarNav activeId={activeId} links={links} />
        </aside>
        <main className="col-span-12 lg:col-span-9 xl:col-span-10">{children}</main>
      </div>
    </div>
  )
}
