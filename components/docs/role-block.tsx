'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { oklch, parse } from 'culori';
import { tokenByCssVar } from '@/lib/tokens-manifest';
import { VariablesDrawer } from './variables-drawer';

/**
 * Role block — swatch with full mapping declaration shown inside, role
 * name as H2 below, plus a "variables →" chip that opens a side drawer
 * revealing the underlying foundation scale.
 */
export function RoleBlock({
  role,
  defaultCssVar,
  scaleHue,
}: {
  role: string;
  defaultCssVar: string;
  /** Hue prefix in foundations to surface in the drawer (e.g. "yellow"). */
  scaleHue: string;
}) {
  const [hex, setHex] = useState<string>('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const v = getComputedStyle(document.documentElement).getPropertyValue(defaultCssVar).trim();
    setHex(expandHex(v));
  }, [defaultCssVar]);

  const aliasTarget = tokenByCssVar(defaultCssVar)?.aliasTarget ?? null;

  // Lightness drives both: contrasting text + which pressed-overlay tint.
  const isLight = (() => {
    if (!hex) return true;
    const parsed = parse(hex);
    if (!parsed) return true;
    const ok = oklch(parsed);
    return (ok?.l ?? 0.5) > 0.6;
  })();
  const textColor = isLight ? 'rgba(0,0,0,0.9)' : 'rgba(255,255,255,0.95)';
  const pressedOverlay = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';

  return (
    <section>
      <div
        className="relative aspect-square w-full overflow-hidden rounded-lg border border-border/70"
        style={{ background: `var(${defaultCssVar})` }}
      >
        <div className="absolute bottom-4 left-4 flex flex-col gap-0.5" style={{ color: textColor }}>
          <span className="font-mono text-[12px] font-bold tracking-tight">{hex.toLowerCase()}</span>
          {aliasTarget ? (
            <span className="font-mono text-[12px] font-bold tracking-tight">
              {defaultCssVar}: var({aliasTarget});
            </span>
          ) : (
            <span className="font-mono text-[12px] font-bold tracking-tight">{defaultCssVar}</span>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <div
          className="font-bold leading-tight tracking-tight"
          style={{
            fontFamily: 'var(--font-heading), system-ui, sans-serif',
            fontSize: 'var(--text-heading-h2)',
          }}
        >
          {role}
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex w-fit items-center gap-1.5 rounded-md border border-border/70 bg-muted/30 px-2.5 py-1 font-mono text-[11px] text-foreground/85 transition-colors hover:border-foreground/50 hover:bg-muted/70"
        >
          variables
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>

      {drawerOpen && (
        <VariablesDrawer
          hue={scaleHue}
          roleCssVar={defaultCssVar}
          aliasTarget={aliasTarget}
          onClose={() => setDrawerOpen(false)}
        />
      )}
    </section>
  );
}

function expandHex(hex: string): string {
  if (!hex) return '';
  const m = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(hex);
  if (m) return `#${m[1]}${m[1]}${m[2]}${m[2]}${m[3]}${m[3]}`;
  return hex;
}
