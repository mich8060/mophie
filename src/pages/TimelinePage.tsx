import { Hero } from '../components/Hero'
import { List } from '../components/List'
import { Page } from '../components/Page'
import { PhaseCard } from '../components/PhaseCard'
import { Section } from '../components/Section'
import { phases } from '../data/phases'
import { useSectionSpy } from '../hooks/useSectionSpy'

const SECTION_LINKS = [
  { id: 'overview', label: 'Overview' },
  { id: 'team', label: 'Team' },
  { id: 'principles', label: 'Principles' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'control-points', label: 'Control Points' },
  { id: 'weekly-tracking', label: 'Weekly Tracking' },
  { id: 'success-criteria', label: 'Success Criteria' },
] as const

const SECTION_IDS = SECTION_LINKS.map((l) => l.id)

export function TimelinePage() {
  const activeId = useSectionSpy(SECTION_IDS)

  return (
    <Page activeId={activeId} links={SECTION_LINKS}>
      <Hero
        title="Mophie Website Experience"
        description="Project timeline, roles, phased execution, and control points for delivering a new site that defines the brand and scales as a system."
        targetLaunch="June 15"
      />

      <Section id="overview" title="Overview">
        <div className="grid max-w-4xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
              Goal
            </p>
            <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
              Deliver a new website experience that defines Mophie’s brand and establishes a scalable
              system.
            </p>
          </div>
          <div className="lg:col-span-7">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
              Approach
            </p>
            <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
              Website-first. The website defines the brand. Brand guidelines are extracted from the
              final system.
            </p>
          </div>
        </div>

        <div className="mt-12 max-w-4xl border-t border-neutral-200/80 pt-10 dark:border-neutral-800/80">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            Operationalize
          </p>
          <p className="mb-8 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            Turn brand critique into concrete constraints:
          </p>
          <ol className="list-none space-y-8">
            {[
              {
                title: 'Single art-direction brief',
                body:
                  'One document that defines lighting, background, crop, hero angle, and what is never allowed (e.g. rocks-as-default, competing props). Addresses generic photography, weak product hierarchy, muddy composition, and inconsistent outputs.',
              },
              {
                title: 'Design tokens first',
                body:
                  'Establish core palette, type roles, radius and spacing, and icon grid before scaling pages. Aligns color, typography, iconography, and patterns with a premium tech system.',
              },
              {
                title: 'Logo as a tracked asset',
                body:
                  'Freeze or revise the mark with clear rules; ship SVGs with defined clear space and minimum sizes. Reduces ambiguity and stabilizes the wordmark in digital.',
              },
              {
                title: 'Product page as the canonical layout',
                body:
                  'Validate story, specs, and gallery hierarchy on real SKUs so “catalog vs. experience” is decided by structure—not copy alone.',
              },
            ].map((item, index) => (
              <li key={item.title} className="flex gap-4">
                <span
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-sm font-semibold text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
                  aria-hidden
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="mb-2 font-semibold text-neutral-900 dark:text-neutral-100">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="team" title="Team">
        <List
          className="max-w-2xl"
          items={[
            'Lead: Experience, UI, Art Direction, Brand Extraction',
            'Videographer (1): Motion and interaction content',
            'Product Photographers (2): Product imagery',
            'Product Marketers (2): Messaging and positioning',
            'Graphic Designers (2): Assets and layout support',
            'E-Commerce Manager (Starts April 23): Conversion and platform constraints',
          ]}
        />
      </Section>

      <Section id="principles" title="Principles">
        <List
          className="max-w-2xl"
          items={[
            'Product is always the hero',
            'Minimal environments',
            'Content supports the product',
            'Interaction adds clarity',
            'Decisions are validated through execution',
          ]}
        />
      </Section>

      <Section id="timeline" title="Timeline">
        <div className="relative">
          <div
            className="absolute top-3 bottom-3 left-[19px] hidden w-px bg-neutral-200 lg:block dark:bg-neutral-800"
            aria-hidden
          />
          <div className="flex flex-col gap-8 lg:gap-10">
            {phases.map((phase) => (
              <div key={phase.title} className="relative lg:pl-12">
                <span
                  className="absolute top-8 left-3 hidden h-3 w-3 rounded-full border-2 border-neutral-900 bg-white lg:block dark:border-neutral-100 dark:bg-neutral-950"
                  aria-hidden
                />
                <PhaseCard {...phase} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="control-points" title="Control points">
        <ul className="grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: 'Product page first',
              body: 'Everything should reinforce product clarity.',
            },
            {
              title: 'Content before production',
              body: 'No assets created without direction.',
            },
            {
              title: 'Consistency over variety',
              body: 'System > exploration.',
            },
          ].map(({ title, body }) => (
            <li
              key={title}
              className="rounded-xl border border-neutral-200/90 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950"
            >
              <h3 className="mb-2 font-semibold text-neutral-900 dark:text-neutral-100">{title}</h3>
              <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="weekly-tracking" title="Weekly tracking">
        <div className="max-w-3xl rounded-xl border border-neutral-200/90 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950 lg:p-8">
          <p className="mb-6 text-sm text-neutral-500 dark:text-neutral-400">Week template</p>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                Focus
              </p>
              <p className="text-[15px] text-neutral-600 dark:text-neutral-400">Primary goal</p>
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                Key outputs
              </p>
              <List items={['Output', 'Output']} />
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                Dependencies
              </p>
              <List items={['Dependency']} />
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                Risks
              </p>
              <List items={['Risk']} />
            </div>
          </div>
        </div>
      </Section>

      <Section id="success-criteria" title="Success criteria">
        <List
          className="max-w-2xl"
          items={[
            'Product is clearly the focal point',
            'Visual system is consistent',
            'Content is intentional',
            'Experience feels premium',
            'Brand system is extractable',
          ]}
        />
      </Section>
    </Page>
  )
}
