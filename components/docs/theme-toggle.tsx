'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

/**
 * Two-segment toggle — Light mode | Dark mode. The currently active mode
 * is filled, the inactive mode reads as a dim option you can switch to.
 * Sentence case, bold; placed bottom-left as a floating pill.
 */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && theme === 'dark';

  return (
    <div className="inline-flex items-center gap-0.5 rounded-full border border-border/40 bg-card p-1 shadow-lg">
      <Segment
        active={!isDark}
        icon={Sun}
        label="Light mode"
        onClick={() => setTheme('light')}
      />
      <Segment
        active={isDark}
        icon={Moon}
        label="Dark mode"
        onClick={() => setTheme('dark')}
      />
    </div>
  );
}

function Segment({
  active,
  icon: Icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: typeof Sun;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-bold transition-colors ${
        active
          ? 'bg-foreground text-background'
          : 'text-muted-foreground hover:text-foreground'
      }`}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {active && <span>{label}</span>}
    </button>
  );
}
