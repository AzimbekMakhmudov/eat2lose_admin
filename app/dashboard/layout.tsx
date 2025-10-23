import AuthGuard from '@/components/AuthGuard';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 pl-64">
          <Topbar />
          <main className="mt-16 p-6">{children}</main>
        </div>
      </div>
    </AuthGuard>
  );
}

