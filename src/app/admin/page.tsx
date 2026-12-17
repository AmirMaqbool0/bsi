import type { Metadata } from 'next';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export const metadata: Metadata = {
  title: { absolute: 'Dashboard | BSi Innovation' },
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
