'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Game } from '@/lib/config/games';
import { HoverLiftCard } from '@/components/animations/HoverLiftCard';
import * as LucideIcons from 'lucide-react';
import { Play, Flame, Star } from 'lucide-react';

interface GameCardProps {
  game: Game;
}

export function GameCard({ game }: GameCardProps) {
  // Dynamically resolve the lucide icon component
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (LucideIcons as any)[game.icon] || LucideIcons.Gamepad2;

  return (
    <Link href={`/games/${game.id}`} className="block group">
      <HoverLiftCard className="h-full relative overflow-hidden rounded-2xl glass-card transition-all duration-300 hover:shadow-[0_0_30px_rgba(250,196,68,0.2)] hover:border-primary/50">
        
        {/* Hot/New Badge */}
        {game.isHot && (
          <div className="absolute top-3 left-3 z-20 flex items-center gap-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg">
            <Flame className="w-3 h-3" />
            HOT
          </div>
        )}

        {/* Thumbnail Placeholder with Gradient or Image */}
        <div className={`w-full aspect-[4/3] relative flex items-center justify-center bg-gradient-to-br ${game.imageGradient}`}>
          {game.thumbnail && (
            <Image 
              src={game.thumbnail} 
              alt={game.name} 
              fill 
              className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 scale-100 group-hover:scale-105" 
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}

          {/* Overlay gradient for dark luxury look */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10" />
          
          {!game.thumbnail && (
            <IconComponent className="w-16 h-16 text-white/50 group-hover:text-white transition-all duration-500 group-hover:scale-110 drop-shadow-2xl z-10" strokeWidth={1.5} />
          )}
          
          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
            <div className="w-14 h-14 rounded-full glass-card bg-black/50 border-white/20 flex items-center justify-center backdrop-blur-md">
              <Play className="w-6 h-6 text-primary ml-1" fill="currentColor" />
            </div>
          </div>
        </div>

        {/* Game Details */}
        <div className="p-4 bg-[#0a0d16]/80 backdrop-blur-sm border-t border-white/5">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-bold text-white group-hover:text-primary transition-colors line-clamp-1">{game.name}</h3>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{game.category}</span>
            {game.provider && (
              <span className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded text-neutral-300">
                <Star className="w-3 h-3 text-primary/70" />
                {game.provider}
              </span>
            )}
          </div>
        </div>

      </HoverLiftCard>
    </Link>
  );
}
