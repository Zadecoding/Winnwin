'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export function Navbar() {
  const pathname = usePathname();
  const isAuthPage = pathname.startsWith('/auth');

  if (isAuthPage) return null;

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 inset-x-0 z-50 glass-card rounded-none border-b border-white/5 backdrop-blur-xl supports-[backdrop-filter]:bg-background/40"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-[oklch(0.7_0.15_95)] grid place-items-center text-primary-foreground font-bold shadow-[0_0_15px_rgba(250,196,68,0.5)] group-hover:scale-105 transition-transform duration-300">
            W
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Winn<span className="text-primary">Win</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/games" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Games</Link>
          <Link href="/vip" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">VIP</Link>
          <Link href="/promotions" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Promotions</Link>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/auth/login">
            <Button variant="ghost" className="hidden sm:inline-flex text-muted-foreground hover:text-foreground">
              Log In
            </Button>
          </Link>
          <Link href="/auth/register">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(250,196,68,0.3)]">
              Sign Up
            </Button>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
