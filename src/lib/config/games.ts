export type GameCategory = 'Lottery' | 'Mini Games' | 'Fishing' | 'Slots' | 'PVC' | 'Casino' | 'Sports';

export interface Game {
  id: string;
  name: string;
  category: GameCategory;
  provider?: string;
  isHot?: boolean;
  imageGradient: string; // Tailwind gradient classes for placeholder aesthetics
  icon: string; // Lucide icon name placeholder
  thumbnail?: string; // High-quality image thumbnail URL
}

export const GAME_CATEGORIES: { id: GameCategory; label: string; icon: string }[] = [
  { id: 'Lottery', label: 'Lottery', icon: 'Dice5' },
  { id: 'Mini Games', label: 'Mini Games', icon: 'Gamepad2' },
  { id: 'Slots', label: 'Slots', icon: 'Coins' },
  { id: 'Casino', label: 'Live Casino', icon: 'Spade' },
  { id: 'Fishing', label: 'Fishing', icon: 'Fish' },
  { id: 'Sports', label: 'Sports', icon: 'Trophy' },
  { id: 'PVC', label: 'PVC Cards', icon: 'Club' },
];

export const GAMES: Game[] = [
  // --- Lottery ---
  { id: 'win-go', name: 'Win Go', category: 'Lottery', isHot: true, imageGradient: 'from-emerald-500 to-teal-700', icon: 'CircleDollarSign', thumbnail: 'https://images.unsplash.com/photo-1518112166137-85f9979a4edd?w=800&auto=format&fit=crop&q=80' },
  { id: 'trx-wingo', name: 'Trx Wingo', category: 'Lottery', isHot: true, imageGradient: 'from-red-500 to-rose-700', icon: 'Activity', thumbnail: 'https://images.unsplash.com/photo-1621508654686-809f23efdabc?w=800&auto=format&fit=crop&q=80' },
  { id: 'k3', name: 'K3 Lotre', category: 'Lottery', imageGradient: 'from-blue-500 to-indigo-700', icon: 'Dice3', thumbnail: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=800&auto=format&fit=crop&q=80' },
  { id: '5d', name: '5D Lotre', category: 'Lottery', imageGradient: 'from-purple-500 to-violet-700', icon: 'Dice5', thumbnail: 'https://images.unsplash.com/photo-1518112166137-85f9979a4edd?w=800&auto=format&fit=crop&q=80' },
  { id: 'moto-racing', name: 'Moto Racing', category: 'Lottery', imageGradient: 'from-orange-500 to-amber-700', icon: 'Bike', thumbnail: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&auto=format&fit=crop&q=80' },

  // --- Mini Games ---
  { id: 'aviator', name: 'Aviator', category: 'Mini Games', isHot: true, imageGradient: 'from-red-600 to-orange-600', icon: 'PlaneTakeoff', thumbnail: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800&auto=format&fit=crop&q=80' },
  { id: 'vortex', name: 'Vortex', category: 'Mini Games', imageGradient: 'from-cyan-500 to-blue-600', icon: 'Tornado', thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80' },
  { id: 'chicken-road-2', name: 'Chicken Road 2', category: 'Mini Games', imageGradient: 'from-yellow-400 to-orange-500', icon: 'Bird', thumbnail: 'https://images.unsplash.com/photo-1548681528-6a5c45b66b42?w=800&auto=format&fit=crop&q=80' },
  { id: 'cricket', name: 'Cricket Fast', category: 'Mini Games', imageGradient: 'from-green-500 to-emerald-700', icon: 'Activity', thumbnail: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&auto=format&fit=crop&q=80' },
  { id: 'pubg-1min', name: 'PUBG 1MIN', category: 'Mini Games', imageGradient: 'from-zinc-700 to-neutral-900', icon: 'Crosshair', thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80' },

  // --- Slots ---
  { id: 'fortune-gems-2', name: 'Fortune Gems 2', category: 'Slots', provider: 'JILI', isHot: true, imageGradient: 'from-[#FFD700] to-yellow-600', icon: 'Gem', thumbnail: 'https://images.unsplash.com/photo-1518833917452-fdd669766ee7?w=800&auto=format&fit=crop&q=80' },
  { id: 'money-coming', name: 'Money Coming', category: 'Slots', provider: 'JILI', imageGradient: 'from-green-400 to-green-700', icon: 'Banknote', thumbnail: 'https://images.unsplash.com/photo-1559599546-5db2e6c8dcaf?w=800&auto=format&fit=crop&q=80' },
  { id: 'crazy-777', name: 'Crazy 777', category: 'Slots', provider: 'JILI', isHot: true, imageGradient: 'from-red-500 to-pink-700', icon: 'Dices', thumbnail: 'https://images.unsplash.com/photo-1595180492850-89196b054c2a?w=800&auto=format&fit=crop&q=80' },
  { id: 'hot-spin', name: 'Hot Spin', category: 'Slots', provider: 'PG', imageGradient: 'from-orange-500 to-red-600', icon: 'Flame', thumbnail: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=800&auto=format&fit=crop&q=80' },
  { id: 'boxing-king', name: 'Boxing King', category: 'Slots', provider: 'JDB', imageGradient: 'from-slate-700 to-slate-900', icon: 'Swords', thumbnail: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80' },
  { id: 'golden-empire', name: 'Golden Empire', category: 'Slots', provider: 'JILI', imageGradient: 'from-amber-300 to-yellow-700', icon: 'Crown', thumbnail: 'https://images.unsplash.com/photo-1622325997282-35805dbcb22e?w=800&auto=format&fit=crop&q=80' },
  { id: 'ali-baba', name: 'Ali Baba', category: 'Slots', provider: 'JILI', imageGradient: 'from-indigo-500 to-purple-800', icon: 'Key', thumbnail: 'https://images.unsplash.com/photo-1601662528567-526cd06f35d2?w=800&auto=format&fit=crop&q=80' },

  // --- Fishing ---
  { id: 'jackpot-fishing', name: 'Jackpot Fishing', category: 'Fishing', provider: 'JILI', isHot: true, imageGradient: 'from-cyan-400 to-blue-700', icon: 'Waves', thumbnail: 'https://images.unsplash.com/photo-1524704796725-9fc3044a58b2?w=800&auto=format&fit=crop&q=80' },
  { id: 'dragon-of-demons', name: 'Dragon Demons', category: 'Fishing', imageGradient: 'from-red-600 to-slate-900', icon: 'Flame', thumbnail: 'https://images.unsplash.com/photo-1578301978018-f2b380a0e883?w=800&auto=format&fit=crop&q=80' },
  { id: 'mega-fishing', name: 'Mega Fishing', category: 'Fishing', provider: 'JILI', imageGradient: 'from-blue-400 to-indigo-800', icon: 'Fish', thumbnail: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop&q=80' },
  { id: 'boom-legend', name: 'Boom Legend', category: 'Fishing', imageGradient: 'from-orange-400 to-red-600', icon: 'Bomb', thumbnail: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=800&auto=format&fit=crop&q=80' },

  // --- Live Casino ---
  { id: 'evo-live', name: 'EVO Live', category: 'Casino', provider: 'EVO', isHot: true, imageGradient: 'from-purple-600 to-blue-800', icon: 'Video', thumbnail: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=800&auto=format&fit=crop&q=80' },
  { id: 'sexy-baccarat', name: 'SEXY Baccarat', category: 'Casino', provider: 'SEXY', imageGradient: 'from-pink-500 to-rose-700', icon: 'Heart', thumbnail: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&auto=format&fit=crop&q=80' },
  { id: 'wm-casino', name: 'WM Casino', category: 'Casino', provider: 'WM', imageGradient: 'from-emerald-600 to-teal-900', icon: 'Spade', thumbnail: 'https://images.unsplash.com/photo-1540608552399-fbeb23498b3c?w=800&auto=format&fit=crop&q=80' },

  // --- PVC ---
  { id: 'v8-poker', name: 'V8 POKER', category: 'PVC', provider: 'V8', imageGradient: 'from-blue-600 to-indigo-900', icon: 'Club', thumbnail: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?w=800&auto=format&fit=crop&q=80' },
  { id: 'koolbet', name: 'KOOLBET PV', category: 'PVC', imageGradient: 'from-cyan-500 to-blue-700', icon: 'Smartphone', thumbnail: 'https://images.unsplash.com/photo-1616428312019-35c8265fa1a0?w=800&auto=format&fit=crop&q=80' },

  // --- Sports ---
  { id: 'saba-sports', name: 'SABA Sports', category: 'Sports', provider: 'SABA', isHot: true, imageGradient: 'from-green-500 to-emerald-800', icon: 'Trophy', thumbnail: 'https://images.unsplash.com/photo-1518605368461-1ee0982dfb60?w=800&auto=format&fit=crop&q=80' },
];
