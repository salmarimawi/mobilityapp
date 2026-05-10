'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Sidebar IA — flat list of categories (Color, Typography, ...) and a
// trailing Foundations link for the curious. The 3-tier structure (foundation →
// alias → mapped) lives behind the click-to-reveal interaction on each token,
// not in the navigation.
const SECTIONS: { href: string; label: string }[] = [
  { href: '/design-system/overview',    label: 'Overview' },
  { href: '/design-system/colours',     label: 'Colours' },
  { href: '/design-system/typography',  label: 'Typography' },
  { href: '/design-system/sizing',      label: 'Sizing' },
  { href: '/design-system/patterns',    label: 'Patterns' },
  // 'Components' temporarily hidden — page still exists at
  // /design-system/components, just not linked from the sidebar.
];

// (Foundations page dropped — consumers don't need the raw inventory layer.
// The CSS file at app/tokens.generated.css remains the source-of-truth
// reference for design-system maintainers.)

export function DocsSidebar() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <aside className="sticky top-0 flex h-screen w-60 flex-shrink-0 flex-col border-r border-border bg-background">
      <div className="px-6 py-7">
        <Link href="/design-system" className="block">
          <div
            className="text-lg font-semibold tracking-tight"
            style={{ fontFamily: 'var(--font-heading), system-ui, sans-serif' }}
          >
            Rehal
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Design System
          </div>
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        <ul className="flex flex-col gap-px">
          {SECTIONS.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className={`block rounded-md px-3 py-1.5 text-sm transition-colors ${
                  isActive(s.href)
                    ? 'bg-foreground text-background'
                    : 'text-foreground/70 hover:bg-muted hover:text-foreground'
                }`}
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>

      </nav>

    </aside>
  );
}
