import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DrakonMaxLogo } from './GameArtwork';

interface HeroCarouselProps {
  onAction: (action: 'activity' | 'jackpot' | 'wheel') => void;
}

const SLIDES = [
  {
    id: 'lucky-15',
    eyebrow: 'LUCKY 15-DAYS',
    subtitle: 'Cumulative Recharge Reward',
    amount: '₹507,777',
    cta: 'BONUS UP TO',
    action: 'activity' as const,
    bg: 'radial-gradient(circle at 75% 40%, #C66D1A 0%, #5B2B0A 46%, #1D140C 100%)',
  },
  {
    id: 'super-jackpot',
    eyebrow: 'SUPER JACKPOT',
    subtitle: 'Instant Extra Multiplier Rewards',
    amount: '₹500.00',
    cta: 'CLAIM BONUS',
    action: 'jackpot' as const,
    bg: 'radial-gradient(circle at 75% 40%, #9E5A14 0%, #3E2209 48%, #16120B 100%)',
  },
  {
    id: 'lucky-wheel',
    eyebrow: 'INVITE & SPIN',
    subtitle: 'Daily Lucky Cash Wheel Event',
    amount: '₹500 FREE',
    cta: 'SPIN NOW',
    action: 'wheel' as const,
    bg: 'radial-gradient(circle at 75% 40%, #B44B18 0%, #4A1F0A 48%, #17120D 100%)',
  },
];

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ onAction }) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const slide = SLIDES[active];

  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#E8B548]/25 shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
      <button
        type="button"
        onClick={() => onAction(slide.action)}
        className="w-full text-left block relative min-h-[172px] sm:min-h-[210px] px-4 sm:px-7 py-4 sm:py-6 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F7D16B]"
        style={{ background: slide.bg }}
      >
        {/* Subtle decorative light beams */}
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'repeating-conic-gradient(from 0deg at 72% 48%, rgba(255,220,120,0.22) 0deg 12deg, transparent 12deg 28deg)',
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-3">
          {/* Left Copy */}
          <div className="max-w-[62%] sm:max-w-[58%]">
            <div className="mb-1.5 scale-90 origin-left">
              <DrakonMaxLogo compact variant="banner" />
            </div>
            <div className="font-display italic font-extrabold text-xl sm:text-3xl tracking-tight leading-none text-[#FFE69A] drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]">
              {slide.eyebrow}
            </div>
            <p className="text-[11px] sm:text-sm font-semibold text-[#FDE8B4]/90 mt-0.5 leading-snug">
              {slide.subtitle}
            </p>
            <div className="font-display font-extrabold text-3xl sm:text-5xl leading-none mt-1.5 gold-text-gradient drop-shadow-[0_3px_8px_rgba(0,0,0,0.65)] tabular-nums">
              {slide.amount}
            </div>
            <div className="mt-2.5 inline-flex items-center px-3 py-1 rounded-full text-[10px] sm:text-xs font-extrabold tracking-wide uppercase gold-gradient-btn">
              {slide.cta}
            </div>
          </div>

          {/* Right Bespoke 3D-styled Calendar / Wheel / Trophy Graphic */}
          <div className="w-[120px] h-[126px] sm:w-[178px] sm:h-[168px] shrink-0 flex items-center justify-center">
            {active === 0 ? (
              <svg viewBox="0 0 180 170" className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.5)]" aria-hidden="true">
                <defs>
                  <linearGradient id="calTop" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F97316" />
                    <stop offset="100%" stopColor="#DC2626" />
                  </linearGradient>
                  <linearGradient id="calBody" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFFDF7" />
                    <stop offset="100%" stopColor="#FDE6B8" />
                  </linearGradient>
                  <linearGradient id="coinGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FEF08A" />
                    <stop offset="55%" stopColor="#EAB308" />
                    <stop offset="100%" stopColor="#B45309" />
                  </linearGradient>
                </defs>
                {/* Floating coins */}
                <circle cx="24" cy="36" r="14" fill="url(#coinGrad)" stroke="#FFFBEB" strokeWidth="2" />
                <text x="24" y="42" textAnchor="middle" fill="#78350F" fontWeight="900" fontSize="14">₹</text>
                <circle cx="154" cy="128" r="16" fill="url(#coinGrad)" stroke="#FFFBEB" strokeWidth="2" />
                <text x="154" y="134" textAnchor="middle" fill="#78350F" fontWeight="900" fontSize="15">₹</text>
                <circle cx="156" cy="40" r="10" fill="url(#coinGrad)" />

                {/* Tilted 15-DAYS calendar */}
                <g transform="translate(36, 18) rotate(8)">
                  <rect x="0" y="0" width="106" height="106" rx="16" fill="url(#calBody)" stroke="#F59E0B" strokeWidth="3" />
                  <path d="M0 16C0 7 7 0 16 0H90C99 0 106 7 106 16V34H0V16Z" fill="url(#calTop)" />
                  <text x="53" y="23" textAnchor="middle" fill="#FFF" fontWeight="900" fontSize="14" fontFamily="Barlow Condensed">15-DAYS</text>
                  {/* Big orange-gold checkmark */}
                  <path d="M30 68L48 86L82 48" stroke="#F59E0B" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </g>

                {/* Mini 777 badge at bottom */}
                <g transform="translate(26, 114)">
                  <rect width="74" height="34" rx="8" fill="#7C2D12" stroke="#FACC15" strokeWidth="2.5" />
                  <text x="37" y="24" textAnchor="middle" fill="#FEF08A" fontWeight="900" fontSize="20" fontFamily="Barlow Condensed">7 · 7 · 7</text>
                </g>
              </svg>
            ) : active === 1 ? (
              <svg viewBox="0 0 180 170" className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.5)]" aria-hidden="true">
                <path d="M90 18L142 62L90 148L38 62Z" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="3" />
                <path d="M90 18L116 62L90 148L64 62Z" fill="#7DD3FC" opacity="0.65" />
                <path d="M38 62H142" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.7" />
                <circle cx="136" cy="126" r="20" fill="#FACC15" stroke="#FEF9C3" strokeWidth="2.5" />
                <text x="136" y="133" textAnchor="middle" fill="#78350F" fontWeight="900" fontSize="17">12x</text>
              </svg>
            ) : (
              <svg viewBox="0 0 180 170" className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.5)]" aria-hidden="true">
                <circle cx="90" cy="84" r="60" fill="#B91C1C" stroke="#FACC15" strokeWidth="6" />
                <path d="M90 84L90 24A60 60 0 0 1 142 54Z" fill="#F59E0B" />
                <path d="M90 84L142 114A60 60 0 0 1 90 144Z" fill="#F59E0B" />
                <path d="M90 84L38 114A60 60 0 0 1 38 54Z" fill="#F59E0B" />
                <circle cx="90" cy="84" r="18" fill="#FFFBEB" stroke="#B45309" strokeWidth="4" />
                <text x="90" y="90" textAnchor="middle" fill="#92400E" fontWeight="900" fontSize="14">₹500</text>
              </svg>
            )}
          </div>
        </div>
      </button>

      {/* Prev / Next arrows for desktop usability */}
      <button
        type="button"
        aria-label="Previous banner"
        onClick={(e) => {
          e.stopPropagation();
          setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
        }}
        className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/45 hover:bg-black/70 text-[#F7D16B] items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        type="button"
        aria-label="Next banner"
        onClick={(e) => {
          e.stopPropagation();
          setActive((prev) => (prev + 1) % SLIDES.length);
        }}
        className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/45 hover:bg-black/70 text-[#F7D16B] items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Pagination dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
        {SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => setActive(idx)}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              idx === active ? 'w-5 bg-[#F7D16B]' : 'w-1.5 bg-white/35 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
