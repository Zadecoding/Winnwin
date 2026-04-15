import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Game } from '@/lib/config/games';

export function useGames() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGames() {
      const supabase = createClient();
      try {
        const { data, error } = await supabase
          .from('games')
          .select('*')
          .eq('is_active', true);

        if (error) throw error;

        if (data) {
          const mappedGames: Game[] = data.map(g => ({
            id: g.id,
            name: g.name,
            category: (g.description as any) || 'Lottery',
            provider: 'System', // default
            thumbnail: g.image_url || undefined,
            icon: 'Gamepad2',
            imageGradient: 'from-blue-500 to-indigo-700',
            isHot: Number(g.multiplier) > 2
          }));
          setGames(mappedGames);
        }
      } catch (error) {
        console.error('Error fetching games:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchGames();
  }, []);

  return { games, loading };
}
