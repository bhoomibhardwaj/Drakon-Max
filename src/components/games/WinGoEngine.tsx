import React, { useState } from 'react';
import { GameItem } from '../../types/game';
import { formatINR } from '../../utils/format';
import { playTone } from '../../utils/sound';

interface EngineProps {
  game: GameItem;
  balance: number;
  soundEnabled: boolean;
  onSettle: (bet: number, payout: number, multiplier: number, summary: string) => void;
}

type WinGoPick =
  | { kind: 'color'; value: 'green' | 'violet' | 'red' }
  | { kind: 'size'; value: 'big' | 'small' }
  | { kind: 'number'; value: number };

const BET_CHIPS = [10, 50, 100, 500];

function getNumColor(n: number): 'green' | 'red' | 'violet' {
  if (n === 0 || n === 5) return 'violet';
  return n % 2 === 1 ? 'green' : 'red';
}

export const WinGoEngine: React.FC<EngineProps> = ({ game, balance, soundEnabled, onSettle }) => {
  const [bet, setBet] = useState(50);
  const [pick, setPick] = useState<WinGoPick>({ kind: 'color', value: 'green' });
  const [rolling, setRolling] = useState(false);
  const [lastResult, setLastResult] = useState<{ num: number; won: boolean; payout: number } | null>(null);
  const [history, setHistory] = useState<number[]>([8, 5, 7, 2, 0, 9, 4, 1]);

  const handleDraw = () => {
    if (rolling || bet <= 0 || bet > balance) return;
    playTone(soundEnabled, 'spin');
    setRolling(true);
    setLastResult(null);

    window.setTimeout(() => {
      const drawn = Math.floor(Math.random() * 10);
      const numColor = getNumColor(drawn);
      const isBig = drawn >= 5;

      let multiplier = 0;
      if (pick.kind === 'number' && pick.value === drawn) {
        multiplier = 9;
      } else if (pick.kind === 'size') {
        if ((pick.value === 'big' && isBig) || (pick.value === 'small' && !isBig)) {
          multiplier = 2;
        }
      } else if (pick.kind === 'color') {
        if (pick.value === 'violet' && (drawn === 0 || drawn === 5)) {
          multiplier = 4.5;
        } else if (pick.value === 'green' && (drawn === 1 || drawn === 3 || drawn === 7 || drawn === 9)) {
          multiplier = 2;
        } else if (pick.value === 'green' && drawn === 5) {
          multiplier = 1.5;
        } else if (pick.value === 'red' && (drawn === 2 || drawn === 4 || drawn === 6 || drawn === 8)) {
          multiplier = 2;
        } else if (pick.value === 'red' && drawn === 0) {
          multiplier = 1.5;
        }
      }

      const payout = Number((bet * multiplier).toFixed(2));
      const won = payout > 0;
      playTone(soundEnabled, won ? 'win' : 'lose');

      setHistory((prev) => [drawn, ...prev.slice(0, 9)]);
      setLastResult({ num: drawn, won, payout });
      setRolling(false);

      const pickLabel =
        pick.kind === 'number'
          ? `Number ${pick.value}`
          : pick.kind === 'size'
          ? pick.value.toUpperCase()
          : pick.value.toUpperCase();
      onSettle(bet, payout, multiplier, `${game.title}: Picked ${pickLabel}, drew ${drawn} (${numColor})`);
    }, 650);
  };

  return (
    <div className="space-y-4">
      {/* Recent draws strip */}
      <div className="rounded-xl bg-[#16130D] border border-[#E8B548]/15 p-3">
        <div className="flex items-center justify-between text-xs text-[#A89F8D] mb-2">
          <span>Recent Results</span>
          <span className="font-mono tabular-nums text-[#E8B548]">Period #{202612090 + history.length}</span>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {history.map((n, idx) => {
            const c = getNumColor(n);
            const bg =
              c === 'green'
                ? 'bg-emerald-600'
                : c === 'red'
                ? 'bg-rose-600'
                : 'bg-purple-600';
            return (
              <div
                key={`${idx}-${n}`}
                className={`w-8 h-8 rounded-full ${bg} text-white font-bold text-sm flex items-center justify-center shrink-0 tabular-nums shadow`}
              >
                {n}
              </div>
            );
          })}
        </div>
      </div>

      {/* Drawn result display */}
      <div className="rounded-xl bg-[#1D1912] border border-[#E8B548]/20 p-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-[#A89F8D]">Draw Ball</div>
          <div className="text-sm font-semibold text-[#F5EFE2] mt-0.5">
            {rolling
              ? 'Drawing lucky ball...'
              : lastResult
              ? lastResult.won
                ? `Won ₹${formatINR(lastResult.payout)}!`
                : `Ball ${lastResult.num} (${lastResult.num >= 5 ? 'BIG' : 'SMALL'})`
              : 'Choose Color, Size, or Number'}
          </div>
        </div>
        <div
          className={`w-14 h-14 rounded-full flex items-center justify-center font-display text-3xl font-extrabold tabular-nums transition-transform ${
            rolling
              ? 'animate-spin bg-[#E8B548] text-[#261603]'
              : lastResult
              ? getNumColor(lastResult.num) === 'green'
                ? 'bg-emerald-500 text-white'
                : getNumColor(lastResult.num) === 'red'
                ? 'bg-rose-600 text-white'
                : 'bg-purple-600 text-white'
              : 'bg-[#2C261B] text-[#E8B548] border border-[#E8B548]/30'
          }`}
        >
          {rolling ? '•' : lastResult ? lastResult.num : '?'}
        </div>
      </div>

      {/* Color picks */}
      <div className="grid grid-cols-3 gap-2">
        {(
          [
            { id: 'green', label: 'Green 2x', cls: 'bg-emerald-600 hover:bg-emerald-500' },
            { id: 'violet', label: 'Violet 4.5x', cls: 'bg-purple-600 hover:bg-purple-500' },
            { id: 'red', label: 'Red 2x', cls: 'bg-rose-600 hover:bg-rose-500' },
          ] as const
        ).map((btn) => {
          const active = pick.kind === 'color' && pick.value === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              onClick={() => {
                playTone(soundEnabled, 'click');
                setPick({ kind: 'color', value: btn.id });
              }}
              className={`min-h-[44px] rounded-xl font-bold text-xs sm:text-sm text-white transition-all cursor-pointer ${btn.cls} ${
                active ? 'ring-2 ring-[#FCE39A] ring-offset-2 ring-offset-[#191610]' : 'opacity-85'
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      {/* Number grid 0-9 */}
      <div className="grid grid-cols-5 gap-2">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
          const active = pick.kind === 'number' && pick.value === num;
          const color = getNumColor(num);
          const ringColor =
            color === 'green'
              ? 'border-emerald-500/50 text-emerald-300'
              : color === 'red'
              ? 'border-rose-500/50 text-rose-300'
              : 'border-purple-400/60 text-purple-300';
          return (
            <button
              key={num}
              type="button"
              onClick={() => {
                playTone(soundEnabled, 'click');
                setPick({ kind: 'number', value: num });
              }}
              className={`h-11 rounded-xl border font-mono font-bold text-base tabular-nums transition-all cursor-pointer ${
                active
                  ? 'bg-[#E8B548] text-[#241403] border-[#FFF2BD] scale-105'
                  : `bg-[#211D15] hover:bg-[#2B251A] ${ringColor}`
              }`}
            >
              {num}
            </button>
          );
        })}
      </div>

      {/* Big / Small */}
      <div className="grid grid-cols-2 gap-2">
        {(
          [
            { id: 'big', label: 'Big (5–9) · 2x', cls: 'bg-amber-600/90 hover:bg-amber-500' },
            { id: 'small', label: 'Small (0–4) · 2x', cls: 'bg-sky-600/90 hover:bg-sky-500' },
          ] as const
        ).map((sz) => {
          const active = pick.kind === 'size' && pick.value === sz.id;
          return (
            <button
              key={sz.id}
              type="button"
              onClick={() => {
                playTone(soundEnabled, 'click');
                setPick({ kind: 'size', value: sz.id });
              }}
              className={`min-h-[44px] rounded-xl font-bold text-sm text-white transition-all cursor-pointer ${sz.cls} ${
                active ? 'ring-2 ring-[#FCE39A] ring-offset-2 ring-offset-[#191610]' : 'opacity-85'
              }`}
            >
              {sz.label}
            </button>
          );
        })}
      </div>

      {/* Bet chips & Draw CTA */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-1.5">
          {BET_CHIPS.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setBet(amt)}
              className={`px-3 py-2 rounded-lg text-xs font-mono font-bold tabular-nums transition-colors cursor-pointer ${
                bet === amt
                  ? 'bg-[#E8B548] text-[#261603]'
                  : 'bg-[#252017] text-[#D7CCB5] hover:bg-[#312A1E]'
              }`}
            >
              ₹{amt}
            </button>
          ))}
        </div>
        <button
          type="button"
          disabled={rolling || bet > balance}
          onClick={handleDraw}
          className="flex-1 min-w-[140px] min-h-[46px] rounded-xl font-extrabold text-sm gold-gradient-btn disabled:opacity-45 cursor-pointer"
        >
          {bet > balance ? 'Low Balance' : rolling ? 'Drawing...' : `Play ₹${bet}`}
        </button>
      </div>
    </div>
  );
};
