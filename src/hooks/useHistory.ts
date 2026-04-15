import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export type UnifiedHistoryItem = {
  id: string;
  type: 'win' | 'bet' | 'deposit' | 'withdrawal';
  game: string | null;
  category: string | null;
  amount: number;
  betAmount: number | null;
  date: string;
  time: string;
  multiplier: string | null;
  timestamp: Date;
};

export function useHistory() {
  const [history, setHistory] = useState<UnifiedHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      const supabase = createClient();
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const [txRes, betsRes] = await Promise.all([
          supabase.from('transactions').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(50),
          supabase.from('bets').select('*, game_session:game_sessions(game:games(name, category:description))').eq('user_id', user.id).order('created_at', { ascending: false }).limit(50)
        ]);

        const unified: UnifiedHistoryItem[] = [];

        if (txRes.data) {
          txRes.data.forEach(tx => {
            const dateObj = new Date(tx.created_at);
            unified.push({
              id: tx.id,
              type: tx.type === 'deposit' ? 'deposit' : 'withdrawal',
              game: null,
              category: null,
              amount: tx.amount,
              betAmount: null,
              date: dateObj.toISOString().split('T')[0],
              time: dateObj.toISOString().split('T')[1].substring(0, 5),
              multiplier: null,
              timestamp: dateObj,
            });
          });
        }

        if (betsRes.data) {
          betsRes.data.forEach(bet => {
            const dateObj = new Date(bet.created_at);
            const isWin = Number(bet.win_amount) > 0;
            const gameName = bet.game_session?.game?.name || 'Unknown Game';
            const category = bet.game_session?.game?.category || 'Game';

            // If it's a win, we add a win record.
            if (isWin) {
              unified.push({
                id: `${bet.id}-win`,
                type: 'win',
                game: gameName,
                category: category,
                amount: Number(bet.win_amount),
                betAmount: Number(bet.amount),
                date: dateObj.toISOString().split('T')[0],
                time: dateObj.toISOString().split('T')[1].substring(0, 5),
                multiplier: `${(Number(bet.win_amount) / Number(bet.amount)).toFixed(2)}x`,
                timestamp: dateObj,
              });
            }

            // The bet itself
            unified.push({
              id: `${bet.id}-bet`,
              type: 'bet',
              game: gameName,
              category: category,
              amount: -Number(bet.amount),
              betAmount: Number(bet.amount),
              date: dateObj.toISOString().split('T')[0],
              time: dateObj.toISOString().split('T')[1].substring(0, 5),
              multiplier: null,
              timestamp: dateObj,
            });
          });
        }

        // Sort descending by timestamp
        unified.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

        setHistory(unified);
      } catch (error) {
        console.error('Error fetching history:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchHistory();
  }, []);

  return { history, loading };
}
