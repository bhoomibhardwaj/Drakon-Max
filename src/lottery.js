// Fictional, free-entry demo draws. Points only; no stakes, no purchases.
export const VARIANTS = [
  { id: 'lotto-rapid', name: 'Rapid 3', tagline: 'Pick 3 of 10 · every 30s', pick: 3, max: 10, period: 30, prizes: [0, 0, 30, 400], accent: '#22d3ee' },
  { id: 'lotto-classic', name: 'Aura Classic', tagline: 'Pick 5 of 20 · every minute', pick: 5, max: 20, period: 60, prizes: [0, 0, 10, 40, 300, 3000], accent: '#f59e0b' },
  { id: 'lotto-mega', name: 'Mega Galaxy', tagline: 'Pick 6 of 30 · every 2 min', pick: 6, max: 30, period: 120, prizes: [0, 0, 0, 25, 150, 1500, 10000], accent: '#c026d3' },
];

export const roundOf = (v, t = Date.now()) => Math.floor(t / (v.period * 1000));
export const msLeft = (v, t = Date.now()) => (roundOf(v, t) + 1) * v.period * 1000 - t;

function seeded(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

// Deterministic draw for a given variant + round.
export function drawNumbers(v, round) {
  const rnd = seeded(`${v.id}:${round}`);
  const pool = Array.from({ length: v.max }, (_, i) => i + 1);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return pool.slice(0, v.pick).sort((a, b) => a - b);
}

export const quickPick = (v) => {
  const pool = Array.from({ length: v.max }, (_, i) => i + 1);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return pool.slice(0, v.pick).sort((a, b) => a - b);
};

export const fmtClock = (ms) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
