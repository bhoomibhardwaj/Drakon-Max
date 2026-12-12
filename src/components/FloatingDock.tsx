import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Flame, Gift, Headphones, Send, Sparkles } from 'lucide-react';

interface FloatingDockProps {
  onLucky: () => void;
  onInvite: () => void;
  onTelegram: () => void;
  onDragon: () => void;
  onSupport: () => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({
  onLucky,
  onInvite,
  onTelegram,
  onDragon,
  onSupport,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  const items = [
    {
      label: 'LUCKY',
      bg: 'from-rose-500 to-amber-500',
      icon: <Sparkles className="w-4 h-4 text-white" />,
      onClick: onLucky,
    },
    {
      label: 'INVITE',
      bg: 'from-red-500 to-amber-400',
      icon: <Gift className="w-4 h-4 text-white" />,
      onClick: onInvite,
    },
    {
      label: 'TELEGRAM',
      bg: 'from-sky-400 to-blue-600',
      icon: <Send className="w-4 h-4 text-white -ml-0.5" />,
      onClick: onTelegram,
    },
    {
      label: 'DRAGON',
      bg: 'from-fuchsia-500 to-purple-700',
      icon: <Flame className="w-4 h-4 text-white" />,
      onClick: onDragon,
    },
    {
      label: 'SUPPORT',
      bg: 'from-amber-400 to-yellow-600',
      icon: <Headphones className="w-4 h-4 text-[#261603]" />,
      onClick: onSupport,
    },
  ];

  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex items-center">
      {/* Edge handle */}
      <button
        type="button"
        aria-label={collapsed ? 'Expand quick actions' : 'Collapse quick actions'}
        onClick={() => setCollapsed((c) => !c)}
        className="w-5 h-12 rounded-l-lg bg-[#221D14]/95 border border-r-0 border-[#E8B548]/30 text-[#E8B548] flex items-center justify-center shadow-lg cursor-pointer"
      >
        {collapsed ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
      </button>

      {!collapsed && (
        <div className="bg-[#1B1812]/95 backdrop-blur-md border border-r-0 border-[#E8B548]/30 rounded-l-2xl py-2 px-1.5 flex flex-col gap-2 shadow-[0_8px_28px_rgba(0,0,0,0.6)]">
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="group flex flex-col items-center gap-0.5 cursor-pointer"
            >
              <div
                className={`w-10 h-10 rounded-full bg-gradient-to-br ${item.bg} flex items-center justify-center shadow-md border border-white/25 group-hover:scale-105 transition-transform`}
              >
                {item.icon}
              </div>
              <span className="text-[8px] font-extrabold tracking-tight text-[#FCE39A] bg-[#2B2316] px-1.5 py-0.5 rounded-full leading-none -mt-2 border border-[#E8B548]/35">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
