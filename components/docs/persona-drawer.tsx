'use client';

import { useEffect } from 'react';
import { X, Target, Compass, ListChecks, AlertCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type PersonaTrait = {
  label: string;
  /** 0–100 — how strongly this persona expresses this trait. */
  value: number;
  /** Optional anchor labels for the two ends of the spectrum. */
  low?: string;
  high?: string;
};

export type PersonaDeepDive = {
  icon: LucideIcon;
  name: string;
  statement?: string;
  /** Headline value-prop — what Rehal does for THIS persona that others don't.
   *  Rendered as a prominent alert at the top of the drawer. */
  whyRehal?: string;
  bio: string;
  goals: string[];
  motivations: string[];
  needs: string[];
  frustrations: string[];
  traits: PersonaTrait[];
};

/**
 * Slide-in drawer with in-depth persona research. Grid layout — Goals /
 * Motivations / Needs / Frustrations sit in a 2×2, traits in a 2×2.
 * Designed to fit on a standard screen without scrolling.
 */
export function PersonaDrawer({
  persona,
  onClose,
}: {
  persona: PersonaDeepDive;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const Icon = persona.icon;

  return (
    <>
      <div
        className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-label={`${persona.name} — persona research`}
        className="fixed right-0 top-0 z-40 flex h-screen w-[520px] flex-col border-l border-border bg-card"
      >
        <header className="relative border-b border-border px-6 py-5 pr-16">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-colors hover:border-foreground/50 hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-3">
            <div
              className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full"
              style={{ background: 'var(--neutral-2)', color: 'var(--neutral-5)' }}
            >
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div
                className="font-bold tracking-tight"
                style={{
                  fontFamily: 'var(--font-heading), system-ui, sans-serif',
                  fontSize: 'var(--text-heading-h3)',
                }}
              >
                {persona.name}
              </div>
              {persona.statement && (
                <div className="text-[12px] italic text-muted-foreground">
                  "{persona.statement}"
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {/* "Why Rehal" alert — headline value prop for this persona. */}
          {persona.whyRehal && (
            <div
              className="mb-5 rounded-md p-4"
              style={{ background: 'var(--primary)', color: 'var(--neutral-5)' }}
            >
              <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] opacity-80">
                Why Rehal
              </div>
              <p className="text-[13px] font-medium leading-relaxed">
                {persona.whyRehal}
              </p>
            </div>
          )}

          <div className="mb-5">
            <BlockHeading label="Bio" />
            <p className="text-[13px] leading-relaxed text-foreground/85">{persona.bio}</p>
          </div>

          {/* 2×2 grid: Goals / Motivations / Needs / Frustrations */}
          <div className="mb-6 grid grid-cols-2 gap-4">
            <ListBlock icon={Target}      label="Goals"        items={persona.goals} />
            <ListBlock icon={Compass}     label="Motivations"  items={persona.motivations} />
            <ListBlock icon={ListChecks}  label="Needs"        items={persona.needs} />
            <ListBlock icon={AlertCircle} label="Frustrations" items={persona.frustrations} />
          </div>

          {/* Traits in a 2×2 grid */}
          <div>
            <BlockHeading label="Traits" />
            <div className="grid grid-cols-2 gap-x-5 gap-y-3">
              {persona.traits.map((t) => (
                <TraitBar key={t.label} trait={t} />
              ))}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function BlockHeading({ label }: { label: string }) {
  return (
    <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
      {label}
    </div>
  );
}

function ListBlock({
  icon: Icon,
  label,
  items,
}: {
  icon: LucideIcon;
  label: string;
  items: string[];
}) {
  return (
    <div className="rounded-md border border-border/40 p-3">
      <div className="mb-2 flex items-center gap-1.5">
        <Icon className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </span>
      </div>
      <ul className="flex flex-col gap-1">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-1.5 text-[12px] leading-relaxed text-foreground/85">
            <span className="mt-1 text-[7px] text-foreground/60" aria-hidden="true">▶</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TraitBar({ trait }: { trait: PersonaTrait }) {
  const filled = Math.round(trait.value / 10);
  return (
    <div>
      <div className="mb-1 text-[11px] font-medium text-foreground">{trait.label}</div>
      <div className="flex gap-0.5">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="h-1.5 flex-1 rounded-sm"
            style={{
              background: i < filled ? 'var(--primary)' : 'var(--neutral-2)',
            }}
          />
        ))}
      </div>
      {(trait.low || trait.high) && (
        <div className="mt-0.5 flex justify-between text-[9px] text-muted-foreground">
          <span>{trait.low}</span>
          <span>{trait.high}</span>
        </div>
      )}
    </div>
  );
}
