import React from 'react';
import { Volume2, VolumeX, Wallet, X } from 'lucide-react';
import { GameItem } from '../types/game';
import { formatBalance } from '../utils/format';
import { WinGoEngine } from './games/WinGoEngine';
import { CrashEngine } from './games/CrashEngine';
import { MinesEngine } from './games/MinesEngine';
import { CoinFlipEngine, K3DiceEngine, SlotsEngine } from './games/ArcadeEngines';

interface GamePlayModalProps {
  game: GameItem | null;
  balance: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenWallet: () => void;
  onClose: () => void;
  onSettle: (bet: number, payout: number, multiplier: number, summary: string) => void;
}

export const GamePlayModal: React.FC<GamePlayModalProps> = ({
  game,
  balance,
  soundEnabled,
  onToggleSound,
  onOpenWallet,
  onClose,
  onSettle,
}) => {
  if (!game) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="game-modal-shell w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-[#191610] border border-[#E8B548]/30 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="game-modal-header flex items-center justify-between px-4 py-3.5 bg-[#221D14] border-b border-[#E8B548]/15">
          <div>
            <h2 className="font-display text-xl font-extrabold tracking-wide text-[#FCE39A] leading-none">
              {game.title}
            </h2>
            <p className="text-[11px] text-[#A89F8D] mt-0.5">
              {game.subtitle || `${game.provider || 'Drakon Max'} · Virtual Credits Arena`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenWallet}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#15120C] border border-[#E8B548]/30 text-xs font-mono font-bold text-[#FCE39A] tabular-nums cursor-pointer"
            >
              <Wallet className="w-3.5 h-3.5 text-[#E8B548]" />
              ₹{formatBalance(balance)}
            </button>
            <button
              type="button"
              aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
              onClick={onToggleSound}
              className="w-9 h-9 rounded-full bg-[#15120C] text-[#D7CCB5] hover:text-[#FCE39A] flex items-center justify-center cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              type="button"
              aria-label="Close game"
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-[#15120C] text-[#D7CCB5] hover:text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Playable Area */}
        <div className="p-4 overflow-y-auto">
          {game.engine === 'wingo' && (
            <WinGoEngine
              game={game}
              balance={balance}
              soundEnabled={soundEnabled}
              onSettle={onSettle}
            />
          )}
          {game.engine === 'crash' && (
            <CrashEngine
              game={game}
              balance={balance}
              soundEnabled={soundEnabled}
              onSettle={onSettle}
            />
          )}
          {game.engine === 'mines' && (
            <MinesEngine
              game={game}
              balance={balance}
              soundEnabled={soundEnabled}
              onSettle={onSettle}
            />
          )}
          {game.engine === 'k3' && (
            <K3DiceEngine
              game={game}
              balance={balance}
              soundEnabled={soundEnabled}
              onSettle={onSettle}
            />
          )}
          {game.engine === 'coinflip' && (
            <CoinFlipEngine
              game={game}
              balance={balance}
              soundEnabled={soundEnabled}
              onSettle={onSettle}
            />
          )}
          {game.engine === 'slots' && (
            <SlotsEngine
              game={game}
              balance={balance}
              soundEnabled={soundEnabled}
              onSettle={onSettle}
            />
          )}
        </div>
      </div>
    </div>
  );
};
