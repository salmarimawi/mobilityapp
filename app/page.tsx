import { ArrowRight, ExternalLink } from 'lucide-react';

type Section = {
  id: string;
  number: string;
  title: string;
  description: string;
  href: string;
  external?: boolean;
};

const sections: Section[] = [
  {
    id: 'personas',
    number: '01',
    title: 'User Personas',
    description: "Profiles, behaviors, and motivations of the people we're designing for.",
    href: '#personas',
  },
  {
    id: 'sitemap',
    number: '02',
    title: 'Sitemap',
    description: 'Every screen, every flow. The complete information architecture.',
    href: '#sitemap',
  },
  {
    id: 'features',
    number: '03',
    title: 'Features',
    description: "What Rehal does, why it matters, and what's next.",
    href: '#features',
  },
  {
    id: 'wireframes',
    number: '04',
    title: 'Wireframes',
    description: 'The interactive prototype that informed the design system.',
    href: 'http://localhost:8000',
    external: true,
  },
];

const featured: Section = {
  id: 'design-system',
  number: '05',
  title: 'Design System',
  description: 'Tokens, components, and primitives that power Rehal — the visual system this presentation is built on.',
  href: '#design-system',
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-8 py-5">
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-foreground" aria-hidden="true" />
            <span className="text-base font-semibold tracking-tight">Rehal</span>
          </div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Design System Presentation
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-8">
        {/* Spotlight Hero */}
        <section className="grid gap-16 py-24 lg:grid-cols-[2fr_3fr] lg:items-center lg:py-32">
          {/* Phone mockup placeholder (left) */}
          <div className="flex items-center justify-center order-2 lg:order-1">
            <div className="relative">
              <div className="aspect-[9/19] w-full max-w-[280px] rounded-[2.5rem] border border-border bg-muted/40 p-[6px] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.18),0_0_0_1px_rgb(0_0_0/0.04)]">
                <div className="flex h-full w-full flex-col items-center justify-center rounded-[2.1rem] border border-border/70 bg-background">
                  {/* notch */}
                  <div className="absolute left-1/2 top-3 h-5 w-24 -translate-x-1/2 rounded-full bg-foreground/95" aria-hidden="true" />
                  <div className="text-center px-6">
                    <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      Mockup
                    </div>
                    <div className="text-xs text-muted-foreground/70">
                      iPhone preview
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content (right) */}
          <div className="flex flex-col gap-7 order-1 lg:order-2">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <span className="inline-block h-px w-8 bg-foreground/40" aria-hidden="true" />
              Ride-hailing · Multi-modal
            </div>

            <div>
              <h1 className="text-7xl font-bold leading-[0.95] tracking-[-0.04em] lg:text-8xl">
                Rehal
              </h1>
              <p className="mt-5 text-2xl font-medium leading-snug tracking-tight">
                One ride. Every mode. Picked for you.
              </p>
            </div>

            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              Compare taxi, limo and public transport for the same trip. Pick fast, pick cheap, or pick premium — Rehal brings every mode into a single decision.
            </p>

            <div className="flex flex-wrap gap-3 pt-3">
              <a
                href="http://localhost:8000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
              >
                View Prototype
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#sections"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground/60 hover:bg-muted/40"
              >
                Explore Design System
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Section divider */}
        <div className="border-t border-border" id="sections" />

        {/* Sections */}
        <section className="py-24">
          <div className="mb-14 max-w-2xl">
            <div className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <span className="inline-block h-px w-8 bg-foreground/40" aria-hidden="true" />
              Explore
            </div>
            <h2 className="text-5xl font-bold tracking-[-0.03em] leading-tight">
              Inside this design
            </h2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Five sections covering the full picture — who we&apos;re building for, what we&apos;re building, how it&apos;s structured, and the design system underneath it all.
            </p>
          </div>

          {/* Cards: 2-column grid for first 4 */}
          <div className="grid gap-5 lg:grid-cols-2">
            {sections.map((section) => (
              <SectionCard key={section.id} section={section} />
            ))}
          </div>

          {/* Featured Design System card — full width */}
          <div id="design-system" className="mt-5 scroll-mt-20">
            <SectionCard section={featured} featured />
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-10 text-center">
          <p className="text-xs text-muted-foreground">
            Rehal · <time dateTime="2026">2026</time> · Internal presentation
          </p>
        </footer>
      </main>
    </div>
  );
}

function SectionCard({ section, featured = false }: { section: Section; featured?: boolean }) {
  const isExternal = section.external ?? false;
  const Icon = isExternal ? ExternalLink : ArrowRight;

  return (
    <a
      href={section.href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      aria-label={`${section.title}${isExternal ? ' (opens in new window)' : ''}`}
      className={`group relative flex flex-col rounded-xl border border-border bg-card p-8 transition-all hover:border-foreground/50 hover:shadow-[0_4px_20px_-8px_rgb(0_0_0/0.08)] ${
        featured ? 'min-h-[200px] lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-10' : 'min-h-[180px]'
      }`}
    >
      <div className={featured ? 'flex-1' : ''}>
        <div className="mb-4 font-mono text-xs tracking-[0.18em] text-muted-foreground">
          {section.number}
        </div>
        <h3
          className={`font-bold tracking-[-0.02em] leading-tight ${
            featured ? 'text-4xl' : 'text-2xl'
          }`}
        >
          {section.title}
        </h3>
        <p
          className={`mt-3 leading-relaxed text-muted-foreground ${
            featured ? 'text-base max-w-xl' : 'text-sm'
          }`}
        >
          {section.description}
        </p>
      </div>

      <div
        className={`mt-6 flex items-center gap-2 text-sm font-medium text-foreground transition-transform group-hover:translate-x-1 ${
          featured ? 'lg:mt-0 lg:flex-shrink-0' : 'self-end'
        }`}
      >
        {featured && <span>Explore</span>}
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
    </a>
  );
}
