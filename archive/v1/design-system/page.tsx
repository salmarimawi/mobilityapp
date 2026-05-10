import { redirect } from 'next/navigation';

// /design-system entry redirects to the first real section.
// Sidebar no longer surfaces an Overview link.
export default function DesignSystemRoot() {
  redirect('/design-system/brand');
}
