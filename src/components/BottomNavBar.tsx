import React from 'react';
import { BottomTabKey } from '../types/game';

interface BottomNavBarProps {
  activeTab: BottomTabKey;
  onSelectTab: (tab: BottomTabKey) => void;
}

const GamepadIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg viewBox="0 0 36 28" className="w-7 h-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" aria-hidden="true">
    <defs>
      <linearGradient id="gpGold" x1="4" y1="2" x2="32" y2="26" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF4B8" />
        <stop offset="38%" stopColor="#F4BE42" />
        <stop offset="78%" stopColor="#C97D12" />
        <stop offset="100%" stopColor="#8A4B06" />
      </linearGradient>
      <linearGradient id="gpMuted" x1="4" y1="2" x2="32" y2="26" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#A6A096" />
        <stop offset="100%" stopColor="#6D6860" />
      </linearGradient>
    </defs>
    <path
      d="M9.5 4.5H26.5C30.8 4.5 34 8.2 34.4 13.2L35 20.4C35.3 23.6 32.8 25.8 30 25.2C27.9 24.7 26.5 22.8 25.2 20.6C24.5 19.5 23.4 19 22.1 19H13.9C12.6 19 11.5 19.5 10.8 20.6C9.5 22.8 8.1 24.7 6 25.2C3.2 25.8 0.7 23.6 1 20.4L1.6 13.2C2 8.2 5.2 4.5 9.5 4.5Z"
      fill={active ? 'url(#gpGold)' : 'url(#gpMuted)'}
      stroke={active ? '#FFE694' : '#8A847B'}
      strokeWidth="1"
    />
    {/* D-pad */}
    <path
      d="M10.2 9.4H12.2V11.8H14.6V13.8H12.2V16.2H10.2V13.8H7.8V11.8H10.2V9.4Z"
      fill={active ? '#5A3005' : '#26221B'}
    />
    {/* Action buttons */}
    <circle cx="24.5" cy="10.8" r="1.45" fill={active ? '#FFF7D1' : '#26221B'} />
    <circle cx="27.2" cy="13.2" r="1.45" fill={active ? '#FFF7D1' : '#26221B'} />
    <circle cx="24.5" cy="15.6" r="1.45" fill={active ? '#5A3005' : '#26221B'} />
    <circle cx="21.8" cy="13.2" r="1.45" fill={active ? '#5A3005' : '#26221B'} />
    {/* Gloss highlight */}
    {active && (
      <path d="M11 6.4H25" stroke="#FFFBE0" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
    )}
  </svg>
);

const GiftIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg viewBox="0 0 28 28" className={`w-6 h-6 ${active ? 'drop-shadow-[0_2px_6px_rgba(245,184,46,0.45)]' : ''}`} aria-hidden="true">
    <defs>
      <linearGradient id="giftGold" x1="3" y1="3" x2="25" y2="25" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF5BE" />
        <stop offset="48%" stopColor="#F4BE42" />
        <stop offset="100%" stopColor="#B86E0E" />
      </linearGradient>
    </defs>
    {/* Ribbon bow */}
    <path
      d="M14 9C11.5 9 8.2 7.8 8.2 5.7C8.2 4.3 9.4 3.4 10.7 3.8C12.3 4.3 13.4 6.5 14 9ZM14 9C16.5 9 19.8 7.8 19.8 5.7C19.8 4.3 18.6 3.4 17.3 3.8C15.7 4.3 14.6 6.5 14 9Z"
      fill={active ? '#FFF1A8' : '#8C877F'}
    />
    {/* Lid */}
    <rect x="3.5" y="9" width="21" height="4.5" rx="1.2" fill={active ? 'url(#giftGold)' : '#847F77'} stroke={active ? '#FFE999' : 'none'} strokeWidth="0.6" />
    {/* Box body */}
    <rect x="5" y="14.5" width="18" height="10" rx="1.6" fill={active ? 'url(#giftGold)' : '#7D7870'} stroke={active ? '#FFE285' : 'none'} strokeWidth="0.6" />
    {/* Vertical ribbon cutout */}
    <rect x="12.7" y="9" width="2.6" height="15.5" fill={active ? '#6B3B05' : '#1E1A13'} />
  </svg>
);

const DiamondIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg viewBox="0 0 28 28" className="w-6 h-6 drop-shadow-[0_2px_6px_rgba(245,184,46,0.35)]" aria-hidden="true">
    <defs>
      <linearGradient id="diaGoldTop" x1="4" y1="4" x2="24" y2="12" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF7C8" />
        <stop offset="55%" stopColor="#F5BD3B" />
        <stop offset="100%" stopColor="#C87E10" />
      </linearGradient>
      <linearGradient id="diaGoldBody" x1="14" y1="10" x2="14" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFDF73" />
        <stop offset="52%" stopColor="#DF9216" />
        <stop offset="100%" stopColor="#8F4F06" />
      </linearGradient>
    </defs>
    {active ? (
      <>
        <path
          d="M7.5 5.5H20.5L25 11.2L14 23.8L3 11.2L7.5 5.5Z"
          fill="url(#diaGoldBody)"
          stroke="#FFE89E"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M7.5 5.5H20.5L25 11.2H3L7.5 5.5Z" fill="url(#diaGoldTop)" />
        <path d="M10.2 5.5L8.8 11.2L14 23.8L19.2 11.2L17.8 5.5" fill="none" stroke="#FFF4B8" strokeWidth="1" opacity="0.75" />
        <path d="M8.8 11.2H19.2L14 21.6L8.8 11.2Z" fill="#FFF2A8" opacity="0.32" />
      </>
    ) : (
      <>
        <path
          d="M7.5 5.5H20.5L25 11.2L14 23.8L3 11.2L7.5 5.5Z"
          fill="none"
          stroke="#8A857C"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path d="M8.8 11.2H19.2L14 19.2L8.8 11.2Z" fill="#8A857C" opacity="0.7" />
      </>
    )}
  </svg>
);

const AccountIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg viewBox="0 0 28 28" className="w-6 h-6" aria-hidden="true">
    <defs>
      <radialGradient id="accGold" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFF0A8" />
        <stop offset="60%" stopColor="#E6AF38" />
        <stop offset="100%" stopColor="#A66710" />
      </radialGradient>
      <radialGradient id="accGray" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#9E9A92" />
        <stop offset="100%" stopColor="#6D6A64" />
      </radialGradient>
    </defs>
    <circle cx="14" cy="14" r="10.5" fill={active ? 'url(#accGold)' : 'url(#accGray)'} />
    {/* Subtle stylized reflection & icon marks */}
    <path d="M9.5 11.5C10.5 10 12 9.5 13 9.5" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" opacity="0.45" />
    <circle cx="11.5" cy="13.2" r="1.2" fill={active ? '#2B1803' : '#242019'} opacity="0.55" />
    <path
      d="M15.8 11.5L13.5 13.4L15.8 15.3"
      stroke={active ? '#2B1803' : '#DCD8CE'}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const HalfLuckyWheel: React.FC<{ active: boolean }> = ({ active }) => (
  <div className="relative w-[92px] h-[50px] overflow-visible flex items-end justify-center select-none pointer-events-none">
    <svg viewBox="0 0 116 62" className="bottom-wheel-svg w-[92px] h-[50px]" aria-hidden="true">
      <defs>
        <linearGradient id="wheelRim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="35%" stopColor="#FACC15" />
          <stop offset="72%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <radialGradient id="redHub" cx="42%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FF9EC4" />
          <stop offset="36%" stopColor="#F43F5E" />
          <stop offset="78%" stopColor="#BE123C" />
          <stop offset="100%" stopColor="#700B2B" />
        </radialGradient>
      </defs>

      {/* Outer 3D metallic gold arch */}
      <path d="M4 60 A54 54 0 0 1 112 60 Z" fill="url(#wheelRim)" stroke="#FEF08A" strokeWidth="1.8" />

      {/* Vivid multi-color jewel pie slices inside the upper wheel */}
      <g>
        <path d="M58 60 L12 60 A46 46 0 0 1 18.2 37 Z" fill="#F43F5E" />
        <path d="M58 60 L18.2 37 A46 46 0 0 1 35 20.2 Z" fill="#FACC15" />
        <path d="M58 60 L35 20.2 A46 46 0 0 1 58 14 Z" fill="#06B6D4" />
        <path d="M58 60 L58 14 A46 46 0 0 1 81 20.2 Z" fill="#A855F7" />
        <path d="M58 60 L81 20.2 A46 46 0 0 1 97.8 37 Z" fill="#10B981" />
        <path d="M58 60 L97.8 37 A46 46 0 0 1 104 60 Z" fill="#FB923C" />
      </g>

      {/* Specular glossy highlight arc */}
      <path d="M18 46 A42 42 0 0 1 98 46" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.32" strokeLinecap="round" />

      {/* Inner gold rim stroke */}
      <path d="M12 60 A46 46 0 0 1 104 60" fill="none" stroke="#FFFBEB" strokeWidth="1.4" opacity="0.85" />

      {/* Glowing gem studs around outer rim */}
      <circle cx="11" cy="44" r="2.5" fill="#67E8F9" stroke="#78350F" strokeWidth="0.9" />
      <circle cx="29" cy="21" r="2.5" fill="#F472B6" stroke="#78350F" strokeWidth="0.9" />
      <circle cx="87" cy="21" r="2.5" fill="#6EE7B7" stroke="#78350F" strokeWidth="0.9" />
      <circle cx="105" cy="44" r="2.5" fill="#FDE047" stroke="#78350F" strokeWidth="0.9" />
      {/* Top 12-o'clock crown pointer */}
      <path d="M58 1.5 L63.5 8.5 L58 15.5 L52.5 8.5 Z" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.3" />

      {/* Center Glossy Ruby Dome Hub with "GO" */}
      <circle cx="58" cy="59" r="20" fill="#FDE047" stroke="#92400E" strokeWidth="1.5" />
      <circle cx="58" cy="59" r="17" fill="url(#redHub)" stroke="#FFFBEB" strokeWidth="1.4" />
      <ellipse cx="58" cy="49" rx="9.5" ry="3.2" fill="#FFFFFF" opacity="0.45" />
      <text
        x="58"
        y="59.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontWeight="900"
        fontSize="11.5"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="0.6"
      >
        GO
      </text>

      {active && (
        <path d="M4 60 A54 54 0 0 1 112 60" fill="none" stroke="#FFFBEB" strokeWidth="2.4" opacity="0.88" />
      )}
    </svg>
  </div>
);

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="Primary bottom navigation"
      className="fixed bottom-0 inset-x-0 z-40 flex justify-center pointer-events-none"
    >
      <div
        className="pointer-events-auto mx-auto w-full max-w-[532px] rounded-t-[20px] border-t border-x border-[#E8B548]/25 shadow-[0_-8px_28px_rgba(0,0,0,0.68)] pb-[env(safe-area-inset-bottom)]"
        style={{
          background: 'linear-gradient(180deg, #272219 0%, #191610 100%)',
        }}
      >
        <div className="grid grid-cols-5 items-end h-[66px] max-w-xl mx-auto px-2">
          {/* Home */}
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex flex-col items-center justify-center h-full gap-1 cursor-pointer group focus-visible:outline-none"
          >
            <GamepadIcon active={activeTab === 'home'} />
            <span
              className={`text-[11px] leading-none transition-colors ${
                activeTab === 'home'
                  ? 'font-extrabold text-[#FBD76E]'
                  : 'font-medium text-[#9A907C] group-hover:text-[#D7CCB5]'
              }`}
            >
              Home
            </span>
            <span
              className={`h-[2.5px] rounded-full transition-all ${
                activeTab === 'home' ? 'w-5 bg-[#F8CB46]' : 'w-0 bg-transparent'
              }`}
            />
          </button>

          {/* Activity */}
          <button
            type="button"
            onClick={() => onSelectTab('activity')}
            className="flex flex-col items-center justify-center h-full gap-1 cursor-pointer group focus-visible:outline-none"
          >
            <GiftIcon active={activeTab === 'activity'} />
            <span
              className={`text-[11px] leading-none transition-colors ${
                activeTab === 'activity'
                  ? 'font-extrabold text-[#FBD76E]'
                  : 'font-medium text-[#9A907C] group-hover:text-[#D7CCB5]'
              }`}
            >
              Activity
            </span>
            <span
              className={`h-[2.5px] rounded-full transition-all ${
                activeTab === 'activity' ? 'w-5 bg-[#F8CB46]' : 'w-0 bg-transparent'
              }`}
            />
          </button>

          {/* Center Protruding Half-Wheel: Get ₹500 */}
          <button
            type="button"
            onClick={() => onSelectTab('wheel')}
            className="relative flex flex-col items-center justify-end h-full pb-1.5 cursor-pointer group focus-visible:outline-none"
          >
            <div className="bottom-wheel-orb-wrap absolute -top-[21px] left-1/2 -translate-x-1/2 transition-transform duration-150 group-hover:-translate-y-0.5 group-active:scale-95">
              <HalfLuckyWheel active={activeTab === 'wheel'} />
            </div>
            <span className="text-[11px] font-extrabold text-[#FFD23F] tracking-tight leading-none whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
              Get ₹500
            </span>
            <span
              className={`h-[2.5px] rounded-full mt-1 transition-all ${
                activeTab === 'wheel' ? 'w-6 bg-[#F8CB46]' : 'w-0 bg-transparent'
              }`}
            />
          </button>

          {/* Promotion */}
          <button
            type="button"
            onClick={() => onSelectTab('promotion')}
            className="flex flex-col items-center justify-center h-full gap-1 cursor-pointer group focus-visible:outline-none"
          >
            <DiamondIcon active={activeTab === 'promotion'} />
            <span
              className={`text-[11px] leading-none transition-colors ${
                activeTab === 'promotion'
                  ? 'font-extrabold text-[#FBD76E]'
                  : 'font-medium text-[#9A907C] group-hover:text-[#D7CCB5]'
              }`}
            >
              Promotion
            </span>
            <span
              className={`h-[2.5px] rounded-full transition-all ${
                activeTab === 'promotion' ? 'w-5 bg-[#F8CB46]' : 'w-0 bg-transparent'
              }`}
            />
          </button>

          {/* Account */}
          <button
            type="button"
            onClick={() => onSelectTab('account')}
            className="flex flex-col items-center justify-center h-full gap-1 cursor-pointer group focus-visible:outline-none"
          >
            <AccountIcon active={activeTab === 'account'} />
            <span
              className={`text-[11px] leading-none transition-colors ${
                activeTab === 'account'
                  ? 'font-extrabold text-[#FBD76E]'
                  : 'font-medium text-[#9A907C] group-hover:text-[#D7CCB5]'
              }`}
            >
              Account
            </span>
            <span
              className={`h-[2.5px] rounded-full transition-all ${
                activeTab === 'account' ? 'w-5 bg-[#F8CB46]' : 'w-0 bg-transparent'
              }`}
            />
          </button>
        </div>
      </div>
    </nav>
  );
};
