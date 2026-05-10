/**
 * Specimens — small visual previews per token kind. Each takes a CSS variable
 * name and renders an appropriate visualization using `var(--name)` directly,
 * so the displayed swatch is always live.
 */

export function ColorSpecimen({ cssVar }: { cssVar: string }) {
  return (
    <div
      className="h-7 w-7 rounded-md border border-border/70"
      style={{ background: `var(${cssVar})` }}
      aria-hidden="true"
    />
  );
}

export function RadiusSpecimen({ cssVar }: { cssVar: string }) {
  return (
    <div
      className="h-7 w-7 border border-foreground/40 bg-muted"
      style={{ borderRadius: `var(${cssVar})` }}
      aria-hidden="true"
    />
  );
}

export function StrokeSpecimen({ cssVar }: { cssVar: string }) {
  return (
    <div
      className="h-7 w-7 border-foreground/70"
      style={{ borderWidth: `var(${cssVar})`, borderStyle: 'solid' }}
      aria-hidden="true"
    />
  );
}

export function SpacingSpecimen({ cssVar }: { cssVar: string }) {
  return (
    <div
      className="bg-foreground/80"
      style={{ height: `var(${cssVar})`, width: `var(${cssVar})`, minHeight: 2, minWidth: 2 }}
      aria-hidden="true"
    />
  );
}

export function FontSizeSpecimen({ cssVar }: { cssVar: string }) {
  return (
    <span
      className="font-medium leading-none text-foreground/85"
      style={{ fontSize: `var(${cssVar})` }}
      aria-hidden="true"
    >
      Aa
    </span>
  );
}

/** Picks the right specimen for a token kind. Returns null if no visual is appropriate. */
export function specimenFor(kind: string, cssVar: string): React.ReactNode {
  switch (kind) {
    case 'color':
      return <ColorSpecimen cssVar={cssVar} />;
    case 'radius':
      return <RadiusSpecimen cssVar={cssVar} />;
    case 'stroke':
      return <StrokeSpecimen cssVar={cssVar} />;
    case 'spacing':
    case 'paragraph-spacing':
      return <SpacingSpecimen cssVar={cssVar} />;
    case 'font-size':
      return <FontSizeSpecimen cssVar={cssVar} />;
    default:
      return null;
  }
}
