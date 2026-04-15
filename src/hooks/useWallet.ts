import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export function useWallet() {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWallet = async () => {
    const supabase = createClient();
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const [walletRes, txRes] = await Promise.all([
        supabase.from('wallets').select('balance').eq('user_id', user.id).single(),
        supabase.from('transactions').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(10)
      ]);

      if (walletRes.data) {
        setBalance(walletRes.data.balance || 0);
      }
      if (txRes.data) {
        setTransactions(txRes.data);
      }
    } catch (error) {
      console.error('Error fetching wallet:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWallet();
  }, []);

  const createTransaction = async (type: 'deposit' | 'withdrawal', amount: number, metadata: any) => {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase.from('transactions').insert({
      user_id: user.id,
      amount: type === 'deposit' ? amount : -amount,
      type,
      status: 'pending',
      metadata
    }).select();

    if (error) throw error;
    await fetchWallet();
    return data;
  };

  return { balance, transactions, loading, createTransaction };
}
