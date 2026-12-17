import React, { useState } from 'react';
import {
  CalendarCheck,
  Check,
  Gift,
  LayoutGrid,
  Sparkles,
  Target,
  Trophy,
  UserPlus,
  X,
} from 'lucide-react';
import { UserState } from '../types/game';
import { formatINR, getTodayKey } from '../utils/format';
import { DrakonMaxLogo } from './GameArtwork';

interface ActivityHubViewProps {
  user: UserState;
  onDailyCheckIn: () => void;
  onClaimMission: (id: string, reward: number) => void;
  onRedeemGiftCode: (code: string, reward: number) => void;
  onOpenDailySpin: () => void;
  onOpenJackpot: () => void;
  onSwitchTab: (tab: 'wheel' | 'promotion') => void;
  onPlayChickenRoad: () => void;
}

interface PromoBannerSpec {
  id: string;
  caption: string;
  headlineTop: string;
  headlineMain: string;
  highlightAmount: string;
  pillText?: string;
  subline?: string;
  gradient: string;
  artType:
    | 'partner'
    | 'streak'
    | 'monthly5'
    | 'lucky15'
    | 'deposit1'
    | 'deposit2'
    | 'deposit3'
    | 'invite777'
    | 'app100m'
    | 'iphone16'
    | 'checkin3'
    | 'video75k'
    | 'chicken';
  rewardDetail: string;
  claimReward?: number;
}

const PROMO_BANNERS: PromoBannerSpec[] = [
  {
    id: 'partner-reward',
    caption: 'PARTNER REWARD — UP TO ₹1,176 PER DIRECT FRIEND',
    headlineTop: 'PARTNER REWARD',
    headlineMain: 'Earn up to ₹1,176 per direct friend',
    highlightAmount: '₹1,176',
    subline: 'Recharge · Complete Win Go bets · Receive rewards',
    gradient: 'radial-gradient(circle at 50% 45%, #B86914 0%, #4E2707 58%, #1C1208 100%)',
    artType: 'partner',
    rewardDetail: 'Invite direct friends who recharge and complete Win Go rounds to earn up to ₹1,176 per friend.',
  },
  {
    id: 'winning-streak',
    caption: 'WIN GO WINNING STREAK BONUS UP TO 200%',
    headlineTop: 'WINNING STREAK',
    headlineMain: '45 CONSECUTIVE WINS',
    highlightAmount: '200%',
    pillText: 'WIN GO EVENT',
    gradient: 'radial-gradient(circle at 72% 45%, #C67D1A 0%, #572E0A 55%, #1D1309 100%)',
    artType: 'streak',
    rewardDetail: 'Hit consecutive wins on Win Go 1Min, 3Min, or 5Min to unlock up to 200% extra streak bonus.',
  },
  {
    id: 'monthly-3day',
    caption: '5TH-15TH-25TH RECHARGE BONUS 5%',
    headlineTop: 'MONTHLY 3 DAY',
    headlineMain: '5th - 15th - 25th',
    highlightAmount: '5%',
    pillText: 'RECHARGE BONUS',
    gradient: 'radial-gradient(circle at 75% 45%, #C95E19 0%, #5E250B 55%, #1E110B 100%)',
    artType: 'monthly5',
    rewardDetail: 'Every 5th, 15th, and 25th of the month, enjoy an instant 5% bonus boost on top-ups.',
    claimReward: 75,
  },
  {
    id: 'lucky-15days',
    caption: 'LUCKY 15-DAYS CUMULATIVE BONUS UP TO ₹507,777',
    headlineTop: 'LUCKY 15-DAYS',
    headlineMain: 'Cumulative Recharge Reward',
    highlightAmount: '₹507,777',
    pillText: 'BONUS UP TO',
    gradient: 'radial-gradient(circle at 74% 45%, #BD6318 0%, #52260A 55%, #1A120A 100%)',
    artType: 'lucky15',
    rewardDetail: 'Accumulate 15 consecutive active days to unlock escalating milestone bonuses up to ₹507,777.',
  },
  {
    id: 'first-deposit',
    caption: 'FIRST DEPOSIT BONUS UP TO ₹3,888',
    headlineTop: 'FIRST DEPOSIT',
    headlineMain: 'UP TO',
    highlightAmount: '₹3,888',
    pillText: 'BONUS',
    gradient: 'radial-gradient(circle at 72% 48%, #B77C1E 0%, #4C2F0A 56%, #1B130A 100%)',
    artType: 'deposit1',
    rewardDetail: 'New players receive an instant First Deposit virtual bonus match up to ₹3,888.',
    claimReward: 120,
  },
  {
    id: 'second-deposit',
    caption: 'SECOND DEPOSIT BONUS UP TO ₹777',
    headlineTop: 'SECOND DEPOSIT',
    headlineMain: 'UP TO',
    highlightAmount: '₹777',
    pillText: 'BONUS',
    gradient: 'radial-gradient(circle at 72% 45%, #B86E18 0%, #4C2908 55%, #1A1109 100%)',
    artType: 'deposit2',
    rewardDetail: 'Make your second session top-up to claim up to ₹777 in extra credits.',
    claimReward: 77,
  },
  {
    id: 'third-deposit',
    caption: 'THIRD DEPOSIT BONUS UP TO ₹777',
    headlineTop: 'THIRD DEPOSIT',
    headlineMain: 'UP TO',
    highlightAmount: '₹777',
    pillText: 'BONUS',
    gradient: 'radial-gradient(circle at 72% 45%, #AD6617 0%, #482708 55%, #1A1109 100%)',
    artType: 'deposit3',
    rewardDetail: 'Continue your streak with a third top-up reward of up to ₹777.',
    claimReward: 77,
  },
  {
    id: 'invite-777k',
    caption: 'INVITE FRIENDS BONUS UP TO ₹777,777',
    headlineTop: 'INVITE FRIENDS',
    headlineMain: 'To Join',
    highlightAmount: '₹777,777',
    pillText: 'BONUS UP TO',
    gradient: 'radial-gradient(circle at 70% 45%, #A96B1A 0%, #4A2B0A 55%, #19120A 100%)',
    artType: 'invite777',
    rewardDetail: 'Build your agency team and share up to ₹777,777 in invitation milestone rewards.',
  },
  {
    id: 'app-download-100m',
    caption: 'APP DOWNLOAD SHARE Gift Code ₹100 M',
    headlineTop: 'ANDROID · APPLE',
    headlineMain: 'App Download Tutorial · Share Gift Code',
    highlightAmount: '₹100 MILLION',
    gradient: 'radial-gradient(circle at 74% 48%, #9B6C24 0%, #452B10 56%, #18130C 100%)',
    artType: 'app100m',
    rewardDetail: 'Install Drakon Max to your home screen and redeem official gift code DRAKON500 from the Gifts card above!',
  },
  {
    id: 'lucky-iphone16',
    caption: 'LUCKY SPIN TO WIN IPHONE 16',
    headlineTop: 'LUCKY ROULETTE',
    headlineMain: 'IPHONE 16',
    highlightAmount: 'IPHONE 16',
    pillText: 'HIGHEST REWARD',
    gradient: 'radial-gradient(circle at 72% 48%, #AE7526 0%, #4C2C0F 56%, #19120B 100%)',
    artType: 'iphone16',
    rewardDetail: 'Spin the Daily Lucky Roulette for instant cash credits and grand prize draw entries.',
  },
  {
    id: 'checkin-3pct',
    caption: 'CHECK IN DAILY AND EARN BONUS UP TO 3%',
    headlineTop: 'CHECK IN DAILY AND EARN',
    headlineMain: 'CONTINUOUS SIGN-IN For 7 Days With A',
    highlightAmount: '3%',
    pillText: 'BONUS UP TO',
    gradient: 'radial-gradient(circle at 74% 48%, #BC781D 0%, #4E2C0B 56%, #1B130A 100%)',
    artType: 'checkin3',
    rewardDetail: 'Sign in continuously for 7 days to unlock a 3% daily attendance bonus multiplier.',
  },
  {
    id: 'creative-video',
    caption: 'CREATIVE VIDEO EVENT UP TO ₹75,000',
    headlineTop: 'CREATIVE VIDEO',
    headlineMain: 'Event Get It All',
    highlightAmount: '₹75,000',
    gradient: 'radial-gradient(circle at 70% 48%, #B26A1E 0%, #4A280D 56%, #1A120A 100%)',
    artType: 'video75k',
    rewardDetail: 'Share gameplay highlights and tutorials on YouTube, Instagram, or Telegram to win creator prizes up to ₹75,000.',
  },
  {
    id: 'chicken-road-event',
    caption: 'CHICKEN ROAD',
    headlineTop: 'BET & WIN BONUS',
    headlineMain: 'Play Chicken Road 2',
    highlightAmount: '₹2500',
    pillText: 'BONUS DAILY',
    gradient: 'radial-gradient(circle at 72% 48%, #B97719 0%, #4F2F0A 56%, #1A130A 100%)',
    artType: 'chicken',
    rewardDetail: 'Jump into Chicken Road 2 and clear flame lanes for up to ₹2,500 daily mission bonus.',
  },
];

const BannerArt: React.FC<{ type: PromoBannerSpec['artType'] }> = ({ type }) => {
  switch (type) {
    case 'streak':
      return (
        <svg viewBox="0 0 130 110" className="w-full h-full" aria-hidden="true">
          <path d="M40 20H90V48C90 66 78 78 65 78C52 78 40 66 40 48V20Z" fill="#F5C03E" stroke="#FFF3B0" strokeWidth="2.5" />
          <path d="M40 28H24C24 46 32 54 42 54" fill="none" stroke="#F5C03E" strokeWidth="5" strokeLinecap="round" />
          <path d="M90 28H106C106 46 98 54 88 54" fill="none" stroke="#F5C03E" strokeWidth="5" strokeLinecap="round" />
          <rect x="57" y="76" width="16" height="14" fill="#D98B14" />
          <rect x="42" y="88" width="46" height="10" rx="4" fill="#F7D16B" stroke="#92400E" strokeWidth="1.5" />
          <circle cx="98" cy="24" r="7" fill="#FEF08A" />
        </svg>
      );
    case 'monthly5':
      return (
        <svg viewBox="0 0 130 110" className="w-full h-full" aria-hidden="true">
          <g transform="translate(22, 16) rotate(-8)">
            <rect width="70" height="68" rx="12" fill="#FFFDF5" stroke="#F59E0B" strokeWidth="2.5" />
            <path d="M0 12C0 5 5 0 12 0H58C65 0 70 5 70 12V22H0V12Z" fill="#EC4899" />
            <text x="35" y="54" textAnchor="middle" fill="#D97706" fontWeight="900" fontSize="28" fontFamily="Barlow Condensed">5%</text>
          </g>
          <circle cx="96" cy="78" r="18" fill="#FACC15" stroke="#FEF9C3" strokeWidth="2" />
          <text x="96" y="85" textAnchor="middle" fill="#78350F" fontWeight="900" fontSize="18">₹</text>
        </svg>
      );
    case 'lucky15':
    case 'checkin3':
      return (
        <svg viewBox="0 0 130 110" className="w-full h-full" aria-hidden="true">
          <g transform="translate(28, 12) rotate(7)">
            <rect width="76" height="78" rx="12" fill="#FFFDF5" stroke="#F59E0B" strokeWidth="2.5" />
            <path d="M0 12C0 5 5 0 12 0H64C71 0 76 5 76 12V24H0V12Z" fill="#EF4444" />
            <text x="38" y="17" textAnchor="middle" fill="#FFF" fontWeight="900" fontSize="11" fontFamily="Barlow Condensed">
              {type === 'lucky15' ? '15-DAYS' : '7-DAYS'}
            </text>
            <path d="M22 50L34 62L56 36" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
          <circle cx="24" cy="84" r="14" fill="#FACC15" stroke="#FFFBEB" strokeWidth="2" />
          <text x="24" y="89" textAnchor="middle" fill="#78350F" fontWeight="900" fontSize="13">₹</text>
        </svg>
      );
    case 'deposit1':
      return (
        <svg viewBox="0 0 130 110" className="w-full h-full" aria-hidden="true">
          <rect x="28" y="34" width="66" height="58" rx="10" fill="#2563EB" stroke="#93C5FD" strokeWidth="2.5" />
          <circle cx="61" cy="63" r="15" fill="#1D4ED8" stroke="#FDE047" strokeWidth="3" />
          <rect x="34" y="18" width="38" height="20" rx="4" fill="#22C55E" transform="rotate(-12 34 18)" />
          <circle cx="96" cy="76" r="16" fill="#FACC15" stroke="#FEF9C3" strokeWidth="2" />
          <text x="96" y="82" textAnchor="middle" fill="#78350F" fontWeight="900" fontSize="16">₹</text>
        </svg>
      );
    case 'deposit2':
    case 'deposit3':
      return (
        <svg viewBox="0 0 130 110" className="w-full h-full" aria-hidden="true">
          <ellipse cx="66" cy="92" rx="44" ry="11" fill="#F59E0B" opacity="0.45" />
          <text
            x="66"
            y="84"
            textAnchor="middle"
            fill="#FDE047"
            stroke="#92400E"
            strokeWidth="3"
            fontWeight="900"
            fontSize="78"
            fontFamily="Barlow Condensed"
          >
            {type === 'deposit2' ? '2' : '3'}
          </text>
          <circle cx="24" cy="34" r="9" fill="#FACC15" />
          <circle cx="106" cy="40" r="11" fill="#FDE047" />
        </svg>
      );
    case 'invite777':
      return (
        <svg viewBox="0 0 130 110" className="w-full h-full" aria-hidden="true">
          <circle cx="42" cy="44" r="14" fill="#FDBA74" />
          <path d="M24 88C24 70 60 70 60 88Z" fill="#3B82F6" />
          <circle cx="88" cy="44" r="14" fill="#FED7AA" />
          <path d="M70 88C70 70 106 70 106 88Z" fill="#A855F7" />
          <circle cx="65" cy="36" r="16" fill="#FDE2C8" stroke="#FACC15" strokeWidth="2" />
          <path d="M44 92C44 68 86 68 86 92Z" fill="#EAB308" />
        </svg>
      );
    case 'app100m':
      return (
        <svg viewBox="0 0 130 110" className="w-full h-full" aria-hidden="true">
          <rect x="34" y="14" width="60" height="82" rx="12" fill="#1E3A8A" stroke="#93C5FD" strokeWidth="3" />
          <path d="M64 34V62M52 50L64 64L76 50" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="96" cy="32" r="14" fill="#3B82F6" stroke="#FFF" strokeWidth="2" />
          <circle cx="34" cy="84" r="13" fill="#FACC15" />
        </svg>
      );
    case 'iphone16':
      return (
        <svg viewBox="0 0 130 110" className="w-full h-full" aria-hidden="true">
          <rect x="26" y="12" width="48" height="86" rx="10" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="2.5" />
          <rect x="31" y="18" width="18" height="24" rx="5" fill="#1F2937" />
          <circle cx="37" cy="25" r="3.5" fill="#60A5FA" />
          <circle cx="37" cy="35" r="3.5" fill="#60A5FA" />
          <circle cx="90" cy="68" r="28" fill="#DC2626" stroke="#FACC15" strokeWidth="4" />
          <path d="M90 68L90 40A28 28 0 0 1 114 54Z" fill="#22C55E" />
          <path d="M90 68L114 82A28 28 0 0 1 90 96Z" fill="#3B82F6" />
          <circle cx="90" cy="68" r="9" fill="#FFFBEB" />
        </svg>
      );
    case 'video75k':
      return (
        <svg viewBox="0 0 130 110" className="w-full h-full" aria-hidden="true">
          <rect x="24" y="24" width="76" height="58" rx="12" fill="#DC2626" stroke="#FDE047" strokeWidth="3" />
          <path d="M54 40L78 53L54 66Z" fill="#FFFFFF" />
          <circle cx="98" cy="26" r="13" fill="#3B82F6" stroke="#FFF" strokeWidth="2" />
          <circle cx="26" cy="24" r="12" fill="#EC4899" stroke="#FFF" strokeWidth="2" />
        </svg>
      );
    case 'chicken':
      return (
        <svg viewBox="0 0 130 110" className="w-full h-full" aria-hidden="true">
          <circle cx="68" cy="54" r="34" fill="#FACC15" opacity="0.22" />
          <circle cx="68" cy="54" r="24" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M56 32C56 20 66 20 68 28C72 18 82 20 80 32Z" fill="#EF4444" />
          <circle cx="60" cy="50" r="3.8" fill="#0F172A" />
          <circle cx="76" cy="50" r="3.8" fill="#0F172A" />
          <path d="M62 58L74 58L68 68Z" fill="#F59E0B" />
          <circle cx="30" cy="78" r="13" fill="#FACC15" stroke="#92400E" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 130 110" className="w-full h-full" aria-hidden="true">
          <circle cx="65" cy="54" r="32" fill="#FACC15" opacity="0.2" />
          <circle cx="44" cy="40" r="14" fill="#FACC15" stroke="#FFFBEB" strokeWidth="2" />
          <circle cx="88" cy="64" r="18" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2" />
          <text x="88" y="71" textAnchor="middle" fill="#78350F" fontWeight="900" fontSize="18">₹</text>
        </svg>
      );
  }
};

const VALID_GIFT_CODES: Record<string, number> = {
  DRAKON500: 500,
  VIP777: 777,
  LUCKY100: 100,
};

export const ActivityHubView: React.FC<ActivityHubViewProps> = ({
  user,
  onDailyCheckIn,
  onClaimMission,
  onRedeemGiftCode,
  onOpenDailySpin,
  onOpenJackpot,
  onSwitchTab,
  onPlayChickenRoad,
}) => {
  const [modal, setModal] = useState<null | 'bonus-details' | 'gifts' | 'attendance' | 'rebate'>(null);
  const [selectedBanner, setSelectedBanner] = useState<PromoBannerSpec | null>(null);
  const [giftCodeInput, setGiftCodeInput] = useState('');
  const [giftFeedback, setGiftFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const today = getTodayKey();
  const checkedInToday = user.lastCheckInDate === today;

  // Calculate live bonus summary seeded from the screenshot defaults
  const claimedExtras = user.claimedMissions.length * 75 + Math.max(0, user.checkInDays - 3) * 100;
  const todaysBonus = checkedInToday ? Number((user.checkInDays * 25).toFixed(3)) : 0;
  const totalBonus = Number((343 + claimedExtras + todaysBonus).toFixed(3));
  const winGoWins = user.history.filter((h) => h.gameId === 'win-go' && h.outcome === 'win').length;
  const winGoStreak = Math.max(1, winGoWins);

  const handleGiftRedeem = () => {
    const clean = giftCodeInput.trim().toUpperCase();
    if (!clean) return;
    if (user.claimedMissions.includes(`gift-${clean}`)) {
      setGiftFeedback({ ok: false, msg: `Code ${clean} was already redeemed.` });
      return;
    }
    const reward = VALID_GIFT_CODES[clean];
    if (!reward) {
      setGiftFeedback({
        ok: false,
        msg: 'Invalid code. Try official codes: DRAKON500, VIP777, or LUCKY100.',
      });
      return;
    }
    onRedeemGiftCode(clean, reward);
    setGiftFeedback({ ok: true, msg: `Redeemed ${clean}! +₹${reward} added to your wallet.` });
    setGiftCodeInput('');
  };

  return (
    <div className="activity-hub-view max-w-lg mx-auto pb-8 space-y-3.5">
      {/* Top Centered Drakon Max Logo + Bonus Summary Header */}
      <div className="activity-hero-card relative overflow-hidden rounded-2xl border pt-3.5 pb-4 px-4 text-center space-y-3">
        <div className="activity-logo-wrap relative z-10 flex justify-center">
          <DrakonMaxLogo variant="header" />
        </div>

        <div className="activity-stat-grid relative z-10 grid grid-cols-2 gap-2.5 pt-0.5">
          <div className="activity-stat-card activity-stat-today rounded-xl px-3 py-2.5">
            <div className="activity-stat-label text-[11px] font-semibold tracking-wide">Today's bonus</div>
            <div className="activity-stat-value font-mono text-lg sm:text-xl font-extrabold tabular-nums mt-0.5">
              ₹{formatINR(todaysBonus, 3)}
            </div>
          </div>
          <div className="activity-stat-card activity-stat-total rounded-xl px-3 py-2.5">
            <div className="activity-stat-label text-[11px] font-semibold tracking-wide">Total bonus</div>
            <div className="activity-stat-value font-mono text-lg sm:text-xl font-extrabold tabular-nums mt-0.5">
              ₹{formatINR(totalBonus, 3)}
            </div>
          </div>
        </div>

        <div className="activity-streak-pill relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1 text-[11px] font-semibold">
          <span className="activity-streak-label">Win Go streak</span>
          <span className="activity-streak-count font-mono font-extrabold">{winGoStreak}</span>
        </div>

        <div className="relative z-10 flex justify-center">
          <button
            type="button"
            onClick={() => setModal('bonus-details')}
            className="activity-details-btn px-7 py-2 rounded-full text-xs font-extrabold tracking-wide cursor-pointer"
          >
            Bonus details
          </button>
        </div>

        {/* 5 Colorful 3D Quick-Action Buttons */}
        <div className="activity-quick-grid relative z-10 grid grid-cols-5 gap-1.5 pt-1.5">
          {[
            {
              key: 'invite',
              label: 'Invitation\nbonus',
              icon: <UserPlus className="w-5 h-5" />,
              onClick: () => onSwitchTab('promotion'),
            },
            {
              key: 'rebate',
              label: 'Betting\nrebate',
              icon: <LayoutGrid className="w-5 h-5" />,
              onClick: () => setModal('rebate'),
            },
            {
              key: 'jackpot',
              label: 'Super\nJackpot',
              icon: <Trophy className="w-5 h-5" />,
              onClick: onOpenJackpot,
            },
            {
              key: 'wheel',
              label: 'Invite\nWheel',
              icon: <Target className="w-5 h-5" />,
              onClick: () => onSwitchTab('wheel'),
            },
            {
              key: 'spin',
              label: 'Lucky\nSpin',
              icon: <Sparkles className="w-5 h-5" />,
              onClick: onOpenDailySpin,
            },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={item.onClick}
              className={`activity-quick-btn activity-quick-${item.key} relative overflow-hidden flex flex-col items-center justify-center gap-1.5 rounded-2xl px-1 py-2.5 group cursor-pointer`}
            >
              <div className="activity-quick-orb relative z-10 w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-active:scale-95">
                {item.icon}
              </div>
              <span className="activity-quick-label relative z-10 text-[10px] font-bold leading-tight whitespace-pre-line text-center">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Dual 3D Jewel Feature Cards: Gifts & Attendance bonus */}
      <div className="activity-feature-grid grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => {
            setGiftFeedback(null);
            setModal('gifts');
          }}
          className="activity-feature-card activity-feature-gifts relative overflow-hidden rounded-2xl p-3.5 text-left flex flex-col justify-between gap-2.5 cursor-pointer group"
        >
          <div className="relative z-10 flex items-start justify-between gap-2">
            <span className="activity-feature-title text-sm font-extrabold tracking-tight">Gifts</span>
            <div className="activity-feature-orb w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110">
              <Gift className="w-5 h-5" />
            </div>
          </div>
          <p className="activity-feature-desc relative z-10 text-[11px] font-medium leading-snug">
            Enter the redemption code to receive gift rewards
          </p>
        </button>

        <button
          type="button"
          onClick={() => setModal('attendance')}
          className="activity-feature-card activity-feature-attendance relative overflow-hidden rounded-2xl p-3.5 text-left flex flex-col justify-between gap-2.5 cursor-pointer group"
        >
          <div className="relative z-10 flex items-start justify-between gap-2">
            <span className="activity-feature-title text-sm font-extrabold tracking-tight leading-tight">
              Attendance
              <br />
              bonus
            </span>
            <div className="activity-feature-orb w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110">
              <CalendarCheck className="w-5 h-5" />
            </div>
          </div>
          <p className="activity-feature-desc relative z-10 text-[11px] font-medium leading-snug">
            The more consecutive days you sign in, the higher the reward
          </p>
        </button>
      </div>

      {/* 13 Rich Gold-Themed Event Banner Cards */}
      <div className="space-y-3">
        {PROMO_BANNERS.map((banner) => {
          const isCentered = banner.artType === 'partner';
          return (
            <button
              key={banner.id}
              type="button"
              onClick={() => setSelectedBanner(banner)}
              className="w-full rounded-xl overflow-hidden bg-[#1B1813] border border-[#E8B548]/20 hover:border-[#F7D16B]/55 shadow-md text-left transition-all active:scale-[0.99] cursor-pointer block"
            >
              <div
                className="relative px-4 py-3.5 min-h-[138px] sm:min-h-[154px] flex items-center justify-between gap-2 overflow-hidden"
                style={{ background: banner.gradient }}
              >
                {/* Decorative rays */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'repeating-conic-gradient(from 0deg at 65% 50%, rgba(255,220,120,0.28) 0deg 10deg, transparent 10deg 26deg)',
                  }}
                />

                {isCentered ? (
                  <div className="relative z-10 w-full text-center flex flex-col items-center">
                    <div className="scale-75 mb-0.5">
                      <DrakonMaxLogo compact />
                    </div>
                    <div className="font-display italic font-black text-3xl sm:text-4xl leading-none gold-text-gradient drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
                      {banner.headlineTop}
                    </div>
                    <div className="mt-1.5 px-3 py-0.5 rounded-full bg-[#2B1704]/85 border border-[#F7D16B]/60 text-[11px] font-extrabold text-[#FFE99E]">
                      {banner.headlineMain}
                    </div>
                    {banner.subline && (
                      <div className="text-[10px] text-[#FDE8B4]/85 mt-1">{banner.subline}</div>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="relative z-10 max-w-[64%] space-y-0.5">
                      <div className="scale-75 origin-left -mb-0.5">
                        <DrakonMaxLogo compact />
                      </div>
                      <div className="font-display italic font-extrabold text-base sm:text-lg leading-tight text-[#FFE89E] drop-shadow">
                        {banner.headlineTop}
                      </div>
                      <div className="text-[11px] font-bold text-[#FFF6DC]/90 leading-snug">
                        {banner.headlineMain}
                      </div>
                      <div className="font-display font-black text-3xl sm:text-4xl leading-none gold-text-gradient drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] pt-0.5">
                        {banner.highlightAmount}
                      </div>
                      {banner.pillText && (
                        <span className="inline-block mt-1 px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase gold-gradient-btn">
                          {banner.pillText}
                        </span>
                      )}
                    </div>
                    <div className="relative z-10 w-[108px] h-[96px] sm:w-[126px] sm:h-[112px] shrink-0">
                      <BannerArt type={banner.artType} />
                    </div>
                  </>
                )}
              </div>

              {/* Bottom Dark Caption Strip */}
              <div className="px-3.5 py-2 bg-[#1B1813] border-t border-[#E8B548]/12">
                <span className="text-[11px] sm:text-xs font-bold text-[#F5EFE2] tracking-wide uppercase">
                  {banner.caption}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer "No more" text matching screenshot */}
      <div className="text-center text-xs text-[#6E675A] py-2">No more</div>

      {/* MODALS FOR QUICK ACTIONS & BANNER EVENTS */}
      {(modal || selectedBanner) && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => {
            setModal(null);
            setSelectedBanner(null);
          }}
        >
          <div
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-[#1A1711] border border-[#E8B548]/30 shadow-2xl overflow-hidden max-h-[86vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3.5 bg-[#231E15] border-b border-[#E8B548]/15">
              <span className="font-bold text-sm text-[#FCE39A] truncate pr-2">
                {selectedBanner
                  ? selectedBanner.caption
                  : modal === 'bonus-details'
                  ? 'Bonus Details'
                  : modal === 'gifts'
                  ? 'Gift Redemption'
                  : modal === 'attendance'
                  ? 'Attendance Bonus (15-Day Check-In)'
                  : 'Betting Rebate'}
              </span>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => {
                  setModal(null);
                  setSelectedBanner(null);
                }}
                className="w-8 h-8 rounded-full bg-[#15120C] text-[#C8BEA8] hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-3.5 text-xs text-[#D7CCB5]">
              {selectedBanner && (
                <>
                  <p className="text-[#C8BEA8] leading-relaxed">{selectedBanner.rewardDetail}</p>
                  {selectedBanner.artType === 'chicken' ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedBanner(null);
                        onPlayChickenRoad();
                      }}
                      className="w-full min-h-[46px] rounded-xl font-extrabold text-sm gold-gradient-btn cursor-pointer"
                    >
                      Play Chicken Road 2 Now
                    </button>
                  ) : selectedBanner.artType === 'lucky15' || selectedBanner.artType === 'checkin3' ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedBanner(null);
                        setModal('attendance');
                      }}
                      className="w-full min-h-[46px] rounded-xl font-extrabold text-sm gold-gradient-btn cursor-pointer"
                    >
                      Open Attendance Check-In
                    </button>
                  ) : selectedBanner.artType === 'iphone16' ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedBanner(null);
                        onOpenDailySpin();
                      }}
                      className="w-full min-h-[46px] rounded-xl font-extrabold text-sm gold-gradient-btn cursor-pointer"
                    >
                      Open Lucky Spin Wheel
                    </button>
                  ) : selectedBanner.artType === 'partner' || selectedBanner.artType === 'invite777' ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedBanner(null);
                        onSwitchTab('promotion');
                      }}
                      className="w-full min-h-[46px] rounded-xl font-extrabold text-sm gold-gradient-btn cursor-pointer"
                    >
                      Go to Agency Promotion
                    </button>
                  ) : selectedBanner.claimReward ? (
                    <button
                      type="button"
                      disabled={user.claimedMissions.includes(selectedBanner.id)}
                      onClick={() => {
                        onClaimMission(selectedBanner.id, selectedBanner.claimReward!);
                        setSelectedBanner(null);
                      }}
                      className="w-full min-h-[46px] rounded-xl font-extrabold text-sm gold-gradient-btn disabled:opacity-45 cursor-pointer"
                    >
                      {user.claimedMissions.includes(selectedBanner.id)
                        ? 'Event Bonus Claimed ✓'
                        : `Claim ₹${selectedBanner.claimReward} Event Bonus`}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedBanner(null)}
                      className="w-full min-h-[44px] rounded-xl font-extrabold text-sm gold-gradient-btn cursor-pointer"
                    >
                      Got It
                    </button>
                  )}
                </>
              )}

              {!selectedBanner && modal === 'bonus-details' && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#221D15] border border-[#E8B548]/15">
                    <span>Today's Earned Bonus</span>
                    <span className="font-mono font-bold text-[#FCE39A]">₹{formatINR(todaysBonus, 3)}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#221D15] border border-[#E8B548]/15">
                    <span>Total Cumulative Bonus</span>
                    <span className="font-mono font-bold text-[#FCE39A]">₹{formatINR(totalBonus, 3)}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#221D15] border border-[#E8B548]/15">
                    <span>Current Win Go Streak</span>
                    <span className="font-mono font-bold text-emerald-400">{winGoStreak}</span>
                  </div>
                </div>
              )}

              {!selectedBanner && modal === 'gifts' && (
                <div className="space-y-3">
                  <p className="text-[#A89F8D]">
                    Enter an official redemption code to credit instant virtual rewards to your balance. Try{' '}
                    <span className="font-mono font-bold text-[#FCE39A]">DRAKON500</span>,{' '}
                    <span className="font-mono font-bold text-[#FCE39A]">VIP777</span>, or{' '}
                    <span className="font-mono font-bold text-[#FCE39A]">LUCKY100</span>.
                  </p>
                  <input
                    type="text"
                    value={giftCodeInput}
                    onChange={(e) => setGiftCodeInput(e.target.value)}
                    placeholder="Enter gift code (e.g. DRAKON500)"
                    className="w-full rounded-xl bg-[#14110C] border border-[#E8B548]/30 px-3.5 py-3 text-sm font-mono uppercase text-[#F5EFE2] placeholder:text-[#6E675A] focus:outline-none focus:border-[#F7D16B]"
                  />
                  {giftFeedback && (
                    <div
                      className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                        giftFeedback.ok
                          ? 'bg-emerald-950/50 border-emerald-500/35 text-emerald-300'
                          : 'bg-rose-950/50 border-rose-500/35 text-rose-300'
                      }`}
                    >
                      {giftFeedback.ok && <Check className="w-4 h-4 shrink-0" />}
                      <span>{giftFeedback.msg}</span>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={handleGiftRedeem}
                    className="w-full min-h-[46px] rounded-xl font-extrabold text-sm gold-gradient-btn cursor-pointer"
                  >
                    Receive Gift Reward
                  </button>
                </div>
              )}

              {!selectedBanner && modal === 'attendance' && (
                <div className="space-y-3">
                  <div className="text-[#A89F8D]">
                    Consecutive sign-in days:{' '}
                    <span className="font-mono font-bold text-[#FCE39A]">{user.checkInDays} / 15</span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {Array.from({ length: 15 }, (_, idx) => {
                      const day = idx + 1;
                      const done = day <= user.checkInDays;
                      return (
                        <div
                          key={day}
                          className={`rounded-lg p-2 text-center border ${
                            done
                              ? 'bg-[#E8B548]/20 border-[#F7D16B]/60 text-[#FCE39A]'
                              : 'bg-[#15120D] border-[#E8B548]/15 text-[#8E8677]'
                          }`}
                        >
                          <div className="text-[10px]">D{day}</div>
                          <div className="font-mono text-[11px] font-bold">₹{day * 25}</div>
                        </div>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    disabled={checkedInToday}
                    onClick={onDailyCheckIn}
                    className="w-full min-h-[46px] rounded-xl font-extrabold text-sm gold-gradient-btn disabled:opacity-45 cursor-pointer"
                  >
                    {checkedInToday
                      ? 'Signed In Today ✓'
                      : `Sign In Day ${Math.min(15, user.checkInDays + 1)} (+₹${Math.min(15, user.checkInDays + 1) * 25})`}
                  </button>
                </div>
              )}

              {!selectedBanner && modal === 'rebate' && (
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-[#221D15] border border-[#E8B548]/20 text-center">
                    <div className="text-[#9A9182]">Estimated Real-Time Betting Rebate (0.6%)</div>
                    <div className="font-mono text-2xl font-extrabold text-[#FCE39A] mt-1 tabular-nums">
                      ₹{formatINR(Math.max(15, user.vipXp * 0.06))}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={user.claimedMissions.includes(`rebate-${today}`)}
                    onClick={() => {
                      onClaimMission(`rebate-${today}`, Number(Math.max(15, user.vipXp * 0.06).toFixed(2)));
                      setModal(null);
                    }}
                    className="w-full min-h-[46px] rounded-xl font-extrabold text-sm gold-gradient-btn disabled:opacity-45 cursor-pointer"
                  >
                    {user.claimedMissions.includes(`rebate-${today}`)
                      ? 'Today’s Rebate Claimed ✓'
                      : 'One-Click Rebate Claim'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
