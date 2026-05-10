'use client';

import { useEffect, useState } from 'react';
import { tokenByCssVar } from '@/lib/tokens-manifest';

/**
 * A small mono-font chip showing a CSS variable name. On hover, a tooltip
 * reveals the *immediate* alias target in canonical `var(--xxx)` form, and
 * underneath shows the literal colour swatch + hex value of that target —
 * answering "what colour IS yellow-500?" at the same time.
 *
 * Pure CSS hover (group-hover) — no JS state, no popover library.
 */
export function CascadeChip({ cssVar }: { cssVar: string }) {
  const token = tokenByCssVar(cssVar);
  const aliasTarget = token?.aliasTarget;

  return (
    <span className="group relative inline-flex">
      <span className="inline-flex items-center rounded-md border border-border/70 bg-muted/40 px-2.5 py-1 font-mono text-[11px] text-foreground/85 transition-colors hover:border-foreground/50 hover:bg-muted/70">
        {cssVar}
      </span>
      {aliasTarget && (
        <span
          role="tooltip"
          className="invisible absolute left-0 top-full z-20 mt-2 w-max rounded-md border border-border bg-card px-3 py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100"
        >
          <span className="block font-mono text-[11px] text-foreground/85">
            <span className="text-muted-foreground">{cssVar}:</span> var({aliasTarget})<span className="text-muted-foreground">;</span>
          </span>
          <TargetSwatch cssVar={aliasTarget} />
        </span>
      )}
    </span>
  );
}

function TargetSwatch({ cssVar }: { cssVar: string }) {
  const [hex, setHex] = useState('—');
  useEffect(() => {
    const v = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
    setHex(v || '—');
  }, [cssVar]);

  return (
    <span className="mt-1.5 flex items-center gap-2">
      <span
        className="h-3.5 w-3.5 rounded-sm border border-border/70"
        style={{ background: `var(${cssVar})` }}
        aria-hidden="true"
      />
      <span className="font-mono text-[11px] text-muted-foreground">{hex}</span>
    </span>
  );
}
