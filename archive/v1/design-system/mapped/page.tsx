import { TOKENS_BY_TIER, groupsForTier } from '@/lib/tokens-manifest';
import { PageHeading, SubHeading } from '@/components/docs/section-heading';
import { TokenList } from '@/components/docs/token-list';

export default function MappedPage() {
  const all = TOKENS_BY_TIER.mapped;
  const groups = groupsForTier('mapped');

  const HINTS: Record<string, string> = {
    text: 'Foreground colour for typography, by use case.',
    surface: 'Backgrounds — page, cards, action surfaces, status surfaces.',
    icon: 'Stroke / fill colour for iconography.',
    border: 'Strokes around components, dividers, action borders.',
  };

  return (
    <>
      <PageHeading
        title="Mapped"
        intro="Tier 3 — functional tokens. This is where designers and product code shop. Every value points at an alias, which points at a brand primitive. Changing a single brand colour cascades through automatically."
      />

      {groups.map((g) => (
        <section key={g}>
          <SubHeading title={g} hint={HINTS[g]} />
          <TokenList tokens={all.filter((t) => t.group === g)} />
        </section>
      ))}
    </>
  );
}
