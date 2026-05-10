'use client';

import { useEffect, useState } from 'react';
import { TOKENS } from '@/lib/tokens-manifest';
import { PageHeading, SubHeading } from '@/components/docs/section-heading';

export default function SizingPage() {
  const spacing = TOKENS.filter((t) => t.tier === 'responsive' && t.group === 'spacing');
  const radii = TOKENS.filter((t) => t.cssVar.startsWith('--border-radius-'));
  const strokes = TOKENS.filter((t) => t.cssVar.startsWith('--border-width-'));

  return (
    <>
      <PageHeading title="Sizing" />

      {/* Spacing */}
      <SubHeading title="Spacing" />
      <div className="mb-6 flex flex-wrap items-end gap-5 rounded-md border border-border/40 p-6">
        {spacing.map((t) => {
          const tail = t.cssVar.replace('--space-', '');
          return (
            <div key={t.cssVar} className="flex flex-col items-center gap-2">
              <div
                className="bg-foreground/85"
                style={{
                  width: `var(${t.cssVar})`,
                  height: `var(${t.cssVar})`,
                  minWidth: 4,
                  minHeight: 4,
                }}
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] text-muted-foreground">{tail}</span>
            </div>
          );
        })}
      </div>
      <div className="mb-12">
        <SizingTable rows={spacing.map((t) => ({ name: t.path[1], cssVar: t.cssVar }))} />
      </div>

      {/* Radius */}
      <SubHeading title="Radius" />
      <div className="mb-6 grid grid-cols-4 gap-4">
        {radii.map((t) => {
          const name = t.cssVar.replace('--border-radius-', '');
          return (
            <div key={t.cssVar} className="flex flex-col items-center gap-3 rounded-md border border-border/40 p-4">
              <div
                className="h-16 w-16 border-2 border-foreground/70 bg-muted"
                style={{ borderRadius: `var(${t.cssVar})` }}
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] text-muted-foreground">{name}</span>
            </div>
          );
        })}
      </div>
      <div className="mb-12">
        <SizingTable rows={radii.map((t) => ({ name: t.cssVar.replace('--border-radius-', ''), cssVar: t.cssVar }))} />
      </div>

      {/* Stroke */}
      <SubHeading title="Stroke" />
      <div className="mb-6 grid grid-cols-4 gap-4">
        {strokes.map((t) => {
          const name = t.cssVar.replace('--border-width-', '');
          return (
            <div key={t.cssVar} className="flex flex-col items-center gap-3 rounded-md border border-border/40 p-4">
              <div
                className="h-16 w-16 bg-muted"
                style={{
                  borderColor: 'var(--foreground)',
                  borderStyle: 'solid',
                  borderWidth: `var(${t.cssVar})`,
                }}
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] text-muted-foreground">{name}</span>
            </div>
          );
        })}
      </div>
      <div>
        <SizingTable rows={strokes.map((t) => ({ name: t.cssVar.replace('--border-width-', ''), cssVar: t.cssVar }))} />
      </div>
    </>
  );
}

function SizingTable({ rows }: { rows: { name: string; cssVar: string }[] }) {
  return (
    <div className="overflow-hidden rounded-md border border-border/40">
      <table className="w-full table-fixed text-sm">
        <colgroup>
          <col style={{ width: '20%' }} />
          <col style={{ width: '50%' }} />
          <col style={{ width: '30%' }} />
        </colgroup>
        <thead>
          <tr className="border-b border-border/30 bg-muted/20 text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <th className="px-4 py-2.5">Name</th>
            <th className="px-4 py-2.5">Token</th>
            <th className="px-4 py-2.5">Value</th>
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

function Row({ name, cssVar }: { name: string; cssVar: string }) {
  const [value, setValue] = useState('');
  useEffect(() => {
    const v = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
    setValue(v);
  }, [cssVar]);
  return (
    <tr className="border-b border-border/20 last:border-b-0">
      <td className="px-4 py-3 align-middle font-medium">{name}</td>
      <td className="px-4 py-3 align-middle font-mono text-[11px] text-foreground/85">{cssVar}</td>
      <td className="px-4 py-3 align-middle font-mono text-[11px] text-muted-foreground">{value}</td>
    </tr>
  );
}
