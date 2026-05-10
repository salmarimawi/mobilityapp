import type { TokenEntry } from '@/lib/tokens-manifest';
import { TokenRow } from './token-row';
import { specimenFor } from './specimen';

/**
 * Renders a list of tokens, optionally grouped by their second path segment
 * so e.g. `--brand-color-yellow-100..900` collapse under a "Yellow" sub-heading.
 *
 * Pass `groupBy={1}` to group by the second path segment (after the tier
 * category). Default: no grouping — flat list.
 */
export function TokenList({
  tokens,
  groupBy,
}: {
  tokens: readonly TokenEntry[];
  groupBy?: number;
}) {
  if (groupBy === undefined) {
    return (
      <div>
        {tokens.map((t) => (
          <TokenRow key={t.cssVar} token={t} specimen={specimenFor(t.kind, t.cssVar)} />
        ))}
      </div>
    );
  }

  const groups = new Map<string, TokenEntry[]>();
  for (const t of tokens) {
    const key = t.path[groupBy] ?? '(ungrouped)';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(t);
  }

  return (
    <div className="flex flex-col gap-10">
      {Array.from(groups.entries()).map(([groupKey, items]) => (
        <section key={groupKey}>
          <h3 className="mb-3 text-sm font-medium text-foreground capitalize">
            {groupKey}
          </h3>
          <div>
            {items.map((t) => (
              <TokenRow key={t.cssVar} token={t} specimen={specimenFor(t.kind, t.cssVar)} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
