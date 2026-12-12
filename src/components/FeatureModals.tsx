import React, { useState } from 'react';
import { Check, Crown, Diamond, Headphones, Megaphone, Send, Wallet, X } from 'lucide-react';
import { SUPER_JACKPOT_CARDS, VIP_TIERS } from '../data/catalog';
import { UserState } from '../types/game';
import { formatINR } from '../utils/format';
import { playTone } from '../utils/sound';

export type ActiveModalType =
  | null
  | 'daily-spin'
  | 'vip'
  | 'jackpot'
  | 'wallet'
  | 'announcement'
  | 'support'
  | 'telegram';

interface FeatureModalsProps {
  modal: ActiveModalType;
  user: UserState;
  onClose: () => void;
  onSpinDaily: (prize: number) => void;
  onClaimVip: (level: number, bonus: number) => void;
  onAddCredits: (amount: number) => void;
}

const SPIN_PRIZES = [25, 50, 100, 15, 250, 40, 500, 75];

export const FeatureModals: React.FC<FeatureModalsProps> = ({
  modal,
  user,
  onClose,
  onSpinDaily,
  onClaimVip,
  onAddCredits,
}) => {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [spinMsg, setSpinMsg] = useState<string | null>(null);
  const [supportSent, setSupportSent] = useState(false);
  const [supportText, setSupportText] = useState('');

  if (!modal) return null;

  const handleDailySpin = () => {
    if (spinning || user.dailySpinLeft <= 0) return;
    playTone(user.soundEnabled, 'spin');
    setSpinning(true);
    setSpinMsg(null);

    const prizeIdx = Math.floor(Math.random() * SPIN_PRIZES.length);
    const prize = SPIN_PRIZES[prizeIdx];
    const targetDeg = rotation + 1440 + (360 - prizeIdx * 45) - 22.5;
    setRotation(targetDeg);

    window.setTimeout(() => {
      setSpinning(false);
      playTone(user.soundEnabled, 'win');
      setSpinMsg(`Congratulations! You won ₹${formatINR(prize)} virtual bonus!`);
      onSpinDaily(prize);
    }, 2400);
  };

  const currentVip =
    [...VIP_TIERS].reverse().find((t) => user.vipXp >= t.xpRequired) || VIP_TIERS[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-[#1A1711] border border-[#E8B548]/30 shadow-2xl overflow-hidden max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 py-3.5 bg-[#231E15] border-b border-[#E8B548]/15">
          <div className="flex items-center gap-2 font-bold text-[#FCE39A]">
            {modal === 'daily-spin' && <span>Daily Lucky Spin</span>}
            {modal === 'vip' && (
              <>
                <Crown className="w-4 h-4 text-[#E8B548]" />
                <span>VIP Privileges</span>
              </>
            )}
            {modal === 'jackpot' && (
              <>
                <Diamond className="w-4 h-4 text-sky-400" />
                <span>Super Jackpot Pool</span>
              </>
            )}
            {modal === 'wallet' && (
              <>
                <Wallet className="w-4 h-4 text-[#E8B548]" />
                <span>Virtual Credits Vault</span>
              </>
            )}
            {modal === 'announcement' && (
              <>
                <Megaphone className="w-4 h-4 text-[#E8B548]" />
                <span>Platform Announcements</span>
              </>
            )}
            {modal === 'support' && (
              <>
                <Headphones className="w-4 h-4 text-[#E8B548]" />
                <span>24/7 Player Support</span>
              </>
            )}
            {modal === 'telegram' && (
              <>
                <Send className="w-4 h-4 text-sky-400" />
                <span>Drakon Max Official Community</span>
              </>
            )}
          </div>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#15120C] text-[#C8BEA8] hover:text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto space-y-4">
          {modal === 'daily-spin' && (
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="text-xs text-[#C8BEA8]">
                Daily Spins Remaining:{' '}
                <span className="font-mono font-bold text-[#FCE39A]">{user.dailySpinLeft}</span>
              </div>

              {/* Animated Wheel */}
              <div className="relative w-60 h-60 flex items-center justify-center">
                <div className="absolute -top-2 z-20 w-0 h-0 border-l-[10px] border-r-[10px] border-t-[18px] border-l-transparent border-r-transparent border-t-[#FCE39A] drop-shadow" />
                <div
                  className="w-56 h-56 rounded-full border-4 border-[#F7D16B] shadow-[0_0_28px_rgba(232,181,72,0.3)] relative overflow-hidden"
                  style={{
                    transform: `rotate(${rotation}deg)`,
                    transition: spinning ? 'transform 2.4s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
                    background:
                      'conic-gradient(#B91C1C 0deg 45deg, #D97706 45deg 90deg, #1E3A8A 90deg 135deg, #15803D 135deg 180deg, #9333EA 180deg 225deg, #B45309 225deg 270deg, #DC2626 270deg 315deg, #0F766E 315deg 360deg)',
                  }}
                >
                  {SPIN_PRIZES.map((val, idx) => (
                    <div
                      key={idx}
                      className="absolute inset-0 flex justify-center pt-4"
                      style={{ transform: `rotate(${idx * 45 + 22.5}deg)` }}
                    >
                      <span className="font-mono text-xs font-extrabold text-white drop-shadow">
                        ₹{val}
                      </span>
                    </div>
                  ))}
                  <div className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-[#1C1810] border-2 border-[#FCE39A] flex items-center justify-center font-display font-black text-sm text-[#FCE39A]">
                    SPIN
                  </div>
                </div>
              </div>

              {spinMsg && (
                <div className="text-xs font-semibold text-emerald-300 bg-emerald-950/50 border border-emerald-500/30 rounded-xl px-3 py-2 w-full">
                  {spinMsg}
                </div>
              )}

              <button
                type="button"
                disabled={spinning || user.dailySpinLeft <= 0}
                onClick={handleDailySpin}
                className="w-full min-h-[46px] rounded-xl font-extrabold text-sm gold-gradient-btn disabled:opacity-45 cursor-pointer"
              >
                {spinning
                  ? 'Spinning...'
                  : user.dailySpinLeft > 0
                  ? 'Spin Lucky Wheel'
                  : 'No Spins Left Today'}
              </button>
            </div>
          )}

          {modal === 'vip' && (
            <div className="space-y-3">
              <div className="rounded-xl p-4 bg-gradient-to-r from-[#3A2B11] via-[#281F10] to-[#1D1810] border border-[#E8B548]/40">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-[#C8BEA8]">Current Status</div>
                    <div className="font-display text-2xl font-extrabold text-[#FCE39A]">
                      VIP {currentVip.level} · {currentVip.name}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-[#C8BEA8]">Total XP</div>
                    <div className="font-mono font-bold text-sm text-[#F7D16B] tabular-nums">
                      {user.vipXp.toLocaleString()} XP
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-[#C8BEA8] mt-2">
                  Play any game in the lobby to earn VIP XP (1 XP per ₹1 played) and unlock instant level-up bonuses.
                </p>
              </div>

              <div className="space-y-2">
                {VIP_TIERS.map((tier) => {
                  const unlocked = user.vipXp >= tier.xpRequired;
                  const claimed = user.claimedVipLevels.includes(tier.level);
                  return (
                    <div
                      key={tier.level}
                      className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#221D15] border border-[#E8B548]/15"
                    >
                      <div>
                        <div className="text-sm font-bold text-[#F5EFE2]">
                          VIP {tier.level} · {tier.name}
                        </div>
                        <div className="text-[11px] text-[#A89F8D] font-mono">
                          Req {tier.xpRequired.toLocaleString()} XP · Rebate {tier.rebate}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={!unlocked || claimed}
                        onClick={() => onClaimVip(tier.level, tier.bonus)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 cursor-pointer ${
                          claimed
                            ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
                            : unlocked
                            ? 'gold-gradient-btn'
                            : 'bg-[#16130E] text-[#7D7463] border border-[#E8B548]/10'
                        }`}
                      >
                        {claimed ? 'Claimed' : `Claim ₹${tier.bonus}`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {modal === 'jackpot' && (
            <div className="space-y-3">
              <div className="rounded-xl p-4 bg-[#221D14] border border-[#E8B548]/25 text-center">
                <div className="text-xs text-[#C8BEA8]">Active Super Jackpot Bonus Cap</div>
                <div className="font-display text-4xl font-extrabold gold-text-gradient tabular-nums mt-0.5">
                  ₹500.00
                </div>
                <p className="text-xs text-[#A89F8D] mt-1">
                  Hit any 5x+ multiplier in Win Go, Crash, Hot Mines, or Slots to receive an automatic Super Jackpot bonus boost!
                </p>
              </div>
              <div className="space-y-2">
                {SUPER_JACKPOT_CARDS.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#211C14] border border-[#E8B548]/15"
                  >
                    <div>
                      <div className="text-sm font-bold text-[#F5EFE2]">{c.gameTitle}</div>
                      <div className="text-xs text-[#A89F8D]">Trigger multiplier {c.multiplier}</div>
                    </div>
                    <div className="font-mono font-bold text-sm text-[#FCE39A] tabular-nums">
                      ₹{formatINR(c.bonus)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {modal === 'wallet' && (
            <div className="space-y-4">
              <div className="rounded-xl p-4 bg-[#231E15] border border-[#E8B548]/25 text-center">
                <div className="text-xs text-[#A89F8D]">Available Virtual Balance</div>
                <div className="font-mono text-3xl font-extrabold text-[#FCE39A] tabular-nums mt-1">
                  ₹{formatINR(user.balance)}
                </div>
                <p className="text-[11px] text-[#9E9480] mt-1">
                  Free play-money simulation credits for instant gaming.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[500, 2000, 10000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => onAddCredits(amt)}
                    className="min-h-[48px] rounded-xl bg-[#262016] hover:bg-[#342B1D] border border-[#E8B548]/30 font-mono text-sm font-bold text-[#FCE39A] tabular-nums cursor-pointer"
                  >
                    +₹{amt.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>
            </div>
          )}

          {modal === 'announcement' && (
            <div className="space-y-2.5 text-xs text-[#D7CCB5] leading-relaxed">
              <div className="p-3 rounded-xl bg-[#221D15] border border-[#E8B548]/15">
                <div className="font-bold text-[#FCE39A] mb-1">Lucky 15-Days Cumulative Reward</div>
                Check in daily under the Activity tab to unlock up to ₹507,777 in cumulative milestone virtual rewards.
              </div>
              <div className="p-3 rounded-xl bg-[#221D15] border border-[#E8B548]/15">
                <div className="font-bold text-[#FCE39A] mb-1">New INOUT Originals Added</div>
                Play Limbo, AviaFly 2, Ballonix, Hot Mines, Chicken Road, and Chicken Coin right from the Lobby!
              </div>
              <div className="p-3 rounded-xl bg-[#221D15] border border-[#E8B548]/15">
                <div className="font-bold text-[#FCE39A] mb-1">Daily Lucky Wheel</div>
                Every player receives free daily spins and Get ₹500 cash wheel spins each day.
              </div>
            </div>
          )}

          {modal === 'support' && (
            <div className="space-y-3">
              <p className="text-xs text-[#C8BEA8]">
                Have a question about VIP tiers, games, or bonus events? Send a quick message below.
              </p>
              {supportSent ? (
                <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  Support ticket received! Our virtual desk has logged your note.
                </div>
              ) : (
                <>
                  <textarea
                    rows={3}
                    value={supportText}
                    onChange={(e) => setSupportText(e.target.value)}
                    placeholder="Describe how we can help..."
                    className="w-full rounded-xl bg-[#14110C] border border-[#E8B548]/25 p-3 text-xs text-[#F5EFE2] placeholder:text-[#7D7463] focus:outline-none focus:border-[#F7D16B]"
                  />
                  <button
                    type="button"
                    disabled={!supportText.trim()}
                    onClick={() => {
                      setSupportSent(true);
                      setSupportText('');
                    }}
                    className="w-full min-h-[44px] rounded-xl font-bold text-sm gold-gradient-btn disabled:opacity-45 cursor-pointer"
                  >
                    Send Message
                  </button>
                </>
              )}
            </div>
          )}

          {modal === 'telegram' && (
            <div className="text-center space-y-3 py-2">
              <div className="w-14 h-14 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 flex items-center justify-center mx-auto">
                <Send className="w-6 h-6" />
              </div>
              <div className="font-bold text-base text-[#F5EFE2]">Community links are not configured in this demo</div>
              <p className="text-xs text-[#A89F8D]">
                This community panel is a preview. Connect your own community URL before publishing.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[44px] rounded-xl font-bold text-sm gold-gradient-btn cursor-pointer"
              >
                Got It
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
