import { DashboardSidebar } from '@/components/layout/DashboardSidebar';

// Reusing DashboardSidebar for admin but we could make a specific AdminSidebar later
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#080b13] flex">
      <DashboardSidebar />
      <div className="flex-1 md:ml-64 flex flex-col">
        <header className="h-16 border-b border-destructive/20 bg-destructive/5 flex items-center px-4 md:px-8 justify-between">
          <div className="flex items-center gap-3">
             <div className="bg-destructive text-destructive-foreground px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
               Admin Mode
             </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
