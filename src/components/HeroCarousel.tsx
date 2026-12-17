import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DrakonMaxLogo } from './GameArtwork';

interface HeroCarouselProps {
  onAction: (action: 'activity' | 'jackpot' | 'wheel') => void;
}

const SLIDES = [
  {
    id: 'lucky-15',
    themeClass: 'hero-slide-lucky15',
    eyebrow: 'LUCKY 15-DAYS',
    subtitle: 'Cumulative Recharge Reward',
    amount: '₹507,777',
    cta: 'BONUS UP TO',
    action: 'activity' as const,
  },
  {
    id: 'super-jackpot',
    themeClass: 'hero-slide-jackpot',
    eyebrow: 'SUPER JACKPOT',
    subtitle: 'Instant Extra Multiplier Rewards',
    amount: '₹500.00',
    cta: 'CLAIM BONUS',
    action: 'jackpot' as const,
  },
  {
    id: 'lucky-wheel',
    themeClass: 'hero-slide-wheel',
    eyebrow: 'INVITE & SPIN',
    subtitle: 'Daily Lucky Cash Wheel Event',
    amount: '₹500 FREE',
    cta: 'SPIN NOW',
    action: 'wheel' as const,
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
    <div className="hero-carousel-card relative rounded-2xl overflow-hidden">
      <button
        type="button"
        onClick={() => onAction(slide.action)}
        className={`hero-slide-btn ${slide.themeClass} w-full text-left block relative min-h-[176px] sm:min-h-[214px] px-4 sm:px-7 py-4 sm:py-6 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F7D16B]`}
      >
        {/* Decorative radial light beams */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'repeating-conic-gradient(from 0deg at 74% 48%, rgba(255,244,180,0.28) 0deg 10deg, transparent 10deg 26deg)',
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-3">
          {/* Left Copy */}
          <div className="max-w-[62%] sm:max-w-[58%]">
            <div className="mb-1.5 scale-90 origin-left">
              <DrakonMaxLogo compact variant="banner" />
            </div>
            <div className="hero-eyebrow-text font-display italic font-extrabold text-xl sm:text-3xl tracking-tight leading-none">
              {slide.eyebrow}
            </div>
            <p className="hero-subtitle-text text-[11px] sm:text-sm font-semibold mt-0.5 leading-snug">
              {slide.subtitle}
            </p>
            <div className="hero-amount-text font-display font-extrabold text-3xl sm:text-5xl leading-none mt-1.5 tabular-nums">
              {slide.amount}
            </div>
            <div className="hero-cta-pill mt-2.5 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-extrabold tracking-wide uppercase">
              <span>{slide.cta}</span>
              <span aria-hidden="true">→</span>
            </div>
          </div>

          {/* Right Bespoke 3D-styled Calendar / Diamond / Wheel Graphic */}
          <div className="hero-art-stage w-[124px] h-[130px] sm:w-[180px] sm:h-[170px] shrink-0 flex items-center justify-center">
            {active === 0 ? (
              <svg viewBox="0 0 180 170" className="w-full h-full drop-shadow-[0_12px_20px_rgba(0,0,0,0.52)]" aria-hidden="true">
                <defs>
                  <linearGradient id="calTop" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FB7185" />
                    <stop offset="50%" stopColor="#F97316" />
                    <stop offset="100%" stopColor="#DC2626" />
                  </linearGradient>
                  <linearGradient id="calBody" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="65%" stopColor="#FEF3C7" />
                    <stop offset="100%" stopColor="#FDE68A" />
                  </linearGradient>
                  <radialGradient id="coinGrad" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#FFFBEB" />
                    <stop offset="48%" stopColor="#FACC15" />
                    <stop offset="100%" stopColor="#B45309" />
                  </radialGradient>
                  <linearGradient id="badge777" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="55%" stopColor="#4C1D95" />
                    <stop offset="100%" stopColor="#1E1B4B" />
                  </linearGradient>
                </defs>
                {/* Floating coins & sparkles */}
                <circle cx="24" cy="34" r="14.5" fill="url(#coinGrad)" stroke="#FFFBEB" strokeWidth="2.2" />
                <text x="24" y="40" textAnchor="middle" fill="#78350F" fontWeight="900" fontSize="14.5">₹</text>
                <circle cx="155" cy="126" r="16.5" fill="url(#coinGrad)" stroke="#FFFBEB" strokeWidth="2.2" />
                <text x="155" y="132.5" textAnchor="middle" fill="#78350F" fontWeight="900" fontSize="15.5">₹</text>
                <circle cx="156" cy="38" r="10.5" fill="url(#coinGrad)" stroke="#FFFBEB" strokeWidth="1.5" />
                <circle cx="144" cy="20" r="3.5" fill="#67E8F9" />
                <circle cx="18" cy="96" r="3" fill="#FDE047" />

                {/* Tilted 3D 15-DAYS calendar */}
                <g transform="translate(36, 18) rotate(8)">
                  <rect x="3" y="6" width="106" height="106" rx="18" fill="#4C1D95" opacity="0.48" />
                  <rect x="0" y="0" width="106" height="106" rx="18" fill="url(#calBody)" stroke="#FACC15" strokeWidth="3.2" />
                  <path d="M0 18C0 8 8 0 18 0H88C98 0 106 8 106 18V35H0V18Z" fill="url(#calTop)" />
                  <text x="53" y="23.5" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="14.5" fontFamily="Barlow Condensed" letterSpacing="0.8">15-DAYS</text>
                  <path d="M30 68L48 86L82 48" stroke="#10B981" strokeWidth="11.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <path d="M30 68L48 86L82 48" stroke="#A7F3D0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.65" />
                </g>

                {/* Mini 777 jewel badge */}
                <g transform="translate(24, 114)">
                  <rect width="78" height="35" rx="10" fill="url(#badge777)" stroke="#FACC15" strokeWidth="2.5" />
                  <text x="39" y="24.5" textAnchor="middle" fill="#FDE047" fontWeight="900" fontSize="20" fontFamily="Barlow Condensed">7 · 7 · 7</text>
                </g>
              </svg>
            ) : active === 1 ? (
              <svg viewBox="0 0 180 170" className="w-full h-full drop-shadow-[0_12px_20px_rgba(0,0,0,0.52)]" aria-hidden="true">
                <defs>
                  <linearGradient id="diaFacetL" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#E0F2FE" />
                    <stop offset="50%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>
                  <linearGradient id="diaFacetC" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="55%" stopColor="#67E8F9" />
                    <stop offset="100%" stopColor="#0284C7" />
                  </linearGradient>
                  <radialGradient id="jackpotBadge" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#FFFBEB" />
                    <stop offset="48%" stopColor="#FACC15" />
                    <stop offset="100%" stopColor="#EA580C" />
                  </radialGradient>
                </defs>
                <circle cx="90" cy="76" r="56" fill="#38BDF8" opacity="0.2" />
                <path d="M58 22H122L148 62L90 148L32 62Z" fill="url(#diaFacetL)" stroke="#E0F2FE" strokeWidth="3" strokeLinejoin="round" />
                <path d="M58 22H122L114 62H66Z" fill="#BAE6FD" opacity="0.85" />
                <path d="M66 62H114L90 148Z" fill="url(#diaFacetC)" opacity="0.88" />
                <path d="M32 62H148" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.85" />
                <circle cx="32" cy="34" r="4" fill="#FDE047" />
                <circle cx="152" cy="40" r="3.5" fill="#67E8F9" />
                <circle cx="136" cy="126" r="22" fill="url(#jackpotBadge)" stroke="#FFFBEB" strokeWidth="2.8" />
                <text x="136" y="133" textAnchor="middle" fill="#451A03" fontWeight="900" fontSize="17">12x</text>
              </svg>
            ) : (
              <svg viewBox="0 0 180 170" className="w-full h-full drop-shadow-[0_12px_20px_rgba(0,0,0,0.52)]" aria-hidden="true">
                <defs>
                  <linearGradient id="heroWheelGold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFFBEB" />
                    <stop offset="45%" stopColor="#FACC15" />
                    <stop offset="100%" stopColor="#B45309" />
                  </linearGradient>
                  <radialGradient id="heroWheelCenter" cx="40%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#FF9EC4" />
                    <stop offset="45%" stopColor="#F43F5E" />
                    <stop offset="100%" stopColor="#9F1239" />
                  </radialGradient>
                </defs>
                <circle cx="90" cy="84" r="64" fill="url(#heroWheelGold)" stroke="#FFFBEB" strokeWidth="2.5" />
                <path d="M90 84L90 26A58 58 0 0 1 140 55Z" fill="#06B6D4" />
                <path d="M90 84L140 55A58 58 0 0 1 140 113Z" fill="#FACC15" />
                <path d="M90 84L140 113A58 58 0 0 1 90 142Z" fill="#A855F7" />
                <path d="M90 84L90 142A58 58 0 0 1 40 113Z" fill="#10B981" />
                <path d="M90 84L40 113A58 58 0 0 1 40 55Z" fill="#FB923C" />
                <path d="M90 84L40 55A58 58 0 0 1 90 26Z" fill="#F43F5E" />
                <circle cx="90" cy="84" r="58" fill="none" stroke="#FFFBEB" strokeWidth="1.8" opacity="0.8" />
                <path d="M90 12L97 24H83Z" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.5" />
                <circle cx="90" cy="84" r="21" fill="#FDE047" stroke="#92400E" strokeWidth="2" />
                <circle cx="90" cy="84" r="18" fill="url(#heroWheelCenter)" stroke="#FFFBEB" strokeWidth="2" />
                <text x="90" y="89" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="12.5">₹500</text>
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
        className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/45 hover:bg-black/70 border border-white/25 text-[#FDE047] items-center justify-center transition-colors cursor-pointer"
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
        className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/45 hover:bg-black/70 border border-white/25 text-[#FDE047] items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Pagination dots */}
      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20">
        {SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => setActive(idx)}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              idx === active ? 'w-6 bg-[#FDE047] shadow-[0_0_8px_rgba(250,204,21,0.9)]' : 'w-1.5 bg-white/40 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
