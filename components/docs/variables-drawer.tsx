'use client';

import { useEffect, useState } from 'react';
import { X, Palette } from 'lucide-react';
import { TOKENS } from '@/lib/tokens-manifest';

/**
 * Slide-in side drawer that reveals the foundation scale for a hue
 * (e.g. all yellow shades 100..900). Used by the Primary and Secondary
 * role blocks — clicked via the "variables →" chip.
 */
export function VariablesDrawer({
  hue,
  roleCssVar,
  aliasTarget,
  onClose,
}: {
  hue: string;
  /** Optional — if provided, drawer header shows the role declaration. */
  roleCssVar?: string;
  aliasTarget?: string | null;
  onClose: () => void;
}) {
  // Esc key closes the drawer.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Show shades up to 800 (skip 900 — too dark to be useful in product UI).
  const tokens = TOKENS.filter(
    (t) =>
      t.tier === 'brand' &&
      t.path[0] === 'color' &&
      t.path[1] === hue &&
      t.path[2] !== '900'
  );

  return (
    <>
      <div
        className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-label={`${hue} variables`}
        className="fixed right-0 top-0 z-40 flex h-screen w-[440px] flex-col border-l border-border bg-card"
      >
        <header className="flex items-center justify-between border-b border-border px-6 py-5">
          <div
            className="font-bold"
            style={{
              fontFamily: 'var(--font-heading), system-ui, sans-serif',
              fontSize: 'var(--text-heading-h2)',
            }}
          >
            {hue}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-foreground/50 hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto">
          {tokens.map((t) => (
            <ScaleRow key={t.cssVar} cssVar={t.cssVar} step={t.path[2]} />
          ))}
        </div>
      </aside>
    </>
  );
}

function ScaleRow({ cssVar, step }: { cssVar: string; step: string }) {
  const [hex, setHex] = useState('');
  useEffect(() => {
    const v = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
    setHex(expandHex(v));
  }, [cssVar]);

  return (
    <div className="grid grid-cols-[1fr_1fr] items-center gap-4 border-b border-border/60 px-6 py-3.5">
      <div className="flex items-center gap-3">
        <Palette className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
        <span className="text-sm font-medium">{step}</span>
      </div>
      <div className="flex items-center gap-3">
        <div
          className="h-5 w-5 rounded border border-border/70"
          style={{ background: `var(${cssVar})` }}
          aria-hidden="true"
        />
        <span className="font-mono text-[12px] text-foreground">
          {hex.replace('#', '').toUpperCase()}
        </span>
      </div>
    </div>
  );
}

function expandHex(hex: string): string {
  if (!hex) return '';
  const m = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(hex);
  if (m) return `#${m[1]}${m[1]}${m[2]}${m[2]}${m[3]}${m[3]}`;
  return hex;
}
