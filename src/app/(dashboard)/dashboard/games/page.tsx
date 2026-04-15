'use client';

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { GameCard } from '@/components/games/GameCard';
import { GAME_CATEGORIES, GameCategory } from '@/lib/config/games';
import { useGames } from '@/hooks/useGames';
import { Input } from '@/components/ui/input';
import { Search, Flame, Trophy, LayoutGrid, Loader2 } from 'lucide-react';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

export default function GamesCatalogPage() {
  const { games, loading } = useGames();
  const [activeCategory, setActiveCategory] = useState<GameCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter logic
  const filteredGames = games.filter((game) => {
    const matchesCategory = activeCategory === 'All' || game.category === activeCategory;
    const matchesSearch = game.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-20">
      
      {/* Header and Search */}
      <FadeIn className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold font-heading text-white mb-2 text-glow">Game Catalog</h1>
          <p className="text-muted-foreground">Premium selection of provably fair games.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search games..." 
            className="pl-9 glass-card border-white/10 bg-black/40 text-white placeholder:text-muted-foreground rounded-lg h-11"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </FadeIn>

      {/* Highlights / Quick Filters */}
      <FadeIn delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <button 
            onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
            className={`flex items-center gap-3 p-4 rounded-xl glass-card transition-all ${
              activeCategory === 'All' && !searchQuery ? 'border-primary/50 shadow-[0_0_15px_rgba(250,196,68,0.15)] bg-white/5' : 'hover:bg-white/5 border-white/5 disabled-text'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-white">All Games</h3>
              <p className="text-xs text-muted-foreground">{games.length} Available</p>
            </div>
          </button>
          
          <button 
            className="flex items-center gap-3 p-4 rounded-xl glass-card transition-all hover:bg-white/5 border-white/5 disabled-text opacity-70 cursor-not-allowed"
          >
            <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
              <Flame className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-white">Hot & Trending</h3>
              <p className="text-xs text-muted-foreground">Most played today</p>
            </div>
          </button>

          <button 
            className="flex items-center gap-3 p-4 rounded-xl glass-card transition-all hover:bg-white/5 border-white/5 disabled-text opacity-70 cursor-not-allowed"
          >
            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-white">High Stakes</h3>
              <p className="text-xs text-muted-foreground">VIP favorites</p>
            </div>
          </button>
        </div>
      </FadeIn>

      {/* Category Pills */}
      <FadeIn delay={0.2} className="relative z-10 w-full mb-8">
        <ScrollArea className="w-full whitespace-nowrap rounded-lg bg-black/20 p-1">
          <div className="flex w-max space-x-1 p-1">
            <button
              onClick={() => setActiveCategory('All')}
              className={`px-5 py-2 rounded-md font-bold transition-all text-sm flex items-center gap-2 ${
                activeCategory === 'All'
                  ? 'bg-white/10 text-white'
                  : 'text-muted-foreground hover:text-white hover:bg-white/5'
              }`}
            >
              All
            </button>
            {GAME_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-md font-bold transition-all text-sm flex items-center gap-2 ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)] text-black shadow-sm'
                    : 'text-muted-foreground hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <ScrollBar orientation="horizontal" className="hidden" />
        </ScrollArea>
      </FadeIn>

      {/* Games Catalog Grid */}
      {loading ? (
        <div className="py-32 flex justify-center"><Loader2 className="w-10 h-10 animate-spin text-primary" /></div>
      ) : filteredGames.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {filteredGames.map((game, idx) => (
            <FadeIn key={game.id} delay={0.05 * Math.min(idx, 10)} direction="up">
              <GameCard game={game} />
            </FadeIn>
          ))}
        </div>
      ) : (
        <FadeIn delay={0.3}>
          <div className="text-center py-32 glass-card rounded-2xl border-white/5 disabled-text">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No games found</h3>
            <p className="text-muted-foreground">Try adjusting your category or search term.</p>
            <button 
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="mt-6 text-primary hover:text-primary/80 transition-colors font-medium"
            >
              Clear all filters
            </button>
          </div>
        </FadeIn>
      )}

    </div>
  );
}
