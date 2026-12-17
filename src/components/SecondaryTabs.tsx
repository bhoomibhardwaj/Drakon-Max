import React, { useState } from 'react';
import {
  Crown,
  History,
  RotateCcw,
  Volume2,
  VolumeX,
  Wallet,
  Bell, ShieldAlert, Gift, BarChart3, Globe, Settings, MessageSquare,
  Headphones, BookOpen, Info, ChevronRight, LogOut, Pencil, Copy,
  WalletCards, ArrowDownLeft, ArrowUpRight, Gem,
} from 'lucide-react';
import { VIP_TIERS } from '../data/catalog';
import { UserState } from '../types/game';
import { formatINR } from '../utils/format';
import { playTone } from '../utils/sound';
import { PromotionAgencyView } from './PromotionAgencyView';
import { ActivityHubView } from './ActivityHubView';

interface SecondaryTabsProps {
  tab: 'activity' | 'wheel' | 'promotion' | 'account';
  user: UserState;
  onDailyCheckIn: () => void;
  onClaimMission: (id: string, reward: number) => void;
  onRedeemGiftCode: (code: string, reward: number) => void;
  onSpin500Wheel: () => { added: number; completed: boolean };
  onClaimCommission: () => void;
  onSimulateInvite: () => void;
  onOpenWallet: () => void;
  onOpenVip: () => void;
  onOpenDailySpin: () => void;
  onOpenJackpot: () => void;
  onSwitchTab: (tab: 'wheel' | 'promotion') => void;
  onPlayChickenRoad: () => void;
  onToggleSound: () => void;
  onResetAccount: () => void;
}

export const SecondaryTabs: React.FC<SecondaryTabsProps> = ({
  tab,
  user,
  onDailyCheckIn,
  onClaimMission,
  onRedeemGiftCode,
  onSpin500Wheel,
  onClaimCommission,
  onSimulateInvite,
  onOpenWallet,
  onOpenVip,
  onOpenDailySpin,
  onOpenJackpot,
  onSwitchTab,
  onPlayChickenRoad,
  onToggleSound,
  onResetAccount,
}) => {
  const [wheelSpinning, setWheelSpinning] = useState(false);
  const [wheelRot, setWheelRot] = useState(0);
  const [wheelNotice, setWheelNotice] = useState<string | null>(null);
  const [accountPanel, setAccountPanel] = useState<string | null>(null);
  const [language, setLanguage] = useState<'English' | 'Hindi'>('English');
  const [feedback, setFeedback] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  if (tab === 'activity') {
    return (
      <ActivityHubView
        user={user}
        onDailyCheckIn={onDailyCheckIn}
        onClaimMission={onClaimMission}
        onRedeemGiftCode={onRedeemGiftCode}
        onOpenDailySpin={onOpenDailySpin}
        onOpenJackpot={onOpenJackpot}
        onSwitchTab={onSwitchTab}
        onPlayChickenRoad={onPlayChickenRoad}
      />
    );
  }

  if (tab === 'wheel') {
    const pct = Math.min(100, (user.wheelProgress / 500) * 100);
    const handleSpin = () => {
      if (wheelSpinning || user.wheelSpinsLeft <= 0) return;
      playTone(user.soundEnabled, 'spin');
      setWheelSpinning(true);
      setWheelNotice(null);
      setWheelRot((r) => r + 1440 + Math.floor(Math.random() * 360));
      window.setTimeout(() => {
        const res = onSpin500Wheel();
        setWheelSpinning(false);
        playTone(user.soundEnabled, 'win');
        setWheelNotice(
          res.completed
            ? 'Goal Reached! ₹500.00 credited to your wallet!'
            : `+₹${res.added.toFixed(2)} added to your ₹500 cash progress!`
        );
      }, 2100);
    };

    return (
      <div className="space-y-5 pb-6 text-center">
        <div className="obsidian-card rounded-2xl p-5 space-y-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#F7D16B]">
              Get ₹500 Cash Wheel
            </div>
            <div className="font-mono text-4xl font-extrabold gold-text-gradient tabular-nums mt-1">
              ₹{user.wheelProgress.toFixed(2)}{' '}
              <span className="text-base text-[#A89F8D]">/ ₹500.00</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full h-3 rounded-full bg-[#120F0A] border border-[#E8B548]/25 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#D97706] via-[#F7D16B] to-[#FFF2BD] transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="relative w-56 h-56 mx-auto flex items-center justify-center my-2">
            <div className="absolute -top-2 z-20 w-0 h-0 border-l-[10px] border-r-[10px] border-t-[18px] border-l-transparent border-r-transparent border-t-[#FCE39A]" />
            <div
              className="w-52 h-52 rounded-full border-4 border-[#F7D16B] shadow-[0_0_32px_rgba(232,181,72,0.35)] relative"
              style={{
                transform: `rotate(${wheelRot}deg)`,
                transition: wheelSpinning ? 'transform 2.1s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
                background:
                  'conic-gradient(#DC2626 0deg 60deg, #F59E0B 60deg 120deg, #B91C1C 120deg 180deg, #EAB308 180deg 240deg, #991B1B 240deg 300deg, #D97706 300deg 360deg)',
              }}
            >
              <div className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#1C1810] border-2 border-[#FCE39A] flex flex-col items-center justify-center">
                <span className="font-display font-black text-base text-[#FCE39A] leading-none">₹500</span>
                <span className="text-[9px] text-[#C8BEA8] font-semibold">WHEEL</span>
              </div>
            </div>
          </div>

          {wheelNotice && (
            <div className="text-xs font-semibold text-emerald-300 bg-emerald-950/50 border border-emerald-500/30 rounded-xl px-3 py-2">
              {wheelNotice}
            </div>
          )}

          <button
            type="button"
            disabled={wheelSpinning || user.wheelSpinsLeft <= 0}
            onClick={handleSpin}
            className="w-full min-h-[48px] rounded-xl font-extrabold text-sm gold-gradient-btn disabled:opacity-45 cursor-pointer"
          >
            {wheelSpinning
              ? 'Spinning Wheel...'
              : `Spin Now (${user.wheelSpinsLeft} Spins Left)`}
          </button>
        </div>
      </div>
    );
  }

  if (tab === 'promotion') {
    return (
      <PromotionAgencyView
        user={user}
        onClaimCommission={onClaimCommission}
        onSimulateInvite={onSimulateInvite}
      />
    );
  }

  // ACCOUNT TAB — interactive profile and service centre
  const currentVip =
    [...VIP_TIERS].reverse().find((t) => user.vipXp >= t.xpRequired) || VIP_TIERS[0];
  const accountRows = [
    { id: 'security', label: 'Illegal activity', icon: <ShieldAlert />, detail: 'Security & account protection' },
    { id: 'notifications', label: 'Notification', icon: <Bell />, detail: 'Latest platform updates' },
    { id: 'gifts', label: 'Gifts', icon: <Gift />, detail: 'Redeem a Drakon Max gift code' },
    { id: 'stats', label: 'Game statistics', icon: <BarChart3 />, detail: 'Your play summary' },
    { id: 'language', label: 'Language', icon: <Globe />, detail: language },
  ];
  const serviceItems = [
    { id: 'settings', label: 'Settings', icon: <Settings /> },
    { id: 'feedback', label: 'Feedback', icon: <MessageSquare /> },
    { id: 'announcement', label: 'Announcement', icon: <Volume2 /> },
    { id: 'support', label: 'Customer Service', icon: <Headphones /> },
    { id: 'guide', label: "Beginner's Guide", icon: <BookOpen /> },
    { id: 'about', label: 'About us', icon: <Info /> },
  ];

  const renderAccountPanel = () => {
    if (!accountPanel) return null;
    const panelTitles: Record<string, string> = {
      security: 'Account safety', notifications: 'Notifications', gifts: 'Gift centre',
      stats: 'Game statistics', language: 'Language', settings: 'Settings',
      feedback: 'Send feedback', announcement: 'Announcements', support: 'Customer service',
      guide: "Beginner's guide", about: 'About Drakon Max', history: 'Game history',
      wallet: 'Wallet overview', vip: 'VIP privileges',
    };
    return (
      <section className="obsidian-card rounded-2xl p-4 space-y-3" aria-live="polite">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-extrabold text-[#FCE39A]">{panelTitles[accountPanel] || 'Account details'}</h3>
          <button type="button" onClick={() => setAccountPanel(null)} className="text-xs text-[#C9BDA8] px-3 py-1.5 rounded-lg bg-[#17130F] border border-[#E8B548]/20">Close</button>
        </div>
        {accountPanel === 'security' && <div className="text-sm text-[#C8BEA8] space-y-2"><p><b className="text-[#F5EFE2]">Demo security centre</b></p><p>This local demo does not connect to a real account or payment service. Never share passwords, OTPs, or private details.</p><div className="rounded-xl bg-[#17130F] p-3 text-xs">Profile status: <span className="text-emerald-300 font-bold">Demo profile active</span></div></div>}
        {accountPanel === 'notifications' && <div className="space-y-2 text-sm"><div className="rounded-xl bg-[#17130F] p-3"><b>Welcome to Drakon Max</b><p className="text-xs text-[#A89F8D] mt-1">Explore games, activity rewards and your profile from the navigation bar.</p></div><div className="rounded-xl bg-[#17130F] p-3"><b>Daily activity</b><p className="text-xs text-[#A89F8D] mt-1">Your demo check-in and spin progress are available in Activity.</p></div></div>}
        {accountPanel === 'gifts' && <div className="space-y-3 text-sm text-[#C8BEA8]"><p>Gift codes are demo-only and add virtual credits to this browser profile.</p><button type="button" onClick={() => onSwitchTab('wheel')} className="w-full rounded-xl gold-gradient-btn py-3 font-bold">Open rewards & activity</button></div>}
        {accountPanel === 'stats' && <div className="grid grid-cols-2 gap-2">{[{label:'Rounds played',value:user.history.length},{label:'VIP XP',value:user.vipXp},{label:'Referrals',value:user.referrals},{label:'Current balance',value:`₹${formatINR(user.balance)}`}].map((item) => <div key={item.label} className="rounded-xl bg-[#17130F] p-3"><div className="text-[11px] text-[#A89F8D]">{item.label}</div><div className="font-extrabold text-lg text-[#FCE39A]">{item.value}</div></div>)}</div>}
        {accountPanel === 'language' && <div className="grid grid-cols-2 gap-2">{(['English','Hindi'] as const).map((lang) => <button key={lang} type="button" onClick={() => setLanguage(lang)} className={`rounded-xl p-3 border font-bold ${language === lang ? 'border-[#F7D16B] bg-[#3A2B13] text-[#FCE39A]' : 'border-[#E8B548]/20 bg-[#17130F] text-[#C8BEA8]'}`}>{lang}{language === lang ? ' ✓' : ''}</button>)}</div>}
        {accountPanel === 'settings' && <div className="space-y-2"><button type="button" onClick={onToggleSound} className="w-full flex justify-between rounded-xl bg-[#17130F] p-3 text-sm"><span>Sound effects</span><b className="text-[#FCE39A]">{user.soundEnabled ? 'On' : 'Off'}</b></button><button type="button" onClick={onOpenWallet} className="w-full flex justify-between rounded-xl bg-[#17130F] p-3 text-sm"><span>Wallet preferences</span><ChevronRight className="w-4 h-4" /></button><button type="button" onClick={onResetAccount} className="w-full flex justify-between rounded-xl bg-[#17130F] p-3 text-sm text-rose-300"><span>Reset demo profile</span><RotateCcw className="w-4 h-4" /></button></div>}
        {accountPanel === 'feedback' && <div className="space-y-2"><textarea value={feedback} onChange={(e) => {setFeedback(e.target.value);setFeedbackSent(false);}} placeholder="Tell us what can be improved..." className="w-full min-h-24 rounded-xl bg-[#17130F] border border-[#E8B548]/20 p-3 text-sm text-white outline-none focus:border-[#F7D16B]"/><button type="button" onClick={() => setFeedbackSent(true)} disabled={!feedback.trim()} className="w-full rounded-xl gold-gradient-btn py-3 font-bold disabled:opacity-40">Submit feedback</button>{feedbackSent && <p className="text-xs text-emerald-300">Thanks! Your feedback is saved in this demo view.</p>}</div>}
        {accountPanel === 'announcement' && <p className="text-sm text-[#C8BEA8]">Drakon Max demo update: explore the refreshed account centre, colourful activity artwork and interactive navigation. All balances and rewards shown here are virtual demo values.</p>}
        {accountPanel === 'support' && <div className="space-y-2 text-sm text-[#C8BEA8]"><p>Need help using the demo?</p><p>Visit the Beginner's Guide for navigation tips, or use Feedback to leave a note.</p><button type="button" onClick={() => setAccountPanel('guide')} className="w-full rounded-xl gold-gradient-btn py-3 font-bold">Open help guide</button></div>}
        {accountPanel === 'guide' && <ol className="list-decimal pl-5 space-y-2 text-sm text-[#C8BEA8]"><li>Use Home to browse game categories and open a game demo.</li><li>Activity contains check-in, reward cards and gift-code interactions.</li><li>Get ₹500 opens the progress wheel.</li><li>Promotion shows your demo invite and referral summary.</li><li>Account contains profile, settings, history and support tools.</li></ol>}
        {accountPanel === 'about' && <div className="text-sm text-[#C8BEA8] space-y-2"><p className="font-extrabold text-[#FCE39A]">DRAKON MAX</p><p>A dark-gold arcade interface prototype with game previews, virtual credits and interactive demo sections.</p><p className="text-xs">This project is a front-end demo. It does not process real deposits, withdrawals or cash prizes.</p></div>}
        {accountPanel === 'history' && (user.history.length ? <div className="space-y-2 max-h-64 overflow-y-auto">{user.history.map((rec) => <div key={rec.id} className="flex justify-between gap-3 rounded-xl bg-[#17130F] p-3"><div><b className="text-sm">{rec.gameTitle}</b><p className="text-xs text-[#A89F8D]">{rec.summary}</p></div><b className={rec.outcome === 'win' ? 'text-emerald-300' : 'text-rose-300'}>{rec.outcome === 'win' ? '+' : '-'}₹{formatINR(rec.outcome === 'win' ? rec.payout : rec.betAmount)}</b></div>)}</div> : <p className="text-sm text-[#A89F8D] text-center py-5">No rounds played yet. Start a game from Home to see your history here.</p>)}
        {accountPanel === 'wallet' && <div className="text-sm text-[#C8BEA8]">Your virtual demo balance is <b className="text-[#FCE39A]">₹{formatINR(user.balance)}</b>. Use the wallet button to view demo credit options.</div>}
        {accountPanel === 'vip' && <div className="text-sm text-[#C8BEA8]">Current tier: <b className="text-[#FCE39A]">{currentVip.name}</b> · {user.vipXp} XP. VIP tiers and rewards are simulated locally.</div>}
      </section>
    );
  };

  return (
    <div className="account-hub-view space-y-4 pb-6 max-w-2xl mx-auto">
      <section className="account-hero-card relative overflow-hidden rounded-2xl p-4 sm:p-5 border">
        <div className="absolute -right-10 -top-12 w-44 h-44 rounded-full bg-amber-300/15 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="account-avatar-ring relative w-16 h-16 rounded-full p-[2.5px]">
              <div className="account-avatar-core w-full h-full rounded-full flex items-center justify-center text-2xl font-black">DM</div>
              <span className="account-avatar-badge absolute -bottom-1 -right-1 rounded-full p-1"><Pencil className="w-3 h-3"/></span>
            </div>
            <div className="min-w-0">
              <div className="account-member-tag text-[10px] tracking-[.2em] font-extrabold">DRAKON MAX MEMBER</div>
              <h2 className="account-member-name text-xl font-black">POWER <span className="account-member-star">✦</span></h2>
              <button type="button" onClick={() => {navigator.clipboard?.writeText(user.inviteCode);setAccountPanel('stats');}} className="account-uid-chip mt-1 inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold cursor-pointer">UID · {user.inviteCode}<Copy className="w-3 h-3"/></button>
              <p className="account-member-meta text-[11px] mt-1">Demo profile · Last login: today</p>
            </div>
          </div>
          <button type="button" onClick={onOpenWallet} className="account-enter-wallet-btn shrink-0 rounded-full px-4 py-2.5 text-xs font-extrabold cursor-pointer">Enter wallet</button>
        </div>
        <div className="account-balance-panel relative z-10 mt-4 rounded-xl p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="account-balance-label text-xs font-semibold">Total balance</p>
              <p className="account-balance-value font-mono text-2xl font-black">₹{formatINR(user.balance)}</p>
            </div>
            <button type="button" onClick={() => setAccountPanel('wallet')} className="account-view-balance-btn text-xs font-bold cursor-pointer">View balance ↗</button>
          </div>
          <div className="account-wallet-grid grid grid-cols-4 gap-2 mt-4 pt-3">
            {[
              { key: 'wallet', label: 'Wallet', icon: <WalletCards className="w-5 h-5" />, fn: onOpenWallet },
              { key: 'deposit', label: 'Deposit', icon: <ArrowDownLeft className="w-5 h-5" />, fn: onOpenWallet },
              { key: 'withdraw', label: 'Withdraw', icon: <ArrowUpRight className="w-5 h-5" />, fn: onOpenWallet },
              { key: 'vip', label: 'VIP', icon: <Gem className="w-5 h-5" />, fn: onOpenVip },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={item.fn}
                className={`account-wallet-btn account-wallet-${item.key} relative overflow-hidden flex flex-col items-center justify-center gap-1.5 rounded-2xl py-2.5 px-1 cursor-pointer group`}
              >
                <span className="account-wallet-orb relative z-10 w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
                  {item.icon}
                </span>
                <span className="account-wallet-label relative z-10 text-[11px] font-extrabold">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3">{[{label:'Game History',sub:'My game history',icon:<History/>,color:'from-blue-500 to-indigo-600',panel:'history'},{label:'Transaction',sub:'My transaction history',icon:<Wallet/>,color:'from-emerald-500 to-green-600',panel:'wallet'},{label:'Deposit',sub:'My deposit history',icon:<ArrowDownLeft/>,color:'from-rose-500 to-red-600',panel:'wallet'},{label:'Withdraw',sub:'My withdraw history',icon:<ArrowUpRight/>,color:'from-amber-500 to-orange-600',panel:'wallet'}].map((item) => <button key={item.label} type="button" onClick={() => setAccountPanel(item.panel)} className="flex items-center gap-3 rounded-2xl bg-[#352C34] border border-white/5 p-3 text-left hover:border-[#F7D16B]/50 transition-colors"><span className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center`}>{item.icon}</span><span className="min-w-0"><b className="block text-sm text-white">{item.label}</b><small className="text-[11px] text-[#B8A5A6]">{item.sub}</small></span></button>)}</div>

      <section className="account-rows-section flex flex-col gap-2.5">
        {accountRows.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setAccountPanel(item.id)}
            className={`account-row-btn account-row-${item.id} relative overflow-hidden w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-left cursor-pointer group`}
          >
            <span className="account-row-orb relative z-10 w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110">
              {React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, { className: 'w-5 h-5' })}
            </span>
            <b className="account-row-label relative z-10 flex-1 text-sm font-extrabold">{item.label}</b>
            {item.id === 'language' && (
              <span className="account-row-badge relative z-10 text-[11px] font-bold px-2.5 py-0.5 rounded-full">{language}</span>
            )}
            <ChevronRight className="account-row-chevron relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        ))}
      </section>

      <section className="account-service-section relative overflow-hidden rounded-2xl p-4 sm:p-5">
        <div className="relative z-10 flex items-center justify-between mb-3.5">
          <h3 className="account-service-heading text-sm font-extrabold tracking-wider">SERVICE CENTER</h3>
          <span className="account-service-pill text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">24/7 HELP</span>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-2.5">
          {serviceItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setAccountPanel(item.id)}
              className={`account-service-btn account-service-${item.id} relative overflow-hidden flex flex-col items-center justify-center gap-1.5 rounded-2xl py-3 px-2 cursor-pointer group`}
            >
              <span className="account-service-orb relative z-10 w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
                {React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, { className: 'w-5 h-5' })}
              </span>
              <span className="account-service-label relative z-10 text-[11px] font-bold text-center leading-tight">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      {renderAccountPanel()}
      <button type="button" onClick={onResetAccount} className="w-full rounded-full border border-[#F7D16B] py-3 text-sm font-extrabold tracking-wide text-[#FFD65C] flex items-center justify-center gap-2 hover:bg-[#F7D16B]/10"><LogOut className="w-4 h-4"/> RESET DEMO ACCOUNT</button>
      <p className="text-center text-[10px] text-[#8E817D]">Drakon Max is a front-end demo. Wallet, deposits, withdrawals and rewards use virtual credits only.</p>
    </div>
  );
};
