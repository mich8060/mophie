import { List } from './List'

export type PhaseCardProps = {
  title: string
  dateRange: string
  focus: string
  outputs: string[]
  responsibilities: string[]
  dependencies: string[]
  risks: string[]
}

export function PhaseCard({
  title,
  dateRange,
  focus,
  outputs,
  responsibilities,
  dependencies,
  risks,
}: PhaseCardProps) {
  return (
    <article className="relative rounded-xl border border-neutral-200/90 bg-white p-6 shadow-sm ring-1 ring-black/5 dark:border-neutral-800 dark:bg-neutral-950 dark:ring-white/5 lg:p-8">
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          {title}
        </h3>
        <p className="shrink-0 text-sm font-medium text-neutral-500 dark:text-neutral-400">
          {dateRange}
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Focus
          </p>
          <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            {focus}
          </p>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Key outputs
          </p>
          <List items={outputs} />
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Responsibilities
          </p>
          <List items={responsibilities} />
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Dependencies
          </p>
          <List items={dependencies} />
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Risks
          </p>
          <List items={risks} />
        </div>
      </div>
    </article>
  )
}
