'use client';

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { 
  Filter, CheckCircle, XCircle, Minus, TrendingUp,
  Gamepad2, ArrowUpDown, Calendar, Loader2
} from 'lucide-react';

type TxType = 'all' | 'bet' | 'win' | 'deposit' | 'withdrawal';

import { useHistory } from '@/hooks/useHistory';

const TYPE_LABELS: Record<string, string> = {
  all: 'All', bet: 'Bets', win: 'Wins', deposit: 'Deposits', withdrawal: 'Withdrawals'
};

export default function HistoryPage() {
  const { history, loading } = useHistory();
  const [filter, setFilter] = useState<TxType>('all');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const filtered = history
    .filter(tx => filter === 'all' || tx.type === filter)
    .sort((a, b) => {
      const da = a.timestamp.getTime();
      const db = b.timestamp.getTime();
      return sortDir === 'desc' ? db - da : da - db;
    });

  const totalWon = history.filter(t => t.type === 'win').reduce((s, t) => s + t.amount, 0);
  const totalBet = history.filter(t => t.type === 'bet').reduce((s, t) => s + Math.abs(t.amount), 0);
  const totalDeposited = history.filter(t => t.type === 'deposit').reduce((s, t) => s + t.amount, 0);
  const netPL = totalWon - totalBet;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <FadeIn>
        <h1 className="text-3xl font-bold font-heading text-white">Bet History</h1>
        <p className="text-muted-foreground">Track all your game activity and transactions.</p>
      </FadeIn>

      {/* Stats */}
      <FadeIn delay={0.1}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: TrendingUp, label: 'Total Won', value: `₹${totalWon.toFixed(0)}`, color: 'text-emerald-400' },
            { icon: Gamepad2, label: 'Total Bet', value: `₹${totalBet.toFixed(0)}`, color: 'text-white' },
            { icon: CheckCircle, label: 'Net P&L', value: `${netPL >= 0 ? '+' : ''}₹${Math.abs(netPL).toFixed(0)}`, color: netPL >= 0 ? 'text-emerald-400' : 'text-red-400' },
            { icon: Calendar, label: 'Total Deposited', value: `₹${totalDeposited.toFixed(0)}`, color: 'text-primary' },
          ].map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="glass-card rounded-2xl p-5 border-white/5 text-center">
                <Icon className={`w-5 h-5 mx-auto mb-2 ${stat.color}`} />
                <p className={`text-xl font-black ${stat.color}`}>{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </FadeIn>

      {/* Filters */}
      <FadeIn delay={0.15}>
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          {(['all', 'bet', 'win', 'deposit', 'withdrawal'] as TxType[]).map(t => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all border ${
                filter === t
                  ? 'bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)] text-black border-transparent'
                  : 'glass-card border-white/10 text-muted-foreground hover:text-white'
              }`}
            >
              {TYPE_LABELS[t]}
            </button>
          ))}
          <button
            onClick={() => setSortDir(d => d === 'desc' ? 'asc' : 'desc')}
            className="ml-auto flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold glass-card border-white/10 text-muted-foreground hover:text-white transition-all"
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            {sortDir === 'desc' ? 'Newest first' : 'Oldest first'}
          </button>
        </div>
      </FadeIn>

      {/* Table */}
      <FadeIn delay={0.2}>
        <div className="glass-card rounded-2xl border-white/5 overflow-hidden">
          <div className="grid grid-cols-5 gap-4 px-6 py-3 border-b border-white/5 text-xs font-bold text-muted-foreground uppercase tracking-wider">
            <span className="col-span-2">Game / Type</span>
            <span className="text-center">Category</span>
            <span className="text-center">Multiplier</span>
            <span className="text-right">Amount</span>
          </div>

          {loading ? (
            <div className="py-20 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" /></div>
          ) : filtered.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground">
              No transactions found.
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {filtered.map((tx) => (
                <div key={tx.id} className="grid grid-cols-5 gap-4 px-6 py-4 items-center hover:bg-white/5 transition-colors">
                  {/* Game */}
                  <div className="col-span-2 flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      tx.type === 'win' ? 'bg-emerald-500/20 text-emerald-400'
                      : tx.type === 'bet' ? 'bg-red-500/20 text-red-400'
                      : tx.type === 'deposit' ? 'bg-blue-500/20 text-blue-400'
                      : 'bg-orange-500/20 text-orange-400'
                    }`}>
                      {tx.type === 'win' ? <CheckCircle className="w-4 h-4" />
                        : tx.type === 'bet' ? <XCircle className="w-4 h-4" />
                        : tx.type === 'deposit' ? <TrendingUp className="w-4 h-4" />
                        : <Minus className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="font-medium text-white text-sm">{tx.game ?? (tx.type.charAt(0).toUpperCase() + tx.type.slice(1))}</p>
                      <p className="text-xs text-muted-foreground">{tx.date} · {tx.time}</p>
                    </div>
                  </div>

                  {/* Category */}
                  <div className="text-center">
                    <span className="text-xs text-muted-foreground bg-white/5 px-2 py-0.5 rounded">
                      {tx.category ?? '—'}
                    </span>
                  </div>

                  {/* Multiplier */}
                  <div className="text-center">
                    {tx.multiplier ? (
                      <span className="text-sm font-black text-primary">{tx.multiplier}</span>
                    ) : (
                      <span className="text-muted-foreground text-sm">—</span>
                    )}
                  </div>

                  {/* Amount */}
                  <div className="text-right">
                    <p className={`font-black text-sm ${
                      tx.amount > 0 ? 'text-emerald-400' : 'text-red-400'
                    }`}>
                      {tx.amount > 0 ? '+' : ''}₹{Math.abs(tx.amount).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </FadeIn>
    </div>
  );
}
