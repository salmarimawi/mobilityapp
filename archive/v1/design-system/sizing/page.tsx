import { TOKENS } from '@/lib/tokens-manifest';
import { PageHeading, SubHeading } from '@/components/docs/section-heading';
import { TokenList } from '@/components/docs/token-list';

export default function SizingPage() {
  const scale = TOKENS.filter((t) => t.tier === 'brand' && t.group === 'scale');
  const spacing = TOKENS.filter((t) => t.tier === 'responsive' && t.group === 'spacing');

  return (
    <>
      <PageHeading
        title="Sizing"
        intro="The brand scale provides 19 numeric primitives in rem. Spacing aliases group those into a t-shirt-sized public API used throughout the system."
      />

      <SubHeading title="Spacing" hint="The set you use in product code — gaps, padding, margins. Each aliases a brand.scale primitive." />
      <TokenList tokens={spacing} />

      <SubHeading title="Scale" hint="Foundation pixel scale, in rem. Avoid using these directly — pick a spacing alias." />
      <TokenList tokens={scale} />
    </>
  );
}
