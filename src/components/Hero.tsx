type HeroProps = {
  title: string
  description: string
  targetLaunch: string
}

export function Hero({ title, description, targetLaunch }: HeroProps) {
  return (
    <header className="border-b border-neutral-200/80 pb-16 pt-10 lg:pb-24 lg:pt-14 dark:border-neutral-800/80">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
        Project timeline
      </p>
      <h1 className="mb-6 max-w-3xl text-4xl font-bold tracking-tight text-neutral-900 lg:text-5xl dark:text-neutral-50">
        {title}
      </h1>
      <p className="max-w-2xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
        {description}
      </p>
      <div className="mt-10 inline-flex flex-col gap-1 rounded-lg border border-neutral-200 bg-neutral-50 px-5 py-4 dark:border-neutral-800 dark:bg-neutral-900/50">
        <span className="text-xs font-medium uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          Target launch
        </span>
        <span className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
          {targetLaunch}
        </span>
      </div>
    </header>
  )
}
