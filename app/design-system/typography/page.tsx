'use client';

import { useEffect, useState } from 'react';
import { PageHeading, SubHeading } from '@/components/docs/section-heading';

const HEADING_FONT = { fontFamily: 'var(--font-heading), system-ui, sans-serif' };
const BODY_FONT = { fontFamily: 'var(--font-body), system-ui, sans-serif' };

// Three heading sizes, all bold. Three body sizes, regular by default.
type Style = {
  name: string;
  cssSize: string;
  cssLeading: string;
  weight: 'Bold' | 'Regular';
  family: 'Unbounded' | 'DM Sans';
  italic?: boolean;
};

const HEADINGS: Style[] = [
  { name: 'Heading 1', cssSize: '--text-heading-h1', cssLeading: '--leading-heading-h1', weight: 'Bold', family: 'Unbounded' },
  { name: 'Heading 2', cssSize: '--text-heading-h2', cssLeading: '--leading-heading-h2', weight: 'Bold', family: 'Unbounded' },
  { name: 'Heading 3', cssSize: '--text-heading-h3', cssLeading: '--leading-heading-h3', weight: 'Bold', family: 'Unbounded' },
];

const BODY: Style[] = [
  { name: 'Body large',  cssSize: '--text-body-lg', cssLeading: '--leading-body-lg', weight: 'Regular', family: 'DM Sans' },
  { name: 'Body medium', cssSize: '--text-body-md', cssLeading: '--leading-body-md', weight: 'Regular', family: 'DM Sans' },
  { name: 'Body small',  cssSize: '--text-body-sm', cssLeading: '--leading-body-sm', weight: 'Regular', family: 'DM Sans' },
];

export default function TypographyPage() {
  return (
    <>
      <PageHeading title="Typography" />

      {/* Family */}
      <SubHeading title="Family" />
      <div className="mb-12 grid grid-cols-2 gap-4">
        <div className="rounded-md border border-border/40 p-6">
          <div className="text-5xl leading-none" style={HEADING_FONT}>Aa</div>
          <div className="mt-3 text-sm font-semibold">Unbounded</div>
          <div className="text-[12px] text-muted-foreground">Headings · bold only</div>
        </div>
        <div className="rounded-md border border-border/40 p-6">
          <div className="text-5xl leading-none" style={BODY_FONT}>Aa</div>
          <div className="mt-3 text-sm font-semibold">DM Sans</div>
          <div className="text-[12px] text-muted-foreground">Body · regular, bold, italic</div>
        </div>
      </div>

      {/* Styles table */}
      <SubHeading title="Styles" />
      <div className="mb-12">
        <StylesTable rows={[...HEADINGS, ...BODY]} />
      </div>

      {/* Sample — all five styles in a natural reading flow. */}
      <SubHeading title="Sample" />
      <div className="mb-12 flex flex-col gap-4 rounded-md border border-border/40 p-8">
        <h1 style={{ ...HEADING_FONT, fontSize: 'var(--text-heading-h1)', lineHeight: 'var(--leading-heading-h1)', fontWeight: 700 }}>
          Headlines set the rhythm
        </h1>
        <h2 style={{ ...HEADING_FONT, fontSize: 'var(--text-heading-h2)', lineHeight: 'var(--leading-heading-h2)', fontWeight: 700 }}>
          Section titles anchor the page
        </h2>
        <h3 style={{ ...HEADING_FONT, fontSize: 'var(--text-heading-h3)', lineHeight: 'var(--leading-heading-h3)', fontWeight: 700 }}>
          Sub-headings frame each block
        </h3>
        <p style={{ ...BODY_FONT, fontSize: 'var(--text-body-lg)', lineHeight: 'var(--leading-body-lg)' }}>
          Body large is for emphasized paragraphs and lead-in copy that wants to draw the reader in.
        </p>
        <p style={{ ...BODY_FONT, fontSize: 'var(--text-body-md)', lineHeight: 'var(--leading-body-md)' }}>
          Body medium is the workhorse of the system — default paragraph and content text. Designed to stay readable across long-form blocks.
        </p>
        <p style={{ ...BODY_FONT, fontSize: 'var(--text-body-sm)', lineHeight: 'var(--leading-body-sm)' }}>
          Body small is reserved for fine print, footnotes, hints, and supporting captions.
        </p>
      </div>

      {/* Weights */}
      <SubHeading title="Weights" />
      <div className="mb-12 flex flex-col gap-3 rounded-md border border-border/40 p-6">
        <p style={{ ...BODY_FONT, fontSize: 'var(--text-body-md)', fontWeight: 400 }}>
          Regular — the default body weight. Used for paragraphs.
        </p>
        <p style={{ ...BODY_FONT, fontSize: 'var(--text-body-md)', fontWeight: 700 }}>
          Bold — used for emphasis, links, and inline highlights.
        </p>
        <p style={{ ...BODY_FONT, fontSize: 'var(--text-body-md)', fontStyle: 'italic' }}>
          Regular italic — used sparingly for titles, technical terms, or quoted phrases.
        </p>
      </div>
    </>
  );
}

function StylesTable({ rows }: { rows: Style[] }) {
  return (
    <div className="overflow-hidden rounded-md border border-border/40">
      <table className="w-full table-fixed text-sm">
        <colgroup>
          <col style={{ width: '20%' }} />
          <col style={{ width: '32%' }} />
          <col style={{ width: '14%' }} />
          <col style={{ width: '12%' }} />
          <col style={{ width: '22%' }} />
        </colgroup>
        <thead>
          <tr className="border-b border-border/30 bg-muted/20 text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <th className="px-4 py-2.5">Style</th>
            <th className="px-4 py-2.5">Sample</th>
            <th className="px-4 py-2.5">Family</th>
            <th className="px-4 py-2.5">Weight</th>
            <th className="px-4 py-2.5">CSS</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <Row key={s.name} style={s} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Row({ style }: { style: Style }) {
  const [computed, setComputed] = useState<{ size: string; leading: string }>({ size: '', leading: '' });
  useEffect(() => {
    const cs = getComputedStyle(document.documentElement);
    setComputed({
      size: cs.getPropertyValue(style.cssSize).trim(),
      leading: cs.getPropertyValue(style.cssLeading).trim(),
    });
  }, [style.cssSize, style.cssLeading]);

  const isHeading = style.family === 'Unbounded';
  const fontFamily = isHeading
    ? 'var(--font-heading), system-ui, sans-serif'
    : 'var(--font-body), system-ui, sans-serif';

  return (
    <tr className="border-b border-border/20 last:border-b-0">
      <td className="px-4 py-3 align-middle">
        <span className="font-medium text-foreground">{style.name}</span>
        <div className="font-mono text-[10px] text-muted-foreground">
          {computed.size || '—'} / {computed.leading || '—'}
        </div>
      </td>
      <td className="px-4 py-3 align-middle">
        <span
          style={{
            fontFamily,
            fontSize: `var(${style.cssSize})`,
            lineHeight: `var(${style.cssLeading})`,
            fontWeight: style.weight === 'Bold' ? 700 : 400,
            fontStyle: style.italic ? 'italic' : 'normal',
            display: 'inline-block',
            maxWidth: '100%',
          }}
        >
          The quick brown fox
        </span>
      </td>
      <td className="px-4 py-3 align-middle text-[13px] text-muted-foreground">
        {style.family}
      </td>
      <td className="px-4 py-3 align-middle text-[13px] text-muted-foreground">
        {style.weight}
      </td>
      <td className="px-4 py-3 align-middle">
        <span className="font-mono text-[11px] text-foreground/85">{style.cssSize}</span>
      </td>
    </tr>
  );
}
