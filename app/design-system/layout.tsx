import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DocsSidebar } from '@/components/docs/sidebar';
import { ThemeToggle } from '@/components/docs/theme-toggle';

export default function DesignSystemLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <DocsSidebar />
      <main className="relative flex-1 overflow-x-hidden">
        {/* App Demo button — fixed top-right, primary brand fill so it
            reads as the live preview entry point. */}
        <Link
          href="/demo"
          className="fixed right-6 top-6 z-50 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-bold transition-transform hover:scale-[1.02]"
          style={{ background: 'var(--primary)', color: '#0A0A0A' }}
        >
          App Demo
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        {/* Theme toggle floats fixed at bottom-left, in reverse colours. */}
        <div className="fixed bottom-6 left-6 z-50">
          <ThemeToggle />
        </div>
        <div className="mx-auto w-full max-w-[760px] px-12 py-16">
          {children}
        </div>
      </main>
    </div>
  );
}
