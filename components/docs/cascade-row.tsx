'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { TokenEntry } from '@/lib/tokens-manifest';
import { cascadeChain } from '@/lib/tokens-manifest';

/**
 * A single token row with a click-to-reveal cascade panel.
 *
 * Default state: shows just the use-case (label + swatch + final hex).
 * Expanded state: reveals the cascade chain — mapped → alias → foundation —
 * so curious viewers can see exactly what their selection points at.
 *
 * Strict one-way data flow:
 *  - Names + chain come from the build-time manifest (lib/tokens-manifest.ts).
 *  - Final hex column reads getComputedStyle so it always reflects the live CSS.
 *  - Swatches use `var(--xxx)` directly — also always live.
 */
export function CascadeRow({
  token,
  label,
  description,
}: {
  token: TokenEntry;
  /** Friendly label shown to consumers (e.g. "Headline" rather than --text-headline). */
  label: string;
  /** Optional one-liner shown beneath the label. */
  description?: string;
}) {
  const [open, setOpen] = useState(false);
  const valueRef = useRef<HTMLSpanElement>(null);
  const [computed, setComputed] = useState<string>('—');

  useEffect(() => {
    const v = getComputedStyle(document.documentElement)
      .getPropertyValue(token.cssVar)
      .trim();
    setComputed(v || '—');
  }, [token.cssVar]);

  const chain = cascadeChain(token);
  const hasCascade = chain.length > 1;

  return (
    <div className="border-b border-border/60">
      <button
        type="button"
        onClick={() => hasCascade && setOpen((v) => !v)}
        disabled={!hasCascade}
        aria-expanded={open}
        className={`group grid w-full grid-cols-[auto_1fr_auto_auto] items-center gap-4 py-3 text-left transition-colors ${
          hasCascade ? 'cursor-pointer hover:bg-muted/40' : 'cursor-default'
        }`}
      >
        <ColorSpecimen cssVar={token.cssVar} />
        <div className="flex flex-col">
          <span className="text-sm font-medium text-foreground">{label}</span>
          {description && (
            <span className="text-[12px] text-muted-foreground/80">{description}</span>
          )}
          <span className="mt-0.5 font-mono text-[11px] text-muted-foreground/70">
            {token.cssVar}
          </span>
        </div>
        <span ref={valueRef} className="font-mono text-[12px] text-muted-foreground">
          {computed}
        </span>
        {hasCascade ? (
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        ) : (
          <span className="w-4" aria-hidden="true" />
        )}
      </button>

      {open && hasCascade && (
        <div className="ml-12 mr-4 mb-4 rounded-md border border-border/70 bg-muted/30 px-4 py-3">
          <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Cascade
          </div>
          <ol className="flex flex-col gap-1.5">
            {chain.map((entry, i) => (
              <CascadeStep
                key={entry.cssVar}
                entry={entry}
                step={i}
                isLast={i === chain.length - 1}
              />
            ))}
          </ol>
          <div className="mt-3 border-t border-border/60 pt-2 font-mono text-[10px] text-muted-foreground/70">
            figma: {token.figmaName}
          </div>
        </div>
      )}
    </div>
  );
}

function CascadeStep({
  entry,
  step,
  isLast,
}: {
  entry: TokenEntry;
  step: number;
  isLast: boolean;
}) {
  const tierLabels: Record<string, string> = {
    mapped: 'Use-case',
    alias: 'Alias',
    brand: 'Foundation',
    responsive: 'Sizing',
  };
  return (
    <li className="grid grid-cols-[auto_5rem_1fr_auto] items-center gap-3">
      <ColorSpecimen cssVar={entry.cssVar} small />
      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        {tierLabels[entry.tier] ?? entry.tier}
      </span>
      <span className="font-mono text-[11px] text-foreground/85">{entry.cssVar}</span>
      <ComputedHex cssVar={entry.cssVar} />
      {!isLast && (
        <span className="col-span-4 ml-4 h-3 w-px bg-border" aria-hidden="true" />
      )}
    </li>
  );
}

function ColorSpecimen({ cssVar, small = false }: { cssVar: string; small?: boolean }) {
  return (
    <div
      className={`${small ? 'h-5 w-5' : 'h-7 w-7'} rounded border border-border/70`}
      style={{ background: `var(${cssVar})` }}
      aria-hidden="true"
    />
  );
}

function ComputedHex({ cssVar }: { cssVar: string }) {
  const [v, setV] = useState('—');
  useEffect(() => {
    const value = getComputedStyle(document.documentElement)
      .getPropertyValue(cssVar)
      .trim();
    setV(value || '—');
  }, [cssVar]);
  return <span className="font-mono text-[11px] text-muted-foreground">{v}</span>;
}
