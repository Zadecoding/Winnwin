'use client';

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Plus, ArrowDownToLine, CreditCard, Smartphone, 
  Bitcoin, Copy, CheckCircle, Loader2, ArrowUpRight, Clock
} from 'lucide-react';

const PAYMENT_METHODS = [
  { id: 'usdt', name: 'USDT (TRC20)', icon: Bitcoin, type: 'crypto', min: 10 },
  { id: 'btc', name: 'Bitcoin (BTC)', icon: Bitcoin, type: 'crypto', min: 20 },
  { id: 'eth', name: 'Ethereum (ETH)', icon: Bitcoin, type: 'crypto', min: 15 },
  { id: 'upi', name: 'UPI / PhonePe', icon: Smartphone, type: 'upi', min: 100 },
  { id: 'card', name: 'Debit / Credit Card', icon: CreditCard, type: 'card', min: 10 },
];

import { useWallet } from '@/hooks/useWallet';

export default function WalletPage() {
  const [tab, setTab] = useState<'deposit' | 'withdraw'>('deposit');
  const [selectedMethod, setSelectedMethod] = useState(PAYMENT_METHODS[0]);
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const { balance, transactions, loading, createTransaction } = useWallet();

  const quickAmounts = [50, 100, 200, 500, 1000];

  const handleCopy = () => {
    navigator.clipboard.writeText('TRX8xK2mPq9nVjLzA7bWuY5cErI3Hs4Ff');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || Number(amount) < selectedMethod.min) return;
    setIsProcessing(true);
    try {
      await createTransaction(tab === 'withdraw' ? 'withdrawal' : 'deposit', Number(amount), { method: selectedMethod.name });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      setAmount('');
    } catch (error) {
      console.error('Transaction failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <FadeIn className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-heading text-white">Wallet</h1>
          <p className="text-muted-foreground">Manage your deposits and withdrawals.</p>
        </div>
        <div className="glass-card rounded-2xl px-6 py-4 border-primary/20 bg-primary/5">
          <p className="text-xs text-muted-foreground mb-0.5">Available Balance</p>
          <p className="text-2xl font-black text-white"><span className="text-primary">₹</span>{balance.toFixed(2)}</p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <FadeIn>
            <div className="glass-card rounded-2xl border-white/5 overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b border-white/5">
                {(['deposit', 'withdraw'] as const).map(t => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`flex-1 py-4 font-bold text-sm capitalize flex items-center justify-center gap-2 transition-all ${
                      tab === t
                        ? 'bg-primary/10 text-primary border-b-2 border-primary'
                        : 'text-muted-foreground hover:text-white'
                    }`}
                  >
                    {t === 'deposit' ? <Plus className="w-4 h-4" /> : <ArrowDownToLine className="w-4 h-4" />}
                    {t}
                  </button>
                ))}
              </div>

              <div className="p-6 space-y-6">
                {/* Payment Method */}
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-3">Select Payment Method</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {PAYMENT_METHODS.map(method => {
                      const Icon = method.icon;
                      return (
                        <button
                          key={method.id}
                          onClick={() => setSelectedMethod(method)}
                          className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                            selectedMethod.id === method.id
                              ? 'border-primary/50 bg-primary/10 text-white'
                              : 'border-white/5 bg-white/5 text-muted-foreground hover:border-white/20 hover:text-white'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            selectedMethod.id === method.id ? 'bg-primary/20' : 'bg-white/5'
                          }`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{method.name}</p>
                            <p className="text-xs text-muted-foreground">Min: ₹{method.min}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Crypto address (for deposit) */}
                {tab === 'deposit' && selectedMethod.type === 'crypto' && (
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <p className="text-xs text-muted-foreground mb-2">Send {selectedMethod.name} to this address:</p>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 text-xs text-white font-mono bg-black/40 p-2 rounded-lg overflow-x-auto">
                        TRX8xK2mPq9nVjLzA7bWuY5cErI3Hs4Ff
                      </code>
                      <button onClick={handleCopy} className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-all">
                        {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-xs text-yellow-400 mt-2">⚠️ Only send {selectedMethod.name}. Sending other tokens may result in permanent loss.</p>
                  </div>
                )}

                {/* Amount */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Amount (INR)</p>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary font-bold text-lg">₹</span>
                      <Input
                        type="number"
                        value={amount}
                        onChange={e => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="pl-9 h-14 text-lg font-bold glass-card border-white/10 text-white"
                        min={selectedMethod.min}
                        required
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Minimum: ₹{selectedMethod.min}</p>
                  </div>

                  {/* Quick Amounts */}
                  <div className="flex gap-2 flex-wrap">
                    {quickAmounts.map(q => (
                      <button
                        type="button"
                        key={q}
                        onClick={() => setAmount(String(q))}
                        className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                          amount === String(q)
                            ? 'bg-primary text-black'
                            : 'bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        ₹{q}
                      </button>
                    ))}
                  </div>

                  {/* Submit */}
                  {success ? (
                    <div className="flex items-center gap-2 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold">
                      <CheckCircle className="w-5 h-5" />
                      {tab === 'deposit' ? 'Deposit request submitted!' : 'Withdrawal request submitted!'}
                    </div>
                  ) : (
                    <Button
                      type="submit"
                      disabled={isProcessing || !amount || Number(amount) < selectedMethod.min}
                      className="w-full h-14 text-lg font-black text-black bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)] hover:shadow-[0_0_25px_rgba(250,196,68,0.4)] transition-all"
                    >
                      {isProcessing
                        ? <><Loader2 className="w-5 h-5 animate-spin mr-2" /> Processing...</>
                        : <>{tab === 'deposit' ? 'Confirm Deposit' : 'Confirm Withdrawal'} <ArrowUpRight className="w-5 h-5 ml-2" /></>
                      }
                    </Button>
                  )}
                </form>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Transaction History sidebar */}
        <FadeIn delay={0.15} className="lg:col-span-1">
          <div className="glass-card rounded-2xl border-white/5 p-5 h-full">
            <h3 className="font-bold text-white mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" /> Recent Transactions
            </h3>
            <div className="space-y-3">
              {loading ? (
                <div className="py-8 text-center"><Loader2 className="w-6 h-6 animate-spin mx-auto text-primary" /></div>
              ) : transactions.length === 0 ? (
                <div className="text-sm text-center py-4 text-muted-foreground">No recent transactions.</div>
              ) : (
                transactions.map((tx) => (
                  <div key={tx.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      tx.type === 'deposit' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {tx.type === 'deposit' ? <Plus className="w-5 h-5" /> : <ArrowDownToLine className="w-5 h-5" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white text-sm capitalize">{tx.type}</p>
                      <p className="text-xs text-muted-foreground truncate">{tx.metadata?.method || 'System'}</p>
                      <p className="text-xs text-muted-foreground">{new Date(tx.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold text-sm ${tx.type === 'deposit' ? 'text-emerald-400' : 'text-red-400'}`}>
                        {tx.type === 'deposit' ? '+' : '-'}₹{Math.abs(tx.amount).toFixed(2)}
                      </p>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                        tx.status === 'completed'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : tx.status === 'failed' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {tx.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
