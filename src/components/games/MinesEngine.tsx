import React, { useState } from 'react';
import { Bomb, Gem } from 'lucide-react';
import { GameItem } from '../../types/game';
import { formatINR } from '../../utils/format';
import { playTone } from '../../utils/sound';

interface EngineProps {
  game: GameItem;
  balance: number;
  soundEnabled: boolean;
  onSettle: (bet: number, payout: number, multiplier: number, summary: string) => void;
}

const BET_CHIPS = [10, 50, 100, 500];

export const MinesEngine: React.FC<EngineProps> = ({ game, balance, soundEnabled, onSettle }) => {
  const [bet, setBet] = useState(50);
  const [mineCount, setMineCount] = useState(3);
  const [active, setActive] = useState(false);
  const [mines, setMines] = useState<Set<number>>(new Set());
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [hitMine, setHitMine] = useState<number | null>(null);
  const [message, setMessage] = useState('Tap Start, uncover gems, and Cash Out anytime');

  const safeFound = revealed.size;
  const currentMultiplier =
    safeFound === 0
      ? 1.0
      : Number(Math.pow(1 + mineCount * 0.085, safeFound).toFixed(2));

  const startRound = () => {
    if (bet <= 0 || bet > balance) return;
    playTone(soundEnabled, 'click');
    const chosen = new Set<number>();
    while (chosen.size < mineCount) {
      chosen.add(Math.floor(Math.random() * 16));
    }
    setMines(chosen);
    setRevealed(new Set());
    setHitMine(null);
    setActive(true);
    setMessage('Pick safe tiles to grow your multiplier!');
  };

  const revealTile = (idx: number) => {
    if (!active || revealed.has(idx)) return;
    if (mines.has(idx)) {
      setHitMine(idx);
      setActive(false);
      playTone(soundEnabled, 'lose');
      setMessage('Boom! Hit a hidden mine.');
      onSettle(bet, 0, 0, `${game.title}: Hit mine after ${safeFound} gems`);
      return;
    }

    const next = new Set(revealed);
    next.add(idx);
    setRevealed(next);
    playTone(soundEnabled, 'tick');

    const nextMult = Number(Math.pow(1 + mineCount * 0.085, next.size).toFixed(2));
    if (next.size >= 16 - mineCount) {
      const payout = Number((bet * nextMult).toFixed(2));
      setActive(false);
      playTone(soundEnabled, 'win');
      setMessage(`Cleared board! Won ₹${formatINR(payout)}`);
      onSettle(bet, payout, nextMult, `${game.title}: Cleared ${next.size} tiles at ${nextMult}x`);
    } else {
      setMessage(`Safe! Current payout ₹${formatINR(bet * nextMult)} (${nextMult}x)`);
    }
  };

  const cashOut = () => {
    if (!active || safeFound === 0) return;
    const payout = Number((bet * currentMultiplier).toFixed(2));
    setActive(false);
    playTone(soundEnabled, 'win');
    setMessage(`Cashed out ₹${formatINR(payout)} at ${currentMultiplier}x!`);
    onSettle(bet, payout, currentMultiplier, `${game.title}: Cashed out ${safeFound} gems at ${currentMultiplier}x`);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs bg-[#17140E] border border-[#E8B548]/15 rounded-xl px-3 py-2.5">
        <span className="text-[#C8BEA8] truncate pr-2">{message}</span>
        <span className="font-mono font-bold text-[#FCE39A] shrink-0 tabular-nums">
          {currentMultiplier.toFixed(2)}x
        </span>
      </div>

      {/* 4x4 Interactive Grid */}
      <div className="grid grid-cols-4 gap-2 max-w-[320px] mx-auto">
        {Array.from({ length: 16 }, (_, idx) => {
          const isSafe = revealed.has(idx);
          const isMineVisible = !active && (hitMine !== null || safeFound > 0) && mines.has(idx);
          const isExploded = hitMine === idx;

          return (
            <button
              key={idx}
              type="button"
              disabled={!active || isSafe}
              onClick={() => revealTile(idx)}
              className={`aspect-square rounded-xl flex items-center justify-center transition-all cursor-pointer border ${
                isExploded
                  ? 'bg-rose-600/80 border-rose-300 scale-95'
                  : isMineVisible
                  ? 'bg-rose-950/60 border-rose-500/40'
                  : isSafe
                  ? 'bg-emerald-600/25 border-emerald-400/60'
                  : active
                  ? 'bg-[#282218] hover:bg-[#352D1F] border-[#E8B548]/25 hover:border-[#F7D16B]/60 active:scale-95'
                  : 'bg-[#1F1B13] border-[#E8B548]/10 opacity-75'
              }`}
            >
              {isExploded || isMineVisible ? (
                <Bomb className="w-6 h-6 text-rose-200" />
              ) : isSafe ? (
                <Gem className="w-6 h-6 text-emerald-300" />
              ) : (
                <span className="w-2.5 h-2.5 rounded-full bg-[#E8B548]/25" />
              )}
            </button>
          );
        })}
      </div>

      {/* Mine count selector & Bet chips */}
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="text-[#A89F8D]">Mines:</span>
        <div className="flex items-center gap-1.5">
          {[2, 3, 5, 7].map((cnt) => (
            <button
              key={cnt}
              type="button"
              disabled={active}
              onClick={() => setMineCount(cnt)}
              className={`px-2.5 py-1.5 rounded-lg font-mono font-bold cursor-pointer disabled:opacity-45 ${
                mineCount === cnt
                  ? 'bg-[#E8B548] text-[#261603]'
                  : 'bg-[#252017] text-[#D7CCB5]'
              }`}
            >
              {cnt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {BET_CHIPS.map((amt) => (
            <button
              key={amt}
              type="button"
              disabled={active}
              onClick={() => setBet(amt)}
              className={`px-3 py-2 rounded-lg text-xs font-mono font-bold tabular-nums cursor-pointer disabled:opacity-45 ${
                bet === amt
                  ? 'bg-[#E8B548] text-[#261603]'
                  : 'bg-[#252017] text-[#D7CCB5]'
              }`}
            >
              ₹{amt}
            </button>
          ))}
        </div>

        {active ? (
          <button
            type="button"
            disabled={safeFound === 0}
            onClick={cashOut}
            className="flex-1 min-w-[145px] min-h-[46px] rounded-xl font-extrabold text-sm bg-emerald-500 hover:bg-emerald-400 text-[#052414] disabled:opacity-45 cursor-pointer"
          >
            {safeFound === 0
              ? 'Pick a Tile'
              : `Cash Out ₹${formatINR(bet * currentMultiplier)}`}
          </button>
        ) : (
          <button
            type="button"
            disabled={bet > balance}
            onClick={startRound}
            className="flex-1 min-w-[145px] min-h-[46px] rounded-xl font-extrabold text-sm gold-gradient-btn disabled:opacity-45 cursor-pointer"
          >
            {bet > balance ? 'Low Balance' : `Start ₹${bet}`}
          </button>
        )}
      </div>
    </div>
  );
};
