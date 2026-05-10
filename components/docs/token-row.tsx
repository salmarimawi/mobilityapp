'use client';

import { useEffect, useRef, useState } from 'react';
import type { TokenEntry } from '@/lib/tokens-manifest';

/**
 * One token row — the building block of every docs page.
 *
 * Visual: [optional specimen] · [name (mono)] · [value (mono, computed live)]
 *
 * Strict one-way data flow:
 *   - The token NAME comes from the manifest (build-time, generated from JSON).
 *   - The displayed VALUE is read at runtime via getComputedStyle so the docs
 *     page can NEVER drift from what the CSS file actually says.
 *   - The specimen (color swatch, etc.) uses the CSS variable directly via
 *     `style={{ background: 'var(--xyz)' }}`, also live.
 *
 * This component is intentionally agnostic about the kind of specimen — see
 * specimen.tsx for the per-kind renderers.
 */
export function TokenRow({
  token,
  specimen,
}: {
  token: TokenEntry;
  specimen?: React.ReactNode;
}) {
  const valueRef = useRef<HTMLSpanElement>(null);
  const [computed, setComputed] = useState<string>('—');

  useEffect(() => {
    const el = valueRef.current;
    if (!el) return;
    const v = getComputedStyle(document.documentElement)
      .getPropertyValue(token.cssVar)
      .trim();
    setComputed(v || '—');
  }, [token.cssVar]);

  return (
    <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-2.5 border-b border-border/60">
      <div className="flex h-8 w-8 items-center justify-center">{specimen}</div>
      <div className="font-mono text-[12px] text-foreground/85">
        {token.cssVar}
      </div>
      <span
        ref={valueRef}
        className="font-mono text-[12px] text-muted-foreground"
      >
        {computed}
      </span>
    </div>
  );
}
