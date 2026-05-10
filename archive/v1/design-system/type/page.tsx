import { TOKENS } from '@/lib/tokens-manifest';
import { PageHeading, SubHeading } from '@/components/docs/section-heading';
import { TokenList } from '@/components/docs/token-list';

export default function TypePage() {
  const fontFamily = TOKENS.filter((t) => t.tier === 'brand' && t.group === 'type' && t.path[1] === 'font-family');
  const fontWeight = TOKENS.filter((t) => t.tier === 'brand' && t.group === 'type' && t.path[1] === 'font-weight');
  const fontSize   = TOKENS.filter((t) => t.tier === 'responsive' && t.group === 'fontsize');
  const lineHeight = TOKENS.filter((t) => t.tier === 'responsive' && t.group === 'line-height');
  const paragraph  = TOKENS.filter((t) => t.tier === 'responsive' && t.group === 'paragraph-spacing');

  return (
    <>
      <PageHeading
        title="Type"
        intro="Two families: Unbounded for headings, Outfit for body. Three named size variants per role (lg / md / sm), paired line-heights, paragraph spacing for prose blocks."
      />

      <SubHeading title="Font family" />
      <div className="mb-8 grid grid-cols-2 gap-4">
        <div className="rounded-md border border-border p-6">
          <div className="text-5xl" style={{ fontFamily: 'var(--brand-type-font-family-heading), system-ui' }}>Aa</div>
          <div className="mt-3 font-mono text-[11px] text-muted-foreground">--brand-type-font-family-heading</div>
          <div className="mt-1 text-sm">Unbounded · headings</div>
        </div>
        <div className="rounded-md border border-border p-6">
          <div className="text-5xl" style={{ fontFamily: 'var(--brand-type-font-family-body), system-ui' }}>Aa</div>
          <div className="mt-3 font-mono text-[11px] text-muted-foreground">--brand-type-font-family-body</div>
          <div className="mt-1 text-sm">Outfit · body</div>
        </div>
      </div>

      <TokenList tokens={fontFamily} />

      <SubHeading title="Font weight" />
      <TokenList tokens={fontWeight} />

      <SubHeading title="Font size" hint="Pick by role: heading-h1..h5, body-lg/md/sm. Paired with the line-heights below." />
      <TokenList tokens={fontSize} groupBy={1} />

      <SubHeading title="Line height" />
      <TokenList tokens={lineHeight} groupBy={1} />

      <SubHeading title="Paragraph spacing" hint="Vertical gap between paragraphs in prose blocks." />
      <TokenList tokens={paragraph} groupBy={1} />
    </>
  );
}
