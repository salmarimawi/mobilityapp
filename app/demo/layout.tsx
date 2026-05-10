import { ThemeToggle } from '@/components/docs/theme-toggle';

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed bottom-6 left-6 z-50">
        <ThemeToggle />
      </div>
      {children}
    </div>
  );
}
