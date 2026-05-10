'use client';

// ─── Rehal core components ────────────────────────────────────────────────
// All primitives the Rehal app uses. Built on Rehal design tokens — every
// colour, size, font is a CSS variable from app/tokens.generated.css or the
// docs-chrome layer. Theme-aware (light/dark) automatically.

import { ChevronLeft, X, ChevronDown, AlertCircle, RotateCw } from 'lucide-react';
import type { ReactNode } from 'react';

// ─── Button (primary CTA + link variants) ─────────────────────────────────
export function Button({
  children,
  onClick,
  disabled,
  variant = 'primary',
  full = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'link';
  full?: boolean;
}) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40';
  const sized = full ? 'w-full py-3.5 px-6 text-[15px]' : 'py-2.5 px-5 text-sm';
  const styles = {
    primary: { background: 'var(--primary)', color: '#0A0A0A' },
    secondary: { background: 'transparent', color: 'var(--text-headline)', border: '1.5px solid var(--neutral-3)' },
    link: { background: 'transparent', color: 'var(--text-body)' },
  } as const;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${sized}`}
      style={styles[variant]}
    >
      {children}
    </button>
  );
}

// ─── Field (label + input + error wrapper) ────────────────────────────────
export function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        className="text-[12px] font-medium uppercase tracking-[0.06em]"
        style={{ color: 'var(--text-caption)' }}
      >
        {label}
      </label>
      {children}
      {error && (
        <div
          className="mt-0.5 flex items-center gap-1.5 text-[12px]"
          style={{ color: 'var(--error-fg)' }}
        >
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

// ─── Input (text field, supports error state) ─────────────────────────────
export function Input({
  value,
  onChange,
  placeholder,
  error,
  inputMode,
  className = '',
  style,
  ...rest
}: {
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  error?: boolean;
  inputMode?: 'text' | 'tel' | 'numeric' | 'email';
  className?: string;
  style?: React.CSSProperties;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'>) {
  return (
    <input
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      inputMode={inputMode}
      className={`w-full rounded-xl px-4 py-3.5 text-[14px] outline-none transition-colors focus:border-[var(--text-headline)] ${className}`}
      style={{
        background: 'var(--neutral-2)',
        color: 'var(--text-headline)',
        border: error ? '1.5px solid var(--error-fg)' : '1.5px solid transparent',
        ...style,
      }}
      {...rest}
    />
  );
}

// ─── PageIntro (title + supporting copy in a screen body) ─────────────────
export function PageIntro({ title, body }: { title: string; body?: string }) {
  return (
    <div className="mb-7">
      <h2
        className="font-bold tracking-tight"
        style={{
          fontFamily: 'var(--font-heading), system-ui, sans-serif',
          fontSize: 'var(--text-heading-h2)',
          lineHeight: 'var(--leading-heading-h2)',
          color: 'var(--text-headline)',
        }}
      >
        {title}
      </h2>
      {body && (
        <p
          className="mt-2"
          style={{
            fontSize: 'var(--text-body-md)',
            lineHeight: 'var(--leading-body-md)',
            color: 'var(--text-body)',
          }}
        >
          {body}
        </p>
      )}
    </div>
  );
}

// ─── AppBar (back / title / close) ────────────────────────────────────────
export function AppBar({
  title,
  onBack,
  onClose,
}: {
  title?: string;
  onBack?: () => void;
  onClose?: () => void;
}) {
  return (
    <div
      className="relative flex h-12 items-center justify-center px-3"
      style={{ borderBottom: '1px solid var(--border-primary)' }}
    >
      <div className="absolute left-3">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[var(--neutral-2)]"
            style={{ color: 'var(--icon-primary)' }}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
      </div>
      {title && (
        <h1
          className="text-[15px] font-semibold"
          style={{ color: 'var(--text-headline)' }}
        >
          {title}
        </h1>
      )}
      <div className="absolute right-3">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[var(--neutral-2)]"
            style={{ color: 'var(--icon-primary)' }}
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
}

// ─── StatusBar (iOS-style time + signal/wifi/battery) ─────────────────────
export function StatusBar({ tone = 'auto' }: { tone?: 'auto' | 'light' | 'dark' }) {
  const color =
    tone === 'light' ? '#FFFFFF' :
    tone === 'dark' ? '#0A0A0A' :
    'var(--text-headline)';
  return (
    <div className="flex h-11 items-center justify-between px-6 pt-2 text-[14px] font-semibold" style={{ color }}>
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal />
        <Wifi />
        <Battery />
      </div>
    </div>
  );
}

function Signal() {
  return (
    <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor" aria-hidden="true">
      <rect x="0" y="7" width="3" height="4" />
      <rect x="4" y="5" width="3" height="6" />
      <rect x="8" y="3" width="3" height="8" />
      <rect x="12" y="0" width="3" height="11" />
    </svg>
  );
}

function Wifi() {
  return (
    <svg width="15" height="11" viewBox="0 0 15 11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d="M1.5 4 Q 7.5 -1 13.5 4" />
      <path d="M3.5 6 Q 7.5 2.5 11.5 6" />
      <path d="M5.5 8 Q 7.5 6.5 9.5 8" />
      <circle cx="7.5" cy="9.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

function Battery() {
  return (
    <div className="relative flex h-[11px] w-[24px] items-center" aria-hidden="true">
      <div className="absolute inset-0 rounded-[3px]" style={{ border: '1px solid currentColor' }} />
      <div className="absolute right-[-2px] top-[3.5px] h-[4px] w-[1.5px] rounded-r-[1px]" style={{ background: 'currentColor' }} />
      <div className="absolute left-[2px] top-[2px] bottom-[2px] w-[16px] rounded-[1.5px]" style={{ background: 'currentColor' }} />
    </div>
  );
}

// ─── PhoneFrame (device shell wrapping any screen content) ────────────────
export function PhoneFrame({
  children,
  bg = 'var(--neutral-1)',
  statusTone = 'auto',
  fullBleed = false,
}: {
  children: ReactNode;
  bg?: string;
  statusTone?: 'auto' | 'light' | 'dark';
  /** When true the children fill the entire phone (incl. behind the
   *  status bar); the status bar floats as an absolute overlay on top.
   *  Use for full-bleed designs (splash, map-first home). */
  fullBleed?: boolean;
}) {
  const shellStyle: React.CSSProperties = {
    background: bg,
    borderRadius: 44,
    border: '1px solid var(--border-primary)',
    boxShadow: '0 30px 80px -20px rgba(0,0,0,0.5)',
    height: 'min(780px, 88vh)',
    aspectRatio: '375 / 780',
    flexShrink: 0,
  };
  if (fullBleed) {
    return (
      <div className="relative overflow-hidden" style={shellStyle}>
        <div className="absolute inset-0 flex flex-col">{children}</div>
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20">
          <StatusBar tone={statusTone} />
        </div>
      </div>
    );
  }
  return (
    <div className="relative flex flex-col overflow-hidden" style={shellStyle}>
      <StatusBar tone={statusTone} />
      <div className="flex flex-1 flex-col overflow-hidden">{children}</div>
    </div>
  );
}

// ─── CountryPicker (flag + dial code, opens a sheet) ──────────────────────
const COUNTRIES = [
  { code: '+971', flag: '🇦🇪', name: 'United Arab Emirates' },
  { code: '+966', flag: '🇸🇦', name: 'Saudi Arabia' },
  { code: '+974', flag: '🇶🇦', name: 'Qatar' },
  { code: '+973', flag: '🇧🇭', name: 'Bahrain' },
  { code: '+968', flag: '🇴🇲', name: 'Oman' },
  { code: '+965', flag: '🇰🇼', name: 'Kuwait' },
];

export function CountryPicker({
  value = '+971',
  onChange,
}: {
  value?: string;
  onChange?: (code: string) => void;
}) {
  const current = COUNTRIES.find((c) => c.code === value) ?? COUNTRIES[0];
  return (
    <button
      type="button"
      className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-3.5 text-[14px] font-medium"
      style={{
        background: 'var(--neutral-2)',
        color: 'var(--text-headline)',
        border: '1.5px solid transparent',
      }}
      onClick={() => onChange?.(value)}
    >
      <span className="text-[15px]">{current.flag}</span>
      <span>{current.code}</span>
      <ChevronDown className="h-3 w-3 opacity-60" />
    </button>
  );
}

// ─── OTPInput (6-digit code field) ────────────────────────────────────────
import { useRef, useState } from 'react';

export function OTPInput({
  value,
  onChange,
  error,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  error?: boolean;
}) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const setDigit = (i: number, raw: string) => {
    const d = raw.replace(/\D/g, '').slice(-1);
    const next = [...value];
    next[i] = d;
    onChange(next);
    if (d && refs.current[i + 1]) refs.current[i + 1]!.focus();
  };
  return (
    <div
      className="grid gap-2"
      style={{ gridTemplateColumns: `repeat(${value.length}, 1fr)` }}
    >
      {value.map((d, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          inputMode="numeric"
          maxLength={1}
          value={d}
          onChange={(e) => setDigit(i, e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Backspace' && !value[i] && refs.current[i - 1]) {
              refs.current[i - 1]!.focus();
            }
          }}
          className="min-w-0 rounded-lg py-3 text-center text-[18px] font-bold outline-none"
          style={{
            background: 'var(--neutral-2)',
            color: 'var(--text-headline)',
            border: error ? '1.5px solid var(--error-fg)' : '1.5px solid transparent',
          }}
        />
      ))}
    </div>
  );
}

// ─── ResendButton (with cooldown timer) ───────────────────────────────────
export function ResendButton({
  cooldown,
  onClick,
  sending = false,
}: {
  cooldown: number;
  onClick?: () => void;
  sending?: boolean;
}) {
  const disabled = cooldown > 0 || sending;
  return (
    <div className="mt-4 flex flex-col gap-1">
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className="inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold disabled:opacity-50"
        style={{ color: 'var(--text-headline)' }}
      >
        <RotateCw className={`h-3.5 w-3.5 ${sending ? 'animate-spin' : ''}`} aria-hidden="true" />
        {sending ? 'Sending new code' : 'Resend code'}
      </button>
      {cooldown > 0 && !sending && (
        <span className="text-[12px]" style={{ color: 'var(--text-caption)' }}>
          You can request a new code in 0:{String(cooldown).padStart(2, '0')}.
        </span>
      )}
    </div>
  );
}

// ─── ScreenBody / CTABar — layout slots inside a phone screen ─────────────
export function ScreenBody({ children }: { children: ReactNode }) {
  return <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>;
}

export function CTABar({ children }: { children: ReactNode }) {
  return <div className="px-6 pb-7 pt-3">{children}</div>;
}
