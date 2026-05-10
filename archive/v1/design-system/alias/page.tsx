import { TOKENS_BY_TIER, groupsForTier } from '@/lib/tokens-manifest';
import { PageHeading, SubHeading } from '@/components/docs/section-heading';
import { TokenList } from '@/components/docs/token-list';

export default function AliasPage() {
  const all = TOKENS_BY_TIER.alias;
  const groups = groupsForTier('alias');

  return (
    <>
      <PageHeading
        title="Alias"
        intro="Tier 2 — semantic roles. Each alias scale points at a brand palette and gives it a job: primary, secondary, neutral, status. Mapped tokens consume these; product code never references brand primitives directly."
      />

      {groups.map((g) => (
        <section key={g}>
          <SubHeading title={g} />
          <TokenList tokens={all.filter((t) => t.group === g)} />
        </section>
      ))}
    </>
  );
}
