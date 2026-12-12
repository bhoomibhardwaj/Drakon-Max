export type CategoryKey =
  | 'lobby'
  | 'lottery'
  | 'popular'
  | 'minigame'
  | 'slots'
  | 'fishing'
  | 'sports'
  | 'casino';

export type BottomTabKey = 'home' | 'activity' | 'wheel' | 'promotion' | 'account';

export type PlayEngineType = 'wingo' | 'k3' | 'crash' | 'mines' | 'coinflip' | 'slots';

export interface GameItem {
  id: string;
  title: string;
  subtitle?: string;
  provider?: string;
  category: Exclude<CategoryKey, 'lobby'>;
  sections: ('lottery' | 'recommended' | 'minigame' | 'slots' | 'fishing' | 'sports' | 'casino')[];
  engine: PlayEngineType;
  artKey: string;
  accentFrom: string;
  accentTo: string;
  badgeText?: string;
  multiplierHint?: string;
  hot?: boolean;
}

export interface BetRecord {
  id: string;
  gameId: string;
  gameTitle: string;
  betAmount: number;
  payout: number;
  multiplier: number;
  outcome: 'win' | 'loss';
  summary: string;
  timestamp: number;
}

export interface WinningFeedItem {
  id: string;
  gameTitle: string;
  artKey: string;
  playerMask: string;
  amount: number;
  avatarTone: string;
  avatarInitial: string;
}

export interface LeaderboardEntry {
  rank: number;
  playerMask: string;
  amount: number;
  avatarTone: string;
  avatarStyle: 'male' | 'female' | 'neutral';
}

export interface UserState {
  balance: number;
  vipXp: number;
  dailySpinLeft: number;
  lastSpinDate: string;
  wheelProgress: number; // Out of 500
  wheelSpinsLeft: number;
  checkInDays: number;
  lastCheckInDate: string;
  claimedMissions: string[];
  claimedVipLevels: number[];
  soundEnabled: boolean;
  inviteCode: string;
  referrals: number;
  commissionBalance: number;
  history: BetRecord[];
}
