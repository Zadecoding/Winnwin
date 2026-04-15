import { NextResponse } from 'next/server';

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

    // 2. Fetch User Balance from Database (e.g. Supabase)
    // const { data: profile } = await supabase.from('profiles').select('balance').eq('id', player_id).single();
    let currentBalance = 1000.00; // Mock balance

    // 3. Handle the Action
    switch (action) {
      case 'balance':
        // The aggregator just wants to know if the player has enough money.
        return NextResponse.json({ balance: currentBalance });

      case 'bet':
        // The player placed a bet in the iframe.
        if (currentBalance < amount) {
          return NextResponse.json({ error: 'INSUFFICIENT_FUNDS' }, { status: 400 });
        }
        currentBalance -= amount;
        // await supabase.from('profiles').update({ balance: currentBalance }).eq('id', player_id);
        break;

      case 'win':
        // The player won money in the iframe.
        currentBalance += amount;
        // await supabase.from('profiles').update({ balance: currentBalance }).eq('id', player_id);
        break;

      case 'rollback':
        // A bet was cancelled or errored, refund the user.
        currentBalance += amount;
        // await supabase.from('profiles').update({ balance: currentBalance }).eq('id', player_id);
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
