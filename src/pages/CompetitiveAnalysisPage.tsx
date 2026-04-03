import { useEffect } from 'react'
import { List } from '../components/List'
import { Page } from '../components/Page'
import { Section } from '../components/Section'
import { useSectionSpy } from '../hooks/useSectionSpy'

const SECTION_LINKS = [
  { id: 'lens', label: 'How to read this analysis' },
  { id: 'direct', label: 'Direct competitors' },
  { id: 'secondary', label: 'Secondary & emerging' },
  { id: 'battlegrounds', label: 'Where competition happens' },
  { id: 'summary-table', label: 'Competitive summary' },
  { id: 'insights', label: 'Strategic insights' },
] as const

const SECTION_IDS = SECTION_LINKS.map((l) => l.id)

function ProfileCard({
  name,
  children,
}: {
  name: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950 lg:p-8">
      <p className="mb-5 border-b border-neutral-100 pb-3 text-lg font-semibold text-neutral-900 dark:border-neutral-800 dark:text-neutral-100">
        {name}
      </p>
      {children}
    </div>
  )
}

function Subheading({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wider text-neutral-400 first:mt-0">
      {children}
    </p>
  )
}

export function CompetitiveAnalysisPage() {
  const activeId = useSectionSpy(SECTION_IDS)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <Page activeId={activeId} links={SECTION_LINKS}>
      <div className="mx-auto max-w-[900px] px-0 py-2 lg:py-0">
        <header className="mb-14">
          <p className="mb-2 text-sm font-semibold text-neutral-500 dark:text-neutral-400">
            Competitive analysis
          </p>
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-neutral-900 lg:text-4xl dark:text-neutral-50">
            Charging &amp; accessories landscape
          </h1>
          <div className="space-y-4 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            <p>
              Portable power sits in a crowded, fast-moving category: specs commoditize quickly,
              marketplace listings blur brand lines, and shoppers often default to{' '}
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                value (Anker, INIU)
              </strong>{' '}
              or{' '}
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                ecosystem trust (Belkin, Apple-adjacent retail)
              </strong>
              . Mophie’s job is to decide <em>where</em> to win—not to beat every player on every
              axis.
            </p>
            <p>
              This analysis maps direct and secondary competitors, interprets Mophie’s position
              across value, premium, innovation, and legacy, then turns that into concrete strategic
              moves.
            </p>
          </div>
        </header>

        <Section id="lens" title="How to read this analysis">
          <p className="mb-6 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            Competitors are compared on dimensions that matter for charging accessories—not abstract
            “brand scores,” but levers that show up in purchase behavior:
          </p>
          <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
            <table className="w-full min-w-[520px] text-left text-[14px]">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800">
                  <th className="px-4 py-3 font-semibold text-neutral-900 dark:text-neutral-100">
                    Dimension
                  </th>
                  <th className="px-4 py-3 font-semibold text-neutral-900 dark:text-neutral-100">
                    What it captures
                  </th>
                </tr>
              </thead>
              <tbody className="text-neutral-700 dark:text-neutral-300">
                <tr className="border-b border-neutral-100 dark:border-neutral-800/80">
                  <td className="px-4 py-3 font-medium">Value / $ per spec</td>
                  <td className="px-4 py-3">
                    Watts, mAh, ports per dollar—where Anker and Amazon-native brands dominate
                    consideration.
                  </td>
                </tr>
                <tr className="border-b border-neutral-100 dark:border-neutral-800/80">
                  <td className="px-4 py-3 font-medium">Premium &amp; trust</td>
                  <td className="px-4 py-3">
                    Retail placement, finish, warranty, and “safe to buy” signals—Belkin’s
                    strength alongside Apple’s own accessories story.
                  </td>
                </tr>
                <tr className="border-b border-neutral-100 dark:border-neutral-800/80">
                  <td className="px-4 py-3 font-medium">Distribution</td>
                  <td className="px-4 py-3">
                    Amazon shelf, Apple Store / Apple.com adjacency, mass retail, DTC—each channel
                    rewards different packaging and proof.
                  </td>
                </tr>
                <tr className="border-b border-neutral-100 dark:border-neutral-800/80">
                  <td className="px-4 py-3 font-medium">Innovation narrative</td>
                  <td className="px-4 py-3">
                    New form factors, modularity, MagSafe-native design—often led by smaller or
                    niche brands that ship fewer SKUs but move fast on one idea.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Brand legacy</td>
                  <td className="px-4 py-3">
                    Recognition and recall for “portable power” independent of a single hero
                    product—an asset Mophie can lean into if messaging catches up.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        <Section id="direct" title="Direct competitors (deep profiles)">
          <div className="space-y-10">
            <ProfileCard name="Anker">
              <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                The default reference brand for portable charging in many markets: huge assortment,
                aggressive iteration on PD/GaN, and relentless optimization of reviews and listings
                on Amazon.
              </p>
              <Subheading>Strengths</Subheading>
              <List
                items={[
                  'Scale and SKU coverage across power banks, wall chargers, cables, and multi-device kits',
                  'Strong perceived value: shoppers often benchmark “Anker mAh per dollar” mentally',
                  'Review volume and social proof on marketplaces create a self-reinforcing advantage',
                  'Performance credibility for mainstream buyers who want “good enough” without deep research',
                ]}
              />
              <Subheading>How they win</Subheading>
              <List
                items={[
                  'Win the consideration set when the job is “find a reliable pack at a fair price”',
                  'Own the mid-market: not always cheapest, but rarely feels risky',
                  'Bundle and family-of-product logic (one brand for desk, bag, and travel)',
                ]}
              />
              <Subheading>Threat for Mophie</Subheading>
              <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                  Superior price-to-performance ratio
                </strong>{' '}
                in the buyer’s mind: if Mophie leads with raw specs without a differentiated story,
                Anker is the easier rational choice.
              </p>
              <Subheading>Implications for Mophie</Subheading>
              <List
                items={[
                  'Avoid spec-for-spec races on generic power banks; anchor hero SKUs to clear jobs (travel, MagSafe desk, etc.)',
                  'Make trust and longevity explicit—warranty, safety certification, “why mophie” in plain language',
                  'Use comparison content carefully: frame around outcomes and ecosystem fit, not only mAh and watts',
                ]}
              />
            </ProfileCard>

            <ProfileCard name="Belkin">
              <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                The closest peer in <em>premium third-party</em> accessories: strong Apple alignment,
                visible in Apple retail and trusted by buyers who want ecosystem-grade polish without
                buying Apple-branded everything.
              </p>
              <Subheading>Strengths</Subheading>
              <List
                items={[
                  'Premium brand with strong Apple alignment and co-marketing adjacency',
                  'Widely distributed—including Apple retail and premium channels where trust matters',
                  'Established reputation: “safe choice” for cables, docks, and charging in pro and home office contexts',
                ]}
              />
              <Subheading>How they win</Subheading>
              <List
                items={[
                  'Win when the shopper asks: “What do I buy that works with my Mac / iPhone and won’t embarrass me on a desk?”',
                  'Bundle ecosystem stories (desk setup, travel kit) with clean industrial design',
                  'Benefit from Apple shelf presence as a quality signal',
                ]}
              />
              <Subheading>Positioning vs. Mophie</Subheading>
              <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                  Most similar competitor to Mophie
                </strong>{' '}
                on paper—both chase premium third-party. The battle is often <em>who owns the story</em>{' '}
                and <em>which hero products</em> earn disproportionate marketing and retail focus.
              </p>
              <Subheading>Implications for Mophie</Subheading>
              <List
                items={[
                  'Differentiate on emotional promise and guided buying, not only on “also premium”',
                  'Push fewer, sharper flagship experiences (web, packaging, retail storytelling)',
                  'Clarify MagSafe / PD leadership where products support it—avoid generic “works with iPhone” blur',
                ]}
              />
            </ProfileCard>

            <ProfileCard name="HALO">
              <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                A brand that leans into <strong className="font-semibold text-neutral-900 dark:text-neutral-100">utility and preparedness</strong>—power banks and emergency-style use cases
                rather than full ecosystem lifestyle breadth.
              </p>
              <Subheading>Strengths</Subheading>
              <List
                items={[
                  'Clear focus on power banks and emergency / backup framing',
                  'Message simplicity: when you need power, not when you want a gadget',
                ]}
              />
              <Subheading>How they compete</Subheading>
              <List
                items={[
                  'Compete for shoppers motivated by “just in case,” storms, travel disruption, or glove-box logic',
                  'Often less about Apple ecosystem theater and more about raw reassurance',
                ]}
              />
              <Subheading>Implications for Mophie</Subheading>
              <List
                items={[
                  'Own “reliable power you don’t have to think about” as a cross-cutting idea—HALO shows that plainspoken utility can win attention',
                  'Without copying their aesthetic, borrow clarity: one sentence on <em>why</em> this product exists',
                ]}
              />
            </ProfileCard>
          </div>
        </Section>

        <Section id="secondary" title="Secondary &amp; emerging competitors">
          <p className="mb-8 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            These players matter less as “full-line” threats than as <strong className="font-semibold text-neutral-900 dark:text-neutral-100">wedge attackers</strong>: they
            own a channel, a price tier, or a novelty story that can erode margin or attention in
            specific moments.
          </p>
          <div className="space-y-8">
            <ProfileCard name="INIU">
              <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                Budget-friendly charging with heavy Amazon presence—often winning on promotional
                pricing, review velocity, and “good enough” specs for price-sensitive buyers.
              </p>
              <Subheading>Watch-outs</Subheading>
              <List
                items={[
                  'Pulls the floor down on perceived fair price for basic banks and cables',
                  'Reinforces marketplace-first discovery: shoppers compare stars and $ before brand',
                ]}
              />
              <Subheading>Implications</Subheading>
              <List
                items={[
                  'Mophie should not chase INIU on entry SKUs unless there is a strategic basket reason',
                  'Invest in hero listings, imagery, and proof on Amazon where INIU sets price expectations',
                ]}
              />
            </ProfileCard>

            <ProfileCard name="i-Blades">
              <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                Modular accessory ecosystem—an innovation-focused niche: fewer total buyers, but a
                signal that “phone + attachable power / blades” can still capture press and early
                adopters.
              </p>
              <Subheading>Implications</Subheading>
              <List
                items={[
                  'Innovation credit goes to brands that ship one bold idea loudly; Mophie’s “mixed” innovation score improves when NPD has a clear public story',
                  'Modularity is a narrative risk if Mophie’s line looks incremental by comparison',
                ]}
              />
            </ProfileCard>

            <ProfileCard name="LifeShel">
              <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                Smart case solutions—currently <strong className="font-semibold text-neutral-900 dark:text-neutral-100">less active</strong> as a competitor but useful as a reminder:
                adjacent categories (cases + power) can merge; dormant brands can resurface with new
                funding or IP.
              </p>
              <Subheading>Implications</Subheading>
              <List
                items={[
                  'Monitor adjacent categories where power meets protection or connectivity',
                  'Partnership or licensing models may matter as much as head-to-head product fights',
                ]}
              />
            </ProfileCard>
          </div>
        </Section>

        <Section id="battlegrounds" title="Where competition actually happens">
          <p className="mb-6 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            Winning “overall” is rare; brands win <em>channels</em> and <em>moments</em>. Rough map:
          </p>
          <div className="space-y-6">
            <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
              <p className="mb-2 font-semibold text-neutral-900 dark:text-neutral-100">
                Amazon &amp; marketplaces
              </p>
              <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                <strong className="font-semibold text-neutral-900 dark:text-neutral-100">Leaders:</strong>{' '}
                Anker, INIU, and strong Amazon-native brands. Battle is reviews, price bands, hero
                imagery, and compliance. Mophie must treat a handful of ASINs as products <em>and</em>{' '}
                media.
              </p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
              <p className="mb-2 font-semibold text-neutral-900 dark:text-neutral-100">
                Apple retail &amp; ecosystem adjacency
              </p>
              <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                <strong className="font-semibold text-neutral-900 dark:text-neutral-100">Leaders:</strong>{' '}
                Belkin, Apple first-party, and select premium partners. Battle is trust, finish,
                MagSafe / Works with Apple clarity, and staff-ready stories.
              </p>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
              <p className="mb-2 font-semibold text-neutral-900 dark:text-neutral-100">
                DTC &amp; brand site
              </p>
              <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                <strong className="font-semibold text-neutral-900 dark:text-neutral-100">Opportunity:</strong>{' '}
                Guided journeys, kits, and comparison—where Mophie can escape pure spec tables if the
                experience matches the promise (see Website Evaluation page).
              </p>
            </div>
          </div>
        </Section>

        <Section id="summary-table" title="Competitive summary matrix">
          <p className="mb-6 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            The original framework scores Mophie as <strong className="font-semibold text-neutral-900 dark:text-neutral-100">weak on value</strong>,{' '}
            <strong className="font-semibold text-neutral-900 dark:text-neutral-100">competitive on premium</strong>,{' '}
            <strong className="font-semibold text-neutral-900 dark:text-neutral-100">mixed on innovation</strong>, and{' '}
            <strong className="font-semibold text-neutral-900 dark:text-neutral-100">strong on brand legacy</strong>. Interpretation:
          </p>
          <List
            items={[
              'Weak on value is not a death sentence—it means “don’t try to be the cheapest”; it forces clarity on why to pay more.',
              'Competitive on premium is crowded: Belkin and Apple-adjacent placement raise the bar on craft and narrative.',
              'Mixed on innovation is fixable with fewer, louder hero bets and clearer stories—not more SKUs.',
              'Strong brand legacy is under-leveraged if the site and PDPs read like a catalog.',
            ]}
          />
          <div className="mt-8 overflow-x-auto rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
            <table className="w-full min-w-[480px] text-left text-[15px]">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800">
                  <th className="px-4 py-3 font-semibold text-neutral-900 dark:text-neutral-100">
                    Category
                  </th>
                  <th className="px-4 py-3 font-semibold text-neutral-900 dark:text-neutral-100">
                    Leaders
                  </th>
                  <th className="px-4 py-3 font-semibold text-neutral-900 dark:text-neutral-100">
                    Mophie position
                  </th>
                </tr>
              </thead>
              <tbody className="text-neutral-700 dark:text-neutral-300">
                <tr className="border-b border-neutral-100 dark:border-neutral-800/80">
                  <td className="px-4 py-3 font-medium">Value</td>
                  <td className="px-4 py-3">Anker, INIU</td>
                  <td className="px-4 py-3">Weak</td>
                </tr>
                <tr className="border-b border-neutral-100 dark:border-neutral-800/80">
                  <td className="px-4 py-3 font-medium">Premium</td>
                  <td className="px-4 py-3">Belkin</td>
                  <td className="px-4 py-3">Competitive</td>
                </tr>
                <tr className="border-b border-neutral-100 dark:border-neutral-800/80">
                  <td className="px-4 py-3 font-medium">Innovation</td>
                  <td className="px-4 py-3">Niche brands</td>
                  <td className="px-4 py-3">Mixed</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Brand legacy</td>
                  <td className="px-4 py-3">Mophie</td>
                  <td className="px-4 py-3">Strong</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        <Section id="insights" title="Strategic insights (expanded)">
          <div className="space-y-12">
            <div>
              <p className="mb-3 text-base font-semibold text-neutral-900 dark:text-neutral-100">
                1. Core challenge — no single “winner” axis
              </p>
              <p className="mb-4 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                Mophie is not clearly winning in any single category:
              </p>
              <List
                items={[
                  'Not the most affordable (Anker leads)',
                  'Not the most premium (Belkin / Apple alignment leads)',
                  'Not the most innovative (smaller brands moving faster on niche ideas)',
                ]}
              />
              <p className="mt-4 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                <strong className="font-semibold text-neutral-900 dark:text-neutral-100">Strategic consequence:</strong>{' '}
                Mophie needs a <em>composed</em> strategy: a sharp promise, fewer hero products, and
                channel-specific execution—rather than trying to out-Anker on price or out-niche on
                novelty everywhere.
              </p>
            </div>

            <div>
              <p className="mb-3 text-base font-semibold text-neutral-900 dark:text-neutral-100">
                2. Biggest UX opportunity — solution selling
              </p>
              <p className="mb-4 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                Shift from: <em>“Here are our products”</em> → To:{' '}
                <em>“Here’s the right power solution for your life.”</em>
              </p>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Example use cases to introduce
              </p>
              <List
                items={[
                  'Travel setup',
                  'Work from anywhere',
                  'Everyday carry',
                  'MagSafe ecosystem for iPhone',
                  'Emergency power',
                ]}
              />
              <p className="mt-4 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                Each use case should map to <strong className="font-semibold text-neutral-900 dark:text-neutral-100">1–2 recommended bundles</strong>, not twenty SKUs—so
                discovery feels curated, not exhaustive.
              </p>
            </div>

            <div>
              <p className="mb-3 text-base font-semibold text-neutral-900 dark:text-neutral-100">
                3. Experience improvements — concrete levers
              </p>
              <List
                items={[
                  'Guided product selection flows (questions → shortlist → compare)',
                  'Use-case driven layouts on landing and category pages',
                  'Product bundles (kit-based offerings) with clear savings or “works together” proof',
                  'Side-by-side comparison tools that emphasize outcomes, not only numbers',
                  'Improved storytelling on product pages: lifestyle, proof, ecosystem, then specs',
                ]}
              />
            </div>

            <div>
              <p className="mb-3 text-base font-semibold text-neutral-900 dark:text-neutral-100">
                4. Positioning opportunity — own the sentence
              </p>
              <p className="mb-4 rounded-lg border border-neutral-900/15 bg-neutral-100/80 p-4 text-[15px] leading-relaxed text-neutral-800 dark:border-neutral-100/15 dark:bg-neutral-900/40 dark:text-neutral-200">
                Mophie has the potential to own:{' '}
                <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                  “Reliable power you don’t have to think about.”
                </strong>
              </p>
              <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                That line is not clearly expressed today because the digital experience still reads
                spec-first. Closing the gap means aligning <strong className="font-semibold text-neutral-900 dark:text-neutral-100">copy, navigation, bundles, and retail</strong>{' '}
                to the same idea—so Anker wins on spreadsheet, Belkin wins on shelf polish, and
                Mophie wins on <em>confidence and clarity</em>.
              </p>
            </div>
          </div>
        </Section>

        <footer className="mt-16 border-t border-neutral-200 pt-10 text-sm text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
          Source: Competitive analysis — charging &amp; accessories landscape (expanded for planning).
        </footer>
      </div>
    </Page>
  )
}
