'use client';

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { 
  Users, Gamepad2, IndianRupee, TrendingUp, 
  Shield, Activity, Settings, Bell, CheckCircle, XCircle, Clock,
  Ban, Eye, Edit
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const MOCK_USERS = [
  { id: 1, username: 'lucky_77', email: 'lucky@example.com', balance: 1250, tier: 'Bronze', status: 'active', joined: '2026-04-01' },
  { id: 2, username: 'goldwinner', email: 'gold@example.com', balance: 8700, tier: 'Gold', status: 'active', joined: '2026-03-15' },
  { id: 3, username: 'rollingdice', email: 'dice@example.com', balance: 340, tier: 'Bronze', status: 'suspended', joined: '2026-04-10' },
  { id: 4, username: 'platinumking', email: 'plat@example.com', balance: 32000, tier: 'Platinum', status: 'active', joined: '2026-02-28' },
  { id: 5, username: 'neonbets', email: 'neon@example.com', balance: 980, tier: 'Silver', status: 'active', joined: '2026-04-05' },
];

const PENDING_WITHDRAWALS = [
  { id: 'W001', user: 'lucky_77', amount: 200, method: 'Bank Transfer', requested: '2026-04-13 15:30' },
  { id: 'W002', user: 'goldwinner', amount: 1500, method: 'USDT TRC20', requested: '2026-04-13 14:00' },
  { id: 'W003', user: 'neonbets', amount: 500, method: 'UPI', requested: '2026-04-13 12:45' },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'withdrawals' | 'games'>('overview');
  
  const stats = [
    { icon: Users, label: 'Total Users', value: '12,458', change: '+234 today', color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { icon: IndianRupee, label: 'Total Revenue', value: '₹842K', change: '+12.5% this week', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { icon: Activity, label: 'Active Sessions', value: '1,847', change: 'Live now', color: 'text-primary', bg: 'bg-primary/10' },
    { icon: TrendingUp, label: 'Total Bets Today', value: '₹126K', change: '+8% vs yesterday', color: 'text-purple-400', bg: 'bg-purple-500/10' },
  ];

  const TABS = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'withdrawals', label: 'Withdrawals', icon: IndianRupee },
    { id: 'games', label: 'Games', icon: Gamepad2 },
  ] as const;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <FadeIn className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-heading text-white flex items-center gap-2">
            <Shield className="w-7 h-7 text-destructive" /> Admin Panel
          </h1>
          <p className="text-muted-foreground">Platform management and analytics.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 rounded-xl glass-card border-white/10 flex items-center justify-center text-muted-foreground hover:text-white transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <button className="w-10 h-10 rounded-xl glass-card border-white/10 flex items-center justify-center text-muted-foreground hover:text-white transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </FadeIn>

      {/* Stats */}
      <FadeIn delay={0.05}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <FadeIn key={stat.label} delay={0.05 * idx} direction="up">
                <div className="glass-card rounded-2xl p-5 border-white/5">
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <p className="text-2xl font-black text-white">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                  <p className={`text-xs mt-1 font-medium ${stat.color}`}>{stat.change}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </FadeIn>

      {/* Sub-tabs */}
      <FadeIn delay={0.1}>
        <div className="flex gap-1 glass-card rounded-xl p-1 border-white/5 w-fit">
          {TABS.map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  activeTab === t.id
                    ? 'bg-destructive/20 text-destructive border border-destructive/30'
                    : 'text-muted-foreground hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </FadeIn>

      {activeTab === 'overview' && (
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card rounded-2xl border-white/5 p-6">
              <h3 className="font-bold text-white mb-4">Recent Signups</h3>
              <div className="space-y-3">
                {MOCK_USERS.slice(0, 4).map(user => (
                  <div key={user.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                      {user.username[0].toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-white text-sm">{user.username}</p>
                      <p className="text-xs text-muted-foreground">Joined {user.joined}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                      user.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                    }`}>{user.status}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card rounded-2xl border-white/5 p-6">
              <h3 className="font-bold text-white mb-4">Pending Withdrawals</h3>
              <div className="space-y-3">
                {PENDING_WITHDRAWALS.map(w => (
                  <div key={w.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                    <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-white text-sm">{w.user} — ₹{w.amount}</p>
                      <p className="text-xs text-muted-foreground">{w.method}</p>
                    </div>
                    <div className="flex gap-1">
                      <button className="w-7 h-7 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 flex items-center justify-center text-emerald-400 transition-all">
                        <CheckCircle className="w-3.5 h-3.5" />
                      </button>
                      <button className="w-7 h-7 rounded-lg bg-red-500/20 hover:bg-red-500/30 flex items-center justify-center text-red-400 transition-all">
                        <XCircle className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      )}

      {activeTab === 'users' && (
        <FadeIn>
          <div className="glass-card rounded-2xl border-white/5 overflow-hidden">
            <div className="p-5 border-b border-white/5">
              <h3 className="font-bold text-white">All Users ({MOCK_USERS.length})</h3>
            </div>
            <div className="divide-y divide-white/5">
              {MOCK_USERS.map(user => (
                <div key={user.id} className="grid grid-cols-6 gap-4 px-6 py-4 items-center hover:bg-white/5 transition-colors">
                  <div className="col-span-2 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                      {user.username[0].toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-white text-sm">{user.username}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <p className="text-sm text-white font-bold text-center">₹{user.balance.toLocaleString()}</p>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold text-center">{user.tier}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-bold text-center block ${
                    user.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                  }`}>{user.status}</span>
                  <div className="flex items-center justify-end gap-1">
                    <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-muted-foreground hover:text-white transition-all">
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-muted-foreground hover:text-white transition-all">
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-red-500/10 hover:bg-red-500/20 flex items-center justify-center text-red-400 transition-all">
                      <Ban className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      )}

      {activeTab === 'withdrawals' && (
        <FadeIn>
          <div className="glass-card rounded-2xl border-white/5 overflow-hidden">
            <div className="p-5 border-b border-white/5">
              <h3 className="font-bold text-white">Pending Withdrawals</h3>
            </div>
            <div className="divide-y divide-white/5">
              {PENDING_WITHDRAWALS.map(w => (
                <div key={w.id} className="grid grid-cols-5 gap-4 px-6 py-4 items-center hover:bg-white/5 transition-colors">
                  <p className="text-xs text-muted-foreground font-mono">{w.id}</p>
                  <p className="font-medium text-white text-sm">{w.user}</p>
                  <p className="font-black text-white">₹{w.amount.toLocaleString()}</p>
                  <p className="text-muted-foreground text-sm">{w.method}</p>
                  <div className="flex items-center justify-end gap-2">
                    <Button size="sm" className="h-8 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
                      <CheckCircle className="w-3.5 h-3.5 mr-1" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" className="h-8 border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs font-bold">
                      <XCircle className="w-3.5 h-3.5 mr-1" /> Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      )}

      {activeTab === 'games' && (
        <FadeIn>
          <div className="glass-card rounded-2xl border-white/5 p-6">
            <h3 className="font-bold text-white mb-4">Game Management</h3>
            <p className="text-muted-foreground text-sm mb-6">Enable or disable games on the platform in real time.</p>
            {['Win Go', 'Aviator', 'Fortune Gems 2', 'K3 Lotre', 'Crazy 777', 'Jackpot Fishing', 'TRX Wingo', 'Boxing King', 'SABA Sports'].map(game => (
              <div key={game} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/8 mb-2 transition-colors">
                <div className="flex items-center gap-3">
                  <Gamepad2 className="w-5 h-5 text-primary" />
                  <span className="font-medium text-white">{game}</span>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-bold">Active</span>
              </div>
            ))}
          </div>
        </FadeIn>
      )}
    </div>
  );
}
