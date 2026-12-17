import React, { useEffect, useState } from 'react';
import {
  Download,
  Volume2,
  Sun,
  Moon,
} from 'lucide-react';
import { GAMES_CATALOG, INITIAL_WINNING_FEED } from './data/catalog';
import { BottomTabKey, CategoryKey, GameItem, UserState, WinningFeedItem } from './types/game';
import { formatBalance, formatINR, getTodayKey } from './utils/format';
import { playTone } from './utils/sound';
import { HeroCarousel } from './components/HeroCarousel';
import { LobbySections } from './components/LobbySections';
import { FloatingDock } from './components/FloatingDock';
import { GamePlayModal } from './components/GamePlayModal';
import { ActiveModalType, FeatureModals } from './components/FeatureModals';
import { SecondaryTabs } from './components/SecondaryTabs';
import { BottomNavBar } from './components/BottomNavBar';
import { DrakonMaxLogo } from './components/GameArtwork';

const STORAGE_KEY = 'drakonmax_lobby_state_v1';

const createDefaultUser = (): UserState => ({
  balance: 1000.89,
  vipXp: 240,
  dailySpinLeft: 3,
  lastSpinDate: getTodayKey(),
  wheelProgress: 428.5,
  wheelSpinsLeft: 4,
  checkInDays: 3,
  lastCheckInDate: '',
  claimedMissions: [],
  claimedVipLevels: [],
  soundEnabled: true,
  inviteCode: '13102993',
  referrals: 6,
  commissionBalance: 145.5,
  history: [],
});

function loadUser(): UserState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultUser();
    const parsed = JSON.parse(raw) as Partial<UserState>;
    const base = createDefaultUser();
    const merged: UserState = { ...base, ...parsed };
    // Reset daily spins on a new calendar day
    const today = getTodayKey();
    if (merged.lastSpinDate !== today) {
      merged.dailySpinLeft = 3;
      merged.wheelSpinsLeft = Math.max(merged.wheelSpinsLeft, 3);
      merged.lastSpinDate = today;
    }
    return merged;
  } catch {
    return createDefaultUser();
  }
}

export default function App() {
  const [user, setUser] = useState<UserState>(loadUser);
  const [activeTab, setActiveTab] = useState<BottomTabKey>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('lobby');
  const [activeGame, setActiveGame] = useState<GameItem | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [winningFeed, setWinningFeed] = useState<WinningFeedItem[]>(INITIAL_WINNING_FEED);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<any>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem('drakonmax_theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('theme-dark', isDarkMode);
    document.documentElement.classList.toggle('theme-light', !isDarkMode);
    try {
      localStorage.setItem('drakonmax_theme', isDarkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage issues
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredInstallPrompt(event);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (deferredInstallPrompt) {
      await deferredInstallPrompt.prompt();
      setDeferredInstallPrompt(null);
      return;
    }
    showToast('To install Drakon Max, open your browser menu and choose Install app / Add to Home Screen.');
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage quota issues
    }
  }, [user]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleSettleRound = (bet: number, payout: number, multiplier: number, summary: string) => {
    if (!activeGame) return;
    // Super jackpot bonus check when multiplier >= 5x
    const jackpotBonus = multiplier >= 5 ? Math.min(500, Number((bet * 0.5).toFixed(2))) : 0;
    const totalCredit = payout + jackpotBonus;
    const netDelta = totalCredit - bet;

    setUser((prev) => ({
      ...prev,
      balance: Math.max(0, Number((prev.balance + netDelta).toFixed(3))),
      vipXp: prev.vipXp + Math.round(bet),
      history: [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          gameId: activeGame.id,
          gameTitle: activeGame.title,
          betAmount: bet,
          payout: totalCredit,
          multiplier,
          outcome: totalCredit > 0 ? 'win' : 'loss',
          summary: jackpotBonus > 0 ? `${summary} (+₹${jackpotBonus} Super Jackpot!)` : summary,
          timestamp: Date.now(),
        },
        ...prev.history.slice(0, 49),
      ],
    }));

    if (totalCredit > 0) {
      setWinningFeed((prev) => [
        {
          id: `user-${Date.now()}`,
          gameTitle: activeGame.title,
          artKey: activeGame.artKey,
          playerMask: 'You · VIP',
          amount: totalCredit,
          avatarTone: '#E8B548',
          avatarInitial: 'Y',
        },
        ...prev.slice(0, 7),
      ]);
      if (jackpotBonus > 0) {
        showToast(`Super Jackpot Triggered! +₹${formatINR(jackpotBonus)} extra bonus!`);
      }
    }
  };

  const handleSpinDaily = (prize: number) => {
    setUser((prev) => ({
      ...prev,
      balance: Number((prev.balance + prize).toFixed(3)),
      dailySpinLeft: Math.max(0, prev.dailySpinLeft - 1),
      lastSpinDate: getTodayKey(),
    }));
    showToast(`Daily Spin won +₹${formatINR(prize)}!`);
  };

  const handleClaimVip = (level: number, bonus: number) => {
    playTone(user.soundEnabled, 'win');
    setUser((prev) => {
      if (prev.claimedVipLevels.includes(level)) return prev;
      return {
        ...prev,
        balance: Number((prev.balance + bonus).toFixed(3)),
        claimedVipLevels: [...prev.claimedVipLevels, level],
      };
    });
    showToast(`VIP ${level} reward +₹${formatINR(bonus)} claimed!`);
  };

  const handleAddCredits = (amount: number) => {
    playTone(user.soundEnabled, 'win');
    setUser((prev) => ({
      ...prev,
      balance: Number((prev.balance + amount).toFixed(3)),
    }));
    showToast(`Added +₹${amount.toLocaleString('en-IN')} virtual credits`);
    setActiveModal(null);
  };

  const handleDailyCheckIn = () => {
    const today = getTodayKey();
    if (user.lastCheckInDate === today) return;
    const nextDay = Math.min(15, user.checkInDays + 1);
    const reward = nextDay * 25;
    playTone(user.soundEnabled, 'win');
    setUser((prev) => ({
      ...prev,
      checkInDays: nextDay,
      lastCheckInDate: today,
      balance: Number((prev.balance + reward).toFixed(3)),
    }));
    showToast(`Day ${nextDay} Check-in complete! +₹${reward} credited`);
  };

  const handleClaimMission = (id: string, reward: number) => {
    if (user.claimedMissions.includes(id)) return;
    playTone(user.soundEnabled, 'win');
    setUser((prev) => ({
      ...prev,
      balance: Number((prev.balance + reward).toFixed(3)),
      claimedMissions: [...prev.claimedMissions, id],
    }));
    showToast(`Mission reward +₹${reward} claimed!`);
  };

  const handleRedeemGiftCode = (code: string, reward: number) => {
    const key = `gift-${code}`;
    if (user.claimedMissions.includes(key)) return;
    playTone(user.soundEnabled, 'win');
    setUser((prev) => ({
      ...prev,
      balance: Number((prev.balance + reward).toFixed(3)),
      claimedMissions: [...prev.claimedMissions, key],
    }));
    showToast(`Gift code ${code} redeemed! +₹${reward} added`);
  };

  const handleSpin500Wheel = (): { added: number; completed: boolean } => {
    const added = Number((12 + Math.random() * 24).toFixed(2));
    const nextVal = Number((user.wheelProgress + added).toFixed(2));
    const completed = nextVal >= 500;

    setUser((prev) => ({
      ...prev,
      wheelSpinsLeft: Math.max(0, prev.wheelSpinsLeft - 1),
      wheelProgress: completed ? 0 : Number((prev.wheelProgress + added).toFixed(2)),
      balance: completed ? Number((prev.balance + 500).toFixed(3)) : prev.balance,
    }));

    if (completed) {
      showToast('₹500.00 Cash Wheel completed and added to wallet!');
    }
    return { added, completed };
  };

  const handleClaimCommission = () => {
    if (user.commissionBalance <= 0) return;
    const amt = user.commissionBalance;
    playTone(user.soundEnabled, 'win');
    setUser((prev) => ({
      ...prev,
      balance: Number((prev.balance + prev.commissionBalance).toFixed(3)),
      commissionBalance: 0,
    }));
    showToast(`Transferred ₹${formatINR(amt)} commission to wallet!`);
  };

  const handleSimulateInvite = () => {
    playTone(user.soundEnabled, 'click');
    setUser((prev) => ({
      ...prev,
      referrals: prev.referrals + 1,
      commissionBalance: Number((prev.commissionBalance + 50).toFixed(2)),
      wheelSpinsLeft: prev.wheelSpinsLeft + 1,
    }));
    showToast('New referral simulated! +₹50 commission & +1 Wheel Spin');
  };

  const handleResetAccount = () => {
    const fresh = createDefaultUser();
    setUser(fresh);
    showToast('Demo account reset to starting balance');
  };

  const openDragonGame = () => {
    const dragon = GAMES_CATALOG.find((g) => g.id === 'dragon-tiger') || GAMES_CATALOG[0];
    setActiveGame(dragon);
  };

  return (
    <div className={`relative mx-auto min-h-screen w-full max-w-[532px] border-x border-white/5 flex flex-col shadow-[0_0_36px_rgba(0,0,0,0.12)] ${isDarkMode ? "theme-dark-shell bg-[#12100C] text-[#F5EFE2]" : "theme-light-shell bg-[#F7F5F0] text-[#29251E]"}`}>
      {/* STICKY TOP BAR */}
      <header className={`sticky top-0 z-40 h-14 backdrop-blur-md border-b ${isDarkMode ? "bg-[#17140F]/95 border-[#E8B548]/15" : "bg-white/95 border-[#D9CBAE]"}`}>
        <div className="max-w-5xl mx-auto h-full px-3 sm:px-4 flex items-center justify-between gap-2">
          <div className="min-w-0 flex items-center" aria-label="Drakon Max home">
            <DrakonMaxLogo compact variant="header" />
          </div>
          {/* Theme and wallet stay inside the top navigation. */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
              title={isDarkMode ? "Light mode" : "Dark mode"}
              onClick={() => setIsDarkMode((current) => !current)}
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${isDarkMode ? "bg-[#242017] border-[#E8B548]/35 text-[#F7D16B]" : "bg-[#FFF8E8] border-[#D8C18F] text-[#8A5B13]"}`}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('wallet')}
              className={`h-8 px-3 rounded-full border flex items-center gap-1.5 text-xs font-mono font-bold tabular-nums whitespace-nowrap cursor-pointer ${isDarkMode ? "bg-[#242017] hover:bg-[#322B1E] border-[#E8B548]/45 text-[#FCE39A]" : "bg-white hover:bg-[#FFF8E8] border-[#D8C18F] text-[#6B4A17]"}`}
            >
              <span className="text-[#E8B548]">₹</span>
              <span>{formatBalance(user.balance)}</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT SHELL */}
      <main className="drakon-main-glass relative flex-1 w-full max-w-5xl mx-auto px-3 sm:px-5 pt-3.5 pb-32">
        {activeTab === 'home' ? (
          <div className="space-y-3.5">
            {/* Hero Promo Banner */}
            <HeroCarousel
              onAction={(act) => {
                if (act === 'activity') setActiveTab('activity');
                else if (act === 'wheel') setActiveTab('wheel');
                else setActiveModal('jackpot');
              }}
            />

            {/* Announcement Marquee Strip + Add to Desktop */}
            <div className="flex items-center gap-2">
              <div className="flex-1 min-w-0 flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#1E1A13] border border-[#E8B548]/20">
                <Volume2 className="w-4 h-4 text-[#E8B548] shrink-0" />
                <div className="flex-1 overflow-hidden text-xs text-[#D7CCB5]">
                  <div className="animate-marquee">
                    <span className="pr-10">
                      Welcome to Drakon Max — explore arcade games, activity rewards and your personal account dashboard. Virtual demo credits only.
                    </span>
                    <span className="pr-10">
                      Welcome to Drakon Max — explore arcade games, activity rewards and your personal account dashboard. Virtual demo credits only.
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModal('announcement')}
                  className="px-3 py-1 rounded-full text-[11px] font-extrabold gold-gradient-btn shrink-0 cursor-pointer"
                >
                  Detail
                </button>
              </div>
              <button
                type="button"
                aria-label="Download or install Drakon Max"
                title="Download / Install"
                onClick={handleInstallClick}
                className={`install-glass-cta h-9 px-3 rounded-full border flex items-center justify-center gap-1.5 shrink-0 cursor-pointer ${isDarkMode ? "install-glass-cta-dark" : "install-glass-cta-light"}`}
              >
                <Download className="w-4 h-4 shrink-0" />
                <span className="text-[11px] font-extrabold tracking-tight whitespace-nowrap">Add to Desktop</span>
              </button>
            </div>

            {/* Full Lobby Feed */}
            <LobbySections
              activeCategory={activeCategory}
              onSelectCategory={(cat) => {
                playTone(user.soundEnabled, 'click');
                setActiveCategory(cat);
              }}
              winningFeed={winningFeed}
              onPlayGame={(game) => {
                playTone(user.soundEnabled, 'click');
                setActiveGame(game);
              }}
              onOpenDailySpin={() => setActiveModal('daily-spin')}
              onOpenVip={() => setActiveModal('vip')}
              onOpenJackpot={() => setActiveModal('jackpot')}
              onOpenTelegram={() => setActiveModal('telegram')}
            />
          </div>
        ) : (
          <SecondaryTabs
            tab={activeTab}
            user={user}
            onDailyCheckIn={handleDailyCheckIn}
            onClaimMission={handleClaimMission}
            onRedeemGiftCode={handleRedeemGiftCode}
            onSpin500Wheel={handleSpin500Wheel}
            onClaimCommission={handleClaimCommission}
            onSimulateInvite={handleSimulateInvite}
            onOpenWallet={() => setActiveModal('wallet')}
            onOpenVip={() => setActiveModal('vip')}
            onOpenDailySpin={() => setActiveModal('daily-spin')}
            onOpenJackpot={() => setActiveModal('jackpot')}
            onSwitchTab={(t) => setActiveTab(t)}
            onPlayChickenRoad={() => {
              const chicken =
                GAMES_CATALOG.find((g) => g.id === 'chicken-road-2') || GAMES_CATALOG[0];
              setActiveGame(chicken);
            }}
            onToggleSound={() =>
              setUser((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
            }
            onResetAccount={handleResetAccount}
          />
        )}
      </main>

      {/* FLOATING RIGHT QUICK-ACTION DOCK */}
      {activeTab === 'home' && (
        <FloatingDock
          onLucky={() => setActiveModal('daily-spin')}
          onInvite={() => setActiveTab('promotion')}
          onTelegram={() => setActiveModal('telegram')}
          onDragon={openDragonGame}
          onSupport={() => setActiveModal('support')}
        />
      )}

      {/* BOTTOM NAVIGATION BAR (Visible on all viewports, matching screenshot) */}
      <BottomNavBar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          playTone(user.soundEnabled, 'click');
          setActiveTab(tab);
        }}
      />

      {/* PLAYABLE GAME ARENA MODAL */}
      <GamePlayModal
        game={activeGame}
        balance={user.balance}
        soundEnabled={user.soundEnabled}
        onToggleSound={() =>
          setUser((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
        }
        onOpenWallet={() => setActiveModal('wallet')}
        onClose={() => setActiveGame(null)}
        onSettle={handleSettleRound}
      />

      {/* FEATURE MODALS (Daily Spin, VIP, Jackpot, Wallet, Announcements, Support) */}
      <FeatureModals
        modal={activeModal}
        user={user}
        onClose={() => setActiveModal(null)}
        onSpinDaily={handleSpinDaily}
        onClaimVip={handleClaimVip}
        onAddCredits={handleAddCredits}
      />

      {/* LIVE TOAST FEEDBACK */}
      {toast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-[60] px-4 py-2 rounded-full bg-[#241D11] border border-[#F7D16B]/60 text-xs font-bold text-[#FCE39A] shadow-xl whitespace-nowrap">
          {toast}
        </div>
      )}
    </div>
  );
}
