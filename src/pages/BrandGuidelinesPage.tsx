import { useEffect } from 'react'
import { List } from '../components/List'
import { Page } from '../components/Page'
import { Section } from '../components/Section'
import { useSectionSpy } from '../hooks/useSectionSpy'

const SECTION_LINKS = [
  { id: 'purpose', label: 'Purpose' },
  { id: 'foundation', label: 'Keep from prior book' },
  { id: 'observed-issues', label: 'Observed issues' },
  { id: 'strategic-shift', label: 'Strategic shift' },
  { id: 'logo-type-color', label: 'Logo, type & color' },
  { id: 'imagery', label: 'Imagery & motion' },
  { id: 'digital-ui', label: 'Digital & UI' },
  { id: 'patterns-icons-voice', label: 'Patterns & voice' },
  { id: 'operationalize', label: 'Operationalize' },
  { id: 'summary', label: 'Summary' },
] as const

const SECTION_IDS = SECTION_LINKS.map((l) => l.id)

const OBSERVED_ISSUES: { title: string; body: string }[] = [
  {
    title: 'Brand has not been brought to life digitally',
    body:
      'Brand work exists but has not been translated into website, marketing, or digital experiences — inconsistency and weak cohesion.',
  },
  {
    title: 'Does not feel like a premium brand',
    body:
      'Misaligned with expectations for products in the Apple ecosystem; visual and experiential quality undervalues the product; reads mid-tier.',
  },
  {
    title: 'Confused visual direction',
    body:
      'Feels like outdoor (Patagonia-style) or lifestyle blanket (Rumpl-style) rather than consumer electronics and tech/lifestyle positioning.',
  },
  {
    title: 'Photography feels generic and undifferentiated',
    body:
      'Stock-like visuals, overused compositions (e.g. products on rocks), no distinctive signature style.',
  },
  {
    title: 'Product is not the hero',
    body:
      'Products lost in busy scenes; props and environments compete; weak hierarchy reduces perceived value.',
  },
  {
    title: 'Overuse of lifestyle without purpose',
    body:
      'Lifestyle feels forced; does not reflect real usage context; adds noise instead of clarity.',
  },
  {
    title: 'Color palette feels off-brand',
    body:
      'Some colors unnecessary or misaligned; certain tones read wellness/spa or soft lifestyle vs. premium tech.',
  },
  {
    title: 'Typography direction feels misaligned',
    body:
      'Font choices do not reinforce consumer electronics; too soft; lacks clarity, precision, and authority.',
  },
  {
    title: 'Logo / mark feels unbalanced',
    body:
      'Concerns around altered letterforms (e.g. “E”); feels unstable or unintentionally distorted; undermines confidence.',
  },
  {
    title: 'Iconography lacks systemization',
    body:
      'Inconsistent application; scalability unclear; no governing system.',
  },
  {
    title: 'Patterns and visual elements lack impact',
    body:
      'Generic, unmemorable; do not meaningfully reinforce identity.',
  },
  {
    title: 'Website feels like a catalog, not an experience',
    body:
      'Listings dominate over storytelling; lacks immersion, interaction, and product exploration.',
  },
  {
    title: 'Product imagery quality issues',
    body:
      'Fuzzy or low resolution; improper scaling; hurts product and brand perception.',
  },
  {
    title: 'UI elements feel dated',
    body:
      'e.g. overly rounded buttons; overall interface lacks modern refinement.',
  },
  {
    title: 'Lack of clear art direction',
    body:
      'No unified standard for photography, video, and composition — inconsistent outputs and mediocre assets.',
  },
  {
    title: 'Weak differentiation',
    body:
      'Visual and experiential cues are common and interchangeable; no clear signature.',
  },
  {
    title: 'Product value is not elevated',
    body:
      'Presentation does not justify premium positioning or create desire; product feels secondary.',
  },
  {
    title: 'Brand feels “muddy”',
    body:
      'Lacks clarity, focus, and intentionality; competing directions dilute perception.',
  },
]

export function BrandGuidelinesPage() {
  const activeId = useSectionSpy(SECTION_IDS)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <Page activeId={activeId} links={SECTION_LINKS}>
      <div className="mx-auto max-w-[900px] px-0 py-2 lg:py-0">
        <header className="mb-14">
          <p className="mb-2 text-sm font-semibold text-neutral-500 dark:text-neutral-400">
            Draft · Brand system
          </p>
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-neutral-900 lg:text-4xl dark:text-neutral-50">
            Mophie brand guidelines — next direction
          </h1>
          <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            Working draft for the refresh: it builds on the existing guidelines document (purpose, voice,
            layered layout, product-render discipline) and explicitly corrects observed gaps in digital
            execution, category fit, and system rigor. Updated April 2026.
          </p>
        </header>

        <Section id="purpose" title="Purpose">
          <div className="space-y-4 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            <p>
              This page aligns creative, UX, and marketing on a single premium{' '}
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                consumer-electronics
              </strong>{' '}
              expression — especially for buyers who live in the Apple ecosystem — without abandoning
              Mophie’s core story: reliable power, mobility without compromise, and direct, trustworthy
              communication.
            </p>
            <p>
              The prior book is the baseline; this document states what to{' '}
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">keep</strong>, what to{' '}
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">fix</strong>, and how
              decisions show up in digital, photography, and UI.
            </p>
          </div>
        </Section>

        <Section id="foundation" title="What we keep from the prior guidelines">
          <List
            items={[
              'Purpose & narrative: power that empowers; mobility without compromise; “Power on” as the atomic line when used with discipline.',
              'Audience truth: Urban Creative and high–Apple-ownership segments remain the strategic core — creative and digital must feel native to that expectation set.',
              'Wordmark intent: precision-crafted letterforms and the “cradle” detail tied to charging — retained as concept; execution must be audited for stability and digital performance.',
              'Layout logic: layered stacks (background / content / headline plane) and product containers as long as product remains the focal plane — not decoration competing with SKU.',
              'Product rendering: three-point lighting, rim for edge definition, orthographic front/side/back plus controlled isometric for PDPs; alpha-capable pipelines for flexible backgrounds.',
              'Voice: brief, clear, active; clear beats clever; benefits readers can picture — tighten metaphors that drift outdoor or generic lifestyle.',
              'Packaging principle: minimal front panel, clear hierarchy, product-forward — same hierarchy rules apply to web heroes and PLPs.',
            ]}
          />
        </Section>

        <Section id="observed-issues" title="Observed issues (current state)">
          <p className="mb-8 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            The list below is the audit input. New rules in this document are written to address these
            gaps directly.
          </p>
          <ol className="list-none space-y-6">
            {OBSERVED_ISSUES.map((issue, index) => (
              <li key={issue.title} className="flex gap-4 text-[15px] leading-relaxed">
                <span
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-xs font-semibold text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
                  aria-hidden
                >
                  {index + 1}
                </span>
                <div>
                  <p className="font-semibold text-neutral-900 dark:text-neutral-100">{issue.title}</p>
                  <p className="mt-1 text-neutral-600 dark:text-neutral-400">{issue.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 rounded-xl border border-neutral-200/90 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
              Summary
            </p>
            <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
              The current brand suffers from lack of{' '}
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">execution</strong>, lack
              of <strong className="font-semibold text-neutral-900 dark:text-neutral-100">hierarchy</strong>,
              lack of{' '}
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">differentiation</strong>
              , and lack of <strong className="font-semibold text-neutral-900 dark:text-neutral-100">system</strong>
              — so a strong product is presented in a way that does not reflect its value.
            </p>
          </div>
        </Section>

        <Section id="strategic-shift" title="Strategic shift">
          <div className="space-y-6 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            <p>
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">Category:</strong>{' '}
              Read as premium <em>consumer electronics</em> and ecosystem accessories — not outdoor apparel,
              not generic “soft lifestyle” DTC. Materials may be warm; the <em>attitude</em> is precise,
              engineered, and calm.
            </p>
            <p>
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">Signature:</strong>{' '}
              Differentiation comes from disciplined product focus, lighting, and interaction (how charge
              state, ports, and MagSafe behavior are shown) — not from scenic novelty.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              {
                label: 'Execution',
                text: 'Website, CRM, social, and retail digital must ship from the same tokenized system — no “PDF-only” brand.',
              },
              {
                label: 'Hierarchy',
                text: 'Every layout resolves to one hero: the product (or one clear human–product moment). Everything else supports.',
              },
              {
                label: 'Differentiation',
                text: 'Ownable look = controlled environments, lighting recipe, and motion grammar — not interchangeable stock scenes.',
              },
              {
                label: 'System',
                text: 'Color, type, logo, icons, and patterns are specified for scale — with forbidden defaults (e.g. vague lifestyle collage, decorative pattern floods without product).',
              },
            ].map((card) => (
              <li
                key={card.label}
                className="rounded-xl border border-neutral-200/90 bg-neutral-50/80 p-5 dark:border-neutral-800 dark:bg-neutral-900/40"
              >
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  {card.label}
                </p>
                <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {card.text}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="logo-type-color" title="Logo, typography & color">
          <div className="space-y-6">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                Logo
              </p>
              <List
                items={[
                  'Freeze a single master wordmark (vector) for web and marketing; export at defined sizes with hinting checked on retina.',
                  'Audit letterforms for optical balance — especially any glyph that reads “tweaked” or unstable; adjust for confidence, not novelty.',
                  'Clear space: maintain minimum isolation; never crowd the mark with patterns or accents.',
                  'Do not combine graphic accents with the logo in the same lockup zone (consistent with prior rules — enforce digitally).',
                ]}
              />
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                Typography
              </p>
              <List
                items={[
                  'Primary family remains a variable grotesque (e.g. Area Variable) but UI and marketing must use a strict scale: display / headline / body / label — no ad-hoc soft weights for interface chrome.',
                  'Prioritize legibility and authority in product and spec content; avoid lifestyle-forward weights where precision is required.',
                  'Stroke-on-type only where the prior book allows (large graphic headlines), center-aligned stroke — never for UI labels.',
                ]}
              />
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                Color
              </p>
              <List
                items={[
                  'Retain a neutral, restrained foundation (graphite through mist/stone) for premium calm — but cut tones that read spa/wellness or decorative pastel as primary brand carriers.',
                  'Introduce at most one intentional accent for digital actions and highlights; test contrast for accessibility (WCAG) on all core templates.',
                  'Avoid high-contrast “gaming” neon; avoid muddy low-contrast text on warm backgrounds.',
                ]}
              />
            </div>
          </div>
        </Section>

        <Section id="imagery" title="Imagery & motion">
          <List
            items={[
              'Single art-direction brief owns lighting, set, lens, and color grade — all shoots and CG obey it.',
              'Hero imagery: product-first; environments minimal and controlled; no default “rocks / trail / campfire” shorthand.',
              'Lifestyle: use only when it shows a credible usage context (desk, travel, bag, workspace) — one story per frame; no generic “adventure” filler.',
              'Campaign vs. always-on: preserve the distinction from the prior book; campaign may be bolder but must still read CE, not fashion editorial unrelated to the device.',
              'Technical bar: full-res masters; crisp product plane; consistent export sizes; no upscaled soft assets on PDPs.',
              'Video: short loops that explain benefit (charge rate, attach, port layout) — motion adds clarity, not distraction.',
            ]}
          />
        </Section>

        <Section id="digital-ui" title="Digital experience & UI">
          <List
            items={[
              'Website is the flagship experience: story, education, and commerce interleave — PLPs are not the only destination.',
              'Product pages are the canonical template: story block, proof (specs), gallery with orthographic discipline, compatibility — validated per SKU.',
              'UI components follow a modern, restrained system: consistent radii grid (avoid dated “pill everything” as the only shape language), clear states, fast feedback.',
              'Iconography: one grid (e.g. 24px), consistent stroke; icons support scanning; copy carries meaning.',
              'Performance and sharpness are brand: lazy-load without blur artifacts; retina assets for heroes.',
            ]}
          />
        </Section>

        <Section id="patterns-icons-voice" title="Patterns, accents & voice">
          <List
            items={[
              'Patterns (spark, charge, power-on): use sparingly as texture tied to narrative — not generic wallpaper behind unrelated lifestyle.',
              'Accents: at most one per layout; never tie to logo lockup; opposite corner placement when possible.',
              'Voice stays direct and active; reward clarity over wanderlust metaphors that sound like travel apparel.',
              'Headlines may be provocative only when tied to a concrete product truth — not vague inspiration.',
            ]}
          />
        </Section>

        <Section id="operationalize" title="Operationalize">
          <p className="mb-8 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            Turn this document into shipped reality:
          </p>
          <ol className="list-none space-y-8">
            {[
              {
                title: 'Single art-direction brief',
                body:
                  'One source for lighting, background, crop, hero angle, and banned clichés — aligns photography, CG, and retail displays.',
              },
              {
                title: 'Design tokens first',
                body:
                  'Palette roles, type scale, radii, spacing, and icon grid before more templates.',
              },
              {
                title: 'Logo as a tracked asset',
                body:
                  'Versioned SVGs, clear space, minimum sizes, and approval for any letterform change.',
              },
              {
                title: 'Product page as the canonical layout',
                body:
                  'Story + specs + gallery hierarchy proven on real SKUs; other pages inherit components from this spine.',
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
                  <h3 className="mb-2 font-semibold text-neutral-900 dark:text-neutral-100">{item.title}</h3>
                  <p className="text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="summary" title="Summary">
          <p className="text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            Mophie’s next brand system should feel at home next to premium devices:{' '}
            <strong className="font-semibold text-neutral-900 dark:text-neutral-100">intentional</strong>,{' '}
            <strong className="font-semibold text-neutral-900 dark:text-neutral-100">product-centered</strong>, and{' '}
            <strong className="font-semibold text-neutral-900 dark:text-neutral-100">systematically executed</strong>{' '}
            across web and campaigns. The prior guidelines supply craft and narrative; this direction
            removes category confusion, tightens digital execution, and elevates hierarchy so perceived value
            matches the product.
          </p>
        </Section>
      </div>
    </Page>
  )
}
