import { DocsSidebar } from '@/components/docs/sidebar';

export default function DesignSystemLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <DocsSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl px-12 py-16">{children}</div>
      </main>
    </div>
  );
}
