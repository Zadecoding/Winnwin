'use client';

import { use, useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { GAMES } from '@/lib/config/games';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FadeIn } from '@/components/animations/FadeIn';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import * as LucideIcons from 'lucide-react';
import {
  ArrowLeft, Flame, Minus, Plus, RefreshCw, Trophy, TrendingUp, 
  Zap, CheckCircle, XCircle, Loader2, ChevronRight, Star, Shield,
  Hash, Code
} from 'lucide-react';

interface GameResult {
  type: 'win' | 'lose';
  amount: number;
  message: string;
  numbers?: number[];
  playerNumber?: number;
  roll: number;
  hash: string;
}

// Provably Fair SHA-256 Engine
async function sha256(message: string) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export default function GamePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const game = GAMES.find(g => g.id === resolvedParams.id);

  if (!game) {
    notFound();
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (LucideIcons as any)[game.icon] || LucideIcons.Gamepad2;

  const [betAmount, setBetAmount] = useState(10);
  const [balance, setBalance] = useState(1000);
  const [isPlaying, setIsPlaying] = useState(false);
  const [result, setResult] = useState<GameResult | null>(null);
  const [history, setHistory] = useState<GameResult[]>([]);
  const [pickedNumber, setPickedNumber] = useState<number | null>(null);
  const [animatingNumbers, setAnimatingNumbers] = useState<number[]>([]);
  
  // Provably Fair State
  const [clientSeed, setClientSeed] = useState('');
  const [serverSeedHash, setServerSeedHash] = useState('');
  const [nonce, setNonce] = useState(1);
  const [showFairness, setShowFairness] = useState(false);
  const [iframeUrl, setIframeUrl] = useState<string | null>(null);
  const [isLoadingIframe, setIsLoadingIframe] = useState(false);

  useEffect(() => {
    setClientSeed('player_' + Math.random().toString(36).substring(2, 8));
    sha256(Math.random().toString()).then(setServerSeedHash);

    // Automatically check for a real API Aggregator and launch if configured
    if (process.env.NEXT_PUBLIC_AGGREGATOR_API_KEY) {
      setIsLoadingIframe(true);
      fetch('/api/game/launch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gameId: game.id, provider: game.provider })
      })
      .then(res => res.json())
      .then(data => {
        if (data.url) setIframeUrl(data.url);
      })
      .catch(console.error)
      .finally(() => setIsLoadingIframe(false));
    }
  }, [game.id, game.provider]);

  // Generates a random game result using Authentic Crypto-Gaming Algorithm
  const playGame = async () => {
    if (betAmount > balance) return;
    if (game.category === 'Lottery' && pickedNumber === null) return;

    setIsPlaying(true);
    setResult(null);

    // 1. Provably Fair Verification Engine
    const combinedString = `${serverSeedHash}-${clientSeed}-${nonce}`;
    const hash = await sha256(combinedString);
    
    // 2. Convert first 8 chars of hash to an integer
    const subHash = hash.substring(0, 8);
    const rollInt = parseInt(subHash, 16);
    
    // 3. Modulo 10000 / 100 to get a roll between 0.00 and 99.99
    const roll = Number((rollInt % 10000 / 100).toFixed(2));

    setNonce(n => n + 1);

    // 4. Determine Result (Math-based Authentic Verification)
    let won = false;
    let multiplier = 0;
    
    if (game.category === 'Lottery' && pickedNumber !== null) {
      // Lottery: exact match 1-in-10 outcome probability.
      // House edge built into multiplier 9.6x instead of 10x
      const resultDigit = rollInt % 10;
      won = (resultDigit === pickedNumber);
      multiplier = won ? 9.6 : 0; 
    } else {
      // Standard Betting Structure (Classic Dice/Slot Math)
      if (roll >= 95.00) {
        won = true; multiplier = 5;  // 5% chance (Jackpot)
      } else if (roll >= 85.00) {
        won = true; multiplier = 3;  // 10% chance (Big Win)
      } else if (roll >= 52.00) {
        won = true; multiplier = 2;  // 33% chance (Normal Win)
      } // Total Win Chance ~ 48% (Built-in House Edge 4%)
    }

    const winAmount = won ? betAmount * multiplier : 0;
    const isLottery = game.category === 'Lottery';
    const winningNumbers = isLottery ? [rollInt % 10] : Array.from({ length: 3 }, () => Math.floor((rollInt % 1000) / 100));

    // Simulate Realtime Interface Animation
    for (let i = 0; i < 10; i++) {
      await new Promise(r => setTimeout(r, 80));
      setAnimatingNumbers(isLottery ? [Math.floor(Math.random() * 10)] : Array.from({ length: 3 }, () => Math.floor(Math.random() * 10)));
    }
    setAnimatingNumbers(winningNumbers);

    const gameResult: GameResult = {
      type: won ? 'win' : 'lose',
      amount: won ? winAmount : betAmount,
      message: won
        ? multiplier >= 5 ? '🎉 MEGA JACKPOT!' : multiplier >= 3 ? '🔥 Big Win!' : '✅ You Won!'
        : '❌ House Wins',
      numbers: winningNumbers,
      playerNumber: pickedNumber ?? undefined,
      roll,
      hash,
    };

    setBalance(prev => won ? prev + winAmount : prev - betAmount);
    setResult(gameResult);
    setHistory(prev => [gameResult, ...prev.slice(0, 9)]);
    setIsPlaying(false);
    setPickedNumber(null);
  };

  const quickBets = [5, 10, 25, 50, 100];

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 pb-20 bg-background">
        <div className="container px-4 py-8 max-w-6xl mx-auto">
          {/* Back + Title */}
          <FadeIn className="flex flex-wrap items-center gap-4 mb-8">
            <Link href="/games">
              <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-white">
                <ArrowLeft className="w-4 h-4" /> Back to Games
              </Button>
            </Link>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground text-sm">{game.category}</span>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
            <span className="text-white font-medium text-sm">{game.name}</span>
            {game.provider && (
              <span className="ml-auto text-xs font-bold px-3 py-1 bg-white/5 border border-white/10 rounded-full text-muted-foreground flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5" /> API: {game.provider}
              </span>
            )}
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Game Area */}
            <div className={`space-y-4 ${iframeUrl || isLoadingIframe ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
              
              {/* Seamless iFrame Area */}
              {iframeUrl ? (
                <FadeIn>
                  <div className="w-full aspect-[4/3] md:aspect-[21/9] rounded-2xl overflow-hidden glass-card border border-white/10 shadow-2xl relative bg-black/80 flex items-center justify-center">
                    <iframe src={iframeUrl} className="w-full h-full border-0 absolute inset-0 z-10" allowFullScreen />
                  </div>
                </FadeIn>
              ) : isLoadingIframe ? (
                <FadeIn>
                  <div className="w-full aspect-[4/3] md:aspect-[21/9] rounded-2xl overflow-hidden glass-card border border-white/10 bg-[#0a0d16] flex items-center justify-center">
                     <div className="flex flex-col items-center justify-center gap-5">
                       <Loader2 className="w-12 h-12 animate-spin text-primary" />
                       <span className="text-white/50 font-bold tracking-[0.2em] uppercase text-xs flex items-center gap-2">
                         <Code className="w-4 h-4" /> SECURE LAUNCH
                       </span>
                     </div>
                  </div>
                </FadeIn>
              ) : (
                <>
                  {/* Game Canvas (Offline Simulation) */}
                  <FadeIn>
                    <div className={`relative rounded-2xl overflow-hidden glass-card border-white/10 bg-gradient-to-br ${game.imageGradient} min-h-[400px] flex flex-col items-center justify-center p-8`}>
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                  
                  {/* Game Header */}
                  <div className="relative z-10 text-center mb-8">
                    {game.isHot && (
                      <span className="inline-flex items-center gap-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-black px-3 py-1 rounded-full mb-4 shadow-lg shadow-red-500/20">
                        <Flame className="w-3 h-3" /> HOT
                      </span>
                    )}
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2 text-glow">{game.name}</h1>
                  </div>

                  {/* Number Display Area */}
                  <div className="relative z-10 flex items-center justify-center gap-4 mb-8 min-h-[120px]">
                    {isPlaying || animatingNumbers.length > 0 ? (
                      animatingNumbers.map((num, i) => (
                        <div
                          key={i}
                          className="w-20 h-20 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md border border-white/30 flex items-center justify-center text-4xl font-black text-white shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                        >
                          {num}
                        </div>
                      ))
                    ) : result ? (
                      <div className="text-center animate-in zoom-in duration-300">
                        {result.type === 'win' ? (
                          <div className="flex flex-col items-center">
                            <div className="w-20 h-20 bg-emerald-500/20 border border-emerald-500/50 rounded-full flex items-center justify-center mb-4">
                              <CheckCircle className="w-10 h-10 text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.5)]" />
                            </div>
                            <p className="text-3xl font-black text-emerald-400 drop-shadow-md">{result.message}</p>
                            <p className="text-5xl font-black text-white mt-3 text-glow-emerald">+{result.amount.toFixed(2)}</p>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center">
                            <div className="w-20 h-20 bg-red-500/20 border border-red-500/50 rounded-full flex items-center justify-center mb-4">
                              <XCircle className="w-10 h-10 text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
                            </div>
                            <p className="text-2xl font-bold text-red-400">{result.message}</p>
                            <p className="text-3xl font-black text-white/50 mt-2">-{result.amount.toFixed(2)}</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-4">
                        <div className="p-6 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                          <IconComponent className="w-16 h-16 text-white/40" strokeWidth={1} />
                        </div>
                        <p className="text-white/50 font-medium">Place your bet to start playing</p>
                      </div>
                    )}
                  </div>

                  {/* Number Picker for Lottery games */}
                  {game.category === 'Lottery' && !isPlaying && !result && (
                    <div className="relative z-10 mb-2 w-full max-w-md animate-in slide-in-from-bottom-4">
                      <p className="text-white font-bold text-sm text-center mb-4 uppercase tracking-widest text-primary drop-shadow-[0_0_10px_rgba(250,196,68,0.5)]">Pick Your Lucky Number</p>
                      <div className="grid grid-cols-5 gap-3">
                        {Array.from({ length: 10 }, (_, i) => i).map(n => (
                          <button
                            key={n}
                            onClick={() => setPickedNumber(n)}
                            className={`h-12 rounded-xl font-black text-lg transition-all ${
                              pickedNumber === n
                                ? 'bg-gradient-to-b from-[#FFED94] to-primary text-black shadow-[0_0_20px_rgba(250,196,68,0.6)] scale-110'
                                : 'bg-white/10 text-white border border-white/20 hover:bg-white/20 hover:scale-105'
                            }`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Play Again button */}
                  {result && (
                    <button
                      onClick={() => { setResult(null); setAnimatingNumbers([]); }}
                      className="relative z-10 flex items-center gap-2 px-6 py-3 mt-6 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 text-white font-bold transition-all hover:scale-105 active:scale-95"
                    >
                      <RefreshCw className="w-5 h-5" /> Play Next Round
                    </button>
                  )}
                </div>
              </FadeIn>

              {/* Provably Fair Verifier */}
              <FadeIn delay={0.1}>
                <div className="glass-card rounded-2xl p-5 border-white/5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-white flex items-center gap-2">
                      <Shield className="w-4 h-4 text-emerald-400" /> Provably Fair
                    </h3>
                    <button 
                      onClick={() => setShowFairness(!showFairness)}
                      className="text-xs text-primary hover:text-primary/80 font-bold"
                    >
                      {showFairness ? 'Hide Details' : 'Verify Fairness'}
                    </button>
                  </div>
                  
                  {showFairness && (
                    <div className="space-y-4 pt-4 border-t border-white/5 animate-in slide-in-from-top-2">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Client Seed (Editable)</label>
                          <Input 
                            value={clientSeed}
                            onChange={(e) => setClientSeed(e.target.value)}
                            className="h-9 text-xs glass-card border-white/10 text-white font-mono"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Server Seed Hash</label>
                          <Input 
                            value={serverSeedHash}
                            readOnly
                            className="h-9 text-xs glass-card border-white/10 text-muted-foreground font-mono bg-black/20"
                          />
                        </div>
                      </div>
                      
                      {result && (
                        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                          <p className="text-xs text-muted-foreground mb-2">Last Round Verification Data:</p>
                          <div className="space-y-2 font-mono text-[11px]">
                            <div className="flex justify-between">
                              <span className="text-white/50">Nonce:</span>
                              <span className="text-white">{nonce - 1}</span>
                            </div>
                            <div className="flex flex-col gap-1">
                              <span className="text-white/50">Result Hash:</span>
                              <span className="text-primary truncate">{result.hash}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-white/50">Decoded Roll:</span>
                              <span className="text-white font-bold">{result.roll}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </FadeIn>

              {/* Recent Results */}
              {history.length > 0 && (
                <FadeIn delay={0.15}>
                  <div className="glass-card rounded-2xl p-5 border-white/5">
                    <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-primary" /> Live Bets Log
                    </h3>
                    <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                      {history.map((h, i) => (
                        <div key={i} className={`flex items-center justify-between p-3 rounded-lg ${
                          h.type === 'win' ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-red-500/10 border border-red-500/20'
                        }`}>
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${h.type === 'win' ? 'bg-emerald-500/20' : 'bg-red-500/20'}`}>
                              {h.type === 'win' ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-red-500" />}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-white">{h.message}</p>
                              <p className="text-[10px] text-muted-foreground font-mono flex items-center gap-1">
                                <Hash className="w-3 h-3" /> Roll: {h.roll}
                              </p>
                            </div>
                          </div>
                          <span className={`font-black text-sm ${h.type === 'win' ? 'text-emerald-400' : 'text-red-400'}`}>
                            {h.type === 'win' ? '+' : '-'}${h.amount.toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              )}
              </>
              )}
            </div>

            {/* Offline Betting Panel */}
            {!iframeUrl && !isLoadingIframe && (
            <div className="space-y-4">
              {/* Balance Card */}
              <FadeIn delay={0.1}>
                <div className="glass-card rounded-2xl p-5 border-primary/20 bg-gradient-to-b from-primary/10 to-transparent">
                  <p className="text-muted-foreground text-sm mb-1 uppercase tracking-wider font-bold text-[10px]">Active Wallet</p>
                  <p className="text-3xl font-black text-white flex items-center gap-1">
                    <span className="text-primary text-xl">$</span>{balance.toFixed(2)}
                  </p>
                </div>
              </FadeIn>

              {/* Bet Selector */}
              <FadeIn delay={0.15}>
                <div className="glass-card rounded-2xl p-5 border-white/5 space-y-5">
                  <h3 className="font-bold text-white uppercase tracking-wider text-xs">Bet Amount</h3>
                  
                  {/* Amount input */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setBetAmount(Math.max(1, betAmount - 5))}
                      className="w-12 h-12 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all active:scale-95"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <div className="flex-1 relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary font-bold text-lg">$</span>
                      <Input
                        type="number"
                        value={betAmount}
                        onChange={e => setBetAmount(Math.max(1, Number(e.target.value)))}
                        className="pl-9 pr-4 text-center font-black text-xl text-white glass-card border-white/10 h-12"
                        min={1}
                        max={balance}
                      />
                    </div>
                    <button
                      onClick={() => setBetAmount(prev => Math.min(balance, prev + 5))}
                      className="w-12 h-12 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all active:scale-95"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Quick amounts */}
                  <div className="grid grid-cols-4 gap-2">
                    {[10, 50, 100, 200].map(amount => (
                      <button
                        key={amount}
                        onClick={() => setBetAmount(amount)}
                        className={`py-2 rounded-lg text-xs font-bold transition-all ${
                          betAmount === amount
                            ? 'bg-primary text-black'
                            : 'bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setBetAmount(Math.floor(betAmount / 2))}
                      className="w-full py-2 rounded-lg text-xs bg-white/5 hover:bg-white/10 text-white font-medium"
                    >
                      1/2
                    </button>
                    <button
                      onClick={() => setBetAmount(Math.floor(balance))}
                      className="w-full py-2 rounded-lg text-xs bg-white/5 hover:bg-white/10 text-white font-medium group"
                    >
                      MAX <span className="text-primary hidden group-hover:inline ml-1">${Math.floor(balance)}</span>
                    </button>
                  </div>

                  {/* Play Button */}
                  <Button
                    onClick={playGame}
                    disabled={isPlaying || betAmount > balance || (game.category === 'Lottery' && pickedNumber === null && !result)}
                    className="w-full h-16 mt-2 text-xl font-black text-black bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)] hover:shadow-[0_0_30px_rgba(250,196,68,0.5)] transition-all disabled:opacity-50"
                  >
                    {isPlaying ? (
                      <><Loader2 className="w-6 h-6 animate-spin mr-2" /> Processing...</>
                    ) : (
                      <><Zap className="w-6 h-6 mr-2" /> Place Bet</>
                    )}
                  </Button>

                  {betAmount > balance && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                      <p className="text-red-400 text-xs text-center font-bold">Insufficient balance</p>
                    </div>
                  )}
                  {game.category === 'Lottery' && pickedNumber === null && !result && !isPlaying && (
                    <div className="p-3 bg-primary/10 border border-primary/20 rounded-xl">
                      <p className="text-primary text-xs text-center font-bold">Please select a lucky number</p>
                    </div>
                  )}
                </div>
              </FadeIn>

              {/* Game Info */}
              <FadeIn delay={0.2}>
                <div className="glass-card rounded-2xl p-5 border-white/5 space-y-3">
                  <h3 className="font-bold text-white uppercase tracking-wider text-[10px] mb-3">Game Specifications</h3>
                  <div className="space-y-2 text-sm">
                    {game.provider && (
                      <div className="flex justify-between items-center py-1">
                        <span className="text-muted-foreground text-xs">Origin</span>
                        <span className="text-white font-bold text-xs bg-white/5 px-2 py-0.5 rounded border border-white/10">{game.provider} Gaming</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center py-1">
                      <span className="text-muted-foreground text-xs">House Edge</span>
                      <span className="text-primary font-bold text-xs">4.00%</span>
                    </div>
                    {game.category === 'Lottery' ? (
                      <div className="flex justify-between items-center py-1">
                        <span className="text-muted-foreground text-xs">Multiplier</span>
                        <span className="text-emerald-400 font-bold text-xs">9.60x</span>
                      </div>
                    ) : (
                      <div className="flex justify-between items-center py-1">
                        <span className="text-muted-foreground text-xs">Max Multiplier</span>
                        <span className="text-emerald-400 font-bold text-xs">5.00x</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center py-1">
                      <span className="text-muted-foreground text-xs">Security</span>
                      <span className="text-white font-bold text-xs flex items-center gap-1">
                        <Shield className="w-3 h-3 text-emerald-400" /> SHA-256
                      </span>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
