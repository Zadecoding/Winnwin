import { DashboardSidebar } from '@/components/layout/DashboardSidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#080b13] flex">
      <DashboardSidebar />
      <div className="flex-1 md:ml-64 flex flex-col">
        {/* Mobile Header would go here */}
        <header className="h-16 border-b border-white/5 glass-panel flex md:hidden items-center px-4">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-[oklch(0.7_0.15_95)] grid place-items-center text-primary-foreground font-bold">
            W
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
