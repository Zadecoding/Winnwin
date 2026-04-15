'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FadeIn } from '@/components/animations/FadeIn';
import { HoverLiftCard } from '@/components/animations/HoverLiftCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { 
  Crown, Star, Zap, Shield, Gift, ChevronRight, 
  Trophy, Gem, Sparkles, TrendingUp, Lock
} from 'lucide-react';

const VIP_TIERS = [
  {
    name: 'Bronze',
    minWager: '$0',
    cashback: '0.5%',
    color: 'from-amber-700 to-amber-900',
    borderColor: 'border-amber-700/30',
    textColor: 'text-amber-500',
    bgGlow: 'bg-amber-700/10',
    icon: Star,
    perks: ['Weekly Bonus', 'Email Support', 'Basic Tournaments'],
    locked: false,
  },
  {
    name: 'Silver',
    minWager: '$500',
    cashback: '1%',
    color: 'from-slate-400 to-slate-600',
    borderColor: 'border-slate-400/30',
    textColor: 'text-slate-300',
    bgGlow: 'bg-slate-400/10',
    icon: Shield,
    perks: ['Daily Bonus', 'Priority Support', 'Silver Tournaments', 'Cashback Boost'],
    locked: true,
  },
  {
    name: 'Gold',
    minWager: '$5,000',
    cashback: '2%',
    color: 'from-primary to-[#FFED94]',
    borderColor: 'border-primary/40',
    textColor: 'text-primary',
    bgGlow: 'bg-primary/10',
    icon: Trophy,
    perks: ['Enhanced Daily Bonus', 'Live Chat Support', 'Gold VIP Tournaments', 'Higher Cashback', 'Birthday Bonus'],
    locked: true,
    popular: true,
  },
  {
    name: 'Platinum',
    minWager: '$25,000',
    cashback: '3.5%',
    color: 'from-cyan-400 to-blue-600',
    borderColor: 'border-cyan-400/30',
    textColor: 'text-cyan-400',
    bgGlow: 'bg-cyan-400/10',
    icon: Gem,
    perks: ['Premium Daily Bonus', 'Dedicated Account Manager', 'Exclusive Tournaments', 'Weekly Cashback', 'Luxury Gifts', 'Higher Limits'],
    locked: true,
  },
  {
    name: 'Diamond',
    minWager: '$100,000',
    cashback: '5%',
    color: 'from-purple-500 to-pink-600',
    borderColor: 'border-purple-500/40',
    textColor: 'text-purple-400',
    bgGlow: 'bg-purple-500/10',
    icon: Crown,
    perks: ['Maximum Daily Bonus', 'Personal VIP Manager', 'Diamond-Only Events', 'Daily Cashback', 'Monthly Luxury Gift', 'Custom Withdrawal Limits', 'Private Tables'],
    locked: true,
  },
];

const PERKS = [
  { icon: Gift, title: 'Daily Bonuses', desc: 'Log in every day to claim escalating bonuses based on your tier.' },
  { icon: TrendingUp, title: 'Cashback Program', desc: 'Earn cashback on every bet, paid directly to your wallet weekly.' },
  { icon: Zap, title: 'Level Up Rewards', desc: 'Reach a new tier and unlock an instant level-up bonus reward.' },
  { icon: Crown, title: 'Exclusive Tournaments', desc: 'Join VIP-only competitive events with massive prize pools.' },
  { icon: Shield, title: 'Priority Support', desc: 'Skip the queue with dedicated account managers available 24/7.' },
  { icon: Sparkles, title: 'Luxury Gifts', desc: 'Top-tier players receive real-world luxury gifts and surprises.' },
];

export default function VipPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-20">
        {/* Hero */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-primary/8 rounded-full blur-[150px] pointer-events-none" />
          <div className="container px-4 relative z-10 text-center">
            <FadeIn>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-primary/30 text-primary text-sm font-bold mb-6">
                <Crown className="w-4 h-4" /> Exclusive VIP Program
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold font-heading text-white text-glow mb-6">
                Play More. <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#FFED94] to-primary">Earn More.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
                Our five-tier VIP system rewards loyalty with exclusive bonuses, cashback, luxury gifts, and dedicated support.
              </p>
              <Link href="/auth/register">
                <Button className="h-14 px-10 text-lg font-black text-black bg-gradient-to-r from-primary to-[#FFED94] hover:shadow-[0_0_40px_rgba(250,196,68,0.5)] transition-all">
                  Join VIP Now <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </FadeIn>
          </div>
        </section>

        {/* Perks Grid */}
        <section className="container px-4 py-16">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-3">VIP Benefits</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Every tier unlocks exclusive perks designed to maximize your wins.</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PERKS.map((perk, idx) => {
              const Icon = perk.icon;
              return (
                <FadeIn key={perk.title} delay={0.08 * idx} direction="up">
                  <HoverLiftCard className="p-6 h-full">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{perk.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{perk.desc}</p>
                  </HoverLiftCard>
                </FadeIn>
              );
            })}
          </div>
        </section>

        {/* Tier Cards */}
        <section className="container px-4 py-16">
          <FadeIn className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-3">Choose Your Tier</h2>
            <p className="text-muted-foreground">Progress through tiers by wagering. Higher tiers unlock greater rewards.</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {VIP_TIERS.map((tier, idx) => {
              const Icon = tier.icon;
              return (
                <FadeIn key={tier.name} delay={0.08 * idx} direction="up">
                  <div className={`relative rounded-2xl glass-card p-6 h-full flex flex-col border ${tier.borderColor} ${tier.popular ? 'ring-2 ring-primary/50' : ''}`}>
                    {tier.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-black text-xs font-black px-3 py-1 rounded-full">
                        MOST POPULAR
                      </div>
                    )}
                    
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tier.color} flex items-center justify-center mb-4 shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    
                    <h3 className={`text-xl font-black mb-1 ${tier.textColor}`}>{tier.name}</h3>
                    <p className="text-xs text-muted-foreground mb-1">Min wager: {tier.minWager}</p>
                    <p className={`text-2xl font-black mb-4 ${tier.textColor}`}>{tier.cashback} <span className="text-sm font-normal text-muted-foreground">cashback</span></p>
                    
                    <ul className="space-y-2 flex-1 mb-6">
                      {tier.perks.map(perk => (
                        <li key={perk} className="flex items-start gap-2 text-sm">
                          <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${tier.color} flex items-center justify-center mt-0.5 flex-shrink-0`}>
                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                          </div>
                          <span className="text-muted-foreground">{perk}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Link href="/auth/register">
                      <Button className={`w-full font-bold ${
                        tier.locked
                          ? 'bg-white/5 hover:bg-white/10 text-muted-foreground border border-white/10'
                          : 'bg-gradient-to-r from-primary to-[#FFED94] text-black hover:shadow-[0_0_20px_rgba(250,196,68,0.4)]'
                      }`}>
                        {tier.locked ? <><Lock className="w-4 h-4 mr-1" /> Unlock</> : 'Get Started'}
                      </Button>
                    </Link>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
