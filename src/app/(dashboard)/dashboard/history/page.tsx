'use client';

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { 
  Filter, CheckCircle, XCircle, Minus, TrendingUp,
  Gamepad2, ArrowUpDown, Calendar
} from 'lucide-react';

type TxType = 'all' | 'bet' | 'win' | 'deposit' | 'withdrawal';

const HISTORY_DATA = [
  { id: 1, type: 'win', game: 'Win Go', category: 'Lottery', amount: 150, bet: 50, date: '2026-04-13', time: '16:42', multiplier: '3x' },
  { id: 2, type: 'bet', game: 'Fortune Gems 2', category: 'Slots', amount: -25, bet: 25, date: '2026-04-13', time: '15:30', multiplier: null },
  { id: 3, type: 'win', game: 'Aviator', category: 'Mini Games', amount: 80, bet: 40, date: '2026-04-13', time: '14:11', multiplier: '2x' },
  { id: 4, type: 'deposit', game: null, category: null, amount: 500, bet: null, date: '2026-04-13', time: '12:00', multiplier: null },
  { id: 5, type: 'bet', game: 'K3 Lotre', category: 'Lottery', amount: -100, bet: 100, date: '2026-04-12', time: '20:15', multiplier: null },
  { id: 6, type: 'win', game: 'Crazy 777', category: 'Slots', amount: 500, bet: 100, date: '2026-04-12', time: '18:00', multiplier: '5x' },
  { id: 7, type: 'withdrawal', game: null, category: null, amount: -200, bet: null, date: '2026-04-12', time: '11:30', multiplier: null },
  { id: 8, type: 'bet', game: 'TRX Wingo', category: 'Lottery', amount: -75, bet: 75, date: '2026-04-11', time: '22:05', multiplier: null },
  { id: 9, type: 'win', game: 'Jackpot Fishing', category: 'Fishing', amount: 225, bet: 75, date: '2026-04-11', time: '19:30', multiplier: '3x' },
  { id: 10, type: 'bet', game: 'Vortex', category: 'Mini Games', amount: -50, bet: 50, date: '2026-04-10', time: '17:00', multiplier: null },
];

const TYPE_LABELS: Record<string, string> = {
  all: 'All', bet: 'Bets', win: 'Wins', deposit: 'Deposits', withdrawal: 'Withdrawals'
};

export default function HistoryPage() {
  const [filter, setFilter] = useState<TxType>('all');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const filtered = HISTORY_DATA
    .filter(tx => filter === 'all' || tx.type === filter)
    .sort((a, b) => {
      const da = new Date(`${a.date}T${a.time}`).getTime();
      const db = new Date(`${b.date}T${b.time}`).getTime();
      return sortDir === 'desc' ? db - da : da - db;
    });

  const totalWon = HISTORY_DATA.filter(t => t.type === 'win').reduce((s, t) => s + t.amount, 0);
  const totalBet = HISTORY_DATA.filter(t => t.type === 'bet').reduce((s, t) => s + Math.abs(t.amount), 0);
  const totalDeposited = HISTORY_DATA.filter(t => t.type === 'deposit').reduce((s, t) => s + t.amount, 0);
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
            { icon: TrendingUp, label: 'Total Won', value: `$${totalWon.toFixed(0)}`, color: 'text-emerald-400' },
            { icon: Gamepad2, label: 'Total Bet', value: `$${totalBet.toFixed(0)}`, color: 'text-white' },
            { icon: CheckCircle, label: 'Net P&L', value: `${netPL >= 0 ? '+' : ''}$${netPL.toFixed(0)}`, color: netPL >= 0 ? 'text-emerald-400' : 'text-red-400' },
            { icon: Calendar, label: 'Total Deposited', value: `$${totalDeposited.toFixed(0)}`, color: 'text-primary' },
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

          {filtered.length === 0 ? (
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
                      {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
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
