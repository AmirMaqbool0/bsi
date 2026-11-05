import type { Metadata } from 'next';
import { BlogAdminDashboard } from '@/components/admin/BlogAdminDashboard';

export const metadata: Metadata = {
  title: { absolute: 'Blog Admin | BSi Innovation' },
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function AdminPage() {
  return <BlogAdminDashboard />;
}
