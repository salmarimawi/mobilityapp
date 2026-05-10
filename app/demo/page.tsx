'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft, ChevronRight, ChevronDown } from 'lucide-react';
import {
  Button,
  Field,
  Input,
  PageIntro,
  AppBar,
  PhoneFrame,
  CountryPicker,
  OTPInput,
  ResendButton,
  ScreenBody,
  CTABar,
} from '@/components/rehal/primitives';
import {
  TransitionScreen,
  FlipWordmark,
} from '@/components/rehal/loading-screen';
import { PatternTile } from '@/components/rehal/pattern-tile';
import {
  FLOW_GROUPS,
  ALL_SCREEN_IDS,
  type FlowKind,
  type FlowNodeShape,
  type FlowGroup,
} from '@/components/demo/sidebar';

// ─── Single-phone demo ───────────────────────────────────────────────────
// Sidebar on the left is an accordion of flow groups (1. Onboarding,
// 2. Home, ...). Click a screen entry to preview it.

const SCREEN_RENDERERS: Record<string, () => ReactNode> = {
  splash:         () => <SplashFrame />,
  restore:        () => <RestoreFrame />,
  phone:          () => <PhoneEntryFrame />,
  'phone-invalid':() => <PhoneEntryFrame errored />,
  otp:            () => <OTPFrame />,
  'otp-wrong':    () => <OTPFrame errored />,
  'otp-resend':   () => <OTPFrame resending />,
  name:           () => <NameFrame />,
  create:         () => <CreateFrame />,
};

const KIND_BG: Record<FlowKind, string> = {
  ent: 'var(--accent-lime)',
  scr: 'var(--accent-sky)',
  err: 'var(--error-fg)',
  sys: 'var(--secondary)',
};

const KIND_LABEL: Record<FlowKind, string> = { ent: 'ENT', scr: 'SCR', err: 'ERR', sys: 'SYS' };

// Look up the flow node + group for a given screen id.
function findEntry(id: string): { group: FlowGroup; node: FlowNodeShape } | null {
  for (const g of FLOW_GROUPS) {
    for (const s of g.screens) {
      if (s.id === id) return { group: g, node: s };
      const child = s.children?.find((c) => c.id === id);
      if (child) return { group: g, node: child };
    }
  }
  return null;
}

export default function DemoPage() {
  const [active, setActive] = useState<string>('splash');
  const [openGroups, setOpenGroups] = useState<Set<string>>(new Set(['onboarding']));

  useEffect(() => {
    const fromHash = (): string | null => {
      const id = window.location.hash.slice(1);
      return ALL_SCREEN_IDS.includes(id) ? id : null;
    };
    const initial = fromHash();
    if (initial) {
      setActive(initial);
      const e = findEntry(initial);
      if (e) setOpenGroups((s) => new Set([...s, e.group.id]));
    }
    const onHashChange = () => {
      const next = fromHash();
      if (next) setActive(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelect = (id: string) => {
    setActive(id);
    if (typeof window !== 'undefined' && window.location.hash !== `#${id}`) {
      window.history.pushState(null, '', `#${id}`);
    }
  };

  const toggleGroup = (id: string) => {
    setOpenGroups((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const entry = findEntry(active);

  return (
    <div className="flex min-h-screen">
      <DemoSidebar
        active={active}
        onSelect={handleSelect}
        openGroups={openGroups}
        onToggleGroup={toggleGroup}
      />
      <main className="flex h-screen flex-1 items-center justify-center overflow-hidden px-12">
        {/* Re-mount on screen change so animations re-trigger. */}
        <div key={active}>{SCREEN_RENDERERS[active]?.()}</div>
      </main>
    </div>
  );
}

// ─── Sidebar ─────────────────────────────────────────────────────────────
function DemoSidebar({
  active,
  onSelect,
  openGroups,
  onToggleGroup,
}: {
  active: string;
  onSelect: (id: string) => void;
  openGroups: Set<string>;
  onToggleGroup: (id: string) => void;
}) {
  return (
    <aside className="sticky top-0 flex h-screen w-64 flex-shrink-0 flex-col border-r border-border bg-background">
      <Link
        href="/design-system"
        className="inline-flex items-center gap-1.5 px-6 pt-7 pb-4 text-[12px] font-bold transition-colors hover:opacity-80"
        style={{ color: 'var(--muted-foreground)' }}
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Design System
      </Link>

      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        {FLOW_GROUPS.map((g) => (
          <FlowGroupSection
            key={g.id}
            group={g}
            open={openGroups.has(g.id)}
            onToggle={() => onToggleGroup(g.id)}
            active={active}
            onSelect={onSelect}
          />
        ))}
      </nav>
    </aside>
  );
}

function FlowGroupSection({
  group,
  open,
  onToggle,
  active,
  onSelect,
}: {
  group: FlowGroup;
  open: boolean;
  onToggle: () => void;
  active: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="mb-1">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left transition-colors hover:bg-muted"
      >
        <ChevronRight
          className={`h-3 w-3 transition-transform ${open ? 'rotate-90' : ''}`}
          style={{ color: 'var(--muted-foreground)' }}
          aria-hidden="true"
        />
        <span
          className="font-mono text-[10px] font-bold"
          style={{ color: 'var(--muted-foreground)' }}
        >
          {group.num}
        </span>
        <span
          className="font-bold tracking-tight"
          style={{
            fontFamily: 'var(--font-heading), system-ui, sans-serif',
            fontSize: 14,
            color: 'var(--text-headline)',
          }}
        >
          {group.title}
        </span>
      </button>
      {open && (
        <ul className="mt-px flex flex-col gap-px pl-2">
          {group.screens.map((n) => (
            <FlowNodeRow key={n.id} node={n} active={active} onSelect={onSelect} />
          ))}
        </ul>
      )}
    </div>
  );
}

function FlowNodeRow({
  node,
  active,
  onSelect,
  child = false,
}: {
  node: FlowNodeShape;
  active: string;
  onSelect: (id: string) => void;
  child?: boolean;
}) {
  const isActive = active === node.id;
  return (
    <li>
      <a
        href={`#${node.id}`}
        onClick={(e) => {
          e.preventDefault();
          onSelect(node.id);
        }}
        className={`flex w-full items-center gap-2 rounded-md py-1.5 text-[12px] transition-colors ${
          child ? 'pl-6 pr-3' : 'px-3'
        } ${isActive ? 'bg-foreground text-background' : 'hover:bg-muted'}`}
      >
        {child ? (
          <ChevronDown className="h-3 w-3 -rotate-90 opacity-40" aria-hidden="true" />
        ) : null}
        <span
          className="font-mono text-[10px] font-bold"
          style={{ color: isActive ? 'inherit' : 'var(--muted-foreground)' }}
        >
          {node.num}
        </span>
        <span className="flex-1 truncate">{node.title}</span>
        <KindChip kind={node.kind} />
      </a>
      {node.children && (
        <ul className="flex flex-col gap-px">
          {node.children.map((c) => (
            <FlowNodeRow
              key={c.id}
              node={c}
              active={active}
              onSelect={onSelect}
              child
            />
          ))}
        </ul>
      )}
    </li>
  );
}

function NumChip({ children }: { children: ReactNode }) {
  return (
    <span
      className="px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider"
      style={{
        background: 'var(--neutral-1)',
        color: 'var(--muted-foreground)',
        border: '1.5px solid var(--border)',
      }}
    >
      {children}
    </span>
  );
}

function KindChip({ kind }: { kind: FlowKind }) {
  return (
    <span
      className="px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider"
      style={{ background: KIND_BG[kind], color: '#0A0A0A' }}
    >
      {KIND_LABEL[kind]}
    </span>
  );
}

// ─── 1.1 Splash ──────────────────────────────────────────────────────────
function SplashFrame() {
  return (
    <PhoneFrame bg="var(--primary)" statusTone="dark" fullBleed>
      <div className="relative h-full w-full overflow-hidden">
        <PatternTile
          index={0}
          bg="var(--primary)"
          noodle="var(--accent-pink)"
          className="absolute inset-x-0 top-0 aspect-square w-full"
        />
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <FlipWordmark size={44} loop>Rehal</FlipWordmark>
        </div>
      </div>
    </PhoneFrame>
  );
}

// ─── 1.2 Restore ─────────────────────────────────────────────────────────
function RestoreFrame() {
  return (
    <PhoneFrame bg="var(--secondary)" statusTone="dark">
      <TransitionScreen
        bg="var(--secondary)"
        noodle="var(--accent-lime)"
        tileIndex={7}
        messages={['Welcome back, Sara…', 'Loading your last trip…', 'Almost ready…']}
        intervalMs={1500}
      />
    </PhoneFrame>
  );
}

// ─── 1.3 / 1.3.1 Phone entry ─────────────────────────────────────────────
function PhoneEntryFrame({ errored = false }: { errored?: boolean }) {
  const [phone, setPhone] = useState(errored ? '5X-12' : '');
  const [dial, setDial] = useState('+971');
  return (
    <PhoneFrame>
      <AppBar title="Sign in" onBack={errored ? () => {} : undefined} />
      <ScreenBody>
        <PageIntro
          title="Enter your mobile number"
          body="We'll text you a 4-digit code to verify it's you."
        />
        <Field
          label="Mobile number"
          error={errored ? 'Enter a valid mobile number.' : undefined}
        >
          <div className="flex gap-2">
            <CountryPicker value={dial} onChange={setDial} />
            <Input
              value={phone}
              onChange={setPhone}
              inputMode="tel"
              error={errored}
              placeholder="50 123 4567"
            />
          </div>
        </Field>
      </ScreenBody>
      <CTABar>
        <Button full disabled={!errored && phone.replace(/\D/g, '').length < 8}>
          {errored ? 'Fix number' : 'Send code'}
        </Button>
      </CTABar>
    </PhoneFrame>
  );
}

// ─── 1.4 / 1.4.1 / 1.4.2 OTP ─────────────────────────────────────────────
function OTPFrame({
  errored = false,
  resending = false,
}: {
  errored?: boolean;
  resending?: boolean;
}) {
  const initial = errored
    ? ['1', '2', '3', '4']
    : ['', '', '', ''];
  const [v, setV] = useState<string[]>(initial);
  const [cooldown, setCooldown] = useState(45);
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);
  return (
    <PhoneFrame>
      <AppBar title="Verify" onBack={() => {}} />
      <ScreenBody>
        <PageIntro
          title="Enter your code"
          body="We sent a 4-digit code to +971 5X XXX 1234."
        />
        <Field
          label="Verification code"
          error={errored ? "That code isn't right. Try again." : undefined}
        >
          <OTPInput value={v} onChange={setV} error={errored} />
        </Field>
        <ResendButton cooldown={resending ? 0 : cooldown} sending={resending} />
      </ScreenBody>
      <CTABar>
        <Button full disabled={resending || v.some((d) => !d)}>
          Verify
        </Button>
      </CTABar>
    </PhoneFrame>
  );
}

// ─── 1.5 Display name ────────────────────────────────────────────────────
function NameFrame() {
  const [name, setName] = useState('');
  return (
    <PhoneFrame>
      <AppBar title="Your profile" onBack={() => {}} />
      <ScreenBody>
        <PageIntro
          title="What should we call you?"
          body="This is the name your driver will see at pickup."
        />
        <Field label="Display name">
          <Input value={name} onChange={setName} placeholder="e.g. Sara" />
        </Field>
        <p
          className="mt-4 text-[12px] leading-relaxed"
          style={{ color: 'var(--text-caption)' }}
        >
          By tapping <b>Continue</b>, you agree to our{' '}
          <a href="#" style={{ color: 'var(--text-headline)' }}>Terms of Service</a>{' '}
          and{' '}
          <a href="#" style={{ color: 'var(--text-headline)' }}>Privacy Policy</a>.
        </p>
      </ScreenBody>
      <CTABar>
        <Button full disabled={!name}>Continue</Button>
      </CTABar>
    </PhoneFrame>
  );
}

// ─── 1.6 Account creation ────────────────────────────────────────────────
function CreateFrame() {
  return (
    <PhoneFrame bg="var(--secondary)" statusTone="dark">
      <TransitionScreen
        bg="var(--secondary)"
        noodle="var(--accent-lime)"
        tileIndex={7}
        messages={['Creating your account…', 'Saving preferences…', 'Welcome to Rehal']}
        intervalMs={1500}
      />
    </PhoneFrame>
  );
}
