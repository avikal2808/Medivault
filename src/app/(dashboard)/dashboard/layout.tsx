import DashboardHeader from '@/components/dashboard-header';
import DashboardNav from '@/components/dashboard-nav';
import { protectedRoute } from '@/lib/auth';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await protectedRoute();

  return (
    <div className="min-h-screen w-full flex">
      <DashboardNav />
      <div className="flex flex-col flex-1">
        <DashboardHeader user={user} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-muted/20">
          {children}
        </main>
      </div>
    </div>
  );
}
