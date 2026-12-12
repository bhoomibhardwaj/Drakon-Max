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

const BET_CHIPS = [10, 50, 100, 500];

export const K3DiceEngine: React.FC<EngineProps> = ({ game, balance, soundEnabled, onSettle }) => {
  const [bet, setBet] = useState(50);
  const [pick, setPick] = useState<'big' | 'small' | 'odd' | 'even'>('big');
  const [dice, setDice] = useState<[number, number, number]>([4, 5, 2]);
  const [rolling, setRolling] = useState(false);
  const [status, setStatus] = useState('Bet on the 3-Dice Sum (3–18)');

  const roll = () => {
    if (rolling || bet <= 0 || bet > balance) return;
    playTone(soundEnabled, 'spin');
    setRolling(true);
    window.setTimeout(() => {
      const d1 = 1 + Math.floor(Math.random() * 6);
      const d2 = 1 + Math.floor(Math.random() * 6);
      const d3 = 1 + Math.floor(Math.random() * 6);
      const sum = d1 + d2 + d3;
      setDice([d1, d2, d3]);
      setRolling(false);

      const won =
        (pick === 'big' && sum >= 11) ||
        (pick === 'small' && sum <= 10) ||
        (pick === 'odd' && sum % 2 === 1) ||
        (pick === 'even' && sum % 2 === 0);

      const mult = won ? 1.96 : 0;
      const payout = Number((bet * mult).toFixed(2));
      playTone(soundEnabled, won ? 'win' : 'lose');
      setStatus(won ? `Sum ${sum} — Won ₹${formatINR(payout)}!` : `Sum ${sum} (${sum >= 11 ? 'Big' : 'Small'}, ${sum % 2 ? 'Odd' : 'Even'})`);
      onSettle(bet, payout, mult, `${game.title}: Rolled ${d1}-${d2}-${d3} (Sum ${sum})`);
    }, 550);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-[#18140E] border border-[#E8B548]/20 p-5 text-center">
        <div className="flex items-center justify-center gap-4 mb-3">
          {dice.map((val, idx) => (
            <div
              key={idx}
              className={`w-14 h-14 rounded-2xl bg-gradient-to-b from-[#FFFDF5] to-[#E6D1A5] text-[#281704] font-mono text-2xl font-extrabold flex items-center justify-center shadow-lg border-2 border-[#E8B548] ${
                rolling ? 'animate-bounce' : ''
              }`}
            >
              {val}
            </div>
          ))}
        </div>
        <div className="text-xs font-mono text-[#E8B548] tabular-nums">
          Total Sum: {dice[0] + dice[1] + dice[2]}
        </div>
        <div className="text-sm font-semibold text-[#F5EFE2] mt-1">{status}</div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {(
          [
            { id: 'big', label: 'Big (11–18) · 1.96x' },
            { id: 'small', label: 'Small (3–10) · 1.96x' },
            { id: 'odd', label: 'Odd Sum · 1.96x' },
            { id: 'even', label: 'Even Sum · 1.96x' },
          ] as const
        ).map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => {
              playTone(soundEnabled, 'click');
              setPick(opt.id);
            }}
            className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
              pick === opt.id
                ? 'bg-[#E8B548] text-[#261603] border-[#FFF2BD]'
                : 'bg-[#211D15] text-[#E6DCC6] border-[#E8B548]/15 hover:bg-[#2B251A]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {BET_CHIPS.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setBet(amt)}
              className={`px-3 py-2 rounded-lg text-xs font-mono font-bold tabular-nums cursor-pointer ${
                bet === amt ? 'bg-[#E8B548] text-[#261603]' : 'bg-[#252017] text-[#D7CCB5]'
              }`}
            >
              ₹{amt}
            </button>
          ))}
        </div>
        <button
          type="button"
          disabled={rolling || bet > balance}
          onClick={roll}
          className="flex-1 min-w-[140px] min-h-[46px] rounded-xl font-extrabold text-sm gold-gradient-btn disabled:opacity-45 cursor-pointer"
        >
          {bet > balance ? 'Low Balance' : rolling ? 'Rolling...' : `Roll ₹${bet}`}
        </button>
      </div>
    </div>
  );
};

export const CoinFlipEngine: React.FC<EngineProps> = ({ game, balance, soundEnabled, onSettle }) => {
  const [bet, setBet] = useState(50);
  const [choice, setChoice] = useState<'gold' | 'crown'>('gold');
  const [flipping, setFlipping] = useState(false);
  const [face, setFace] = useState<'gold' | 'crown'>('gold');
  const [msg, setMsg] = useState('Choose Gold Star or Royal Crown (1.96x)');

  const flip = () => {
    if (flipping || bet <= 0 || bet > balance) return;
    playTone(soundEnabled, 'spin');
    setFlipping(true);
    window.setTimeout(() => {
      const landed: 'gold' | 'crown' = Math.random() < 0.5 ? 'gold' : 'crown';
      const won = landed === choice;
      const mult = won ? 1.96 : 0;
      const payout = Number((bet * mult).toFixed(2));
      setFace(landed);
      setFlipping(false);
      playTone(soundEnabled, won ? 'win' : 'lose');
      setMsg(won ? `Landed ${landed.toUpperCase()} — Won ₹${formatINR(payout)}!` : `Landed ${landed.toUpperCase()} — Try again`);
      onSettle(bet, payout, mult, `${game.title}: Picked ${choice}, landed ${landed}`);
    }, 520);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-[#18140E] border border-[#E8B548]/20 p-6 flex flex-col items-center">
        <div
          className={`w-24 h-24 rounded-full flex items-center justify-center font-display text-3xl font-extrabold border-4 border-[#FEF08A] shadow-[0_0_28px_rgba(232,181,72,0.35)] transition-transform ${
            flipping ? 'animate-spin scale-110' : ''
          } ${
            face === 'gold'
              ? 'bg-gradient-to-br from-[#FCE39A] to-[#B45309] text-[#2B1702]'
              : 'bg-gradient-to-br from-[#F43F5E] to-[#881337] text-[#FFF5D1]'
          }`}
        >
          {face === 'gold' ? '★' : '♛'}
        </div>
        <div className="text-sm font-semibold text-[#F5EFE2] mt-3">{msg}</div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setChoice('gold')}
          className={`min-h-[46px] rounded-xl font-bold text-sm border cursor-pointer ${
            choice === 'gold'
              ? 'bg-[#E8B548] text-[#261603] border-[#FFF2BD]'
              : 'bg-[#211D15] text-[#E6DCC6] border-[#E8B548]/15'
          }`}
        >
          ★ Gold Star · 1.96x
        </button>
        <button
          type="button"
          onClick={() => setChoice('crown')}
          className={`min-h-[46px] rounded-xl font-bold text-sm border cursor-pointer ${
            choice === 'crown'
              ? 'bg-rose-600 text-white border-rose-300'
              : 'bg-[#211D15] text-[#E6DCC6] border-[#E8B548]/15'
          }`}
        >
          ♛ Royal Crown · 1.96x
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {BET_CHIPS.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setBet(amt)}
              className={`px-3 py-2 rounded-lg text-xs font-mono font-bold tabular-nums cursor-pointer ${
                bet === amt ? 'bg-[#E8B548] text-[#261603]' : 'bg-[#252017] text-[#D7CCB5]'
              }`}
            >
              ₹{amt}
            </button>
          ))}
        </div>
        <button
          type="button"
          disabled={flipping || bet > balance}
          onClick={flip}
          className="flex-1 min-w-[140px] min-h-[46px] rounded-xl font-extrabold text-sm gold-gradient-btn disabled:opacity-45 cursor-pointer"
        >
          {bet > balance ? 'Low Balance' : flipping ? 'Flipping...' : `Flip ₹${bet}`}
        </button>
      </div>
    </div>
  );
};

const SLOT_SYMBOLS = ['7️⃣', '👑', '💎', '🪙', '🍒', '⚡'];

export const SlotsEngine: React.FC<EngineProps> = ({ game, balance, soundEnabled, onSettle }) => {
  const [bet, setBet] = useState(50);
  const [reels, setReels] = useState<[string, string, string]>(['7️⃣', '👑', '7️⃣']);
  const [spinning, setSpinning] = useState(false);
  const [msg, setMsg] = useState('Match 2 symbols (1.8x) or 3 symbols (up to 15x)');

  const spin = () => {
    if (spinning || bet <= 0 || bet > balance) return;
    playTone(soundEnabled, 'spin');
    setSpinning(true);

    window.setTimeout(() => {
      const r1 = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
      const r2 = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
      const r3 = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
      setReels([r1, r2, r3]);
      setSpinning(false);

      let mult = 0;
      if (r1 === r2 && r2 === r3) {
        mult = r1 === '7️⃣' ? 15 : r1 === '👑' ? 10 : 6;
      } else if (r1 === r2 || r2 === r3 || r1 === r3) {
        mult = 1.8;
      }

      const payout = Number((bet * mult).toFixed(2));
      playTone(soundEnabled, payout > 0 ? 'win' : 'lose');
      setMsg(
        payout > 0
          ? `${r1} ${r2} ${r3} — Won ₹${formatINR(payout)} (${mult}x)!`
          : `${r1} ${r2} ${r3} — Spin again`
      );
      onSettle(bet, payout, mult, `${game.title}: Spun ${r1}${r2}${r3}`);
    }, 580);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-gradient-to-b from-[#2A2215] to-[#15120C] border-2 border-[#E8B548]/40 p-5 text-center">
        <div className="grid grid-cols-3 gap-2.5 max-w-[280px] mx-auto">
          {reels.map((sym, i) => (
            <div
              key={i}
              className={`h-20 rounded-xl bg-[#0F0D09] border border-[#E8B548]/35 flex items-center justify-center text-4xl shadow-inner ${
                spinning ? 'animate-pulse scale-95' : ''
              }`}
            >
              {sym}
            </div>
          ))}
        </div>
        <div className="text-sm font-semibold text-[#FCE39A] mt-3">{msg}</div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {BET_CHIPS.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setBet(amt)}
              className={`px-3 py-2 rounded-lg text-xs font-mono font-bold tabular-nums cursor-pointer ${
                bet === amt ? 'bg-[#E8B548] text-[#261603]' : 'bg-[#252017] text-[#D7CCB5]'
              }`}
            >
              ₹{amt}
            </button>
          ))}
        </div>
        <button
          type="button"
          disabled={spinning || bet > balance}
          onClick={spin}
          className="flex-1 min-w-[140px] min-h-[46px] rounded-xl font-extrabold text-sm gold-gradient-btn disabled:opacity-45 cursor-pointer"
        >
          {bet > balance ? 'Low Balance' : spinning ? 'Spinning...' : `Spin ₹${bet}`}
        </button>
      </div>
    </div>
  );
};
