import { redirect } from 'next/navigation';

// Root /design-system redirects to the first real section.
// Sidebar doesn't surface an Overview link — Colours IS the entry point.
export default function DesignSystemRoot() {
  redirect('/design-system/overview');
}
