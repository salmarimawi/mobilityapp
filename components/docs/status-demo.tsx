'use client';

import { CheckCircle2, AlertTriangle, XCircle, Info } from 'lucide-react';

/**
 * Visual demo of one status state. Two tokens only: --{state}-bg and
 * --{state}-fg. Foreground covers both text and icon — same colour.
 */
export function StatusDemo({
  state,
  bgCssVar,
  fgCssVar,
  message,
}: {
  state: 'Success' | 'Warning' | 'Error' | 'Info';
  bgCssVar: string;
  fgCssVar: string;
  message: string;
}) {
  const Icon = STATE_ICONS[state];
  return (
    <div
      className="flex items-center gap-3 rounded-md px-4 py-3 mb-3"
      style={{ background: `var(${bgCssVar})`, color: `var(${fgCssVar})` }}
    >
      <Icon className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
      <div className="flex flex-col">
        <span className="text-sm font-semibold">{state}</span>
        <span className="text-[12px] opacity-90">{message}</span>
      </div>
    </div>
  );
}

const STATE_ICONS = {
  Success: CheckCircle2,
  Warning: AlertTriangle,
  Error: XCircle,
  Info: Info,
};
