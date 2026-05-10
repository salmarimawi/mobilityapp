'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';
import { TOKENS, tokenByCssVar } from '@/lib/tokens-manifest';
import { PageHeading, SubHeading } from '@/components/docs/section-heading';
import { RoleBlock } from '@/components/docs/role-block';
import { StatusDemo } from '@/components/docs/status-demo';
import { MappingTable, type MappingRow } from '@/components/docs/mapping-table';

// Use-case mappings — Title / Description / Token / Mapping (which neutral
// it routes through) / Preview. The preview re-renders on theme change.
// Status mappings — 8 rows. Two tokens per state: foreground (text + icon)
// and background. Same in both themes — values flip via .dark in globals.css.
const STATUS_MAPPINGS: MappingRow[] = [
  { title: 'Success', description: 'Foreground', cssVar: '--success-fg' },
  { title: 'Success', description: 'Background', cssVar: '--success-bg' },
  { title: 'Warning', description: 'Foreground', cssVar: '--warning-fg' },
  { title: 'Warning', description: 'Background', cssVar: '--warning-bg' },
  { title: 'Error',   description: 'Foreground', cssVar: '--error-fg' },
  { title: 'Error',   description: 'Background', cssVar: '--error-bg' },
  { title: 'Info',    description: 'Foreground', cssVar: '--info-fg' },
  { title: 'Info',    description: 'Background', cssVar: '--info-bg' },
];

const TEXT_MAPPINGS: MappingRow[] = [
  { title: 'Headline',  description: 'Top-level page and card titles',     cssVar: '--text-headline',  neutralIndex: 5 },
  { title: 'Body',      description: 'Default paragraph and content text', cssVar: '--text-body',      neutralIndex: 4 },
  { title: 'Caption',   description: 'Small print — T&C, footnotes',       cssVar: '--text-caption',   neutralIndex: 3 },
  { title: 'On action', description: 'Text on top of an action surface',   cssVar: '--text-on-action', neutralIndex: 5 },
  { title: 'Disabled',  description: 'Disabled state',                     cssVar: '--text-disabled',  neutralIndex: 3 },
];

const SURFACE_MAPPINGS: MappingRow[] = [
  { title: 'Page', description: 'Default page background', cssVar: '--surface-page', neutralIndex: 1 },
];

const ICON_MAPPINGS: MappingRow[] = [
  { title: 'Primary',   description: 'Default icon colour',  cssVar: '--icon-primary',   neutralIndex: 5 },
  { title: 'Secondary', description: 'De-emphasised icons',  cssVar: '--icon-secondary', neutralIndex: 3 },
];

const BORDER_MAPPINGS: MappingRow[] = [
  { title: 'Primary', description: 'Default border / divider', cssVar: '--border-primary', neutralIndex: 2 },
];

const ACCENTS = [
  { cssVar: '--accent-sky',  name: 'Sky' },
  { cssVar: '--accent-lime', name: 'Lime' },
  { cssVar: '--accent-mint', name: 'Mint' },
  { cssVar: '--accent-pink', name: 'Pink' },
];

function AccentCard({ cssVar, name }: { cssVar: string; name: string }) {
  const [hex, setHex] = useState<string>('');
  useEffect(() => {
    const v = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
    setHex(expandHex(v));
  }, [cssVar]);

  // Contrasting text colour for the in-swatch overlay.
  const textColor = (() => {
    if (!hex) return 'rgba(0,0,0,0.9)';
    const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
    if (!m) return 'rgba(0,0,0,0.9)';
    const r = parseInt(m[1], 16) / 255;
    const g = parseInt(m[2], 16) / 255;
    const b = parseInt(m[3], 16) / 255;
    // Quick luminance approximation — good enough for picking text colour.
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return lum > 0.55 ? 'rgba(0,0,0,0.9)' : 'rgba(255,255,255,0.95)';
  })();

  return (
    <div>
      <div
        className="relative aspect-square w-full rounded-lg border border-border/70"
        style={{ background: `var(${cssVar})` }}
      >
        <div className="absolute bottom-3 left-3 flex flex-col gap-0.5" style={{ color: textColor }}>
          <span className="font-mono text-[11px] font-bold tracking-tight">{hex.toLowerCase()}</span>
          <span className="font-mono text-[11px] font-bold tracking-tight">{cssVar}</span>
        </div>
      </div>
      <div className="mt-3">
        <div
          className="font-bold leading-tight tracking-tight"
          style={{
            fontFamily: 'var(--font-heading), system-ui, sans-serif',
            fontSize: 'var(--text-heading-h2)',
          }}
        >
          {name}
        </div>
      </div>
    </div>
  );
}

// Expand 3-char hex shorthand (#abc) → 6-char form (#aabbcc).
function expandHex(hex: string): string {
  if (!hex) return '';
  const m = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(hex);
  if (m) return `#${m[1]}${m[1]}${m[2]}${m[2]}${m[3]}${m[3]}`;
  return hex;
}

// Five positional neutrals — they swap with theme. Position 1 is always
// closest to page background, position 5 is always highest contrast.
const NEUTRAL_SHADES = [
  { cssVar: '--neutral-1', label: 'Neutral 1' },
  { cssVar: '--neutral-2', label: 'Neutral 2' },
  { cssVar: '--neutral-3', label: 'Neutral 3' },
  { cssVar: '--neutral-4', label: 'Neutral 4' },
  { cssVar: '--neutral-5', label: 'Neutral 5' },
];

function NeutralCard({ cssVar, label }: { cssVar: string; label: string }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [hex, setHex] = useState<string>('');
  const isDark = mounted && resolvedTheme === 'dark';

  useEffect(() => setMounted(true), []);
  // Re-read on theme change so the displayed hex matches whichever mode
  // is currently active.
  useEffect(() => {
    if (!mounted) return;
    const v = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
    setHex(expandHex(v));
  }, [cssVar, resolvedTheme, mounted]);

  return (
    <div>
      <div
        className="relative aspect-square w-full rounded-lg border border-border/70"
        style={{ background: `var(${cssVar})` }}
      >
        {/* mix-blend-mode: difference inverts the swatch colour, so the hex
            and class name are always maximally readable regardless of bg. */}
        <div
          className="absolute bottom-3 left-3 flex flex-col gap-0.5"
          style={{ color: '#FFFFFF', mixBlendMode: 'difference' }}
        >
          <span className="font-mono text-[10px] font-bold tracking-tight">
            {hex.toLowerCase()}
          </span>
          <span className="flex items-center gap-1 font-mono text-[10px] font-bold tracking-tight">
            {isDark ? (
              <Moon className="h-2.5 w-2.5" aria-label="dark mode" />
            ) : (
              <Sun className="h-2.5 w-2.5" aria-label="light mode" />
            )}
            {cssVar}
          </span>
        </div>
      </div>
      <div
        className="mt-3 font-bold leading-tight tracking-tight"
        style={{
          fontFamily: 'var(--font-heading), system-ui, sans-serif',
          fontSize: 'var(--text-heading-h4)',
        }}
      >
        {label}
      </div>
    </div>
  );
}

function NeutralsScale() {
  return (
    <div className="mb-12 grid grid-cols-5 gap-4">
      {NEUTRAL_SHADES.map((n) => (
        <NeutralCard key={n.cssVar} cssVar={n.cssVar} label={n.label} />
      ))}
    </div>
  );
}

export default function ColoursPage() {
  return (
    <>
      <PageHeading title="Colours" />

      <SubHeading title="Brand" />
      <div className="mb-14 grid grid-cols-2 gap-6">
        <RoleBlock role="Primary"   defaultCssVar="--primary"   scaleHue="yellow" />
        <RoleBlock role="Secondary" defaultCssVar="--secondary" scaleHue="purple" />
      </div>

      <SectionDivider />

      <SubHeading title="Accents" />
      <div className="mb-14 grid grid-cols-4 gap-4">
        {ACCENTS.map((a) => (
          <AccentCard key={a.cssVar} {...a} />
        ))}
      </div>

      <SectionDivider />

      <SubHeading title="Neutrals" />
      <NeutralsScale />

      <SectionDivider />

      {/* Status — one visual demo per state showing surface + text + icon together. */}
      <PageHeading title="Status" />
      <div className="mb-14">
        <StatusDemo
          state="Success"
          bgCssVar="--success-bg"
          fgCssVar="--success-fg"
          message="Payment confirmed. Receipt sent to your email."
        />
        <StatusDemo
          state="Warning"
          bgCssVar="--warning-bg"
          fgCssVar="--warning-fg"
          message="Your subscription expires in 3 days."
        />
        <StatusDemo
          state="Error"
          bgCssVar="--error-bg"
          fgCssVar="--error-fg"
          message="Card declined. Please try a different payment method."
        />
        <StatusDemo
          state="Info"
          bgCssVar="--info-bg"
          fgCssVar="--info-fg"
          message="A driver is on the way — ETA 4 minutes."
        />
      </div>

      <div className="mb-12">
        <MappingTable rows={STATUS_MAPPINGS} />
      </div>

      <SectionDivider />

      <PageHeading title="Use cases" />

      <SubHeading title="Text" />
      <div className="mb-8">
        <MappingTable rows={TEXT_MAPPINGS} />
      </div>

      <SubHeading title="Surface" />
      <div className="mb-8">
        <MappingTable rows={SURFACE_MAPPINGS} />
      </div>

      <SubHeading title="Icon" />
      <div className="mb-8">
        <MappingTable rows={ICON_MAPPINGS} />
      </div>

      <SubHeading title="Border" />
      <div className="mb-8">
        <MappingTable rows={BORDER_MAPPINGS} />
      </div>
    </>
  );
}

function SectionDivider() {
  return <hr className="my-14 border-t border-border/60" aria-hidden="true" />;
}
