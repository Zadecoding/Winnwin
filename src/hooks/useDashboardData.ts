import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export function useDashboardData() {
  const [balance, setBalance] = useState(0);
  const [recentGames, setRecentGames] = useState<any[]>([]);
  const [recentTransactions, setRecentTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const supabase = createClient();
      
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          setLoading(false);
          return;
        }

        const [walletRes, betsRes, txRes] = await Promise.all([
          supabase.from('wallets').select('balance').eq('user_id', user.id).single(),
          supabase.from('bets').select('*, game_session:game_sessions(game:games(name))').eq('user_id', user.id).order('created_at', { ascending: false }).limit(3),
          supabase.from('transactions').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(3)
        ]);

        if (walletRes.data) {
          setBalance(walletRes.data.balance || 0);
        }

        if (betsRes.data) {
          setRecentGames(betsRes.data);
        }

        if (txRes.data) {
          setRecentTransactions(txRes.data);
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  return { balance, recentGames, recentTransactions, loading };
}
