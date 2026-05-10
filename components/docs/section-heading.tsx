// Heading components use Rehal's own brand fonts — Unbounded for the
// page title, Outfit for body & hints. The docs render in the system
// they document.

const HEADING_FONT = { fontFamily: 'var(--font-heading), system-ui, sans-serif' };

export function PageHeading({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <header className="mb-12">
      <h1
        className="text-4xl font-bold tracking-[-0.02em] leading-[1.05]"
        style={HEADING_FONT}
      >
        {title}
      </h1>
      {intro && (
        <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-muted-foreground">
          {intro}
        </p>
      )}
    </header>
  );
}

export function SubHeading({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="mb-5 mt-14">
      <h2
        className="text-lg font-semibold tracking-[-0.01em] leading-tight"
        style={HEADING_FONT}
      >
        {title}
      </h2>
      {hint && (
        <p className="mt-2 max-w-prose text-sm text-muted-foreground/85">{hint}</p>
      )}
    </div>
  );
}
