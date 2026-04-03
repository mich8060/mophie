import { useEffect } from 'react'
import { List } from '../components/List'
import { Page } from '../components/Page'
import { Section } from '../components/Section'
import { useSectionSpy } from '../hooks/useSectionSpy'

const SECTION_LINKS = [
  { id: 'positioning', label: 'Positioning & messaging' },
  { id: 'navigation', label: 'Navigation & IA' },
  { id: 'product-pages', label: 'Product pages' },
  { id: 'visual', label: 'Visual design & brand' },
  { id: 'conversion', label: 'Conversion strategy' },
  { id: 'context', label: 'Use of context' },
  { id: 'strategic', label: 'Strategic implications' },
  { id: 'opportunity', label: 'Opportunity for Mophie' },
  { id: 'summary', label: 'Final summary' },
] as const

const SECTION_IDS = SECTION_LINKS.map((l) => l.id)

export function WebsiteEvaluationPage() {
  const activeId = useSectionSpy(SECTION_IDS)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <Page activeId={activeId} links={SECTION_LINKS}>
      <div className="mx-auto max-w-[900px] px-0 py-2 lg:py-0">
        <header className="mb-14">
          <p className="mb-2 text-sm font-semibold text-neutral-500 dark:text-neutral-400">
            Website evaluation
          </p>
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-neutral-900 lg:text-4xl dark:text-neutral-50">
            Mophie vs. Apple — web experience
          </h1>
          <div className="space-y-4 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            <p>
              Both Mophie and Apple operate in the consumer electronics space, but their websites take
              fundamentally different approaches:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Mophie presents a <strong className="font-semibold text-neutral-900 dark:text-neutral-100">product catalog</strong> experience.</li>
              <li>
                Apple delivers a <strong className="font-semibold text-neutral-900 dark:text-neutral-100">story-driven, guided</strong> experience.
              </li>
            </ul>
            <p>
              This difference has a direct impact on clarity, differentiation, and conversion.
            </p>
          </div>
        </header>

        <Section id="positioning" title="1. Positioning &amp; messaging">
          <div className="space-y-8">
            <div>
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Mophie</p>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">Approach</p>
              <List
                items={[
                  'Feature-driven (watts, capacity, compatibility)',
                  'Emphasis on product specs',
                  'Generic premium tone',
                ]}
              />
              <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-neutral-400">Result</p>
              <List
                items={[
                  'Users understand what the product is',
                  'Users may not understand why it matters',
                ]}
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Apple</p>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">Approach</p>
              <List
                items={[
                  'Outcome-driven messaging',
                  'Emotional and benefit-focused',
                  'Clear product narratives',
                ]}
              />
              <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-neutral-400">Result</p>
              <List
                items={[
                  'Users understand why they need the product',
                  'Strong emotional engagement',
                ]}
              />
            </div>
            <p className="rounded-lg border border-neutral-200 bg-white p-4 text-[15px] font-medium text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
              Key difference: Mophie sells products. Apple sells outcomes and experiences.
            </p>
          </div>
        </Section>

        <Section id="navigation" title="2. Navigation &amp; information architecture">
          <div className="space-y-8">
            <div>
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Mophie</p>
              <List
                items={[
                  'Category-based navigation (Power Banks, Wireless, etc.)',
                  'Device filtering (iPhone compatibility)',
                  'Catalog-first structure',
                ]}
              />
              <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-neutral-400">Experience</p>
              <List
                items={[
                  'Efficient if users know what they want',
                  'Weak for discovery or exploration',
                ]}
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Apple</p>
              <List
                items={[
                  'Product-first but story-layered navigation',
                  'Each product opens into a guided narrative journey',
                  'Strong cross-linking between ecosystem products',
                ]}
              />
              <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-neutral-400">Experience</p>
              <List
                items={[
                  'Supports both discovery and decision-making',
                  'Feels curated, not catalog-driven',
                ]}
              />
            </div>
            <p className="rounded-lg border border-neutral-200 bg-white p-4 text-[15px] font-medium text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
              Key difference: Mophie = “Find a product.” Apple = “Explore a solution.”
            </p>
          </div>
        </Section>

        <Section id="product-pages" title="3. Product pages">
          <div className="space-y-8">
            <div>
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Mophie</p>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">Characteristics</p>
              <List
                items={[
                  'Static layout',
                  'Specs and features listed early',
                  'Minimal storytelling',
                  'Limited differentiation between products',
                ]}
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Apple</p>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">Characteristics</p>
              <List
                items={[
                  'Scroll-based storytelling',
                  'Progressive disclosure of features',
                  'Visual demonstrations of value',
                  'Clear differentiation between models',
                ]}
              />
            </div>
            <p className="rounded-lg border border-neutral-200 bg-white p-4 text-[15px] font-medium text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
              Key difference: Mophie explains products. Apple demonstrates value.
            </p>
          </div>
        </Section>

        <Section id="visual" title="4. Visual design &amp; brand expression">
          <div className="space-y-6">
            <div>
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Mophie</p>
              <List
                items={[
                  'Clean, modern, premium',
                  'Consistent but generic',
                  'Similar to competitors (Belkin, Anker)',
                ]}
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Apple</p>
              <List
                items={[
                  'Highly distinctive visual identity',
                  'Bold use of whitespace, motion, and typography',
                  'Strong brand recognition across all pages',
                ]}
              />
            </div>
            <p className="rounded-lg border border-neutral-200 bg-white p-4 text-[15px] font-medium text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
              Key difference: Mophie looks premium. Apple feels iconic.
            </p>
          </div>
        </Section>

        <Section id="conversion" title="5. Conversion strategy">
          <div className="space-y-8">
            <div>
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Mophie</p>
              <List
                items={[
                  'Direct path to purchase',
                  'Limited persuasion elements',
                  'Weak social proof and bundling',
                ]}
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Apple</p>
              <List
                items={[
                  'Builds desire before purchase',
                  'Uses comparisons, trade-offs, ecosystem reinforcement',
                  'Strong upsell and cross-sell patterns',
                ]}
              />
            </div>
            <p className="rounded-lg border border-neutral-200 bg-white p-4 text-[15px] font-medium text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
              Key difference: Mophie optimizes for transactions. Apple optimizes for conviction.
            </p>
          </div>
        </Section>

        <Section id="context" title="6. Use of context">
          <div className="space-y-8">
            <div>
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Mophie</p>
              <List
                items={[
                  'Limited contextual guidance',
                  'Assumes user knowledge',
                  'No strong “right product for you” system',
                ]}
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Apple</p>
              <List
                items={[
                  'Rich context: use cases, lifestyle scenarios, ecosystem compatibility',
                  'Helps users make confident decisions',
                ]}
              />
            </div>
            <p className="rounded-lg border border-neutral-200 bg-white p-4 text-[15px] font-medium text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
              Key difference: Mophie lacks context. Apple manufactures context.
            </p>
          </div>
        </Section>

        <Section id="strategic" title="7. Strategic implications">
          <div className="space-y-6">
            <div>
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                What Apple does exceptionally well
              </p>
              <List
                items={[
                  'Translates features into benefits',
                  'Guides users through decisions',
                  'Creates emotional connection',
                  'Differentiates products clearly',
                  'Integrates ecosystem thinking',
                ]}
              />
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                Where Mophie falls short
              </p>
              <List
                items={[
                  'Weak differentiation',
                  'Limited storytelling',
                  'No guided buying experience',
                  'Over-reliance on specs',
                  'Minimal ecosystem narrative',
                ]}
              />
            </div>
          </div>
        </Section>

        <Section id="opportunity" title="8. Opportunity for Mophie">
          <p className="mb-6 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            To move closer to Apple’s effectiveness, Mophie should:
          </p>
          <div className="space-y-8">
            <div>
              <p className="mb-2 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Shift messaging</p>
              <List items={['From specs → to outcomes', 'From features → to real-life value']} />
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                Introduce guided experiences
              </p>
              <List
                items={[
                  '“Find the right charger for your lifestyle”',
                  'Use-case-based entry points (Travel, Work, Everyday)',
                ]}
              />
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                Improve product storytelling
              </p>
              <List
                items={[
                  'Show how products fit into daily life',
                  'Demonstrate value visually',
                ]}
              />
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Add decision support</p>
              <List items={['Comparison tools', 'Bundles (kits)', 'Clear product hierarchies']} />
            </div>
          </div>
        </Section>

        <Section id="summary" title="Final summary">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950">
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Mophie</p>
              <List
                items={[
                  'Clean, efficient, product-focused',
                  'Best for users who already know what they want',
                ]}
              />
            </div>
            <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950">
              <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">Apple</p>
              <List
                items={[
                  'Narrative-driven, guided, and persuasive',
                  'Designed to create desire and confidence',
                ]}
              />
            </div>
          </div>
        </Section>

        <footer className="mt-16 border-t border-neutral-200 pt-10 text-sm text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
          Source: Website evaluation — Mophie vs. Apple comparative analysis.
        </footer>
      </div>
    </Page>
  )
}
