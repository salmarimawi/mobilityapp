'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

export type MappingRow = {
  title: string;
  description: string;
  /** Use-case CSS variable, e.g. "--text-headline" */
  cssVar: string;
  /** The neutral position (1–5) this token routes through, if any.
   *  Status tokens (success/warning/error/info) leave this undefined. */
  neutralIndex?: number;
};

/**
 * Use-case mapping table — Title / Description / Cascade / Preview.
 * The cascade and preview cells re-evaluate on theme change so you can
 * see the same use-case resolve to different neutrals between modes.
 */
export function MappingTable({ rows }: { rows: MappingRow[] }) {
  return (
    <div className="overflow-hidden rounded-md border border-border/40">
      <table className="w-full table-fixed text-sm">
        <colgroup>
          <col style={{ width: '18%' }} />
          <col style={{ width: '32%' }} />
          <col style={{ width: '30%' }} />
          <col style={{ width: '20%' }} />
        </colgroup>
        <thead>
          <tr className="border-b border-border/30 bg-muted/20 text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <th className="px-4 py-2.5 font-semibold">Use case</th>
            <th className="px-4 py-2.5 font-semibold">Description</th>
            <th className="px-4 py-2.5 font-semibold">Mapping</th>
            <th className="px-4 py-2.5 font-semibold">Preview</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <Row key={r.cssVar} {...r} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Row({ title, description, cssVar, neutralIndex }: MappingRow) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [hex, setHex] = useState<string>('');

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!mounted) return;
    const v = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
    setHex(expandHex(v));
  }, [cssVar, resolvedTheme, mounted]);

  const theme = mounted && resolvedTheme === 'dark' ? 'dark' : 'light';

  return (
    <tr className="border-b border-border/20 last:border-b-0">
      <td className="px-4 py-3 align-top">
        <span className="font-medium text-foreground">{title}</span>
      </td>
      <td className="px-4 py-3 align-top text-[13px] text-muted-foreground">
        {description}
      </td>
      <td className="px-4 py-3 align-top">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            {theme === 'dark' ? (
              <Moon className="h-3 w-3 text-muted-foreground" aria-label="dark mode" />
            ) : (
              <Sun className="h-3 w-3 text-muted-foreground" aria-label="light mode" />
            )}
            <span className="font-mono text-[11px] text-foreground/85">{cssVar}</span>
          </div>
          {neutralIndex !== undefined && (
            <span className="font-mono text-[10px] text-muted-foreground">
              --neutral-{neutralIndex}
            </span>
          )}
        </div>
      </td>
      <td className="px-4 py-3 align-top">
        <div className="flex items-center gap-2">
          <span
            className="h-5 w-5 rounded border border-border/70"
            style={{ background: `var(${cssVar})` }}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] text-muted-foreground">
            {hex.toLowerCase()}
          </span>
        </div>
      </td>
    </tr>
  );
}

function expandHex(hex: string): string {
  if (!hex) return '';
  const m = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(hex);
  if (m) return `#${m[1]}${m[1]}${m[2]}${m[2]}${m[3]}${m[3]}`;
  return hex;
}
