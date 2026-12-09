// All data is local, fictional, and points-only.
export const CATEGORIES = [
  { id: 'all', label: 'Lobby', icon: 'games' },
  { id: 'lottery', label: 'Lottery', icon: 'lottery' },
  { id: 'popular', label: 'Popular', icon: 'crown' },
  { id: 'arcade', label: 'Mini Game', icon: 'bolt' },
  { id: 'slots', label: 'Slots', icon: 'cards' },
  { id: 'ocean', label: 'Fishing', icon: 'fish' },
  { id: 'sports', label: 'Sports', icon: 'ball' },
  { id: 'casino', label: 'Casino', icon: 'gem' },
  { id: 'puzzle', label: 'Puzzle', icon: 'puzzle' },
  { id: 'space', label: 'Space', icon: 'rocket' },
];

// a,b = tile colours · d = deep tone used for the 3D artwork shading
// kind: demo (free demo round) | lottery (opens Lottery) | wheel (opens Spin Wheel)
export const GAMES = [
  { id: 'orbit-dash', name: 'Orbit Dash', kind: 'demo', cat: ['popular', 'space', 'arcade'], tag: 'HOT', players: 4821, a: '#ffb347', b: '#ff5e62', d: '#9a2b3c', shape: 'planet', blurb: 'Slingshot around glowing planets and chain combos for bonus points.' },
  { id: 'prism-pop', name: 'Prism Pop', kind: 'demo', cat: ['popular', 'puzzle', 'slots', 'casino'], tag: 'HOT', players: 3920, a: '#7f5af0', b: '#2cb1ff', d: '#3a2a9a', shape: 'gem', blurb: 'Match shimmering prisms before the timer fades.' },
  { id: 'coin-spin', name: 'Coin Spin', kind: 'demo', cat: ['arcade', 'popular', 'slots', 'casino'], tag: '', players: 3104, a: '#f9d976', b: '#f39f86', d: '#a8691a', shape: 'coin', blurb: 'Flip, spin and land on the golden side.' },
  { id: 'nova-rocket', name: 'Nova Rocket', kind: 'demo', cat: ['space', 'arcade'], tag: 'NEW', players: 1288, a: '#00c6ff', b: '#0072ff', d: '#0b3a8a', shape: 'rocket', blurb: 'Pilot a tiny rocket through a meteor storm.' },
  { id: 'gem-grid', name: 'Gem Grid', kind: 'demo', cat: ['puzzle'], tag: '', players: 2210, a: '#43e97b', b: '#38f9d7', d: '#0f7a62', shape: 'grid', blurb: 'Reveal hidden gems on a 5×5 board. Easy to learn, tricky to master.' },
  { id: 'pearl-dive', name: 'Pearl Dive', kind: 'demo', cat: ['ocean'], tag: 'NEW', players: 997, a: '#2af598', b: '#009efd', d: '#0a5c8a', shape: 'pearl', blurb: 'Dive deep, dodge jellyfish, collect pearls.' },
  { id: 'dice-duel', name: 'Dice Duel', kind: 'demo', cat: ['arcade', 'cards'], tag: '', players: 1876, a: '#fa709a', b: '#fee140', d: '#a8284f', shape: 'dice', blurb: 'Roll against the house in a quick best-of-three.' },
  { id: 'sky-glider', name: 'Sky Glider', kind: 'demo', cat: ['arcade', 'sports'], tag: 'NEW', players: 1432, a: '#a18cd1', b: '#fbc2eb', d: '#5b3f9a', shape: 'plane', blurb: 'Ride the air currents and glide for distance.' },
  { id: 'goal-rush', name: 'Goal Rush', kind: 'demo', cat: ['sports', 'casino'], tag: '', players: 2650, a: '#56ab2f', b: '#a8e063', d: '#1f5c12', shape: 'ball', blurb: 'Beat the keeper with perfectly timed shots.' },
  { id: 'royal-hand', name: 'Royal Hand', kind: 'demo', cat: ['cards', 'popular', 'slots', 'casino'], tag: '', players: 2987, a: '#c31432', b: '#6b1d6e', d: '#5a0a1e', shape: 'card', blurb: 'A calm, strategic card duel with golden streaks.' },
  { id: 'reef-runner', name: 'Reef Runner', kind: 'demo', cat: ['ocean', 'arcade'], tag: '', players: 811, a: '#4facfe', b: '#00f2fe', d: '#0c5ea8', shape: 'fish', blurb: 'Sprint through coral mazes against the tide.' },
  { id: 'comet-catch', name: 'Comet Catch', kind: 'demo', cat: ['space', 'puzzle'], tag: 'NEW', players: 654, a: '#f093fb', b: '#f5576c', d: '#8a2a6a', shape: 'comet', blurb: 'Catch comets in the right order to light up the sky.' },
  { id: 'lotto-rapid', name: 'Rapid 3', kind: 'lottery', variant: 'lotto-rapid', cat: ['lottery', 'popular', 'casino'], tag: 'LIVE', players: 2144, a: '#22d3ee', b: '#6366f1', d: '#1e3a8a', shape: 'lotto', blurb: 'A 30-second free draw. Pick 3 numbers.' },
  { id: 'lotto-classic', name: 'Aura Classic', kind: 'lottery', variant: 'lotto-classic', cat: ['lottery', 'casino'], tag: 'LIVE', players: 3380, a: '#f59e0b', b: '#ef4444', d: '#92400e', shape: 'ticket', blurb: 'The one-minute classic. Pick 5 numbers.' },
  { id: 'lotto-mega', name: 'Mega Galaxy', kind: 'lottery', variant: 'lotto-mega', cat: ['lottery', 'popular', 'casino'], tag: 'JACKPOT', players: 1902, a: '#c026d3', b: '#4f46e5', d: '#581c87', shape: 'mega', blurb: 'Big prize tier every two minutes. Pick 6 numbers.' },
];

export const WHEEL = [
  { pts: 50, w: 16, c1: '#7c3aed', c2: '#4c1d95' },
  { pts: 10, w: 30, c1: '#0ea5e9', c2: '#075985' },
  { pts: 200, w: 6, c1: '#f59e0b', c2: '#b45309' },
  { pts: 25, w: 26, c1: '#db2777', c2: '#831843' },
  { pts: 100, w: 14, c1: '#7c3aed', c2: '#4c1d95' },
  { pts: 500, w: 2, c1: '#fbbf24', c2: '#b45309' },
  { pts: 75, w: 18, c1: '#10b981', c2: '#065f46' },
  { pts: 150, w: 9, c1: '#db2777', c2: '#831843' },
];

export const BANNERS = [
  { id: 1, kicker: 'WELCOME GIFT', title: '5,000', sub: 'Starter points on us', cta: 'Claim now', action: 'claim', a: '#3a1c71', b: '#d76d77', c: '#ffaf7b', art: 'chest' },
  { id: 3, kicker: 'LIVE DRAWS', title: 'Lottery', sub: 'Free tickets. Fresh draws every minute', cta: 'Pick numbers', action: 'lottery', a: '#082f49', b: '#4338ca', c: '#67e8f9', art: 'ticket' },
  { id: 4, kicker: 'WEEKEND EVENT', title: '2× XP', sub: 'Double experience every Saturday', cta: 'See games', action: 'games', a: '#0f2027', b: '#2c5364', c: '#4ac29a', art: 'rocket' },
];

export const LEADERS = [
  { name: 'Ari***MJ', pts: 463767 }, { name: 'Nov***ZZ', pts: 530031 }, { name: 'Lun***sv', pts: 382033 },
  { name: 'Sky***05', pts: 361325 }, { name: 'Max***67', pts: 371058 }, { name: 'Lux***PRO', pts: 380791 },
  { name: 'Ion***WTK', pts: 390524 }, { name: 'Zen***NIO', pts: 332125 },
].sort((x, y) => y.pts - x.pts);

export const DAILY = [
  { day: 1, pts: 100 }, { day: 2, pts: 150 }, { day: 3, pts: 200 }, { day: 4, pts: 250 },
  { day: 5, pts: 300 }, { day: 6, pts: 400 }, { day: 7, pts: 1000 },
];

export const MISSIONS = [
  { id: 'm1', title: 'Play 3 different games', reward: 200, goal: 3, icon: 'games' },
  { id: 'm2', title: 'Earn 500 points today', reward: 150, goal: 500, icon: 'coin' },
  { id: 'm3', title: 'Try a new release', reward: 120, goal: 1, icon: 'sparkle' },
  { id: 'm5', title: 'Enter a lottery draw', reward: 100, goal: 1, icon: 'lottery' },
];
