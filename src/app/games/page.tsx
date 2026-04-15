'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FadeIn } from '@/components/animations/FadeIn';
import { GameCard } from '@/components/games/GameCard';
import { GAME_CATEGORIES, GAMES, GameCategory } from '@/lib/config/games';
import { Input } from '@/components/ui/input';
import { Search, Flame, Trophy, Zap, Filter } from 'lucide-react';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

export default function GamesPage() {
  const [activeCategory, setActiveCategory] = useState<GameCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGames = GAMES.filter((game) => {
    const matchesCategory = activeCategory === 'All' || game.category === activeCategory;
    const matchesSearch = game.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const hotGames = GAMES.filter(g => g.isHot);

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-20">
        {/* Hero */}
        <section className="relative py-16 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="container px-4 relative z-10">
            <FadeIn className="text-center mb-10">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border-primary/20 text-primary text-sm font-bold mb-4">
                <Zap className="w-4 h-4" /> 500+ Premium Games
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold font-heading text-white text-glow mb-4">
                Game <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#FFED94]">Catalog</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                Browse our full selection of provably fair lottery, slots, casino & more.
              </p>
            </FadeIn>

            {/* Search */}
            <FadeIn delay={0.1} className="max-w-lg mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search games..."
                  className="pl-11 h-14 glass-card border-white/10 bg-black/40 text-white placeholder:text-muted-foreground rounded-xl text-base"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </FadeIn>
          </div>
        </section>

        <div className="container px-4">
          {/* Hot picks strip */}
          {!searchQuery && activeCategory === 'All' && (
            <FadeIn delay={0.2} className="mb-12">
              <div className="flex items-center gap-2 mb-4">
                <Flame className="w-5 h-5 text-red-500" />
                <h2 className="text-lg font-bold text-white">Hot Right Now</h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {hotGames.map((game, idx) => (
                  <FadeIn key={game.id} delay={0.05 * idx}>
                    <GameCard game={game} />
                  </FadeIn>
                ))}
              </div>
            </FadeIn>
          )}

          {/* Category filter */}
          <FadeIn delay={0.15} className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Filter by Category</span>
            </div>
            <ScrollArea className="w-full whitespace-nowrap">
              <div className="flex w-max gap-2 pb-2">
                <button
                  onClick={() => setActiveCategory('All')}
                  className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all border ${
                    activeCategory === 'All'
                      ? 'bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)] text-black border-transparent shadow-[0_0_15px_rgba(250,196,68,0.3)]'
                      : 'glass-card border-white/10 text-muted-foreground hover:text-white hover:border-white/20'
                  }`}
                >
                  All Games ({GAMES.length})
                </button>
                {GAME_CATEGORIES.map((cat) => {
                  const count = GAMES.filter(g => g.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all border whitespace-nowrap ${
                        activeCategory === cat.id
                          ? 'bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)] text-black border-transparent shadow-[0_0_15px_rgba(250,196,68,0.3)]'
                          : 'glass-card border-white/10 text-muted-foreground hover:text-white hover:border-white/20'
                      }`}
                    >
                      {cat.label} ({count})
                    </button>
                  );
                })}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </FadeIn>

          {/* Games Grid */}
          {filteredGames.length > 0 ? (
            <>
              <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground text-sm">
                  Showing <span className="text-white font-medium">{filteredGames.length}</span> games
                  {activeCategory !== 'All' && <span> in <span className="text-primary">{activeCategory}</span></span>}
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {filteredGames.map((game, idx) => (
                  <FadeIn key={game.id} delay={0.03 * Math.min(idx, 12)} direction="up">
                    <GameCard game={game} />
                  </FadeIn>
                ))}
              </div>
            </>
          ) : (
            <FadeIn>
              <div className="text-center py-32 glass-card rounded-2xl border-white/5">
                <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">No games found</h3>
                <p className="text-muted-foreground mb-6">Try a different search term or category.</p>
                <button
                  onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                  className="text-primary hover:underline font-medium"
                >
                  Clear filters
                </button>
              </div>
            </FadeIn>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
