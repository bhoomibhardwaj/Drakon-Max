import React from 'react';
import { GameItem } from '../types/game';

export const DrakonMaxLogo: React.FC<{ compact?: boolean; variant?: 'default' | 'header' | 'banner' }> = ({
  compact,
  variant = 'default',
}) => {
  const uid = React.useId().replace(/:/g, '');

  if (variant === 'header' || variant === 'banner') {
    const isBanner = variant === 'banner';
    return (
      <div className={`${isBanner ? 'drakon-banner-brand' : 'drakon-header-brand'} flex items-center gap-2 shrink-0 select-none`}>
        <span className={`${isBanner ? 'drakon-banner-emblem' : 'drakon-header-emblem'} relative flex items-center justify-center shrink-0`}>
          <svg width={compact ? 32 : 36} height={compact ? 32 : 36} viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <defs>
              <clipPath id={`drkBadgeClip-${uid}`}>
                <circle cx="32" cy="32" r="27.2" />
              </clipPath>
              <linearGradient id={`drkGoldRing-${uid}`} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF7C2" />
                <stop offset="28%" stopColor="#FACC15" />
                <stop offset="62%" stopColor="#EA8C14" />
                <stop offset="100%" stopColor="#92400E" />
              </linearGradient>
              <radialGradient id={`drkCosmos-${uid}`} cx="52%" cy="42%" r="60%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="40%" stopColor="#1D4ED8" />
                <stop offset="78%" stopColor="#0B1F6A" />
                <stop offset="100%" stopColor="#03071E" />
              </radialGradient>
              <radialGradient id={`drkEarth-${uid}`} cx="48%" cy="30%" r="62%">
                <stop offset="0%" stopColor="#67E8F9" />
                <stop offset="38%" stopColor="#0284C7" />
                <stop offset="100%" stopColor="#082F6E" />
              </radialGradient>
              <linearGradient id={`drkBlueScale-${uid}`} x1="12" y1="14" x2="48" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7DD3FC" />
                <stop offset="40%" stopColor="#0284C7" />
                <stop offset="78%" stopColor="#1D4ED8" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <linearGradient id={`drkGoldHorn-${uid}`} x1="10" y1="6" x2="40" y2="54" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF9D2" />
                <stop offset="36%" stopColor="#FDE047" />
                <stop offset="74%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#9A3412" />
              </linearGradient>
              <linearGradient id={`drkRoar-${uid}`} x1="36" y1="22" x2="48" y2="33" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7F1D1D" />
                <stop offset="55%" stopColor="#EF4444" />
                <stop offset="100%" stopColor="#FACC15" />
              </linearGradient>
              <linearGradient id={`drkRibbon-${uid}`} x1="12" y1="48" x2="52" y2="54" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7F1D1D" />
                <stop offset="50%" stopColor="#DC2626" />
                <stop offset="100%" stopColor="#7F1D1D" />
              </linearGradient>
            </defs>

            {/* Path 1: Outer black-trimmed gold emblem ring */}
            <path
              d="M32 2C15.43 2 2 15.43 2 32C2 48.57 15.43 62 32 62C48.57 62 62 48.57 62 32C62 15.43 48.57 2 32 2ZM32 5.4C46.69 5.4 58.6 17.31 58.6 32C58.6 46.69 46.69 58.6 32 58.6C17.31 58.6 5.4 46.69 5.4 32C5.4 17.31 17.31 5.4 32 5.4Z"
              fill={`url(#drkGoldRing-${uid})`}
              stroke="#451A03"
              strokeWidth="0.9"
            />

            {/* Path 2: Cosmic electric-blue backdrop */}
            <path
              d="M32 4.8C47.02 4.8 59.2 16.98 59.2 32C59.2 47.02 47.02 59.2 32 59.2C16.98 59.2 4.8 47.02 4.8 32C4.8 16.98 16.98 4.8 32 4.8Z"
              fill={`url(#drkCosmos-${uid})`}
            />

            <g clipPath={`url(#drkBadgeClip-${uid})`}>
              {/* Lightning / cosmic glow */}
              <path
                d="M7 33L14 28L11 36L19 31M49 14L53 19L50 22L57 25"
                stroke="#67E8F9"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.7"
              />
              <circle cx="49" cy="11.5" r="1.4" fill="#E0F9FF" />
              <circle cx="54" cy="16" r="0.9" fill="#BAE6FD" />

              {/* Glowing Earth globe */}
              <path
                d="M15 47C18 33 30 25 43 27C52 28.5 58 35 60 44L56 56H14L15 47Z"
                fill={`url(#drkEarth-${uid})`}
                stroke="#67E8F9"
                strokeWidth="1.1"
              />
              <path
                d="M27 32C30 30.5 34 31.5 35 34C32 36 28 37 26 35C25 34 25.8 32.6 27 32ZM41 31C46 31.5 51 35 53 39C49 41 44 40 41 37C39.5 35.5 39.5 31 41 31Z"
                fill="#4ADE80"
                opacity="0.9"
              />

              {/* Golden orbital swoosh + horizon sun flare */}
              <path
                d="M6 46C18 52 44 49 56 36C58.5 33.5 55.5 31 51 30.5C57.5 30.2 61 33.5 57.5 37.8C47 50.5 19 54 6 48Z"
                fill={`url(#drkGoldHorn-${uid})`}
                opacity="0.95"
              />
              <circle cx="50.5" cy="30.5" r="2.6" fill="#FFFBEB" />

              {/* Dragon golden dorsal spines */}
              <path
                d="M9 36L5.5 32L10.5 31L7.5 26L13 26L10.5 20.5L16.5 21.5L15 16L21.5 17.5L21 12.5L27 14.5L22 24L14 35Z"
                fill={`url(#drkGoldHorn-${uid})`}
                stroke="#78350F"
                strokeWidth="0.6"
                strokeLinejoin="round"
              />

              {/* Dragon armored blue neck & roaring head */}
              <path
                d="M11 39C12 27 19 17 28 13.5C33.5 11.4 39.5 11.5 44.5 14.2L49.5 17.2C51.2 18.2 51.6 20.2 49.8 21.2L44.5 21.8L41.5 21.2C44 22.8 46.8 25.8 46.2 28.4C45.7 30.4 43.2 30.2 41 28.2L36.5 24.4C35.2 23.3 33.6 24.4 32.8 26C30.8 29.8 29.2 33.8 28.5 38.5L11 39Z"
                fill={`url(#drkBlueScale-${uid})`}
                stroke="#082F49"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />

              {/* Dragon glowing inner mouth & fangs */}
              <path
                d="M37 20.8L49.2 20.8L45.2 28.4L36.8 24.2Z"
                fill={`url(#drkRoar-${uid})`}
              />
              <path
                d="M39.5 20.8L41 23.2L42.5 20.8L44.2 23.4L45.8 20.8L47.5 23.2L49 20.8M39 25.4L40.6 23.6L42.2 26.6L43.8 24.6L45.2 27.6"
                stroke="#FFFBEB"
                strokeWidth="1.05"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Dragon golden segmented belly plates */}
              <path
                d="M21 38C22 31.5 24.8 25.5 29.5 21.5L32.8 23.8C29 27.5 27.2 32.5 26.8 38Z"
                fill={`url(#drkGoldHorn-${uid})`}
                stroke="#92400E"
                strokeWidth="0.7"
              />

              {/* Dragon fiery eye & cyan brow scales */}
              <path
                d="M27.5 16.2L34.5 13.8L40 15.8L45.5 17.8"
                stroke="#7DD3FC"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M36.5 17.8L41.4 17.3L39.6 19.6Z"
                fill="#FF4500"
              />
              <circle cx="39.3" cy="18.3" r="0.85" fill="#FEF08A" />

              {/* Dragon twin swept golden horns */}
              <path
                d="M28.8 13.8C24.2 10.6 18.8 7.6 14 4.8C17.2 8.2 21.6 11.4 26.5 14.8ZM32.5 12.6C28.8 9.2 25 6.4 21 3.8C23.8 7 27.2 10 30.8 13.4Z"
                fill={`url(#drkGoldHorn-${uid})`}
                stroke="#78350F"
                strokeWidth="0.65"
                strokeLinejoin="round"
              />

              {/* Dragon blue-and-gold clawed forepaw */}
              <path
                d="M9.5 39C12 34 18 31.8 23.5 33.8C26.5 34.8 28.5 37.5 28.5 40.5L25 39.5L22.5 42L19 39.8L16 43L12.5 40.2L9.5 39Z"
                fill={`url(#drkBlueScale-${uid})`}
                stroke="#0C4A6E"
                strokeWidth="0.8"
                strokeLinejoin="round"
              />
              <path
                d="M12.5 39.8L10 45.2L14.5 41.2ZM18.6 39.4L18 45.8L21.4 40.5ZM24.2 38.6L26 44.2L27.6 39.5Z"
                fill={`url(#drkGoldHorn-${uid})`}
                stroke="#78350F"
                strokeWidth="0.55"
                strokeLinejoin="round"
              />

              {/* Crimson & gold bottom ribbon */}
              <path
                d="M12 46.5C22 49.5 42 49.5 52 46.5L49.5 52.2C40 54.6 24 54.6 14.5 52.2Z"
                fill={`url(#drkRibbon-${uid})`}
                stroke={`url(#drkGoldRing-${uid})`}
                strokeWidth="1.2"
                strokeLinejoin="round"
              />

              {/* Jeweled golden 3-point crown */}
              <path
                d="M23.5 46.2L21.5 37.5L27.2 41.2L32 34.8L36.8 41.2L42.5 37.5L40.5 46.2Z"
                fill={`url(#drkGoldHorn-${uid})`}
                stroke="#78350F"
                strokeWidth="0.8"
                strokeLinejoin="round"
              />
              <path d="M32 38.5L34 41.6L32 44.6L30 41.6Z" fill="#2563EB" stroke="#BAE6FD" strokeWidth="0.5" />
              <path d="M25.5 41.2L26.9 43L25.5 44.6L24.1 43Z" fill="#DC2626" stroke="#FECDD3" strokeWidth="0.4" />
              <path d="M38.5 41.2L39.9 43L38.5 44.6L37.1 43Z" fill="#DC2626" stroke="#FECDD3" strokeWidth="0.4" />

              {/* Bottom golden center star & laurel accents */}
              <path
                d="M32 54.2L33.1 56.4L35.5 56.7L33.7 58.3L34.2 60.6L32 59.5L29.8 60.6L30.3 58.3L28.5 56.7L30.9 56.4Z"
                fill="#FDE047"
              />
              <path
                d="M26 57.5C22 57 19 55.2 17 53M38 57.5C42 57 45 55.2 47 53"
                stroke="#FACC15"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </span>
        <span className="drakon-header-wordmark flex items-baseline gap-1 font-display italic font-extrabold tracking-tight leading-none">
          <span className={`${isBanner ? 'drakon-banner-word-main' : 'drakon-word-main'} text-[18px] sm:text-[20px]`}>DRAKON</span>
          <span className={`${isBanner ? 'drakon-banner-word-max' : 'drakon-word-max'} text-[13px] sm:text-[14px]`}>MAX</span>
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 shrink-0 select-none">
      <svg width={compact ? 26 : 30} height={compact ? 26 : 30} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="bcGold" x1="4" y1="3" x2="32" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF099" />
            <stop offset="50%" stopColor="#E9B23C" />
            <stop offset="100%" stopColor="#B87314" />
          </linearGradient>
          <linearGradient id="brandGold" x1="8" y1="6" x2="28" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#86EFAC" />
            <stop offset="100%" stopColor="#16A34A" />
          </linearGradient>
        </defs>
        <path d="M5 10L18 3L31 10V26L18 33L5 26V10Z" fill="#1D1912" stroke="url(#bcGold)" strokeWidth="2.2" />
        <path d="M10 25C15 22 13 18 17 15C17 18 21 17 23 12C28 18 24 26 18 28C14 29 11 27 10 25Z" fill="url(#bcGold)" />
        <path d="M17 24C19 21 20 19 20 17C23 21 21 25 17 26Z" fill="#1E160A" />
        <path d="M24 8L29 12L25 14L24 8Z" fill="url(#brandGold)" />
      </svg>
      <span
        className="font-display italic font-extrabold tracking-tight text-xl leading-none"
        style={{
          background: 'linear-gradient(180deg, #D9F99D 0%, #65D454 55%, #22A03D 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          filter: 'drop-shadow(0 1px 4px rgba(232, 181, 72, 0.32))',
        }}
      >
        DRAKON MAX
      </span>
    </div>
  );
};

export const LotteryArtwork: React.FC<{ artKey: string }> = ({ artKey }) => {
  switch (artKey) {
    case 'lottery-wingo':
      return (
        <svg viewBox="0 0 110 92" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="redBall" cx="32%" cy="26%" r="68%">
              <stop offset="0%" stopColor="#FF9EC4" />
              <stop offset="30%" stopColor="#FB3768" />
              <stop offset="72%" stopColor="#D61348" />
              <stop offset="100%" stopColor="#700B2B" />
            </radialGradient>
            <radialGradient id="greenBall" cx="32%" cy="26%" r="68%">
              <stop offset="0%" stopColor="#A7F3D0" />
              <stop offset="35%" stopColor="#4ADE80" />
              <stop offset="75%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#0E4A24" />
            </radialGradient>
            <radialGradient id="tealBall" cx="32%" cy="26%" r="68%">
              <stop offset="0%" stopColor="#99F6E4" />
              <stop offset="35%" stopColor="#2DD4BF" />
              <stop offset="75%" stopColor="#0D9488" />
              <stop offset="100%" stopColor="#0F4C47" />
            </radialGradient>
            <linearGradient id="wingoCrown" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF078" />
              <stop offset="55%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <ellipse cx="69" cy="81" rx="34" ry="7" fill="#4C0519" opacity="0.32" />
          {/* Crown on red 8 ball */}
          <path d="M60 21L66 9L74 17L82 9L88 21Z" fill="url(#wingoCrown)" stroke="#92400E" strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="72" cy="49" r="27" fill="url(#redBall)" />
          <ellipse cx="62" cy="34" rx="11" ry="5" transform="rotate(-24 62 34)" fill="#FFD1E6" opacity="0.45" />
          <circle cx="72" cy="49" r="12.5" fill="#FFE885" stroke="#F59E0B" strokeWidth="1.2" />
          <text x="72" y="54.5" textAnchor="middle" fill="#9F1239" fontWeight="900" fontSize="17" fontFamily="Barlow Condensed">8</text>
          <circle cx="41" cy="65" r="14.5" fill="url(#greenBall)" />
          <ellipse cx="36" cy="57" rx="5.5" ry="2.8" transform="rotate(-24 36 57)" fill="#D9F99D" opacity="0.52" />
          <text x="41" y="70" textAnchor="middle" fill="#FEF08A" fontWeight="900" fontSize="14">5</text>
          <circle cx="94" cy="70" r="13.5" fill="url(#tealBall)" />
          <ellipse cx="89" cy="62" rx="5" ry="2.5" transform="rotate(-24 89 62)" fill="#A5F3FC" opacity="0.52" />
          <text x="94" y="75" textAnchor="middle" fill="#FEF08A" fontWeight="900" fontSize="13">7</text>
        </svg>
      );
    case 'lottery-k3':
      return (
        <svg viewBox="0 0 110 92" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="pedestal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="diceFace" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF08A" />
              <stop offset="55%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <ellipse cx="64" cy="81" rx="39" ry="9" fill="#78350F" opacity="0.34" />
          <ellipse cx="64" cy="77" rx="36" ry="11" fill="url(#pedestal)" stroke="#FDE047" strokeWidth="1.2" opacity="0.95" />
          <g transform="translate(39, 19) rotate(-11)">
            <rect x="2" y="4" width="38" height="38" rx="10" fill="#9A3412" opacity="0.52" />
            <rect x="0" y="0" width="38" height="38" rx="10" fill="url(#diceFace)" stroke="#FDE047" strokeWidth="1.8" />
            <path d="M5 4H33" stroke="#FEF08A" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
            <circle cx="19" cy="19" r="5.5" fill="#E11D48" />
            <circle cx="10" cy="10" r="3" fill="#4C1D95" />
            <circle cx="28" cy="28" r="3" fill="#4C1D95" />
          </g>
          <g transform="translate(69, 34) rotate(13)">
            <rect x="2" y="3" width="30" height="30" rx="8" fill="#92400E" opacity="0.48" />
            <rect x="0" y="0" width="30" height="30" rx="8" fill="url(#diceFace)" stroke="#FDE047" strokeWidth="1.6" />
            <path d="M4 3.5H26" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
            <circle cx="9.5" cy="9.5" r="3" fill="#E11D48" />
            <circle cx="20.5" cy="9.5" r="3" fill="#E11D48" />
            <circle cx="9.5" cy="20.5" r="3" fill="#E11D48" />
            <circle cx="20.5" cy="20.5" r="3" fill="#E11D48" />
          </g>
        </svg>
      );
    case 'lottery-5d':
      return (
        <svg viewBox="0 0 110 92" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="purpleBall" cx="32%" cy="26%" r="70%">
              <stop offset="0%" stopColor="#F5D0FE" />
              <stop offset="32%" stopColor="#C084FC" />
              <stop offset="72%" stopColor="#9333EA" />
              <stop offset="100%" stopColor="#4C1D95" />
            </radialGradient>
            <radialGradient id="fiveDGreen" cx="32%" cy="26%" r="68%">
              <stop offset="0%" stopColor="#A7F3D0" />
              <stop offset="40%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#15803D" />
            </radialGradient>
            <radialGradient id="fiveDCoral" cx="32%" cy="26%" r="68%">
              <stop offset="0%" stopColor="#FECDD3" />
              <stop offset="40%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#BE123C" />
            </radialGradient>
          </defs>
          <ellipse cx="66" cy="79" rx="35" ry="9" fill="#4C1D95" opacity="0.34" />
          <circle cx="68" cy="46" r="27.5" fill="url(#purpleBall)" />
          <ellipse cx="57" cy="31" rx="11" ry="5" transform="rotate(-24 57 31)" fill="#F5D0FE" opacity="0.48" />
          <text x="68" y="54" textAnchor="middle" fill="#FEF08A" fontWeight="900" fontSize="22" fontFamily="Barlow Condensed">5D</text>
          <circle cx="38" cy="66" r="13.5" fill="url(#fiveDGreen)" />
          <ellipse cx="33" cy="59" rx="5" ry="2.5" transform="rotate(-24 33 59)" fill="#D9F99D" opacity="0.52" />
          <text x="38" y="71" textAnchor="middle" fill="#FEF08A" fontWeight="900" fontSize="13.5">9</text>
          <circle cx="93" cy="68" r="12.5" fill="url(#fiveDCoral)" />
          <ellipse cx="89" cy="61" rx="4.5" ry="2.2" transform="rotate(-24 89 61)" fill="#FBCFE8" opacity="0.52" />
          <text x="93" y="73" textAnchor="middle" fill="#FEF08A" fontWeight="900" fontSize="12.5">8</text>
        </svg>
      );
    case 'lottery-trx':
      return (
        <svg viewBox="0 0 110 92" className="w-full h-full" aria-hidden="true">
          <defs>
            <radialGradient id="trxBlue" cx="32%" cy="26%" r="68%">
              <stop offset="0%" stopColor="#A5F3FC" />
              <stop offset="32%" stopColor="#38BDF8" />
              <stop offset="72%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </radialGradient>
            <radialGradient id="trxAmber" cx="32%" cy="26%" r="68%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="40%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#B45309" />
            </radialGradient>
            <radialGradient id="trxViolet" cx="32%" cy="26%" r="68%">
              <stop offset="0%" stopColor="#E9D5FF" />
              <stop offset="40%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#6B21A8" />
            </radialGradient>
          </defs>
          <ellipse cx="68" cy="79" rx="34" ry="8.5" fill="#1E3A8A" opacity="0.34" />
          <circle cx="70" cy="48" r="26.5" fill="url(#trxBlue)" />
          <ellipse cx="59" cy="33" rx="10.5" ry="4.8" transform="rotate(-24 59 33)" fill="#BAE6FD" opacity="0.48" />
          <text x="70" y="55" textAnchor="middle" fill="#FEF08A" fontWeight="900" fontSize="21" fontFamily="Barlow Condensed">Trx</text>
          <circle cx="38" cy="64" r="13.5" fill="url(#trxAmber)" />
          <ellipse cx="33" cy="57" rx="5" ry="2.4" transform="rotate(-24 33 57)" fill="#FEF08A" opacity="0.52" />
          <path d="M38 56L45 65L38 72L31 65Z" fill="#FFF078" />
          <circle cx="94" cy="68" r="12.5" fill="url(#trxViolet)" />
          <ellipse cx="90" cy="61" rx="4.5" ry="2.2" transform="rotate(-24 90 61)" fill="#F5D0FE" opacity="0.52" />
          <text x="94" y="73" textAnchor="middle" fill="#FEF08A" fontWeight="900" fontSize="12.5">0</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 110 92" className="w-full h-full" aria-hidden="true">
          <circle cx="66" cy="50" r="25" fill="#EA580C" />
          <path d="M52 54L66 36L82 54H52Z" fill="#FDE047" />
        </svg>
      );
  }
};


const PREMIUM_GAME_ART: Record<string, string> = {
  // Use a distinct poster only when the artwork genuinely matches the game.
  // Games without a matching poster use their dedicated SVG illustration below.
  limbo: 'rocket-rush.webp',
  'sugar-daddy': 'joker-vivid.webp',
  'aviafly-2': 'rocket-vivid.webp',
  // Ballonix uses its balloon illustration below (no unrelated poster).
  'chicken-road': 'chicken-hero.webp',
  // Coin Flip uses its coin illustration below.

  // Mini games
  'hot-mines': 'mines-poster.webp',

  // Slots
  'fruit-love': 'fruit-love-poster.webp',
  'jokers-clash': 'jokers-clash-poster.webp',
  'mine-slot': 'mines-vivid.webp',
  'mine-slot-2': 'mines-poster.webp',

  // Fishing
  'fish-boom': 'fish-boom-poster.webp',
  'fish-road': 'fish-road-poster.webp',
  'frog-jump': 'frog-jump-poster.webp',
  'golden-shark': 'golden-shark.webp',
  'ocean-hunter': 'ice-fish-poster.webp',

  // Sports / other arcade games
  'sports-football': 'football-vivid.webp',
  'casino-blackjack': 'joker-clash.webp',
  'casino-roulette': 'plinko-poster.webp',
  'casino-baccarat': 'dice-vivid.webp',
  'casino-dragon': 'aztec-vivid.webp',
};

const GAME_ICON_ART: Record<string, string> = {
  'chicken-road-2': 'chicken-road-2.webp',
  'chicken-vegas': 'chicken-road-vegas.webp',
  'chicken-shoot': 'chicken-shoot.webp',
  'chicken-zombies': 'chicken-vs-zombies.webp',
  'drop-billionaire': 'drop-billionaire.webp',
  'forest-arrow': 'forest-arrow.webp',
  'goblin-tower': 'goblin-tower.webp',
  'hamster-run': 'hamster-run.webp',
};

const GENERATED_3D_ART: Record<string, string> = {
  ballonix: '/src/assets/images/ballonix_3d_art_1797416475421.jpg',
  'coin-flip': '/src/assets/images/coin_flip_3d_art_1797416475462.jpg',
  'chicken-coin': '/src/assets/images/chicken_coin_3d_art_1797416475951.jpg',
  'chicken-royal': '/src/assets/images/chicken_royal_3d_art_1797416476305.jpg',
  cryptos: '/src/assets/images/cryptos_3d_art_1797416476931.jpg',
  'sports-cricket': '/src/assets/images/cricket_pro_3d_art_1797416478342.jpg',
};

export const GameTileArtwork: React.FC<{ game: GameItem }> = ({ game }) => {
  const { artKey, title, subtitle, provider, accentFrom, accentTo, badgeText } = game;
  const generated3dArt = GENERATED_3D_ART[artKey];
  const premiumArt = PREMIUM_GAME_ART[artKey];
  const customGameArt = GAME_ICON_ART[artKey];
  const isPremiumPoster = Boolean(premiumArt?.endsWith('-poster.webp'));

  const renderIllustration = () => {
    switch (artKey) {
      case 'limbo':
        return (
          <svg viewBox="0 0 160 180" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="limboBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="55%" stopColor="#1D4ED8" />
                <stop offset="100%" stopColor="#0B256B" />
              </linearGradient>
            </defs>
            <rect width="160" height="180" fill="url(#limboBg)" />
            <circle cx="128" cy="34" r="18" fill="#60A5FA" opacity="0.35" />
            <circle cx="30" cy="48" r="10" fill="#93C5FD" opacity="0.3" />
            {/* Jetpack flames */}
            <path d="M62 104C56 122 65 135 80 144C95 135 104 122 98 104Z" fill="#F97316" />
            <path d="M69 104C66 116 72 125 80 132C88 125 94 116 91 104Z" fill="#FDE047" />
            {/* Character body in blue suit */}
            <ellipse cx="80" cy="86" rx="22" ry="26" fill="#1E293B" stroke="#E2E8F0" strokeWidth="2.5" />
            <circle cx="80" cy="52" r="20" fill="#FDBA74" stroke="#7C2D12" strokeWidth="2" />
            {/* Visor sunglasses */}
            <rect x="65" y="45" width="30" height="10" rx="5" fill="#0F172A" />
            <rect x="69" y="48" width="9" height="4" rx="2" fill="#38BDF8" />
            <rect x="82" y="48" width="9" height="4" rx="2" fill="#38BDF8" />
            {/* Gold bow tie */}
            <path d="M72 74L80 78L88 74L88 82L80 78L72 82Z" fill="#FACC15" />
          </svg>
        );
      case 'sugar-daddy':
        return (
          <svg viewBox="0 0 160 180" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="sugarBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F472B6" />
                <stop offset="55%" stopColor="#9333EA" />
                <stop offset="100%" stopColor="#3B0764" />
              </linearGradient>
            </defs>
            <rect width="160" height="180" fill="url(#sugarBg)" />
            {/* Floating lollipops & candies */}
            <circle cx="30" cy="36" r="14" fill="#FDE047" stroke="#EC4899" strokeWidth="4" />
            <circle cx="132" cy="40" r="12" fill="#38BDF8" stroke="#FFF" strokeWidth="3" />
            {/* Cool character */}
            <circle cx="80" cy="64" r="26" fill="#FED7AA" stroke="#581C87" strokeWidth="2.5" />
            <path d="M56 54C56 36 104 36 104 54Z" fill="#F8FAFC" />
            <rect x="58" y="56" width="20" height="11" rx="4" fill="#1E1B4B" stroke="#FACC15" strokeWidth="2" />
            <rect x="82" y="56" width="20" height="11" rx="4" fill="#1E1B4B" stroke="#FACC15" strokeWidth="2" />
            <path d="M68 76Q80 86 92 76" stroke="#9A3412" strokeWidth="3" fill="none" strokeLinecap="round" />
            {/* Gold chain */}
            <path d="M58 92Q80 112 102 92" stroke="#FACC15" strokeWidth="5" fill="none" strokeLinecap="round" />
            <circle cx="80" cy="105" r="8" fill="#FDE047" stroke="#B45309" strokeWidth="2" />
          </svg>
        );
      case 'aviafly-2':
      case 'avia-fly':
        return (
          <svg viewBox="0 0 160 180" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="aviaBg" x1="0" y1="0" x2="0.4" y2="1">
                <stop offset="0%" stopColor="#0EA5E9" />
                <stop offset="48%" stopColor="#6366F1" />
                <stop offset="82%" stopColor="#EC4899" />
                <stop offset="100%" stopColor="#F97316" />
              </linearGradient>
              <radialGradient id="aviaSun" cx="72%" cy="28%" r="46%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#FBBF24" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="aviaBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF8FA3" />
                <stop offset="45%" stopColor="#E11D48" />
                <stop offset="100%" stopColor="#881337" />
              </linearGradient>
              <linearGradient id="aviaWing" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="50%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
            </defs>
            <rect width="160" height="180" fill="url(#aviaBg)" />
            <rect width="160" height="180" fill="url(#aviaSun)" />
            {/* Volumetric sunlit clouds */}
            <ellipse cx="26" cy="116" rx="44" ry="18" fill="#FFFBEB" opacity="0.32" />
            <ellipse cx="132" cy="108" rx="46" ry="20" fill="#FFE4E6" opacity="0.28" />
            <ellipse cx="86" cy="136" rx="58" ry="18" fill="#FFFFFF" opacity="0.22" />
            {/* Glowing golden multiplier rings & trail */}
            <path d="M8 134Q68 112 128 38" stroke="#FEF08A" strokeWidth="4.5" strokeDasharray="7 4" fill="none" opacity="0.92" />
            <ellipse cx="38" cy="112" rx="14" ry="22" transform="rotate(-24 38 112)" fill="none" stroke="#FDE047" strokeWidth="3.5" opacity="0.7" />
            {/* 3D Biplane */}
            <g transform="translate(86, 68) rotate(-22)">
              <ellipse cx="0" cy="14" rx="34" ry="8" fill="#1E1B4B" opacity="0.28" />
              <rect x="-46" y="-22" width="92" height="13" rx="6.5" fill="url(#aviaWing)" stroke="#FFFBEB" strokeWidth="1.5" />
              <ellipse cx="0" cy="3" rx="38" ry="13" fill="url(#aviaBody)" stroke="#FECDD3" strokeWidth="1.6" />
              <ellipse cx="-6" cy="-1" rx="22" ry="5" fill="#FFFFFF" opacity="0.28" />
              <rect x="-36" y="10" width="72" height="9" rx="4.5" fill="url(#aviaWing)" stroke="#92400E" strokeWidth="1" />
              <path d="M-40 2L-52 -12L-34 -3Z" fill="#FB7185" stroke="#FFFBEB" strokeWidth="1.2" />
              <circle cx="38" cy="3" r="8" fill="#FDE047" stroke="#FFF" strokeWidth="1.5" />
              <ellipse cx="43" cy="3" rx="3" ry="22" fill="#E0F2FE" opacity="0.75" />
              <circle cx="-4" cy="-6" r="7" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.8" />
            </g>
            {/* Floating sparkles */}
            <circle cx="24" cy="40" r="3" fill="#FFFBEB" />
            <circle cx="136" cy="44" r="3.5" fill="#FDE047" />
            <circle cx="52" cy="84" r="2.5" fill="#67E8F9" />
          </svg>
        );
      case 'ballonix':
        return (
          <svg viewBox="0 0 160 180" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="balBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
            </defs>
            <rect width="160" height="180" fill="url(#balBg)" />
            <ellipse cx="28" cy="52" rx="24" ry="10" fill="#FFF" opacity="0.3" />
            <ellipse cx="136" cy="84" rx="26" ry="11" fill="#FFF" opacity="0.25" />
            {/* Hot air balloon */}
            <ellipse cx="82" cy="64" rx="36" ry="42" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <ellipse cx="82" cy="64" rx="18" ry="42" fill="#FACC15" />
            <path d="M68 104L74 118H90L96 104Z" fill="#78350F" />
            <rect x="72" y="116" width="20" height="14" rx="3" fill="#B45309" stroke="#FDE68A" strokeWidth="1.5" />
          </svg>
        );
      case 'chicken-road':
      case 'chicken-road-2':
      case 'chicken-vegas':
      case 'chicken-shoot':
      case 'chicken-zombies':
      case 'chicken-coin':
      case 'chicken-royal':
        return (
          <svg viewBox="0 0 160 180" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id={`chkBg-${artKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accentFrom} />
                <stop offset="100%" stopColor={accentTo} />
              </linearGradient>
            </defs>
            <rect width="160" height="180" fill={`url(#chkBg-${artKey})`} />
            {/* Flames / Coins / Road accents */}
            <circle cx="80" cy="78" r="48" fill="#FACC15" opacity="0.16" />
            <circle cx="30" cy="40" r="10" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
            <circle cx="132" cy="48" r="8" fill="#FDE047" stroke="#B45309" strokeWidth="2" />
            {/* Stylized heroic chicken mascot */}
            <ellipse cx="80" cy="92" rx="30" ry="26" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
            <circle cx="80" cy="58" r="24" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
            {/* Red comb */}
            <path d="M66 36C66 24 76 24 78 33C82 22 94 24 92 36Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.5" />
            {/* Eyes */}
            <circle cx="71" cy="54" r="4.5" fill="#0F172A" />
            <circle cx="89" cy="54" r="4.5" fill="#0F172A" />
            <circle cx="72.5" cy="52.5" r="1.5" fill="#FFF" />
            <circle cx="90.5" cy="52.5" r="1.5" fill="#FFF" />
            {/* Beak */}
            <path d="M72 62L88 62L80 74Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
            {/* Crown for royal/coin */}
            {(artKey === 'chicken-royal' || artKey === 'chicken-coin') && (
              <path d="M62 34L68 18L80 28L92 18L98 34Z" fill="#FACC15" stroke="#92400E" strokeWidth="1.5" />
            )}
          </svg>
        );
      case 'coin-flip':
        return (
          <svg viewBox="0 0 160 180" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="cfBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F43F5E" />
                <stop offset="100%" stopColor="#881337" />
              </linearGradient>
              <radialGradient id="goldCoin" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFF7C2" />
                <stop offset="55%" stopColor="#F5B82E" />
                <stop offset="100%" stopColor="#B45309" />
              </radialGradient>
            </defs>
            <rect width="160" height="180" fill="url(#cfBg)" />
            <circle cx="80" cy="70" r="46" fill="url(#goldCoin)" stroke="#FEF08A" strokeWidth="3.5" />
            <circle cx="80" cy="70" r="35" fill="none" stroke="#92400E" strokeWidth="2.5" strokeDasharray="5 3" />
            <path d="M80 42L87 60L106 60L91 71L96 89L80 78L64 89L69 71L54 60L73 60Z" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.5" />
          </svg>
        );
      case 'hot-mines':
        return (
          <svg viewBox="0 0 160 180" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="hmBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
            </defs>
            <rect width="160" height="180" fill="url(#hmBg)" />
            <rect x="26" y="22" width="108" height="92" rx="12" fill="#291A0D" stroke="#FDE68A" strokeWidth="2.5" />
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => {
                const isBomb = r === 1 && c === 1;
                const isGem = (r === 0 && c === 2) || (r === 2 && c === 0);
                return (
                  <g key={`${r}-${c}`} transform={`translate(${36 + c * 31}, ${32 + r * 26})`}>
                    <rect width="26" height="22" rx="5" fill={isBomb ? '#DC2626' : isGem ? '#15803D' : '#452A14'} />
                    {isBomb && <circle cx="13" cy="11" r="6" fill="#18181B" stroke="#FDE047" strokeWidth="1.5" />}
                    {isGem && <path d="M13 4L20 11L13 18L6 11Z" fill="#4ADE80" />}
                  </g>
                );
              })
            )}
          </svg>
        );
      case 'crash':
        return (
          <svg viewBox="0 0 160 180" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="crashBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="45%" stopColor="#1E3A8A" />
                <stop offset="85%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#DB2777" />
              </linearGradient>
              <radialGradient id="crashGlow" cx="62%" cy="42%" r="48%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.65" />
                <stop offset="55%" stopColor="#A855F7" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="rocketHull" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="52%" stopColor="#E0F2FE" />
                <stop offset="100%" stopColor="#64748B" />
              </linearGradient>
              <linearGradient id="rocketFlame" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#F97316" />
                <stop offset="55%" stopColor="#FACC15" />
                <stop offset="100%" stopColor="#FFFBEB" />
              </linearGradient>
            </defs>
            <rect width="160" height="180" fill="url(#crashBg)" />
            <rect width="160" height="180" fill="url(#crashGlow)" />
            {/* Cosmic planet & stars */}
            <circle cx="28" cy="36" r="16" fill="#A855F7" opacity="0.55" />
            <ellipse cx="28" cy="36" rx="26" ry="6" transform="rotate(-22 28 36)" fill="none" stroke="#67E8F9" strokeWidth="2.5" opacity="0.85" />
            <circle cx="132" cy="28" r="2.5" fill="#FFF" />
            <circle cx="142" cy="86" r="3" fill="#67E8F9" />
            <circle cx="48" cy="64" r="2" fill="#FDE047" />
            {/* Glowing ascending multiplier curve */}
            <path d="M12 128Q74 118 134 28" stroke="#22D3EE" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.35" />
            <path d="M12 128Q74 118 134 28" stroke="#FDE047" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            {/* 3D Rocket */}
            <g transform="translate(94, 58) rotate(-38)">
              <path d="M-24 -8L-56 0L-24 8Z" fill="url(#rocketFlame)" />
              <path d="M-24 -4L-42 0L-24 4Z" fill="#FFFBEB" />
              <path d="M-16 -12L-26 -24L-2 -12Z" fill="#F43F5E" stroke="#FDA4AF" strokeWidth="1.2" />
              <path d="M-16 12L-26 24L-2 12Z" fill="#F43F5E" stroke="#FDA4AF" strokeWidth="1.2" />
              <ellipse cx="2" cy="0" rx="30" ry="15" fill="url(#rocketHull)" stroke="#BAE6FD" strokeWidth="1.8" />
              <path d="M22 -12L44 0L22 12Z" fill="#E11D48" stroke="#FECDD3" strokeWidth="1.5" />
              <circle cx="6" cy="0" r="7.5" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="2.2" />
              <circle cx="4" cy="-2" r="2.5" fill="#FFFFFF" opacity="0.85" />
            </g>
          </svg>
        );
      case 'goblin-tower':
      case 'forest-arrow':
      case 'mine-slot':
      case 'mine-slot-2':
      case 'frog-jump':
        return (
          <svg viewBox="0 0 160 180" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id={`natBg-${artKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accentFrom} />
                <stop offset="100%" stopColor={accentTo} />
              </linearGradient>
            </defs>
            <rect width="160" height="180" fill={`url(#natBg-${artKey})`} />
            {artKey.startsWith('mine-slot') ? (
              <g transform="translate(80, 68) rotate(-35)">
                <rect x="-5" y="-12" width="10" height="62" rx="4" fill="#92400E" stroke="#451A03" strokeWidth="2" />
                <path d="M-36 -8Q0 -34 36 -8L28 4Q0 -14 -28 4Z" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
              </g>
            ) : artKey === 'forest-arrow' ? (
              <g>
                <circle cx="80" cy="68" r="36" fill="#FEF3C7" stroke="#DC2626" strokeWidth="8" />
                <circle cx="80" cy="68" r="18" fill="#DC2626" />
                <circle cx="80" cy="68" r="7" fill="#FACC15" />
                <line x1="30" y1="30" x2="80" y2="68" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
                <path d="M74 68L84 68L80 58Z" fill="#FACC15" />
              </g>
            ) : (
              <g>
                <circle cx="80" cy="70" r="34" fill="#4ADE80" stroke="#14532D" strokeWidth="3" />
                <circle cx="67" cy="54" r="9" fill="#FFF" stroke="#14532D" strokeWidth="2" />
                <circle cx="93" cy="54" r="9" fill="#FFF" stroke="#14532D" strokeWidth="2" />
                <circle cx="67" cy="54" r="4" fill="#0F172A" />
                <circle cx="93" cy="54" r="4" fill="#0F172A" />
                <path d="M64 78Q80 92 96 78" stroke="#14532D" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              </g>
            )}
          </svg>
        );
      case 'fish-boom':
      case 'fish-road':
      case 'golden-shark':
      case 'ocean-hunter':
        return (
          <svg viewBox="0 0 160 180" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id={`seaBg-${artKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accentFrom} />
                <stop offset="100%" stopColor={accentTo} />
              </linearGradient>
            </defs>
            <rect width="160" height="180" fill={`url(#seaBg-${artKey})`} />
            <circle cx="34" cy="34" r="7" fill="#FFF" opacity="0.35" />
            <circle cx="128" cy="48" r="10" fill="#FFF" opacity="0.25" />
            {/* Vibrant tropical fish */}
            <path d="M114 70L138 50L134 90Z" fill="#F97316" />
            <ellipse cx="76" cy="70" rx="38" ry="26" fill={artKey === 'fish-boom' ? '#A855F7' : '#FB923C'} stroke="#FFF" strokeWidth="2.5" />
            <path d="M68 45Q76 70 68 95" stroke="#FFFFFF" strokeWidth="6" fill="none" opacity="0.85" />
            <circle cx="56" cy="64" r="6.5" fill="#FFF" />
            <circle cx="54" cy="64" r="3.2" fill="#0F172A" />
          </svg>
        );
      case 'cryptos':
      case 'fruit-love':
      case 'jokers-clash':
      case 'hamster-run':
      case 'drop-billionaire':
        return (
          <svg viewBox="0 0 160 180" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id={`arcBg-${artKey}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={accentFrom} />
                <stop offset="100%" stopColor={accentTo} />
              </linearGradient>
            </defs>
            <rect width="160" height="180" fill={`url(#arcBg-${artKey})`} />
            {artKey === 'cryptos' ? (
              <g>
                <path d="M80 24L116 66L80 112L44 66Z" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="2.5" />
                <circle cx="96" cy="84" r="22" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2.5" />
                <text x="96" y="92" textAnchor="middle" fill="#FFF" fontWeight="900" fontSize="22">₿</text>
              </g>
            ) : artKey === 'jokers-clash' ? (
              <g>
                <rect x="44" y="28" width="72" height="88" rx="10" fill="#18181B" stroke="#FACC15" strokeWidth="2.5" />
                <path d="M52 54L66 36L80 54L94 36L108 54Z" fill="#EF4444" stroke="#FACC15" strokeWidth="1.5" />
                <text x="80" y="92" textAnchor="middle" fill="#FACC15" fontWeight="900" fontSize="34">♠</text>
              </g>
            ) : artKey === 'drop-billionaire' ? (
              <g>
                <path d="M80 25L30 62Q80 86 130 62Z" fill="#F97316" stroke="#FFEDD5" strokeWidth="3" />
                <path d="M30 62L80 130L130 62" fill="none" stroke="#FDE68A" strokeWidth="2.5" />
                <circle cx="80" cy="113" r="19" fill="#FBBF24" stroke="#92400E" strokeWidth="3" />
                <text x="80" y="121" textAnchor="middle" fill="#78350F" fontWeight="900" fontSize="23">$</text>
                <circle cx="37" cy="118" r="10" fill="#FACC15" stroke="#92400E" strokeWidth="2" />
                <circle cx="123" cy="119" r="10" fill="#FACC15" stroke="#92400E" strokeWidth="2" />
              </g>
            ) : artKey === 'hamster-run' ? (
              <g>
                <ellipse cx="80" cy="91" rx="42" ry="35" fill="#D6A06A" stroke="#78350F" strokeWidth="3" />
                <circle cx="54" cy="51" r="17" fill="#D6A06A" stroke="#78350F" strokeWidth="3" />
                <circle cx="106" cy="51" r="17" fill="#D6A06A" stroke="#78350F" strokeWidth="3" />
                <circle cx="54" cy="51" r="8" fill="#FBCFE8" />
                <circle cx="106" cy="51" r="8" fill="#FBCFE8" />
                <ellipse cx="80" cy="83" rx="25" ry="20" fill="#FFF7ED" />
                <circle cx="70" cy="78" r="4" fill="#1F2937" />
                <circle cx="90" cy="78" r="4" fill="#1F2937" />
                <ellipse cx="80" cy="90" rx="5" ry="4" fill="#F472B6" />
                <path d="M72 99Q80 106 88 99" stroke="#78350F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <path d="M35 135L18 148M125 135L142 148" stroke="#FDE68A" strokeWidth="5" strokeLinecap="round" />
              </g>
            ) : (
              <g>
                <circle cx="62" cy="78" r="22" fill="#EF4444" stroke="#FFF" strokeWidth="2" />
                <circle cx="98" cy="78" r="22" fill="#FACC15" stroke="#FFF" strokeWidth="2" />
                <path d="M62 56Q80 26 98 56" stroke="#4ADE80" strokeWidth="4" fill="none" />
              </g>
            )}
          </svg>
        );
      case 'sports-moto':
        return (
          <svg viewBox="0 0 160 180" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id="motoBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF5F1F" />
                <stop offset="48%" stopColor="#DC2626" />
                <stop offset="100%" stopColor="#3B0764" />
              </linearGradient>
              <radialGradient id="motoSpot" cx="55%" cy="46%" r="52%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.65" />
                <stop offset="55%" stopColor="#F97316" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#3B0764" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="motoFairing" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="45%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#B91C1C" />
              </linearGradient>
              <radialGradient id="motoWheel" cx="38%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#64748B" />
                <stop offset="55%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#090D16" />
              </radialGradient>
            </defs>
            <rect width="160" height="180" fill="url(#motoBg)" />
            <rect width="160" height="180" fill="url(#motoSpot)" />
            {/* Perspective speedway & motion streaks */}
            <path d="M0 116L160 88L160 180L0 180Z" fill="#1E1B4B" opacity="0.55" />
            <line x1="10" y1="54" x2="54" y2="50" stroke="#FEF08A" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
            <line x1="4" y1="74" x2="42" y2="70" stroke="#67E8F9" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
            <line x1="16" y1="94" x2="56" y2="90" stroke="#FDA4AF" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
            {/* 3D Racing Superbike */}
            <g transform="translate(84, 78) rotate(-10)">
              <ellipse cx="0" cy="34" rx="48" ry="9" fill="#090D16" opacity="0.55" />
              {/* Wheels */}
              <circle cx="-32" cy="18" r="20" fill="url(#motoWheel)" stroke="#38BDF8" strokeWidth="3" />
              <circle cx="-32" cy="18" r="10" fill="#0F172A" stroke="#FDE047" strokeWidth="2.5" />
              <circle cx="34" cy="14" r="19" fill="url(#motoWheel)" stroke="#38BDF8" strokeWidth="3" />
              <circle cx="34" cy="14" r="9" fill="#0F172A" stroke="#FDE047" strokeWidth="2.5" />
              {/* Exhaust flame */}
              <path d="M-44 6L-66 12L-44 18Z" fill="#38BDF8" />
              <path d="M-44 9L-58 12L-44 15Z" fill="#FFFFFF" />
              {/* Fairing & body */}
              <path d="M-36 8Q-10 -24 38 -8L48 10L-28 16Z" fill="url(#motoFairing)" stroke="#FFFBEB" strokeWidth="2" />
              <path d="M12 -15L36 -18L42 -5L16 -4Z" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.5" />
              {/* Racer helmet */}
              <circle cx="2" cy="-22" r="13" fill="#FFFFFF" stroke="#F43F5E" strokeWidth="2.5" />
              <path d="M2 -27Q15 -27 14 -18L4 -18Z" fill="#0F172A" />
              <circle cx="10" cy="-22" r="2" fill="#67E8F9" />
            </g>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 160 180" className="w-full h-full" aria-hidden="true">
            <defs>
              <linearGradient id={`defBg-${artKey}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={accentFrom} />
                <stop offset="100%" stopColor={accentTo} />
              </linearGradient>
            </defs>
            <rect width="160" height="180" fill={`url(#defBg-${artKey})`} />
            <circle cx="80" cy="68" r="34" fill="#FDE047" opacity="0.2" />
            <circle cx="80" cy="68" r="24" fill="#FACC15" stroke="#FEF9C3" strokeWidth="2.5" />
            <text x="80" y="77" textAnchor="middle" fill="#1E1B18" fontWeight="900" fontSize="24">★</text>
          </svg>
        );
    }
  };

  return (
    <div className="game-artwork-visual relative w-full h-full overflow-hidden rounded-xl select-none">
      {generated3dArt ? (
        <img
          src={generated3dArt}
          alt={`${title} colorful 3D game artwork`}
          className="premium-game-art absolute inset-0 w-full h-full object-cover"
          loading="lazy"
          draggable={false}
          referrerPolicy="no-referrer"
        />
      ) : customGameArt ? (
        <img
          src={`/assets/game-icons-3d/${customGameArt}`}
          alt={`${title} colorful 3D game artwork`}
          className="premium-game-art absolute inset-0 w-full h-full object-cover"
          loading="lazy"
          draggable={false}
        />
      ) : premiumArt ? (
        <img
          src={`/assets/premium-games/${premiumArt}`}
          alt={`${title} colorful 3D game artwork`}
          className="premium-game-art absolute inset-0 w-full h-full object-cover"
          loading="lazy"
          draggable={false}
        />
      ) : renderIllustration()}

      {/* Top badge (x1000 / BONUS) */}
      {badgeText && (
        <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md text-[10px] font-extrabold tracking-tight bg-[#F5C542] text-[#261503] shadow">
          {badgeText}
        </span>
      )}

      {/* Rich title scrim keeps each card's actual catalog title readable over the poster art. */}
      <div className={`absolute inset-x-0 bottom-0 pt-8 pb-2 px-1.5 flex flex-col items-center text-center ${isPremiumPoster ? 'premium-poster-title-overlay' : 'bg-gradient-to-t from-black/90 via-black/55 to-transparent'}`}>
        <span
          className="font-display font-extrabold uppercase leading-[0.95] tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
          style={{ fontSize: title.length > 13 ? '0.88rem' : '1.05rem' }}
        >
          {title}
        </span>
        {subtitle && (
          <span className="text-[9px] font-bold tracking-wider text-[#FDE047] uppercase mt-0.5">
            {subtitle}
          </span>
        )}
        {provider && (
          <span className="text-[8px] font-semibold tracking-widest text-white/65 uppercase mt-0.5">
            {provider}
          </span>
        )}
      </div>
    </div>
  );
};
