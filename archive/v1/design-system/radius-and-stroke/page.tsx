import { TOKENS } from '@/lib/tokens-manifest';
import { PageHeading, SubHeading } from '@/components/docs/section-heading';
import { TokenList } from '@/components/docs/token-list';

export default function RadiusStrokePage() {
  const radius = TOKENS.filter((t) => t.tier === 'alias' && t.group === 'border-radius');
  const stroke = TOKENS.filter((t) => t.tier === 'alias' && t.group === 'border-width');

  return (
    <>
      <PageHeading
        title="Radius & stroke"
        intro="Corner-radius and border-width aliases. Both tiers are tiny — four values each — covering the full surface of edge treatments in the system."
      />

      <SubHeading title="Border radius" />
      <TokenList tokens={radius} />

      <SubHeading title="Border width" />
      <TokenList tokens={stroke} />
    </>
  );
}
