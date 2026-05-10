'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { PatternTile } from './pattern-tile';

// ─── LoadingScreen (used for SPLASH) ──────────────────────────────────────
// Pattern tile fills the top half; wordmark / shimmer fills the centre below.

export function LoadingScreen({
  bg,
  noodle,
  tileIndex = 0,
  children,
}: {
  bg: string;
  noodle: string;
  tileIndex?: number;
  children?: ReactNode;
}) {
  return (
    <div className="relative flex h-full w-full flex-col" style={{ background: bg }}>
      <div className="aspect-square w-full">
        <PatternTile
          index={tileIndex}
          bg={bg}
          noodle={noodle}
          durationS={2}
          className="h-full w-full"
        />
      </div>
      <div className="flex flex-1 items-center justify-center px-6">
        {children}
      </div>
    </div>
  );
}

// ─── TransitionScreen (used for RESTORE / ACCOUNT CREATION) ───────────────
// Small "Rehal" wordmark top-left, the brand-coloured pattern tile centred
// in the middle of the screen, typewriter-style message at the bottom.

export function TransitionScreen({
  bg,
  noodle,
  tileIndex = 1,
  messages,
  intervalMs = 1500,
  textColor = '#0A0A0A',
}: {
  bg: string;
  noodle: string;
  tileIndex?: number;
  messages: string[];
  /** Time each message stays before the next flips in. */
  intervalMs?: number;
  textColor?: string;
}) {
  return (
    <div className="flex h-full w-full flex-col" style={{ background: bg }}>
      <div
        className="px-6 pt-3 text-[28px] font-bold tracking-tight"
        style={{ fontFamily: 'var(--font-heading), system-ui, sans-serif', color: textColor }}
      >
        Rehal
      </div>
      <div className="my-auto aspect-square w-full">
        <PatternTile
          index={tileIndex}
          bg={bg}
          noodle={noodle}
          durationS={2}
          className="h-full w-full"
        />
      </div>
      <div className="px-6 pb-10">
        <FlipMessages messages={messages} intervalMs={intervalMs} color={textColor} />
      </div>
    </div>
  );
}

// ─── FlipWordmark / LetterReveal ──────────────────────────────────────────
// Per-letter reveal: each character drops in with a translateY + blur fade,
// staggered ~50ms apart. Reads like a smooth ink-print, à la React Bits'
// SplitText animation. Used for splash + transition messages.

export function FlipWordmark({
  children = 'Rehal',
  color = '#0A0A0A',
  size = 56,
  loop = false,
}: {
  children?: string;
  color?: string;
  size?: number;
  loop?: boolean;
}) {
  return (
    <LetterReveal color={color} size={size} delayPerChar={75} duration={loop ? 4200 : 620} loop={loop}>
      {children ?? ''}
    </LetterReveal>
  );
}

export function LetterReveal({
  children,
  color = '#0A0A0A',
  size = 24,
  weight = 700,
  family = 'heading',
  delayPerChar = 35,
  duration = 520,
  loop = false,
}: {
  children: string;
  color?: string;
  size?: number | string;
  weight?: number;
  family?: 'heading' | 'body';
  delayPerChar?: number;
  duration?: number;
  loop?: boolean;
}) {
  const words = children.split(' ');
  let i = -1;
  const fontFamily =
    family === 'heading'
      ? 'var(--font-heading), system-ui, sans-serif'
      : 'var(--font-body), system-ui, sans-serif';
  return (
    <>
      <span
        className="inline-flex flex-wrap"
        style={{ fontFamily, color, fontSize: size, lineHeight: 1.25, fontWeight: weight }}
      >
        {words.map((word, wi) => (
          <span key={wi} className="inline-block whitespace-nowrap">
            {word.split('').map((ch, ci) => {
              i += 1;
              return (
                <span
                  key={ci}
                  className={`${loop ? 'rehal-letter-loop' : 'rehal-letter-reveal'} inline-block`}
                  style={{
                    animationDelay: `${i * delayPerChar}ms`,
                    animationDuration: `${duration}ms`,
                  }}
                >
                  {ch}
                </span>
              );
            })}
            {wi < words.length - 1 && (
              <span
                className="rehal-letter-reveal inline-block"
                style={{
                  animationDelay: `${++i * delayPerChar}ms`,
                  animationDuration: `${duration}ms`,
                  whiteSpace: 'pre',
                }}
              >
                {'\u00A0'}
              </span>
            )}
          </span>
        ))}
      </span>
      <style>{`
        .rehal-letter-reveal {
          opacity: 0;
          transform: translateY(14px);
          filter: blur(8px);
          animation-name: rehal-letter-reveal;
          animation-timing-function: cubic-bezier(0.22, 0.7, 0.2, 1);
          animation-fill-mode: forwards;
        }
        @keyframes rehal-letter-reveal {
          0%   { opacity: 0; transform: translateY(14px); filter: blur(8px); }
          100% { opacity: 1; transform: translateY(0);   filter: blur(0); }
        }
        .rehal-letter-loop {
          opacity: 0;
          transform: translateY(14px);
          filter: blur(8px);
          animation-name: rehal-letter-loop;
          animation-timing-function: cubic-bezier(0.22, 0.7, 0.2, 1);
          animation-iteration-count: infinite;
        }
        @keyframes rehal-letter-loop {
          0%, 4%   { opacity: 0; transform: translateY(14px);  filter: blur(8px); }
          18%      { opacity: 1; transform: translateY(0);     filter: blur(0); }
          70%      { opacity: 1; transform: translateY(0);     filter: blur(0); }
          85%      { opacity: 0; transform: translateY(-14px); filter: blur(8px); }
          100%     { opacity: 0; transform: translateY(-14px); filter: blur(8px); }
        }
      `}</style>
    </>
  );
}

// ─── FlipMessages ─────────────────────────────────────────────────────────
// Cycles through messages with a 3D vertical flip — outgoing message rotates
// up and away, incoming flips in from below. Used for restore + account-
// creation transitions.

function FlipMessages({
  messages,
  intervalMs,
  color,
}: {
  messages: string[];
  intervalMs: number;
  color: string;
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= messages.length - 1) return;
    const t = setTimeout(() => setI((v) => v + 1), intervalMs);
    return () => clearTimeout(t);
  }, [i, messages, intervalMs]);

  return (
    <div className="text-left">
      <LetterReveal
        key={i}
        color={color}
        size="var(--text-heading-h2)"
        family="body"
        weight={700}
        delayPerChar={28}
        duration={520}
      >
        {messages[i]}
      </LetterReveal>
    </div>
  );
}
