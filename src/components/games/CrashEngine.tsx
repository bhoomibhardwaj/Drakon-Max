import React, { useEffect, useRef, useState } from 'react';
import { Rocket } from 'lucide-react';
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

export const CrashEngine: React.FC<EngineProps> = ({ game, balance, soundEnabled, onSettle }) => {
  const [bet, setBet] = useState(50);
  const [phase, setPhase] = useState<'idle' | 'flying' | 'crashed' | 'cashed'>('idle');
  const [multiplier, setMultiplier] = useState(1.0);
  const [crashPoint, setCrashPoint] = useState(1.0);
  const [history, setHistory] = useState<number[]>([2.45, 1.32, 6.81, 1.09, 3.14, 1.88]);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef(0);
  const crashTargetRef = useRef(2.0);
  const activeBetRef = useRef(50);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const startFlight = () => {
    if (phase === 'flying' || bet <= 0 || bet > balance) return;
    playTone(soundEnabled, 'spin');

    // Fair crash curve distribution (skewed realistic multiplier)
    const r = Math.random();
    const target = Math.max(1.08, Math.min(18, Number((0.97 / (1 - r * 0.94)).toFixed(2))));
    crashTargetRef.current = target;
    activeBetRef.current = bet;
    startTimeRef.current = performance.now();

    setPhase('flying');
    setMultiplier(1.0);
    setCrashPoint(target);

    const step = (now: number) => {
      const elapsedSec = (now - startTimeRef.current) / 1000;
      const current = Number(Math.pow(1.075, elapsedSec * 4.5).toFixed(2));
      if (current >= crashTargetRef.current) {
        setMultiplier(crashTargetRef.current);
        setPhase('crashed');
        setHistory((prev) => [crashTargetRef.current, ...prev.slice(0, 7)]);
        playTone(soundEnabled, 'lose');
        onSettle(
          activeBetRef.current,
          0,
          0,
          `${game.title}: Crashed at ${crashTargetRef.current.toFixed(2)}x`
        );
        return;
      }
      setMultiplier(current);
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const cashOut = () => {
    if (phase !== 'flying') return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const locked = multiplier;
    const payout = Number((activeBetRef.current * locked).toFixed(2));
    setPhase('cashed');
    setHistory((prev) => [locked, ...prev.slice(0, 7)]);
    playTone(soundEnabled, 'win');
    onSettle(
      activeBetRef.current,
      payout,
      locked,
      `${game.title}: Cashed out at ${locked.toFixed(2)}x`
    );
  };

  const progressPct = Math.min(100, ((multiplier - 1) / 5) * 100);

  return (
    <div className="space-y-4">
      {/* Previous multipliers */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {history.map((m, i) => (
          <span
            key={`${i}-${m}`}
            className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold tabular-nums shrink-0 ${
              m >= 2 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-[#262118] text-[#D7CCB5]'
            }`}
          >
            {m.toFixed(2)}x
          </span>
        ))}
      </div>

      {/* Flight viewport */}
      <div className="relative h-52 rounded-2xl overflow-hidden border border-[#E8B548]/25 bg-gradient-to-b from-[#0E182B] via-[#151D2B] to-[#1A1610] flex flex-col items-center justify-center">
        {/* Flight SVG trajectory */}
        <svg viewBox="0 0 320 180" className="absolute inset-0 w-full h-full opacity-80" aria-hidden="true">
          <defs>
            <linearGradient id="flightGlow" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#E8B548" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#F7D16B" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <path
            d={`M 16 164 Q ${16 + progressPct * 1.4} ${164 - progressPct * 0.3} ${24 + progressPct * 2.65} ${156 - progressPct * 1.25}`}
            fill="none"
            stroke={phase === 'crashed' ? '#EF4444' : '#F7D16B'}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d={`M 16 164 Q ${16 + progressPct * 1.4} ${164 - progressPct * 0.3} ${24 + progressPct * 2.65} ${156 - progressPct * 1.25} L ${24 + progressPct * 2.65} 164 Z`}
            fill="url(#flightGlow)"
          />
        </svg>

        <div className="relative z-10 text-center">
          <div className="inline-flex items-center justify-center mb-1">
            <Rocket
              className={`w-7 h-7 transition-transform ${
                phase === 'flying'
                  ? 'text-[#FCE39A] -rotate-12 scale-110'
                  : phase === 'crashed'
                  ? 'text-rose-500 rotate-90'
                  : 'text-[#E8B548]'
              }`}
            />
          </div>
          <div
            className={`font-mono text-5xl font-extrabold tabular-nums tracking-tight ${
              phase === 'crashed'
                ? 'text-rose-400'
                : phase === 'cashed'
                ? 'text-emerald-400'
                : 'gold-text-gradient'
            }`}
          >
            {multiplier.toFixed(2)}x
          </div>
          <div className="text-xs font-semibold mt-1 text-[#C8BEA8]">
            {phase === 'idle' && 'Launch and Cash Out before crash'}
            {phase === 'flying' && `Live Win: ₹${formatINR(activeBetRef.current * multiplier)}`}
            {phase === 'crashed' && `Flew away at ${crashPoint.toFixed(2)}x`}
            {phase === 'cashed' && `Cashed out ₹${formatINR(activeBetRef.current * multiplier)}!`}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {BET_CHIPS.map((amt) => (
            <button
              key={amt}
              type="button"
              disabled={phase === 'flying'}
              onClick={() => setBet(amt)}
              className={`px-3 py-2 rounded-lg text-xs font-mono font-bold tabular-nums cursor-pointer disabled:opacity-45 ${
                bet === amt
                  ? 'bg-[#E8B548] text-[#261603]'
                  : 'bg-[#252017] text-[#D7CCB5] hover:bg-[#312A1E]'
              }`}
            >
              ₹{amt}
            </button>
          ))}
        </div>

        {phase === 'flying' ? (
          <button
            type="button"
            onClick={cashOut}
            className="flex-1 min-w-[150px] min-h-[48px] rounded-xl font-extrabold text-sm bg-emerald-500 hover:bg-emerald-400 text-[#052414] shadow-lg transition-colors cursor-pointer"
          >
            Cash Out ₹{formatINR(activeBetRef.current * multiplier)}
          </button>
        ) : (
          <button
            type="button"
            disabled={bet > balance}
            onClick={startFlight}
            className="flex-1 min-w-[150px] min-h-[48px] rounded-xl font-extrabold text-sm gold-gradient-btn disabled:opacity-45 cursor-pointer"
          >
            {bet > balance ? 'Low Balance' : `Launch ₹${bet}`}
          </button>
        )}
      </div>
    </div>
  );
};
