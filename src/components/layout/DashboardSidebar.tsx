'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Wallet, 
  Gamepad2, 
  History, 
  Settings,
  LogOut,
  Crown,
  Gift,
  ChevronRight,
  Trophy
} from 'lucide-react';
import { logout } from '@/app/auth/actions';

export function DashboardSidebar() {
  const pathname = usePathname();

  const mainLinks = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Wallet', href: '/dashboard/wallet', icon: Wallet },
    { name: 'Games', href: '/dashboard/games', icon: Gamepad2 },
    { name: 'History', href: '/dashboard/history', icon: History },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  const extraLinks = [
    { name: 'VIP Club', href: '/vip', icon: Crown },
    { name: 'Promotions', href: '/promotions', icon: Gift },
  ];

  const NavLink = ({ link }: { link: { name: string; href: string; icon: React.ComponentType<{ className?: string }> } }) => {
    const Icon = link.icon;
    const isActive = pathname === link.href || (link.href !== '/dashboard' && pathname.startsWith(link.href) && link.href.includes('/dashboard'));

    return (
      <Link 
        href={link.href}
        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
          isActive 
            ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(250,196,68,0.1)]' 
            : 'text-muted-foreground hover:text-white hover:bg-white/5'
        }`}
      >
        <Icon className="w-5 h-5 flex-shrink-0" />
        <span className="font-medium">{link.name}</span>
        {isActive && <ChevronRight className="w-4 h-4 ml-auto opacity-60" />}
      </Link>
    );
  };

  return (
    <aside className="fixed inset-y-0 left-0 w-64 glass-panel border-r border-white/5 hidden md:flex flex-col z-40">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-white/5">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-[oklch(0.7_0.15_95)] grid place-items-center text-primary-foreground font-black shadow-[0_0_15px_rgba(250,196,68,0.5)] group-hover:scale-105 transition-transform">
            W
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Winn<span className="text-primary">Win</span>
          </span>
        </Link>
      </div>

      {/* User Balance Strip */}
      <div className="mx-4 mt-4 p-3 rounded-xl bg-primary/5 border border-primary/20 flex items-center justify-between">
        <div>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Balance</p>
          <p className="font-black text-white text-sm"><span className="text-primary">$</span>1,250.00</p>
        </div>
        <Link href="/dashboard/wallet">
          <div className="w-8 h-8 rounded-lg bg-primary/20 hover:bg-primary/30 flex items-center justify-center text-primary transition-colors">
            <Wallet className="w-4 h-4" />
          </div>
        </Link>
      </div>

      {/* Main Nav */}
      <div className="flex-1 py-4 px-4 overflow-y-auto space-y-1">
        <p className="px-4 text-[10px] font-bold text-muted-foreground/50 uppercase tracking-widest mb-2">Main Menu</p>
        {mainLinks.map(link => <NavLink key={link.href} link={link} />)}

        <div className="pt-4 mt-4 border-t border-white/5">
          <p className="px-4 text-[10px] font-bold text-muted-foreground/50 uppercase tracking-widest mb-2">Discover</p>
          {extraLinks.map(link => <NavLink key={link.href} link={link} />)}
        </div>

        {/* VIP Progress */}
        <div className="mt-4 mx-0 p-4 rounded-xl bg-white/5 border border-white/5">
          <div className="flex items-center gap-2 mb-2">
            <Trophy className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-white">Bronze VIP</span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-[#FFED94] w-[30%]" />
          </div>
          <p className="text-[10px] text-muted-foreground mt-1">$350 / $500 to Silver</p>
        </div>
      </div>

      {/* Sign Out */}
      <div className="p-4 border-t border-white/5">
        <form action={logout}>
          <button type="submit" className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all font-medium group">
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </form>
      </div>
    </aside>
  );
}
