'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FadeIn } from '@/components/animations/FadeIn';
import { HoverLiftCard } from '@/components/animations/HoverLiftCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useState } from 'react';
import { 
  Gift, Clock, Percent, Zap, Star, ChevronRight, 
  Trophy, Calendar, TrendingUp, CheckCircle, Timer
} from 'lucide-react';

const PROMOTIONS = [
  {
    id: 'welcome-bonus',
    category: 'New Player',
    title: 'Welcome Bonus Pack',
    subtitle: '300% up to $3,000 + 100 Free Spins',
    description: 'Start your premium journey with our generous welcome package. Make a first deposit and receive a massive bonus across your first three deposits.',
    gradient: 'from-primary to-[#FFED94]',
    icon: Gift,
    textColor: 'text-primary',
    badge: 'HOT',
    badgeColor: 'bg-red-500',
    expiry: 'Ongoing',
    terms: 'Min deposit $10. 30x wagering requirement. T&Cs apply.',
    cta: 'Claim Bonus',
  },
  {
    id: 'daily-cashback',
    category: 'Cashback',
    title: 'Daily Cashback',
    subtitle: 'Up to 10% back on losses daily',
    description: 'Never feel the sting of a losing day again. Earn daily cashback on net losses, credited to your wallet automatically each morning.',
    gradient: 'from-emerald-500 to-teal-700',
    icon: Percent,
    textColor: 'text-emerald-400',
    badge: 'DAILY',
    badgeColor: 'bg-emerald-600',
    expiry: 'Ongoing',
    terms: 'Cashback percentage varies by VIP tier. Min daily loss $20.',
    cta: 'Learn More',
  },
  {
    id: 'reload-bonus',
    category: 'Deposit',
    title: 'Monday Reload',
    subtitle: '100% Reload Bonus up to $500',
    description: 'Kickstart your week every Monday with a 100% match deposit bonus. More money to play with, more chances to win big.',
    gradient: 'from-blue-500 to-indigo-700',
    icon: Calendar,
    textColor: 'text-blue-400',
    badge: 'WEEKLY',
    badgeColor: 'bg-blue-600',
    expiry: 'Every Monday',
    terms: 'Min deposit $20. Max bonus $500. 25x wagering. Weekly offer.',
    cta: 'Claim Now',
  },
  {
    id: 'lottery-frenzy',
    category: 'Tournament',
    title: 'Lottery Frenzy Tournament',
    subtitle: '$50,000 Prize Pool',
    description: 'Compete against hundreds of players in our weekly Lottery Frenzy. The more you play, the higher you climb the leaderboard.',
    gradient: 'from-purple-500 to-pink-600',
    icon: Trophy,
    textColor: 'text-purple-400',
    badge: 'TOURNAMENT',
    badgeColor: 'bg-purple-600',
    expiry: 'Ends Sunday',
    terms: 'Min bet $5 per round. Top 100 players win prizes. Tie-breaker: largest single win.',
    cta: 'Join Tournament',
  },
  {
    id: 'referral-program',
    category: 'Referral',
    title: 'Refer & Earn',
    subtitle: '$50 per friend + 5% lifetime commission',
    description: 'Share WinnWin with friends and earn big. Get $50 for every friend who deposits, plus an ongoing 5% commission on their play forever.',
    gradient: 'from-orange-500 to-red-600',
    icon: Star,
    textColor: 'text-orange-400',
    badge: 'LIFETIME',
    badgeColor: 'bg-orange-600',
    expiry: 'Ongoing',
    terms: 'Friend must deposit min $30. Commission paid monthly. No cap on referrals.',
    cta: 'Share & Earn',
  },
  {
    id: 'crypto-bonus',
    category: 'Crypto',
    title: 'Crypto Deposit Boost',
    subtitle: 'Extra 15% on all crypto deposits',
    description: 'Deposit with Bitcoin, Ethereum, USDT or other crypto and receive an automatic extra 15% bonus on every single deposit. No limit!',
    gradient: 'from-amber-500 to-yellow-700',
    icon: Zap,
    textColor: 'text-amber-400',
    badge: 'CRYPTO',
    badgeColor: 'bg-amber-600',
    expiry: 'Ongoing',
    terms: 'Crypto wallets only. Bonus credited automatically. 20x wagering.',
    cta: 'Deposit Crypto',
  },
];

export default function PromotionsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'New Player', 'Cashback', 'Deposit', 'Tournament', 'Referral', 'Crypto'];
  const filtered = activeCategory === 'All' ? PROMOTIONS : PROMOTIONS.filter(p => p.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-20">
        {/* Hero */}
        <section className="relative py-16 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="container px-4 relative z-10 text-center">
            <FadeIn>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-primary/30 text-primary text-sm font-bold mb-6">
                <Gift className="w-4 h-4" /> Exclusive Promotions
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold font-heading text-white text-glow mb-4">
                Bonuses <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FFED94]">& Rewards</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Take advantage of our generous offers. New bonuses added every week just for you.
              </p>
            </FadeIn>
          </div>
        </section>

        <div className="container px-4">
          {/* Quick Stats */}
          <FadeIn delay={0.1} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              { icon: TrendingUp, label: 'Active Promotions', value: '6+' },
              { icon: Timer, label: 'New Promotions/Week', value: '3+' },
              { icon: CheckCircle, label: 'Avg Bonus Value', value: '$500' },
              { icon: Star, label: 'VIP Exclusive Deals', value: '10+' },
            ].map(stat => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="glass-card rounded-2xl p-5 border-white/5 text-center">
                  <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-black text-white">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              );
            })}
          </FadeIn>

          {/* Category Filter */}
          <FadeIn delay={0.15} className="flex flex-wrap gap-2 mb-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)] text-black border-transparent shadow-[0_0_15px_rgba(250,196,68,0.3)]'
                    : 'glass-card border-white/10 text-muted-foreground hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </FadeIn>

          {/* Promotions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {filtered.map((promo, idx) => {
              const Icon = promo.icon;
              return (
                <FadeIn key={promo.id} delay={0.08 * idx} direction="up">
                  <HoverLiftCard className="h-full">
                    <div className={`h-2 rounded-t-[inherit] bg-gradient-to-r ${promo.gradient}`} />
                    <div className="p-6 flex flex-col h-full">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${promo.gradient} flex items-center justify-center`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className={`${promo.badgeColor} text-white text-[10px] font-black px-2 py-0.5 rounded-full`}>
                            {promo.badge}
                          </span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" /> {promo.expiry}
                          </span>
                        </div>
                      </div>
                      
                      <span className={`text-xs font-bold uppercase tracking-wider ${promo.textColor} mb-1`}>{promo.category}</span>
                      <h3 className="text-xl font-black text-white mb-1">{promo.title}</h3>
                      <p className={`text-sm font-bold mb-3 ${promo.textColor}`}>{promo.subtitle}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">{promo.description}</p>
                      <p className="text-[11px] text-muted-foreground/60 mb-4 border-t border-white/5 pt-3">{promo.terms}</p>
                      
                      <Link href="/auth/register">
                        <Button className={`w-full font-bold bg-gradient-to-r ${promo.gradient} text-white hover:opacity-90 transition-all`}>
                          {promo.cta} <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </HoverLiftCard>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
