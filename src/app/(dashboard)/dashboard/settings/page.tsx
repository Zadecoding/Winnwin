'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { FadeIn } from '@/components/animations/FadeIn';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { 
  User, Shield, Bell, Globe, Eye, EyeOff, 
  Save, Loader2, CheckCircle, Lock, Smartphone, Mail
} from 'lucide-react';

export default function SettingsPage() {
  const [tab, setTab] = useState<'profile' | 'security' | 'notifications' | 'preferences'>('profile');
  const [showOldPwd, setShowOldPwd] = useState(false);
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [saving, setSaving] = useState(false);

  const [profile, setProfile] = useState({ username: 'lucky_winner', email: 'user@example.com', phone: '' });
  const [notifications, setNotifications] = useState({
    emailBonuses: true, emailDeposits: true, emailGame: false,
    smsDeposits: false, smsWithdrawals: true,
  });

  useEffect(() => {
    async function getUser() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setProfile(p => ({
          ...p,
          email: user.email || 'user@example.com',
          username: user.user_metadata?.username || user.user_metadata?.full_name || user.email?.split('@')[0] || 'lucky_winner',
        }));
      }
    }
    getUser();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1500));
    setSaving(false);
    toast.success('Settings saved successfully!');
  };

  const TABS = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'preferences', label: 'Preferences', icon: Globe },
  ] as const;

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <FadeIn>
        <h1 className="text-3xl font-bold font-heading text-white">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences and security.</p>
      </FadeIn>

      {/* Tabs */}
      <FadeIn delay={0.05}>
        <div className="flex gap-1 glass-card rounded-xl p-1 border-white/5">
          {TABS.map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${
                  tab === t.id
                    ? 'bg-primary/10 text-primary border border-primary/20'
                    : 'text-muted-foreground hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:block">{t.label}</span>
              </button>
            );
          })}
        </div>
      </FadeIn>

      {/* Profile Tab */}
      {tab === 'profile' && (
        <FadeIn>
          <div className="glass-card rounded-2xl border-white/5 p-6 space-y-6">
            <h2 className="text-lg font-bold text-white">Profile Information</h2>
            
            {/* Avatar */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-[oklch(0.7_0.15_95)] flex items-center justify-center text-black text-2xl font-black">
                {profile.username[0]?.toUpperCase()}
              </div>
              <div>
                <p className="font-bold text-white">{profile.username}</p>
                <p className="text-sm text-muted-foreground">Bronze VIP Member</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-muted-foreground">Username</Label>
                <Input
                  value={profile.username}
                  onChange={e => setProfile(p => ({ ...p, username: e.target.value }))}
                  className="glass-card border-white/10 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={profile.email}
                    onChange={e => setProfile(p => ({ ...p, email: e.target.value }))}
                    className="pl-9 glass-card border-white/10 text-white"
                    type="email"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Phone Number (optional)</Label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={profile.phone}
                    onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                    placeholder="+1 (555) 000-0000"
                    className="pl-9 glass-card border-white/10 text-white placeholder:text-muted-foreground"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm">
              <CheckCircle className="w-4 h-4" /> Email verified
            </div>

            <Button onClick={handleSave} disabled={saving} className="gap-2 text-black bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)]">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Changes
            </Button>
          </div>
        </FadeIn>
      )}

      {/* Security Tab */}
      {tab === 'security' && (
        <FadeIn>
          <div className="space-y-4">
            <div className="glass-card rounded-2xl border-white/5 p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary" /> Change Password
              </h2>
              <div className="space-y-3">
                {[
                  { label: 'Current Password', show: showOldPwd, toggle: () => setShowOldPwd(s => !s) },
                  { label: 'New Password', show: showNewPwd, toggle: () => setShowNewPwd(s => !s) },
                  { label: 'Confirm New Password', show: showNewPwd, toggle: () => setShowNewPwd(s => !s) },
                ].map(field => (
                  <div key={field.label} className="space-y-1.5">
                    <Label className="text-muted-foreground text-sm">{field.label}</Label>
                    <div className="relative">
                      <Input
                        type={field.show ? 'text' : 'password'}
                        className="pr-9 glass-card border-white/10 text-white"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={field.toggle}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white transition-colors"
                      >
                        {field.show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <Button onClick={handleSave} disabled={saving} className="gap-2 text-black bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)]">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
                Update Password
              </Button>
            </div>

            <div className="glass-card rounded-2xl border-white/5 p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-primary" /> Two-Factor Authentication
              </h2>
              <p className="text-muted-foreground text-sm">Add extra security to your account with 2FA authentication.</p>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                <div>
                  <p className="font-medium text-white">Authenticator App</p>
                  <p className="text-xs text-muted-foreground">Use Google/Authy authenticator</p>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 font-bold">Not Enabled</span>
              </div>
              <Button variant="outline" className="glass-card border-white/10 text-white hover:bg-white/10">
                Enable 2FA
              </Button>
            </div>
          </div>
        </FadeIn>
      )}

      {/* Notifications Tab */}
      {tab === 'notifications' && (
        <FadeIn>
          <div className="glass-card rounded-2xl border-white/5 p-6 space-y-6">
            <h2 className="text-lg font-bold text-white">Notification Preferences</h2>
            
            <div className="space-y-4">
              {[
                { key: 'emailBonuses', label: 'Bonus & Promotions', desc: 'Receive emails about new bonuses and promotions.' },
                { key: 'emailDeposits', label: 'Deposit Confirmations', desc: 'Receive email confirmations of deposits.' },
                { key: 'emailGame', label: 'Game Updates', desc: 'Get notified when new games are added.' },
                { key: 'smsDeposits', label: 'SMS Deposit Alerts', desc: 'Receive SMS when a deposit is confirmed.' },
                { key: 'smsWithdrawals', label: 'SMS Withdrawal Alerts', desc: 'Get an SMS when your withdrawal processes.' },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/8 transition-colors">
                  <div>
                    <p className="font-medium text-white text-sm">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => setNotifications(n => ({ ...n, [item.key]: !n[item.key as keyof typeof notifications] }))}
                    className={`w-12 h-6 rounded-full transition-all relative ${
                      notifications[item.key as keyof typeof notifications] ? 'bg-primary' : 'bg-white/10'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all ${
                      notifications[item.key as keyof typeof notifications] ? 'left-6' : 'left-0.5'
                    }`} />
                  </button>
                </div>
              ))}
            </div>

            <Button onClick={handleSave} disabled={saving} className="gap-2 text-black bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)]">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Preferences
            </Button>
          </div>
        </FadeIn>
      )}

      {/* Preferences Tab */}
      {tab === 'preferences' && (
        <FadeIn>
          <div className="glass-card rounded-2xl border-white/5 p-6 space-y-6">
            <h2 className="text-lg font-bold text-white">Game & Display Preferences</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'Currency', value: 'INR ($)', options: ['INR ($)', 'EUR (€)', 'GBP (£)', 'INR (₹)'] },
                { label: 'Language', value: 'English', options: ['English', 'Hindi', 'Spanish', 'French'] },
                { label: 'Odds Format', value: 'Decimal', options: ['Decimal', 'Fractional', 'American'] },
                { label: 'Time Zone', value: 'Asia/Kolkata (IST)', options: ['Asia/Kolkata (IST)', 'UTC', 'America/New_York (EST)', 'Europe/London (GMT)'] },
              ].map(pref => (
                <div key={pref.label} className="space-y-1.5">
                  <Label className="text-muted-foreground text-sm">{pref.label}</Label>
                  <select
                    defaultValue={pref.value}
                    className="w-full h-10 rounded-lg glass-card border border-white/10 text-white bg-transparent px-3 text-sm focus:border-primary focus:outline-none"
                  >
                    {pref.options.map(o => (
                      <option key={o} value={o} className="bg-[#151821] text-white">{o}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
            <Button onClick={handleSave} disabled={saving} className="gap-2 text-black bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)]">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Preferences
            </Button>
          </div>
        </FadeIn>
      )}
    </div>
  );
}
