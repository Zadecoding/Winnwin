import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, ChevronLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background relative overflow-hidden px-4">
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 text-center max-w-md">
        <div className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FFED94] mb-2">404</div>
        <h1 className="text-2xl font-bold text-white mb-3">Page Not Found</h1>
        <p className="text-muted-foreground mb-8">
          Oops! The page you&apos;re looking for doesn&apos;t exist. Maybe the game you wanted moved, or the URL is incorrect.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button className="gap-2 text-black bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)] font-bold h-12 px-6">
              <Home className="w-4 h-4" /> Go Home
            </Button>
          </Link>
          <Link href="/games">
            <Button variant="outline" className="gap-2 glass-card border-white/10 h-12 px-6">
              <ChevronLeft className="w-4 h-4" /> Browse Games
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
