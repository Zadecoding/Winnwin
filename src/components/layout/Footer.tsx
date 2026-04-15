import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#080b13] mt-24">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-[oklch(0.7_0.15_95)] grid place-items-center text-primary-foreground font-bold shadow-[0_0_15px_rgba(250,196,68,0.5)]">
                W
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Winn<span className="text-primary">Win</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Experience the pinnacle of online entertainment. Join WinnWin for secure, premium, and fair gaming.
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="text-[10px] px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">🔒 SSL Secured</span>
              <span className="text-[10px] px-2 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold">✅ 18+ Only</span>
              <span className="text-[10px] px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20 font-bold">⚡ Provably Fair</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-glow text-white">Platform</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/games" className="hover:text-primary transition-colors">All Games</Link></li>
              <li><Link href="/games?cat=Casino" className="hover:text-primary transition-colors">Live Casino</Link></li>
              <li><Link href="/promotions" className="hover:text-primary transition-colors">Promotions</Link></li>
              <li><Link href="/vip" className="hover:text-primary transition-colors">VIP Program</Link></li>
              <li><Link href="/auth/register" className="hover:text-primary transition-colors">Register</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-glow text-white">Company</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Affiliates</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Responsible Gaming</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-glow text-white">Support</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Live Chat</Link></li>
            </ul>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="py-6 border-y border-white/5 mb-6">
          <p className="text-xs text-muted-foreground text-center mb-3 uppercase tracking-wider font-medium">Accepted Payment Methods</p>
          <div className="flex flex-wrap justify-center gap-2">
            {['Bitcoin', 'Ethereum', 'USDT', 'UPI', 'Bank Transfer', 'Visa', 'Mastercard'].map(method => (
              <span key={method} className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground font-medium">
                {method}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} WinnWin Entertainment. All rights reserved. Must be 18+ to play. Gambling can be addictive, play responsibly.
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">AML Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
