import { TOKENS_BY_TIER } from '@/lib/tokens-manifest';
import { PageHeading, SubHeading } from '@/components/docs/section-heading';
import { TokenList } from '@/components/docs/token-list';

export default function BrandPage() {
  const all = TOKENS_BY_TIER.brand;

  // Group 1: flat brand colours (no `color` group prefix — sky, fern, neon, pink)
  const flatBrandColors = all.filter((t) => t.path.length === 1 && t.kind === 'color');

  // Group 2: hue palettes under brand.color.{hue}.{shade}
  const palette = all.filter((t) => t.group === 'color');

  // Group 3: foundational pixel scale
  const scale = all.filter((t) => t.group === 'scale');

  // Group 4: typography primitives (font family + weight)
  const type = all.filter((t) => t.group === 'type');

  return (
    <>
      <PageHeading
        title="Brand"
        intro="Tier 1 — primitive values. The raw building blocks: brand colours, the hue palettes, the foundational pixel scale, and typography primitives. Higher tiers reference these but never bypass them."
      />

      <SubHeading title="Brand colours" hint="Flat brand identity colours — used directly in marketing surfaces and accent cards." />
      <TokenList tokens={flatBrandColors} />

      <SubHeading title="Colour palettes" hint="Seven hue ramps. Alias tokens point at these — never use them directly in product code." />
      <TokenList tokens={palette} groupBy={1} />

      <SubHeading title="Scale" hint="Pixel foundation, in rem. Alias and responsive tokens reference these for spacing, sizing, and radius values." />
      <TokenList tokens={scale} />

      <SubHeading title="Typography primitives" hint="Font families and weight constants used by the type scale." />
      <TokenList tokens={type} groupBy={1} />
    </>
  );
}
