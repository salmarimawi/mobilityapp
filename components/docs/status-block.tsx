'use client';

import { useEffect, useState } from 'react';
import type { TokenEntry } from '@/lib/tokens-manifest';
import { tokenByCssVar } from '@/lib/tokens-manifest';
import { CascadeRow } from './cascade-row';

/**
 * Status block — groups all tokens for a single semantic state
 * (Success / Warning / Error / Info) into one expandable unit.
 *
 * The header shows the state's hero swatch + alias name. Below, a row per
 * token type (text, surface, icon) — so the consumer sees at-a-glance how
 * the status colour shows up across the system without having to hunt
 * through three separate sections.
 */
export function StatusBlock({
  state,
  aliasCssVar,
  tokens,
}: {
  /** Display name — "Success", "Warning", "Error", "Info" */
  state: string;
  /** The alias colour token — "--success", "--error", etc. */
  aliasCssVar: string;
  /** The mapped tokens for this state (text, surface, icon) */
  tokens: { cssVar: string; label: string; description?: string }[];
}) {
  const [hex, setHex] = useState('—');
  useEffect(() => {
    const v = getComputedStyle(document.documentElement).getPropertyValue(aliasCssVar).trim();
    setHex(v || '—');
  }, [aliasCssVar]);

  return (
    <section className="mb-10">
      <header className="mb-3 flex items-center gap-4">
        <div
          className="h-10 w-10 rounded-md border border-border/70"
          style={{ background: `var(${aliasCssVar})` }}
          aria-hidden="true"
        />
        <div>
          <div
            className="text-base font-semibold tracking-tight"
            style={{ fontFamily: 'var(--font-heading), system-ui, sans-serif' }}
          >
            {state}
          </div>
          <div className="font-mono text-[11px] text-muted-foreground">
            {aliasCssVar} · {hex}
          </div>
        </div>
      </header>
      <div className="rounded-md border border-border/70">
        {tokens
          .map(({ cssVar, label, description }) => {
            const t = tokenByCssVar(cssVar);
            if (!t) return null;
            return (
              <div key={cssVar} className="px-4">
                <CascadeRow token={t} label={label} description={description} />
              </div>
            );
          })
          .filter(Boolean)}
      </div>
    </section>
  );
}
