import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Crown,
  Diamond,
  Fish,
  Gamepad2,
  Medal,
  Rocket,
  Send,
  Sparkles,
  Trophy,
  Volleyball,
} from 'lucide-react';
import {
  EARNINGS_LEADERBOARD,
  GAMES_CATALOG,
  SUPER_JACKPOT_CARDS,
  TOP_EARNERS_PODIUM,
} from '../data/catalog';
import { CategoryKey, GameItem, WinningFeedItem } from '../types/game';
import { formatINR } from '../utils/format';
import { GameTileArtwork, LotteryArtwork } from './GameArtwork';

interface LobbySectionsProps {
  activeCategory: CategoryKey;
  onSelectCategory: (cat: CategoryKey) => void;
  winningFeed: WinningFeedItem[];
  onPlayGame: (game: GameItem) => void;
  onOpenDailySpin: () => void;
  onOpenVip: () => void;
  onOpenJackpot: () => void;
  onOpenTelegram: () => void;
}

const CATEGORIES: { key: CategoryKey; label: string; icon: React.ReactNode }[] = [
  { key: 'lobby', label: 'Lobby', icon: <Gamepad2 className="w-5 h-5" /> },
  { key: 'lottery', label: 'Lottery', icon: <span className="font-display font-black text-base leading-none">8</span> },
  { key: 'popular', label: 'Popular', icon: <Crown className="w-5 h-5" /> },
  { key: 'minigame', label: 'Mini Game', icon: <Rocket className="w-5 h-5" /> },
  { key: 'slots', label: 'Slots', icon: <span className="font-display font-black text-xs leading-none">777</span> },
  { key: 'fishing', label: 'Fishing', icon: <Fish className="w-5 h-5" /> },
  { key: 'sports', label: 'Sports', icon: <Volleyball className="w-5 h-5" /> },
  { key: 'casino', label: 'Casino', icon: <Sparkles className="w-5 h-5" /> },
];

type SectionAccent =
  | 'violet'
  | 'amber'
  | 'rose'
  | 'gold'
  | 'cyan'
  | 'emerald'
  | 'fuchsia'
  | 'trophy'
  | 'diamond'
  | 'medal';

const SectionHeader: React.FC<{
  icon: React.ReactNode;
  title: string;
  accent?: SectionAccent;
  expanded?: boolean;
  onViewAll?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}> = ({ icon, title, accent = 'amber', expanded, onViewAll, onPrev, onNext }) => (
  <div className="flex items-center justify-between gap-2 mb-3">
    <div className={`section-title-pill section-accent-${accent} relative inline-flex items-center gap-2 min-w-0 max-w-full px-2.5 py-1.5 rounded-2xl overflow-hidden`}>
      <span className="section-icon-orb w-7 h-7 rounded-full flex items-center justify-center shrink-0 relative z-10">
        {icon}
      </span>
      <h2 className="section-title-text font-display text-[17px] sm:text-[19px] font-extrabold tracking-tight leading-none truncate relative z-10">
        {title}
      </h2>
    </div>
    <div className="flex items-center gap-1.5 shrink-0">
      {onViewAll && (
        <button
          type="button"
          onClick={onViewAll}
          className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#242017] hover:bg-[#312A1D] text-[#E8B548] border border-[#E8B548]/25 transition-colors whitespace-nowrap cursor-pointer"
        >
          {expanded ? 'Show less' : 'View all'}
        </button>
      )}
      {onPrev && onNext && (
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={`Previous ${title}`}
            onClick={onPrev}
            className="w-6 h-6 rounded-full bg-[#242017] hover:bg-[#332C1E] border border-[#E8B548]/20 text-[#C8BEA8] flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label={`Next ${title}`}
            onClick={onNext}
            className="w-6 h-6 rounded-full bg-[#242017] hover:bg-[#332C1E] border border-[#E8B548]/20 text-[#C8BEA8] flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  </div>
);

const PlayerAvatar: React.FC<{ tone: string; styleType: 'male' | 'female' | 'neutral'; size?: 'sm' | 'md' | 'lg' }> = ({
  tone,
  styleType,
  size = 'sm',
}) => {
  const dims = size === 'lg' ? 'w-14 h-14' : size === 'md' ? 'w-11 h-11' : 'w-8 h-8';
  return (
    <div
      className={`${dims} rounded-full flex items-center justify-center shrink-0 border-2 border-[#E8B548]/50 overflow-hidden`}
      style={{ background: `radial-gradient(circle at 35% 30%, ${tone}, #231E15)` }}
    >
      <svg viewBox="0 0 36 36" className="w-full h-full" aria-hidden="true">
        <circle cx="18" cy="14" r="6.5" fill={styleType === 'neutral' ? '#E5E7EB' : '#FDE2C8'} />
        <path
          d="M7 33C7 26.5 11.8 22.5 18 22.5C24.2 22.5 29 26.5 29 33"
          fill={styleType === 'neutral' ? '#D1D5DB' : styleType === 'female' ? '#F472B6' : '#38BDF8'}
        />
        {styleType === 'female' && (
          <path d="M11 13C11 7 25 7 25 13" stroke="#92400E" strokeWidth="3" fill="none" />
        )}
      </svg>
    </div>
  );
};

const smoothChartPath = (values: number[]) => {
  const points = values.map((value, index) => ({
    x: index * (360 / Math.max(1, values.length - 1)),
    y: 100 - value,
  }));
  if (points.length < 2) return '';
  return points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x},${point.y}`;
    const previous = points[index - 1];
    const midX = (previous.x + point.x) / 2;
    return `${path} C ${midX},${previous.y} ${midX},${point.y} ${point.x},${point.y}`;
  }, '');
};

export const LobbySections: React.FC<LobbySectionsProps> = ({
  activeCategory,
  onSelectCategory,
  winningFeed,
  onPlayGame,
  onOpenDailySpin,
  onOpenVip,
  onOpenJackpot,
  onOpenTelegram,
}) => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [recPage, setRecPage] = useState(0);
  const [miniPage, setMiniPage] = useState(0);
  const [casinoPage, setCasinoPage] = useState(0);
  const [leaderboardRows, setLeaderboardRows] = useState(EARNINGS_LEADERBOARD);
  // A clearly labelled demo trend animates smoothly; it is not a live-money feed.
  const [earningTrend, setEarningTrend] = useState<number[]>([42, 48, 45, 57, 63, 59, 72, 68, 78, 74, 86, 82]);
  useEffect(() => {
    const timer = window.setInterval(() => {
      setEarningTrend((previous) => [...previous.slice(1), Math.max(24, Math.min(96, previous[previous.length - 1] + (Math.random() * 18 - 9)))]);
    }, 1200);
    return () => window.clearInterval(timer);
  }, []);

  // Continuously rotate clearly simulated demo leaderboard identities.
  // The feed is visual demo content, not real player or payout information.
  useEffect(() => {
    const demoNames = [
      'Aar***7KQ', 'Mih***2PL', 'Riv***8AZ', 'Sia***4MX', 'Dev***9TR',
      'Ish***6VN', 'Kab***3QW', 'Tia***5BD', 'Rey***1HC', 'Zoy***8LK',
      'Avi***2DM', 'Nia***7RF', 'Rud***4JP', 'Myra***6SX', 'Viv***9GK',
      'Arj***5NW', 'Ki***3BZ', 'Sam***8YT', 'Ayu***1CP', 'Neo***7FV',
    ];
    const avatarTones = ['#F59E0B', '#EC4899', '#38BDF8', '#A78BFA', '#14B8A6', '#FB923C'];
    let tick = 0;
    const timer = window.setInterval(() => {
      tick += 1;
      setLeaderboardRows((current) => current.map((row, index) => ({
        ...row,
        playerMask: demoNames[(tick * 3 + index) % demoNames.length],
        avatarTone: avatarTones[(tick + index) % avatarTones.length],
        avatarStyle: ((tick + index) % 4 === 0 ? 'female' : (tick + index) % 4 === 1 ? 'neutral' : 'male') as 'female' | 'neutral' | 'male',
      })));
    }, 1800);
    return () => window.clearInterval(timer);
  }, []);

  const toggleExpand = (key: string) =>
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const lotteryGames = GAMES_CATALOG.filter((g) => g.sections.includes('lottery'));
  const recommendedGames = GAMES_CATALOG.filter((g) => g.sections.includes('recommended'));
  const miniGames = GAMES_CATALOG.filter((g) => g.sections.includes('minigame'));
  const slotGames = GAMES_CATALOG.filter((g) => g.sections.includes('slots'));
  const fishingGames = GAMES_CATALOG.filter((g) => g.sections.includes('fishing'));
  const sportsGames = GAMES_CATALOG.filter((g) => g.sections.includes('sports'));
  const casinoGames = GAMES_CATALOG.filter((g) => g.sections.includes('casino'));

  const showSection = (key: Exclude<CategoryKey, 'lobby'>) =>
    activeCategory === 'lobby' || activeCategory === key;
  const chartLinePath = smoothChartPath(earningTrend);
  const chartAreaPath = `${chartLinePath} L 360,112 L 0,112 Z`;

  const renderTileGrid = (items: GameItem[], page: number, pageSize: number, expanded: boolean) => {
    const visible = expanded ? items : items.slice(page * pageSize, page * pageSize + pageSize);
    const displayItems = visible.length > 0 ? visible : items.slice(0, pageSize);
    return (
      <div className="arcade-poster-grid grid grid-cols-3 gap-3">
        {displayItems.map((game) => (
          <button
            key={game.id}
            type="button"
            onClick={() => onPlayGame(game)}
            className="arcade-game-tile group relative aspect-[3/4] rounded-xl overflow-hidden border border-[#E8B548]/20 hover:border-[#F7D16B]/70 shadow-md transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F7D16B]"
          >
            <GameTileArtwork game={game} />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Category Horizontal Rail */}
      <div className="category-rail flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 pt-1 -mx-1 px-1">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => onSelectCategory(cat.key)}
              aria-pressed={isActive}
              className={`category-rail-btn ${isActive ? 'is-active' : ''} relative flex flex-col items-center justify-center min-w-[64px] sm:min-w-[76px] py-2 px-2 rounded-2xl transition-all shrink-0 cursor-pointer overflow-hidden ${
                isActive ? 'text-white' : 'text-white/95'
              }`}
            >
              <div className="category-orb-icon w-9 h-9 rounded-full flex items-center justify-center mb-1 relative z-10">
                {cat.icon}
              </div>
              <span className="category-rail-label text-[11px] font-extrabold tracking-tight whitespace-nowrap relative z-10">
                {cat.label}
              </span>
              {isActive && <span className="category-active-bar w-6 h-1 rounded-full mt-1 relative z-10" />}
            </button>
          );
        })}
      </div>

      {/* 1. LOTTERY */}
      {showSection('lottery') && (
        <section>
          <SectionHeader
            accent="violet"
            icon={<span className="lottery-eight-orb w-5 h-5 rounded-full text-white text-[11px] font-black flex items-center justify-center">8</span>}
            title="Lottery"
            expanded={expandedSections.lottery}
            onViewAll={() => toggleExpand('lottery')}
          />
          <div className="lottery-feature-grid grid grid-cols-2 gap-2.5 items-stretch">
            {(expandedSections.lottery ? lotteryGames : lotteryGames.slice(0, 4)).map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => onPlayGame(game)}
                className="lottery-card-surface lottery-game-card relative aspect-[1.68/1] min-h-[126px] rounded-2xl p-3 sm:p-4 text-left overflow-hidden group hover:border-[#F7D16B]/80 transition-all duration-500 active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F7D16B]"
              >
                <div className="lottery-card-title relative z-10 w-[62%]">
                  <div className="font-display font-extrabold text-xl sm:text-2xl text-white leading-tight tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,.65)]">
                    {game.title}
                  </div>
                  <div className="text-[10px] text-[#E6D4AE] mt-1 leading-snug">
                    {game.multiplierHint || 'Instant Draw'}
                  </div>
                </div>
                <div className="lottery-artwork-wrap absolute right-1 bottom-0 w-[53%] h-[94%] transition-transform duration-500 group-hover:scale-[1.12] group-hover:-rotate-3">
                  <LotteryArtwork artKey={game.artKey} />
                </div>
                <span className="lottery-card-glint pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="lottery-card-orbit pointer-events-none absolute -right-8 -bottom-12 w-36 h-36 rounded-full" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 2. RECOMMENDED GAMES */}
      {showSection('popular') && (
        <section className="recommended-games-section">
          <SectionHeader
            accent="amber"
            icon={<Crown className="w-4 h-4 text-white" />}
            title="Recommended Games"
            expanded={expandedSections.recommended}
            onViewAll={() => toggleExpand('recommended')}
            onPrev={() => setRecPage((p) => (p === 0 ? 1 : 0))}
            onNext={() => setRecPage((p) => (p === 1 ? 0 : 1))}
          />
          {renderTileGrid(recommendedGames, recPage, 6, !!expandedSections.recommended)}
          {!expandedSections.recommended && (
            <div className="flex justify-center gap-1.5 mt-2.5">
              {[0, 1].map((dot) => (
                <button
                  key={dot}
                  type="button"
                  aria-label={`Recommended page ${dot + 1}`}
                  onClick={() => setRecPage(dot)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    recPage === dot ? 'w-5 bg-[#E8B548]' : 'w-1.5 bg-[#463C2B]'
                  }`}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* 3. MINI GAMES */}
      {showSection('minigame') && (
        <section>
          <SectionHeader
            accent="rose"
            icon={<Rocket className="w-4 h-4 text-white" />}
            title="Mini games"
            expanded={expandedSections.minigame}
            onViewAll={() => toggleExpand('minigame')}
            onPrev={() => setMiniPage((p) => (p === 0 ? 1 : 0))}
            onNext={() => setMiniPage((p) => (p === 1 ? 0 : 1))}
          />
          {renderTileGrid(miniGames, miniPage, 9, !!expandedSections.minigame)}
        </section>
      )}

      {/* 4. SLOTS */}
      {showSection('slots') && (
        <section>
          <SectionHeader
            accent="gold"
            icon={<span className="text-[11px] font-black text-white leading-none">777</span>}
            title="Slots"
            expanded={expandedSections.slots}
            onViewAll={() => toggleExpand('slots')}
          />
          {renderTileGrid(slotGames, 0, 7, !!expandedSections.slots)}
        </section>
      )}

      {/* 5. FISHING */}
      {showSection('fishing') && (
        <section>
          <SectionHeader
            accent="cyan"
            icon={<Fish className="w-4 h-4 text-white" />}
            title="Fishing"
            expanded={expandedSections.fishing}
            onViewAll={() => toggleExpand('fishing')}
          />
          {renderTileGrid(fishingGames, 0, 6, !!expandedSections.fishing)}
        </section>
      )}

      {/* 6. SPORTS */}
      {showSection('sports') && (
        <section>
          <SectionHeader
            accent="emerald"
            icon={<Volleyball className="w-4 h-4 text-white" />}
            title="Sports"
            expanded={expandedSections.sports}
            onViewAll={() => toggleExpand('sports')}
          />
          {renderTileGrid(sportsGames, 0, 6, !!expandedSections.sports)}
        </section>
      )}

      {/* 7. CASINO */}
      {showSection('casino') && (
        <section>
          <SectionHeader
            accent="fuchsia"
            icon={<Sparkles className="w-4 h-4 text-white" />}
            title="Casino"
            expanded={expandedSections.casino}
            onViewAll={() => toggleExpand('casino')}
            onPrev={() => setCasinoPage((p) => (p === 0 ? 1 : 0))}
            onNext={() => setCasinoPage((p) => (p === 1 ? 0 : 1))}
          />
          {renderTileGrid(casinoGames, casinoPage, 6, !!expandedSections.casino)}
        </section>
      )}

      {/* 8. WINNING INFORMATION */}
      <section>
        <SectionHeader
          accent="trophy"
          icon={<Trophy className="w-4 h-4 text-white" />}
          title="Winning information"
        />
        <div className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {winningFeed.map((item) => (
            <div
              key={item.id}
              className="obsidian-card rounded-xl p-2.5 min-w-[138px] sm:min-w-[155px] shrink-0 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-bold text-[#F5EFE2] truncate">{item.gameTitle}</span>
                <span
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-black text-white shrink-0"
                  style={{ background: item.avatarTone }}
                >
                  ★
                </span>
              </div>
              <div className="flex items-center gap-2 pt-1.5 border-t border-[#E8B548]/10">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                  style={{ backgroundColor: item.avatarTone }}
                >
                  {item.avatarInitial}
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] text-[#9D927D] truncate">{item.playerMask}</div>
                  <div className="text-xs font-mono font-bold text-[#FCE39A] tabular-nums">
                    ₹{formatINR(item.amount)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. DAILY SPIN & VIP PRIVILEGES */}
      <section className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onOpenDailySpin}
          className="obsidian-card rounded-xl p-3.5 sm:p-4 flex items-center justify-between gap-2 hover:border-[#F7D16B]/50 transition-all active:scale-[0.98] cursor-pointer text-left"
        >
          <div>
            <div className="text-sm sm:text-base font-bold text-[#F7F1E3] leading-tight">
              Daily
              <br />
              Spin
            </div>
            <div className="text-[10px] text-[#C8A864] mt-1">Free Prizes</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500/25 to-amber-500/20 border border-rose-400/30 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden="true">
              <circle cx="20" cy="20" r="16" fill="#F43F5E" stroke="#FDE047" strokeWidth="2.5" />
              <path d="M20 20L20 4A16 16 0 0 1 36 20Z" fill="#FB923C" />
              <path d="M20 20L20 36A16 16 0 0 1 4 20Z" fill="#FB923C" />
              <circle cx="20" cy="20" r="5" fill="#FFFBEB" />
            </svg>
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenVip}
          className="obsidian-card rounded-xl p-3.5 sm:p-4 flex items-center justify-between gap-2 hover:border-[#F7D16B]/50 transition-all active:scale-[0.98] cursor-pointer text-left"
        >
          <div>
            <div className="text-sm sm:text-base font-bold text-[#F7F1E3] leading-tight">
              VIP
              <br />
              privileges
            </div>
            <div className="text-[10px] text-[#C8A864] mt-1">Level Rebates</div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F7D16B]/25 to-[#B45309]/25 border border-[#E8B548]/40 flex items-center justify-center shrink-0">
            <Crown className="w-7 h-7 text-[#FCE39A]" />
          </div>
        </button>
      </section>

      {/* 10. SUPER JACKPOT */}
      <section className="space-y-3">
        <div>
          <SectionHeader
            accent="diamond"
            icon={<Diamond className="w-4 h-4 text-white" />}
            title="Super Jackpot"
          />
          <p className="text-xs text-[#A89F8D] leading-relaxed -mt-1">
            When you win a super jackpot, you will receive additional rewards. Maximum bonus{' '}
            <span className="font-mono font-bold text-[#FCE39A]">₹500.00</span>
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {SUPER_JACKPOT_CARDS.map((card) => {
            const matchedGame = GAMES_CATALOG.find((g) => g.id === card.gameId) || GAMES_CATALOG[0];
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onPlayGame(matchedGame)}
                className="obsidian-card rounded-xl overflow-hidden text-left group hover:border-[#F7D16B]/55 transition-all cursor-pointer"
              >
                <div className="relative h-24 bg-[#1C1810] flex items-center justify-center overflow-hidden">
                  <span className="absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded bg-[#E8B548] text-[#241403] font-mono text-[10px] font-extrabold">
                    {card.multiplier}
                  </span>
                  <div className="w-20 h-20 group-hover:scale-105 transition-transform">
                    <LotteryArtwork artKey={card.artKey} />
                  </div>
                </div>
                <div className="p-2 text-center bg-[#191610]">
                  <div className="text-[11px] font-semibold text-[#E6DCC6] truncate">
                    {card.gameTitle}
                  </div>
                  <div className="text-xs font-mono font-bold text-[#FCE39A] tabular-nums mt-0.5">
                    ₹{formatINR(card.bonus)}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onOpenJackpot}
          className="w-full min-h-[46px] rounded-full font-extrabold text-sm gold-gradient-btn cursor-pointer"
        >
          Look Super Jackpot
        </button>
      </section>

      {/* 11. TODAY'S EARNINGS CHART */}
      <section className="space-y-3">
        <SectionHeader
          accent="medal"
          icon={<Medal className="w-4 h-4 text-white" />}
          title="Today's earnings chart"
        />

        {/* Continuously animated demo earnings trend */}
        <div className="obsidian-card earnings-activity-card relative rounded-2xl p-3.5 sm:p-4 overflow-hidden">
          <div className="relative z-10 flex items-center justify-between gap-2 mb-2.5">
            <div>
              <div className="earnings-card-label text-sm font-extrabold tracking-tight text-white">Earnings activity</div>
              <div className="earnings-card-sub text-[10px] text-[#CBD5E1]">Simulated demo trend · refreshing continuously</div>
              <div className="earnings-hero-amount mt-1 text-xl sm:text-2xl font-display font-black tracking-tight tabular-nums">
                ₹{(earningTrend[earningTrend.length - 1] * 127.5).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </div>
            </div>
            <span className="earnings-live-badge inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold tracking-wide shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#A7F3D0] shadow-[0_0_8px_#34D399] animate-pulse" /> LIVE DEMO
            </span>
          </div>
          <div className="earning-chart-stage relative h-[136px] w-full rounded-xl px-1.5 pt-2 pb-1">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none px-1.5 py-2">
              {[0, 1, 2, 3].map((line) => <div key={line} className="border-t border-cyan-300/15 w-full" />)}
            </div>
            <svg viewBox="0 0 360 112" preserveAspectRatio="none" className="earning-chart-svg relative w-full h-full overflow-visible" aria-label="Continuously updating simulated earnings trend chart">
              <defs>
                <linearGradient id="earningLineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#22D3EE" />
                  <stop offset="50%" stopColor="#FACC15" />
                  <stop offset="100%" stopColor="#FB7185" />
                </linearGradient>
                <linearGradient id="earningAreaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity=".48" />
                  <stop offset="55%" stopColor="#A855F7" stopOpacity=".24" />
                  <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={chartAreaPath} fill="url(#earningAreaFill)" className="earning-area" />
              <path d={chartLinePath} fill="none" stroke="url(#earningLineGrad)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="earning-line" />
              {earningTrend.map((v, i) => (
                <circle
                  key={`${i}-${Math.round(v)}`}
                  cx={i * (360 / (earningTrend.length - 1))}
                  cy={100 - v}
                  r={i === earningTrend.length - 1 ? 6 : 3.2}
                  fill={i === earningTrend.length - 1 ? '#FFFFFF' : '#67E8F9'}
                  stroke={i === earningTrend.length - 1 ? '#F43F5E' : '#FACC15'}
                  strokeWidth="2"
                  className={i === earningTrend.length - 1 ? 'earning-current-point' : 'earning-data-point'}
                />
              ))}
            </svg>
          </div>
          <div className="earnings-card-foot relative z-10 flex justify-between text-[10px] font-semibold text-[#C4B5FD] mt-1.5">
            <span>Recent activity</span>
            <span>Auto-refreshing</span>
          </div>
        </div>

        {/* Podium Top 3 */}
        <div className="grid grid-cols-3 items-end gap-2 pt-4 px-1">
          {/* Rank 2 */}
          {[TOP_EARNERS_PODIUM[1], TOP_EARNERS_PODIUM[0], TOP_EARNERS_PODIUM[2]].map((entry) => {
            const isFirst = entry.rank === 1;
            const isSecond = entry.rank === 2;
            const pedestalStyle = isFirst
              ? 'bg-gradient-to-b from-[#F5C95D] to-[#C2851E] h-16 text-[#2B1702]'
              : isSecond
              ? 'bg-gradient-to-b from-[#E2E6EE] to-[#9DA4B2] h-12 text-[#1E2430]'
              : 'bg-gradient-to-b from-[#DF9E72] to-[#9C5C34] h-11 text-[#2A1508]';

            return (
              <div key={entry.rank} className="flex flex-col items-center text-center">
                <div className="relative mb-1.5">
                  {isFirst && (
                    <Crown className="w-5 h-5 text-[#FCE39A] mx-auto -mb-1 drop-shadow" />
                  )}
                  <PlayerAvatar
                    tone={entry.avatarTone}
                    styleType={entry.avatarStyle}
                    size={isFirst ? 'lg' : 'md'}
                  />
                </div>
                <div className="text-[11px] font-bold text-[#F5EFE2] truncate max-w-full">
                  {entry.playerMask}
                </div>
                <div className="text-[10px] sm:text-xs font-mono font-bold text-[#FCE39A] tabular-nums mb-1.5 truncate max-w-full">
                  ₹{formatINR(entry.amount)}
                </div>
                <div
                  className={`w-full rounded-t-xl flex items-center justify-center font-display text-2xl font-black shadow-inner ${pedestalStyle}`}
                >
                  {entry.rank}
                </div>
              </div>
            );
          })}
        </div>

        {/* Ranked list */}
        <div className="flex items-center justify-between px-1 mb-1">
          <span className="text-[10px] font-bold tracking-[.16em] uppercase text-[#BBA77C]">Live demo leaderboard</span>
          <span className="inline-flex items-center gap-1.5 text-[9px] font-bold tracking-wider text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> AUTO UPDATING
          </span>
        </div>
        <div className="leaderboard-glass-frame rounded-2xl overflow-hidden">
          <div className="leaderboard-live-track" key="leaderboard-live-track">
            {[...leaderboardRows, ...leaderboardRows].map((row, index) => (
              <div
                key={`${row.rank}-${index}`}
                className="leaderboard-live-row flex items-center justify-between gap-3 px-3.5 py-2.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-6 text-xs font-mono font-bold text-[#9B8D70] tabular-nums text-center">
                    {row.rank}
                  </span>
                  <PlayerAvatar tone={row.avatarTone} styleType={row.avatarStyle} size="sm" />
                  <span key={`${row.rank}-${row.playerMask}`} className="leaderboard-player-name text-xs sm:text-sm font-semibold text-[#F4EBD8] truncate">
                    {row.playerMask}
                  </span>
                </div>
                <span className="text-xs sm:text-sm font-mono font-bold text-[#FFE08A] tabular-nums shrink-0">
                  ₹{formatINR(row.amount, 3)}
                </span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-[9px] text-[#897E6A] text-center">Illustrative demo names and values · not real player activity or payouts</p>
      </section>

      {/* 12. FOOTER & RESPONSIBLE GAMING */}
      <footer className="pt-2 pb-6 space-y-4">
        <div className="flex items-center justify-center gap-4">
          <span className="w-10 h-10 rounded-full bg-gradient-to-b from-[#FCE39A] to-[#C88A1E] text-[#261603] font-display font-extrabold text-base flex items-center justify-center shadow">
            +18
          </span>
          <button
            type="button"
            onClick={onOpenTelegram}
            aria-label="Open Drakon Max Telegram channel"
            className="w-10 h-10 rounded-full bg-sky-500 hover:bg-sky-400 text-white flex items-center justify-center shadow transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4 -ml-0.5" />
          </button>
        </div>

        <ul className="space-y-2 text-[11px] sm:text-xs text-[#9E9480] leading-relaxed max-w-2xl mx-auto px-1">
          <li className="flex items-start gap-2">
            <span className="text-[#E8B548] mt-0.5">✦</span>
            <span>
              The platform advocates fairness, justice, and openness. We mainly operate fair
              lottery, arcade mini-games, live tables, and slot entertainment.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#E8B548] mt-0.5">✦</span>
            <span>
              Drakon Max features verified arcade titles, instant virtual balance play, daily wheel
              bonuses, and transparent leaderboard tracking.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#E8B548] mt-0.5">✦</span>
            <span>
              This interactive simulation uses free virtual credits with zero real-money wagering.
              Please play responsibly. 18+ only.
            </span>
          </li>
        </ul>
      </footer>
    </div>
  );
};
