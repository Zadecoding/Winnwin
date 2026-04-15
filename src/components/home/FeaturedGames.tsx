'use client';

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { GameCard } from '@/components/games/GameCard';
import { GAME_CATEGORIES, GAMES, GameCategory } from '@/lib/config/games';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

export function FeaturedGames() {
  const [activeCategory, setActiveCategory] = useState<GameCategory>('Lottery');

  // Filter games based on category, taking only the first 8 for the homepage preview
  const filteredGames = GAMES.filter(g => g.category === activeCategory).slice(0, 8);

  return (
    <section className="py-24 relative z-20 overflow-hidden">
      <div className="container px-4 mx-auto">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <FadeIn>
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Game Catalog</span>
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-glow text-white">Popular Right Now</h2>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <Link href="/games">
              <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10 gap-2">
                View All Games <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </FadeIn>
        </div>

        {/* Categories Tabs - Custom implementation using ScrollArea for mobile support */}
        <FadeIn delay={0.2} className="mb-10 w-full">
          <ScrollArea className="w-full whitespace-nowrap rounded-xl border border-white/5 bg-black/40 glass-panel p-2">
            <div className="flex w-max space-x-2">
              {GAME_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-6 py-3 rounded-lg font-bold transition-all text-sm flex items-center gap-2 ${
                    activeCategory === cat.id
                      ? 'bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)] text-black shadow-[0_0_15px_rgba(250,196,68,0.3)]'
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

        {/* Games Grid */}
        {filteredGames.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredGames.map((game, idx) => (
              <FadeIn key={game.id} delay={0.1 * idx} direction="up">
                <GameCard game={game} />
              </FadeIn>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass-card rounded-2xl border-white/5 disabled-text">
            <p className="text-muted-foreground">More {activeCategory} games coming soon.</p>
          </div>
        )}
      </div>
    </section>
  );
}
