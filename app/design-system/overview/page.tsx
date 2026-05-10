'use client';

import { useState } from 'react';
import {
  Users,
  Briefcase,
  Heart,
  UserCircle,
  Wallet,
  Car,
  Bus,
  Crown,
  Wrench,
  Truck,
  KeyRound,
  Clock,
  CreditCard,
  MapPin,
  Phone,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PageHeading, SubHeading } from '@/components/docs/section-heading';
import { PersonaDrawer, type PersonaDeepDive } from '@/components/docs/persona-drawer';

// ── Personas ──────────────────────────────────────────────────────────────
const PERSONAS: (PersonaDeepDive & { lookingFor: string[]; statement: string })[] = [
  {
    icon: Briefcase,
    name: 'The daily commuter',
    statement: 'I leave at 7:42 every weekday — the app should already know where I\'m going, and I should not have to think about whether the ride will show up.',
    whyRehal: 'Rehal remembers your commute, books in one tap from saved places, and warns you about surge before you confirm.',
    bio: 'A working professional who books a taxi every weekday — usually the same route. Speed and predictability outweigh price; they will not click around for cheaper options if the morning is tight.',
    lookingFor: ['Speed', 'Predictability', 'Saved places'],
    goals: [
      'Get to work on time every weekday',
      'Keep the cost predictable across the month',
      'Avoid surprises during peak hours',
    ],
    motivations: [
      'Work productivity — time saved is more billable hours',
      'Peace of mind that the ride will arrive',
      'Avoid the stress of public transport delays',
    ],
    needs: [
      'One-tap booking from saved Home/Work places',
      'Surge transparency before confirming',
      'Reliable card-on-file payment with no friction',
    ],
    frustrations: [
      'Surge pricing without clear explanation',
      'Drivers who cancel last-minute',
      'Apps that hide the total fare until after the ride',
    ],
    traits: [
      { label: 'Time pressure',      value: 90, low: 'Flexible',     high: 'Tight' },
      { label: 'Budget consciousness', value: 55, low: 'Spends',       high: 'Saves' },
      { label: 'Tech savvy',         value: 80, low: 'Beginner',     high: 'Power user' },
      { label: 'Usage frequency',    value: 95, low: 'Occasional',   high: 'Daily' },
    ],
  },
  {
    icon: Heart,
    name: 'The occasional rider',
    statement: 'I open the app once a month — show me all my options at once, in simple language, and let me decide without a 12-step tutorial.',
    whyRehal: 'Rehal compares taxi, bus and limo side-by-side in simple language — pick what fits in seconds, no learning curve.',
    bio: 'Owns a car or relies on others most of the time. Uses Rehal a few times a month — for nights out, when the car is unavailable, or for trips where parking is a headache.',
    lookingFor: ['Clear pricing', 'Multi-modal compare', 'Easy onboarding'],
    goals: [
      'Get places affordably without owning a second car',
      'Compare options across taxi / bus / limo before deciding',
      'Use the app without learning a manual',
    ],
    motivations: [
      'Convenience over the cost of a personal car',
      'Avoid drink-driving on a night out',
      'Try premium service for special occasions',
    ],
    needs: [
      'Side-by-side fare comparison across modes',
      'Plain-English explanations of ride types',
      'Guest checkout — no committed payment method',
    ],
    frustrations: [
      'Hidden fees that show up at confirmation',
      'Decision paralysis between similarly-priced options',
      'Apps that demand a permanent account upfront',
    ],
    traits: [
      { label: 'Time pressure',      value: 40, low: 'Flexible',     high: 'Tight' },
      { label: 'Budget consciousness', value: 70, low: 'Spends',       high: 'Saves' },
      { label: 'Tech savvy',         value: 50, low: 'Beginner',     high: 'Power user' },
      { label: 'Usage frequency',    value: 25, low: 'Occasional',   high: 'Daily' },
    ],
  },
  {
    icon: UserCircle,
    name: 'The family planner',
    statement: 'I\'m the one with the app — I book the ride, the driver calls her phone, and I track the trip until I see the doorbell ring.',
    whyRehal: 'Rehal lets you book on someone else\'s behalf — the driver calls their phone, while you track the live trip from yours.',
    bio: 'Books rides on behalf of someone else — a parent who needs to get home, a partner running late, a relative arriving at the airport. They are not the rider, but they are the coordinator.',
    lookingFor: ['Book for others', 'Live tracking', 'Driver communication'],
    goals: [
      'Get a family member home safely without driving them yourself',
      'Stay informed of pickup, route and drop-off in real time',
      'Pay from your account while the rider is someone else',
    ],
    motivations: [
      'Care for loved ones who cannot drive themselves',
      'Reduce family stress during late nights or emergencies',
      'Manage transport from one phone for multiple people',
    ],
    needs: [
      'Add a different phone number for the actual rider',
      'Share the trip URL so others can track too',
      'Editable pickup info after booking confirmation',
    ],
    frustrations: [
      'Can\'t see where the other person\'s ride is',
      'Difficult to communicate pickup details to the driver',
      'No "book for someone else" option that actually works',
    ],
    traits: [
      { label: 'Time pressure',      value: 70, low: 'Flexible',     high: 'Tight' },
      { label: 'Budget consciousness', value: 50, low: 'Spends',       high: 'Saves' },
      { label: 'Tech savvy',         value: 65, low: 'Beginner',     high: 'Power user' },
      { label: 'Usage frequency',    value: 40, low: 'Occasional',   high: 'Daily' },
    ],
  },
  {
    icon: Wallet,
    name: 'The budget-conscious',
    statement: 'I\'ll wait five extra minutes to save five dirhams — show me the cheaper option first, and let me lock the fare before I book.',
    whyRehal: 'Rehal has built-in Wait & Save and Lite modes, plus bus fares in the same compare sheet — the cheaper option is also the easy option.',
    bio: 'Cost matters most. Will pick the bus over the taxi when it makes sense, and will wait an extra five minutes to save 20%. Plans rides ahead and prepays whenever possible.',
    lookingFor: ['Cheapest fare', 'Bus + Lite options', 'Wait & Save'],
    goals: [
      'Minimize transport spending each month',
      'Plan rides ahead instead of paying surge',
      'Mix modes — bus for routine, taxi only when needed',
    ],
    motivations: [
      'Save for other priorities (rent, savings, family)',
      'Avoid feeling overcharged for a basic service',
      'Stay informed and in control of spend',
    ],
    needs: [
      'Multi-modal price comparison front and centre',
      'Wait & Save mode for non-urgent trips',
      'Clear fare breakdown with no hidden charges',
    ],
    frustrations: [
      'Hidden fees and surcharges',
      'Surge pricing during peak commutes',
      'No way to prepay or lock a fare',
    ],
    traits: [
      { label: 'Time pressure',      value: 30, low: 'Flexible',     high: 'Tight' },
      { label: 'Budget consciousness', value: 95, low: 'Spends',       high: 'Saves' },
      { label: 'Tech savvy',         value: 60, low: 'Beginner',     high: 'Power user' },
      { label: 'Usage frequency',    value: 70, low: 'Occasional',   high: 'Daily' },
    ],
  },
];

// ── Phase 1 features (the live wireframed flows) ───────────────────────────
const PHASE_1: { icon: LucideIcon; title: string; description: string; bullets: string[] }[] = [
  {
    icon: KeyRound,
    title: 'Onboarding',
    description:
      'Phone-based account creation with OTP verification, name capture and terms acceptance. Resilient session handling — including "still there?" prompts after long idle periods, graceful expiry, and welcome-back resume flows.',
    bullets: [
      'Phone + OTP signup (no email required)',
      'Persistent session with idle-timeout protection',
      'Account recovery and expired-session handling',
    ],
  },
  {
    icon: MapPin,
    title: 'Trip planning',
    description:
      'Map-first home screen built around the question "where to?" Surfaces saved places (Home, Work, favourites), recent trips, and a planning panel that lets the user pick pickup, destination and modes before committing.',
    bullets: [
      'One-tap booking from saved Home / Work',
      'Drop-pin destination selection on the map',
      'Add a different rider with their own phone & pickup',
    ],
  },
  {
    icon: Car,
    title: 'Taxi & ride-hail',
    description:
      'The product\'s core flow. Multi-tier ride types (Standard, Safe, Wait & Save, Shared, Crew, Black, Lite) presented in a single sheet. Real-time fare with surge transparency, schedule-for-later support, multi-card payment with OTP, and a 3-second undo window after booking. Live driver tracking through to ride completion.',
    bullets: [
      '7 ride types from Lite to Black, all in one comparison sheet',
      'Schedule now or later with the same trust model',
      'Card OTP, retry on failure, multi-card management',
    ],
  },
  {
    icon: Bus,
    title: 'Bus ticket',
    description:
      'Public-transport leg of the multi-modal proposition. Route browsing, bus selection, seat or pass purchase, and ticket delivery — designed to live alongside taxi and limo as a price-comparable option.',
    bullets: [
      'Browse routes by direction, time, fare',
      'Buy single tickets or passes',
      'Ticket QR',
    ],
  },
  {
    icon: Crown,
    title: 'Limo request',
    description:
      'Premium chauffeur service for events, airport runs and hourly engagements. Four pickup-selection variants (nearby station, station search, map, saved/recent), a flexible drop-off (same as pickup or different), and duration-based booking.',
    bullets: [
      'Four pickup-discovery patterns for any context',
      'Same-as-pickup or different drop-off',
      'Hourly duration selection',
    ],
  },
];

const PHASE_2: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Car,
    title: 'Car rentals',
    description:
      'Self-drive vehicle rentals with flexible duration (hours, days, weeks). License upload, vehicle selection, terms acceptance and checkout.',
  },
  {
    icon: Wrench,
    title: 'Maintenance',
    description:
      'On-demand vehicle maintenance — service booking, location-based mechanic dispatch, and transparent pricing for common repairs.',
  },
  {
    icon: Truck,
    title: 'Towing',
    description:
      'Emergency and scheduled towing requests with vehicle type detection, destination input, and live ETA tracking for the tow operator.',
  },
];

// ── Section header (icon + title) ──────────────────────────────────────────
function SectionHeader({ icon: Icon, title, iconColor }: { icon: LucideIcon; title: string; iconColor: string }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <div
        className="flex h-10 w-10 items-center justify-center rounded-md"
        style={{ background: iconColor + '22', color: iconColor }}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h2
        className="font-bold tracking-tight"
        style={{
          fontFamily: 'var(--font-heading), system-ui, sans-serif',
          fontSize: 'var(--text-heading-h3)',
          color: iconColor,
        }}
      >
        {title}
      </h2>
    </div>
  );
}

export default function OverviewPage() {
  const [openPersona, setOpenPersona] = useState<number | null>(null);

  return (
    <>
      <PageHeading title="About Rehal" />

      {/* About */}
      <section className="mb-14">
        <SectionHeader icon={Users} title="About" iconColor="var(--accent-mint)" />
        <p className="text-base leading-relaxed text-foreground/85">
          Rehal is a mobility service application that enables users to request on-demand rides
          and access transportation options efficiently and reliably.
        </p>
      </section>

      <SectionDivider />

      {/* Personas */}
      <section className="mb-14">
        <SectionHeader icon={UserCircle} title="Core personas" iconColor="var(--accent-lime)" />
        <div className="grid grid-cols-2 gap-4">
          {PERSONAS.map((p, i) => (
            <PersonaCard
              key={p.name}
              persona={p}
              onClick={() => setOpenPersona(i)}
            />
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* Phase 1 */}
      <section className="mb-14">
        <SectionHeader icon={CreditCard} title="Phase 1 features" iconColor="var(--primary)" />
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
          The five top-level flows wireframed end-to-end and ready for design-system implementation.
          Each covers happy-path booking plus the error and recovery branches that keep the
          experience trustworthy.
        </p>
        <div className="flex flex-col gap-3">
          {PHASE_1.map((f) => (
            <PhaseCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* Phase 2 */}
      <section className="mb-4">
        <SectionHeader icon={Clock} title="Phase 2 features" iconColor="var(--accent-pink)" />
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
          Scoped for the next wave once Phase 1 is in market. Three new service categories that
          build on the same core of trust, transparency and live tracking.
        </p>
        <div className="grid grid-cols-3 gap-3">
          {PHASE_2.map((f) => (
            <Phase2Card key={f.title} {...f} />
          ))}
        </div>
      </section>

      {openPersona !== null && (
        <PersonaDrawer
          persona={PERSONAS[openPersona]}
          onClose={() => setOpenPersona(null)}
        />
      )}
    </>
  );
}

// ── Persona card (vertical) ───────────────────────────────────────────────
function PersonaCard({
  persona,
  onClick,
}: {
  persona: (typeof PERSONAS)[number];
  onClick: () => void;
}) {
  const Icon = persona.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col rounded-md border border-border/40 p-6 text-left transition-colors hover:border-foreground/40"
    >
      <div
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-full"
        style={{ background: 'var(--neutral-2)', color: 'var(--neutral-5)' }}
      >
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>

      {/* Name in H3 */}
      <div
        className="mb-1 font-bold tracking-tight"
        style={{
          fontFamily: 'var(--font-heading), system-ui, sans-serif',
          fontSize: 'var(--text-heading-h3)',
        }}
      >
        {persona.name}
      </div>

      {/* Statement — fixed min-height so the "I'm looking for" sections
          align across all cards in the same row regardless of statement length. */}
      <div
        className="mb-4 text-[13px] italic leading-relaxed text-muted-foreground"
        style={{ minHeight: '5.5rem' }}
      >
        "{persona.statement}"
      </div>

      <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
        I'm looking for
      </div>
      <ul className="mb-5 flex flex-col gap-1">
        {persona.lookingFor.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-foreground/85">
            <span className="mt-1.5 text-[8px] text-foreground/60" aria-hidden="true">▶</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Learn more chip — rounded rectangle, sentence case, bold.
          No border; darkens on hover. */}
      <span className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-md bg-muted/40 px-3 py-1.5 text-[12px] font-bold text-foreground transition-colors group-hover:bg-muted">
        Learn more
        <span aria-hidden="true">→</span>
      </span>
    </button>
  );
}

// ── Phase 1 card (no numbering — just icon + title + body) ─────────────────
function PhaseCard({
  icon: Icon,
  title,
  description,
  bullets,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
}) {
  return (
    <article className="flex gap-5 rounded-md border border-border/40 p-5">
      <div
        className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full"
        style={{ background: 'var(--neutral-2)', color: 'var(--neutral-5)' }}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="flex-1">
        <h3
          className="mb-2 font-bold tracking-tight"
          style={{
            fontFamily: 'var(--font-heading), system-ui, sans-serif',
            fontSize: 'var(--text-heading-h3)',
          }}
        >
          {title}
        </h3>
        <p className="mb-3 text-[14px] leading-relaxed text-foreground/85">{description}</p>
        <ul className="flex flex-col gap-1">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-2 text-[13px] text-muted-foreground">
              <span className="mt-1 text-[8px] text-muted-foreground/70" aria-hidden="true">▶</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function SectionDivider() {
  return <hr className="my-12 border-t border-border/40" aria-hidden="true" />;
}

// ── Phase 2 card (compact, future) ────────────────────────────────────────
function Phase2Card({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <article className="flex flex-col rounded-md border border-dashed border-border/60 p-5">
      <div className="mb-3 flex items-center justify-between">
        <Icon className="h-5 w-5 text-foreground/85" aria-hidden="true" />
        <span className="rounded-full border border-border/60 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Soon
        </span>
      </div>
      <h3
        className="mb-2 font-bold tracking-tight"
        style={{
          fontFamily: 'var(--font-heading), system-ui, sans-serif',
          fontSize: 'var(--text-heading-h3)',
        }}
      >
        {title}
      </h3>
      <p className="text-[13px] leading-relaxed text-muted-foreground">{description}</p>
    </article>
  );
}
