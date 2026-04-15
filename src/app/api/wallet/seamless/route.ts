import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

/**
 * iGaming Seamless Wallet API Webhook
 * 
 * Aggregators will send POST requests here whenever a game action occurs.
 * You must map the `action` field according to their specific documentation.
 */

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 1. Verify Request Signature
    // Real aggregators send a signature header. You MUST verify it to prevent users from faking bets/wins.
    // e.g. const isValid = verifyHmacSha256(request.headers.get('X-Signature'), body, process.env.AGGREGATOR_SECRET_KEY);
    // if (!isValid) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { action, player_id, amount, transaction_id, game_id } = body;

    // We use a service role client because aggregators won't have the user's secure token
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // 2. Fetch User Balance from Database
    const { data: wallet, error: walletError } = await supabaseAdmin
      .from('wallets')
      .select('balance')
      .eq('user_id', player_id)
      .single();
      
    if (walletError || !wallet) {
      return NextResponse.json({ error: 'USER_NOT_FOUND' }, { status: 404 });
    }

    let currentBalance = Number(wallet.balance);

    // 3. Handle the Action
    switch (action) {
      case 'balance':
        return NextResponse.json({ balance: currentBalance });

      case 'bet':
        if (currentBalance < amount) {
          return NextResponse.json({ error: 'INSUFFICIENT_FUNDS' }, { status: 400 });
        }
        currentBalance -= amount;
        
        await supabaseAdmin
          .from('wallets')
          .update({ balance: currentBalance })
          .eq('user_id', player_id);

        break;

      case 'win':
      case 'rollback':
        currentBalance += amount;
        
        await supabaseAdmin
          .from('wallets')
          .update({ balance: currentBalance })
          .eq('user_id', player_id);
          
        break;

      default:
        return NextResponse.json({ error: 'UNKNOWN_ACTION' }, { status: 400 });
    }

    // 4. Return new balance. Standard seamless wallet response.
    return NextResponse.json({
      success: true,
      balance: currentBalance,
      transaction_id: transaction_id
    });

  } catch (error) {
    return NextResponse.json({ error: 'Internal Webhook Error', details: String(error) }, { status: 500 });
  }
}
