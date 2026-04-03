import { useEffect } from 'react'
import { List } from '../components/List'
import { Page } from '../components/Page'
import { Section } from '../components/Section'
import { useSectionSpy } from '../hooks/useSectionSpy'

const SECTION_LINKS = [
  { id: 'purpose', label: 'How to use this page' },
  { id: 'shifted', label: 'What changed since mid-2024' },
  { id: 'category', label: 'What the market is optimizing for' },
  { id: 'implications-product', label: 'Product & portfolio implications' },
  { id: 'deck-to-now', label: 'From 2024 insights to a 2026 lens' },
  { id: 'channels', label: 'Channel & GTM' },
  { id: 'creative', label: 'Creative & messaging' },
  { id: 'research-agenda', label: 'What to validate next' },
  { id: 'legacy-segmentation', label: 'Prior segmentation snapshot' },
] as const

const SECTION_IDS = SECTION_LINKS.map((l) => l.id)

export function MarketPage() {
  const activeId = useSectionSpy(SECTION_IDS)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <Page activeId={activeId} links={SECTION_LINKS}>
      <div className="mx-auto max-w-[900px] px-0 py-2 lg:py-0">
        <header className="mb-14">
          <p className="mb-2 text-sm font-semibold text-neutral-500 dark:text-neutral-400">
            Market lens
          </p>
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-neutral-900 lg:text-4xl dark:text-neutral-50">
            Power &amp; charging — strategic context
          </h1>
          <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            A living view for the mophie refresh: how the category moved after mid-2024 research, what
            matters now, and what to validate next. Updated April 2026.
          </p>
        </header>

        <Section id="purpose" title="How to use this page">
          <div className="space-y-4 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            <p>
              The July 2024 segmentation study remains a useful <strong className="font-semibold text-neutral-900 dark:text-neutral-100">hypothesis map</strong> for who over-indexes on Apple, channel behavior, and hero vs. laggard attitudes. It is not a live forecast of share or pricing — the category has shifted on specs, attach, and competition.
            </p>
            <p>
              Treat syndicated market <strong className="font-semibold text-neutral-900 dark:text-neutral-100">size</strong> figures as directional only: published global estimates for portable power / charging vary widely by scope (power banks only vs. broader chargers), region, and methodology.
            </p>
          </div>
        </Section>

        <Section id="shifted" title="What changed since mid-2024">
          <List
            items={[
              'Premium tiers matter more: fast charging (USB PD), higher capacities, and multi-device “one brick” stories pull margin; entry SKUs stay crowded and private-label heavy.',
              'Ecosystem attach accelerated: MagSafe / magnetic wireless, multi-port GaN wall and desktop chargers, and laptop-class PD blur the line between “phone accessory” and “desk + travel” power.',
              'Better phone batteries did not kill portable power — they shifted jobs: travel, heavy app use (gaming, video), and multi-device carry still drive replacement and upsell.',
              'Trust, safety, and compliance (UL, airline rules, regional battery rules) increasingly favor known brands over anonymous marketplace listings.',
            ]}
          />
        </Section>

        <Section id="category" title="What the market is optimizing for (2025–2026)">
          <p className="mb-6 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            Across industry commentary, a consistent story is that the category is{' '}
            <strong className="font-semibold text-neutral-900 dark:text-neutral-100">premiumizing</strong>
            : growth in revenue mixes toward SKUs that combine speed, capacity, ecosystem fit, and
            design — not just unit volume of basic packs.
          </p>
          <List
            items={[
              'Fast-charging standards (PD, high-watt USB-C) and GaN are table stakes in mid and premium tiers.',
              'Large-capacity banks (e.g. 20,000 mAh class) remain a high-volume band; differentiation is speed, ports, display, and weight — not mAh alone.',
              'MagSafe and magnetic attach are a faster-growing slice of the Apple-adjacent opportunity than generic USB-A backup batteries.',
              'Distribution: e-commerce dominates research and comparison; retail still drives impulse, gift, and ecosystem adjacency (including Apple retail for high-trust buyers).',
            ]}
          />
        </Section>

        <Section id="implications-product" title="Product &amp; portfolio implications">
          <List
            items={[
              'Hero SKUs should answer a clear job: travel, desk, or pocket — and say so on pack and PDP, not only in spec tables.',
              'Lead comparison pages with lifestyle + reliability + certification; put speeds and feeds behind tabs or secondary bullets for broad audiences.',
              'Rationalize the long tail: fewer overlapping capacities; invest in clarity and reviews on hero listings (especially Amazon).',
              'Where accurate, make Apple and charging-protocol compatibility obvious (MagSafe-native, PD wattage, multi-device in one flow).',
            ]}
          />
        </Section>

        <Section id="deck-to-now" title="From 2024 insights to a 2026 lens">
          <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
            <table className="w-full min-w-[520px] text-left text-[14px]">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800">
                  <th className="px-4 py-3 font-semibold text-neutral-900 dark:text-neutral-100">
                    2024 study theme
                  </th>
                  <th className="px-4 py-3 font-semibold text-neutral-900 dark:text-neutral-100">
                    2026 lens
                  </th>
                </tr>
              </thead>
              <tbody className="text-neutral-700 dark:text-neutral-300">
                <tr className="border-b border-neutral-100 dark:border-neutral-800/80">
                  <td className="px-4 py-3 align-top">Price ceiling low for many buyers</td>
                  <td className="px-4 py-3 align-top">
                    Still true in mass — willingness to pay rises when you bundle travel + multi-port +
                    speed + safety into one justified SKU; avoid racing only on lowest $/mAh.
                  </td>
                </tr>
                <tr className="border-b border-neutral-100 dark:border-neutral-800/80">
                  <td className="px-4 py-3 align-top">“Tech specs” niche</td>
                  <td className="px-4 py-3 align-top">
                    Specs matter in comparison and premium tiers; lead with lifestyle, reliability, and
                    ecosystem fit for broad segments.
                  </td>
                </tr>
                <tr className="border-b border-neutral-100 dark:border-neutral-800/80">
                  <td className="px-4 py-3 align-top">Apple retail &amp; brand halo</td>
                  <td className="px-4 py-3 align-top">
                    Still critical for high-trust Apple buyers; add MagSafe / magnetic and clear
                    compatibility story where products support it.
                  </td>
                </tr>
                <tr className="border-b border-neutral-100 dark:border-neutral-800/80">
                  <td className="px-4 py-3 align-top">Social &amp; influence</td>
                  <td className="px-4 py-3 align-top">
                    Favor short-form “real day” setups — commute, desk, travel, family — over generic
                    lifestyle only; match music, sports, and place to bullseye tastes where you
                    segment media.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 align-top">Amazon ubiquity</td>
                  <td className="px-4 py-3 align-top">
                    Unchanged: competitive hero SKUs, tight review management, and compliant listings
                    beat catalog breadth alone.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        <Section id="channels" title="Channel &amp; GTM">
          <List
            items={[
              'Amazon: primary research and comparison; invest in hero ASINs, A+ content, review response, and compliance — not infinite SKU sprawl.',
              'Apple retail & ecosystem: align assortment and messaging with how high-trust Apple buyers shop; clarity beats jargon.',
              'DTC / owned: use for story, bundles, and loyalty — not necessarily to replicate marketplace price pressure.',
            ]}
          />
        </Section>

        <Section id="creative" title="Creative &amp; messaging">
          <List
            items={[
              'Lead with jobs-to-be-done: “one flight,” “whole desk,” “pocket backup” — then support with PD wattage, ports, and compatibility.',
              'Build modular proof: certification marks, airline-friendly where true, warranty — especially vs. gray-market listings.',
              'Short-form video: real environments and multi-device moments; avoid spec-only montages for prospecting.',
            ]}
          />
        </Section>

        <Section id="research-agenda" title="What to validate next">
          <p className="mb-4 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            A focused 2026 pulse beats re-reading a static deck. Prioritize:
          </p>
          <List
            items={[
              'Attachment: MagSafe / magnetic vs. cable-only consideration and price bands among iPhone-primary buyers.',
              'Channel mix: Amazon vs. Apple vs. DTC — share of wallet and consideration drivers for mophie vs. named competitors.',
              'Price bands: acceptable price ceilings for hero travel and desk SKUs — not just category minimums.',
              'Brand: unaided and aided consideration vs. Anker, Belkin, Apple, and strong Amazon-native brands in your priority categories.',
            ]}
          />
          <p className="mt-6 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            Optional: lightweight quant + retail / PDP scrape on top of internal sell-through — fastest
            path to update targeting without a full re-segmentation.
          </p>
        </Section>

        <Section id="legacy-segmentation" title="Prior segmentation snapshot (July 2024)">
          <p className="mb-6 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            The original study combined qual (96 participants in discussion boards) and US quant
            (4,036 smartphone-based accessory users). Six market segments plus two bullseye targets
            were defined; tiering (unattractive → halo → hero → bullseye) still informs where to{' '}
            <em>under-invest</em> vs. <em>double down</em> — re-validate before major media or NPD bets.
          </p>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Six segments (illustrative mix — see full research files)
          </p>
          <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['Low-Tech Laggards', 'Unattractive'],
              ['Cautious Chargers', 'Unattractive'],
              ['Eccentric Energizers', 'Halo'],
              ['Emerging Loaders', 'Halo'],
              ['Power Rangers', 'Hero'],
              ['Juice Junkies', 'Hero'],
            ].map(([name, tier]) => (
              <div
                key={name}
                className="rounded-lg border border-neutral-200 bg-white px-4 py-3 dark:border-neutral-800 dark:bg-neutral-950"
              >
                <p className="font-semibold text-neutral-900 dark:text-neutral-100">{name}</p>
                <p className="mt-1 text-xs text-neutral-500">{tier}</p>
              </div>
            ))}
          </div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Bullseye targets (north-star audiences)
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {['Modern Nomad', 'Urban Creative'].map((name) => (
              <div
                key={name}
                className="rounded-lg border-2 border-neutral-900 bg-neutral-50 px-4 py-4 dark:border-neutral-100 dark:bg-neutral-900/50"
              >
                <p className="font-semibold text-neutral-900 dark:text-neutral-100">{name}</p>
                <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">
                  Prioritize insights, creative, and distribution tests against these profiles first.
                </p>
              </div>
            ))}
          </div>
        </Section>

        <footer className="mt-16 border-t border-neutral-200 pt-10 dark:border-neutral-800">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            This page synthesizes public category direction and internal strategy; it does not replace
            proprietary research files or financial forecasts.
          </p>
        </footer>
      </div>
    </Page>
  )
}
