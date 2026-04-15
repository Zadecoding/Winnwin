'use client';

import { Button } from '@/components/ui/button';
import { FadeIn } from '@/components/animations/FadeIn';
import { HoverLiftCard } from '@/components/animations/HoverLiftCard';
import { Wallet, Plus, ArrowDownToLine, History, Gamepad2, ArrowUpRight, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDashboardData } from '@/hooks/useDashboardData';

export default function DashboardOverviewPage() {
  const { balance, recentGames, recentTransactions, loading } = useDashboardData();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-heading text-white">Overview</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Wallet Card */}
        <FadeIn className="md:col-span-2">
          <div className="glass-card rounded-2xl p-8 relative overflow-hidden bg-gradient-to-br from-[#151821] to-[#0e1017] border-primary/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
            
            <div className="flex items-start justify-between relative z-10 mb-8">
              <div>
                <p className="text-muted-foreground font-medium mb-1">Total Balance</p>
                <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                  <span className="text-primary">₹</span>
                  {balance.toFixed(2)}
                </h2>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <Wallet className="w-6 h-6" />
              </div>
            </div>

            <div className="flex gap-4 relative z-10">
              <Button className="flex-1 h-12 bg-primary text-black hover:bg-primary/90 font-bold shadow-[0_0_15px_rgba(250,196,68,0.3)] gap-2">
                <Plus className="w-5 h-5" />
                Deposit
              </Button>
              <Button variant="outline" className="flex-1 h-12 glass-card hover:bg-white/5 border-white/10 gap-2">
                <ArrowDownToLine className="w-5 h-5" />
                Withdraw
              </Button>
            </div>
          </div>
        </FadeIn>

        {/* Quick Stats or VIP Status */}
        <FadeIn delay={0.1}>
          <div className="glass-card rounded-2xl p-8 h-full flex flex-col justify-center border-white/5">
            <h3 className="text-lg font-bold text-white mb-2">VIP Platinum</h3>
            <div className="w-full h-2 bg-white/10 rounded-full mb-4 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-[#FFED94] w-[75%]" />
            </div>
            <p className="text-sm text-muted-foreground mb-6">You are ₹250.00 away from Diamond Tier.</p>
            <Button variant="link" className="p-0 h-auto text-primary justify-start gap-1">
              View VIP Benefits <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>
        </FadeIn>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Games */}
        <FadeIn delay={0.2} direction="up">
          <Card className="glass-card border-white/5 bg-transparent">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xl font-bold font-heading">Recent Games</CardTitle>
              <Gamepad2 className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mt-4">
                {recentGames.length === 0 ? (
                  <div className="text-sm text-center py-4 text-muted-foreground">No recent games played.</div>
                ) : (
                  recentGames.map((bet) => (
                    <div key={bet.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded bg-primary/20 flex items-center justify-center text-primary font-bold">
                          {bet.game_session?.game?.name?.[0] || 'G'}
                        </div>
                        <div>
                          <p className="font-medium text-white">{bet.game_session?.game?.name || 'Unknown Game'}</p>
                          <p className="text-xs text-muted-foreground">{new Date(bet.created_at).toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${Number(bet.win_amount) > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {Number(bet.win_amount) > 0 ? '+' : ''}₹{Number(bet.win_amount).toFixed(2)}
                        </p>
                        <p className="text-xs text-muted-foreground">Bet: ₹{Number(bet.amount).toFixed(2)}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <Button variant="ghost" className="w-full mt-4 text-primary hover:text-primary/80 hover:bg-transparent">
                View All Games
              </Button>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Recent Transactions */}
        <FadeIn delay={0.3} direction="up">
          <Card className="glass-card border-white/5 bg-transparent">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xl font-bold font-heading">Recent Transactions</CardTitle>
              <History className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mt-4">
                {recentTransactions.length === 0 ? (
                  <div className="text-sm text-center py-4 text-muted-foreground">No recent transactions.</div>
                ) : (
                  recentTransactions.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'deposit' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-destructive/20 text-destructive'}`}>
                          {tx.type === 'deposit' ? <Plus className="w-5 h-5" /> : <ArrowDownToLine className="w-5 h-5" />}
                        </div>
                        <div>
                          <p className="font-medium text-white capitalize">{tx.type}</p>
                          <p className="text-xs text-muted-foreground">{new Date(tx.created_at).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <p className={`font-bold ${tx.type === 'deposit' ? 'text-emerald-400' : 'text-white'}`}>
                        {tx.type === 'deposit' ? '+' : '-'}₹{Number(tx.amount).toFixed(2)}
                      </p>
                    </div>
                  ))
                )}
              </div>
              <Button variant="ghost" className="w-full mt-7 text-primary hover:text-primary/80 hover:bg-transparent">
                View All Transactions
              </Button>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
