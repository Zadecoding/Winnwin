'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FadeIn } from '@/components/animations/FadeIn';
import { HoverLiftCard } from '@/components/animations/HoverLiftCard';
import { Float } from '@/components/animations/Float';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FeaturedGames } from '@/components/home/FeaturedGames';
import { 
  Gamepad2, 
  Trophy, 
  Wallet, 
  ShieldCheck,
  ChevronRight,
  TrendingUp,
  Gift
} from 'lucide-react';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 relative">
        {/* --- Hero Section --- */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-[90vh] flex flex-col justify-center">
          {/* Animated Background Elements */}
          <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[150px] pointer-events-none" />
          <div className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] bg-secondary/30 rounded-full blur-[150px] pointer-events-none" />
          
          <Float delay={0} yOffset={[0, -20, 0]} className="absolute top-1/3 left-1/4 mix-blend-screen opacity-50 hidden md:block">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-transparent blur-[8px]" />
          </Float>
          
          <Float delay={1.5} yOffset={[0, 30, 0]} duration={5} className="absolute top-1/2 right-1/4 mix-blend-screen opacity-40 hidden md:block">
            <div className="w-32 h-32 rounded-full bg-gradient-to-bl from-[oklch(0.7_0.15_95)] to-transparent blur-[12px]" />
          </Float>

          <div className="container px-4 relative z-10">
            <FadeIn className="max-w-4xl mx-auto text-center">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium mb-6 text-primary border-primary/20">
                <Trophy className="w-4 h-4" />
                #1 Premium Gaming Platform
              </span>
              
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 font-heading text-glow text-white leading-tight">
                Where Winners <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[oklch(0.85_0.15_95)] to-[#FFED94]">Play Premium</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Experience the next generation of online entertainment. Provably fair games, instant withdrawals, and exclusive VIP rewards tailored for high rollers.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/auth/register">
                  <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg font-bold text-black bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)] hover:shadow-[0_0_30px_rgba(250,196,68,0.5)] transition-all border-0 group">
                    Start Winning Now
                    <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/games">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg glass-card hover:bg-white/5 border-white/10">
                    Explore Games
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* --- Stats Strip --- */}
        <section className="border-y border-white/5 bg-[#0a0d16]/50 backdrop-blur-sm relative z-20">
          <div className="container px-4 py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/5">
              <FadeIn delay={0.1} direction="up" className="text-center px-4">
                <div className="text-3xl md:text-4xl font-bold font-heading text-primary mb-1">₹2.4M+</div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Paid Today</div>
              </FadeIn>
              <FadeIn delay={0.2} direction="up" className="text-center px-4">
                <div className="text-3xl md:text-4xl font-bold font-heading text-white mb-1">500+</div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Premium Games</div>
              </FadeIn>
              <FadeIn delay={0.3} direction="up" className="text-center px-4">
                <div className="text-3xl md:text-4xl font-bold font-heading text-white mb-1">&lt; 5m</div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Avg Cashout</div>
              </FadeIn>
              <FadeIn delay={0.4} direction="up" className="text-center px-4">
                <div className="text-3xl md:text-4xl font-bold font-heading text-white mb-1">24/7</div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">VIP Support</div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* --- Featured Games --- */}
        <FeaturedGames />

        {/* --- Features Grid --- */}
        <section className="py-24 container px-4 relative z-20">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-glow text-white">Why Choose WinnWin</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">We've engineered the ultimate platform prioritizing your security, experience, and rewards.</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FadeIn delay={0.1}>
              <HoverLiftCard className="p-8 h-full">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                  <Gamepad2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Exclusive Games</h3>
                <p className="text-muted-foreground leading-relaxed">Access to premium in-house originals and top-tier provider games you won't find anywhere else.</p>
              </HoverLiftCard>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <HoverLiftCard className="p-8 h-full">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                  <Wallet className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Instant Payouts</h3>
                <p className="text-muted-foreground leading-relaxed">No more waiting. Our automated system processes withdrawals in seconds, straight to your preferred wallet.</p>
              </HoverLiftCard>
            </FadeIn>
            
            <FadeIn delay={0.3}>
              <HoverLiftCard className="p-8 h-full">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Provably Fair</h3>
                <p className="text-muted-foreground leading-relaxed">100% transparency. Every bet can be independently verified on-chain, ensuring absolute fairness.</p>
              </HoverLiftCard>
            </FadeIn>
          </div>
        </section>

        {/* --- Highlight CTA --- */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 border-y border-primary/20" />
          <div className="container px-4 relative z-20">
            <div className="glass-panel rounded-3xl p-8 md:p-16 border-primary/20 bg-black/40 flex flex-col md:flex-row items-center justify-between gap-12">
              <FadeIn direction="left" className="flex-1">
                <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">VIP Club</span>
                <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-white text-glow">Unlock Elite Rewards</h2>
                <p className="text-lg text-muted-foreground mb-8 text-neutral-300">
                  Level up your gameplay to unlock daily cashbacks, dedicated account managers, and exclusive luxury gifts. The higher you play, the richer the rewards.
                </p>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <Gift className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">Daily Bonuses</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">Level Up Rewards</span>
                  </div>
                </div>
              </FadeIn>
              
              <FadeIn direction="right" delay={0.2} className="flex-1 w-full flex justify-end">
                <div className="relative w-full max-w-sm aspect-square">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary to-[oklch(0.85_0.15_95)] rounded-full blur-[60px] opacity-40 animate-pulse" />
                  <div className="absolute inset-4 glass-card rounded-full border-primary/30 flex items-center justify-center">
                    <div className="text-center">
                      <Trophy className="w-20 h-20 text-primary mx-auto mb-4" />
                      <div className="text-2xl font-bold text-white">Join VIP</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
