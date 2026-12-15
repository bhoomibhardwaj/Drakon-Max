import React, { useState } from 'react';
import {
  BarChart3,
  Bot,
  CalendarClock,
  Check,
  ChevronRight,
  CircleDollarSign,
  Copy,
  FileSpreadsheet,
  FileText,
  Headphones,
  ListFilter,
  Percent,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { UserState } from '../types/game';
import { formatINR } from '../utils/format';

interface PromotionAgencyViewProps {
  user: UserState;
  onClaimCommission: () => void;
  onSimulateInvite: () => void;
  onOpenSupport?: () => void;
}

type AgencyDrawerKey =
  | null
  | 'invite'
  | 'partner'
  | 'commission-dash'
  | 'salary'
  | 'agent-bot'
  | 'subordinate-data'
  | 'commission-detail'
  | 'rules'
  | 'agent-service'
  | 'rebate-ratio'
  | 'filter';

const REBATE_LEVELS = [
  { level: 'LV 0', teamCount: '0', teamBet: '₹0', lotteryRebate: '0.60%', miniRebate: '0.45%' },
  { level: 'LV 1', teamCount: '5', teamBet: '₹50,000', lotteryRebate: '0.70%', miniRebate: '0.50%' },
  { level: 'LV 2', teamCount: '15', teamBet: '₹200,000', lotteryRebate: '0.80%', miniRebate: '0.55%' },
  { level: 'LV 3', teamCount: '35', teamBet: '₹600,000', lotteryRebate: '0.95%', miniRebate: '0.65%' },
  { level: 'LV 4', teamCount: '80', teamBet: '₹2,000,000', lotteryRebate: '1.15%', miniRebate: '0.80%' },
  { level: 'LV 5', teamCount: '180', teamBet: '₹5,000,000', lotteryRebate: '1.40%', miniRebate: '1.00%' },
];

const SAMPLE_SUBORDINATES = [
  { uid: 'UID 492811', tier: 'Direct (L1)', deposit: 1200, commission: 14.4, date: 'Today' },
  { uid: 'UID 492704', tier: 'Direct (L1)', deposit: 500, commission: 6.0, date: 'Yesterday' },
  { uid: 'UID 491882', tier: 'Team (L2)', deposit: 3400, commission: 20.4, date: '2 days ago' },
  { uid: 'UID 490512', tier: 'Team (L3)', deposit: 850, commission: 3.4, date: '3 days ago' },
];

export const PromotionAgencyView: React.FC<PromotionAgencyViewProps> = ({
  user,
  onClaimCommission,
  onSimulateInvite,
}) => {
  const [drawer, setDrawer] = useState<AgencyDrawerKey>(null);
  const [copiedType, setCopiedType] = useState<'link' | 'code' | null>(null);
  const [periodFilter, setPeriodFilter] = useState<'Yesterday' | 'This Week' | 'This Month'>('Yesterday');
  const [botConnected, setBotConnected] = useState(false);

  // Derive realistic live metrics seeded from the screenshot defaults + user's live referral activity
  const addedReferrals = Math.max(0, user.referrals - 6);
  const directRegistersToday = addedReferrals;
  const teamRegistersToday = addedReferrals > 0 ? addedReferrals * 2 : 0;
  const directDepositsToday = addedReferrals;
  const teamDepositsToday = addedReferrals > 0 ? addedReferrals : 0;
  const directDepositAmount = addedReferrals * 500;
  const teamDepositAmount = addedReferrals * 1200;

  const yesterdayCommission = Number((0.004 + addedReferrals * 12.5).toFixed(3));
  const thisWeekCommission = Number((0.014 + addedReferrals * 50).toFixed(3));
  const totalCommission = Number((1464.282 + addedReferrals * 50).toFixed(3));
  const totalDirectSubordinates = 5 + addedReferrals;
  const totalTeamSubordinates = 33 + addedReferrals * 2;

  const inviteUrl = `${window.location.origin}/?ref=${user.inviteCode}`;

  const handleCopy = (type: 'link' | 'code') => {
    const value = type === 'link' ? inviteUrl : user.inviteCode;
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedType(type);
    window.setTimeout(() => setCopiedType(null), 1800);
  };

  const menuRows: {
    key: AgencyDrawerKey;
    title: string;
    subtitle?: string;
    isNew?: boolean;
    icon: React.ReactNode;
    rightValue?: string;
  }[] = [
    {
      key: 'partner',
      title: 'Partner Reward',
      subtitle: 'Direct friends · recharge & Win Go rewards',
      isNew: true,
      icon: <BarChart3 className="w-4 h-4 text-[#F4C152]" />,
    },
    {
      key: 'commission-dash',
      title: 'Commission dashboard',
      isNew: true,
      icon: <BarChart3 className="w-4 h-4 text-[#F4C152]" />,
    },
    {
      key: 'salary',
      title: 'Salary dashboard',
      subtitle: 'Salary Data',
      isNew: true,
      icon: <CalendarClock className="w-4 h-4 text-[#F4C152]" />,
    },
    {
      key: 'agent-bot',
      title: 'Agent Bot',
      subtitle: 'Earnings · subordinates · payout — on Telegram',
      isNew: true,
      icon: <Bot className="w-4 h-4 text-[#F4C152]" />,
    },
    {
      key: 'subordinate-data',
      title: 'Subordinate data',
      icon: <FileSpreadsheet className="w-4 h-4 text-[#F4C152]" />,
    },
    {
      key: 'commission-detail',
      title: 'Commission detail',
      icon: <CircleDollarSign className="w-4 h-4 text-[#F4C152]" />,
    },
    {
      key: 'rules',
      title: 'Invitation rules',
      icon: <FileText className="w-4 h-4 text-[#F4C152]" />,
    },
    {
      key: 'agent-service',
      title: 'Agent line customer service',
      icon: <Headphones className="w-4 h-4 text-[#F4C152]" />,
    },
    {
      key: 'rebate-ratio',
      title: 'Rebate ratio',
      icon: <Percent className="w-4 h-4 text-[#F4C152]" />,
    },
  ];

  return (
    <div className="agency-page max-w-lg mx-auto pb-8 space-y-3.5">
      {/* Top Agency Title Bar */}
      <div className="relative flex items-center justify-center py-2">
        <h1 className="text-base sm:text-lg font-bold text-[#F5EFE2] tracking-wide">Agency</h1>
        <button
          type="button"
          aria-label="Filter commission period"
          onClick={() => setDrawer('filter')}
          className="absolute right-0 w-9 h-9 rounded-lg hover:bg-[#242017] text-[#E8B548] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ListFilter className="w-4 h-4" />
        </button>
      </div>

      {/* Golden Radial Hero Commission & Subordinates Card */}
      <div
        className="agency-commission-card rounded-2xl overflow-hidden border border-[#E8B548]/22 shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
        style={{
          background:
            'radial-gradient(ellipse 90% 42% at 50% 0%, rgba(218, 169, 64, 0.38) 0%, rgba(74, 57, 22, 0.35) 36%, #181511 72%)',
        }}
      >
        <div className="px-4 pt-6 pb-4 text-center">
          <div className="font-mono text-4xl sm:text-[42px] font-extrabold text-[#FFF6DC] tracking-tight tabular-nums leading-none">
            ₹
            {periodFilter === 'Yesterday'
              ? formatINR(yesterdayCommission, 3)
              : periodFilter === 'This Week'
              ? formatINR(thisWeekCommission, 3)
              : formatINR(totalCommission, 3)}
          </div>

          <button
            type="button"
            onClick={() => setDrawer('commission-detail')}
            className="mt-3 inline-flex items-center justify-center px-5 py-1.5 rounded-full text-xs font-extrabold tracking-tight gold-gradient-btn cursor-pointer"
          >
            {periodFilter === 'Yesterday'
              ? "Yesterday's total commission"
              : `${periodFilter}'s total commission`}
          </button>

          <p className="text-xs text-[#C7BFA9] mt-2.5">
            Upgrade the level to increase commission income
          </p>
        </div>

        {/* Direct vs Team Subordinates Box */}
        <div className="agency-stats-panel mx-3.5 mb-4 rounded-xl overflow-hidden bg-[#1D1A16] border border-[#E8B548]/18">
          {/* Split Golden Header */}
          <div
            className="agency-stats-heading grid grid-cols-2 text-center py-2.5 text-xs sm:text-[13px] font-extrabold text-[#2B1A04]"
            style={{
              background: 'linear-gradient(180deg, #FBE18D 0%, #DFA435 100%)',
            }}
          >
            <span>Direct subordinates</span>
            <span>Team subordinates</span>
          </div>

          {/* 4-Row Split Stats */}
          <div className="grid grid-cols-2 divide-x divide-[#E8B548]/15 py-3.5 px-2 text-center">
            {/* Direct Column */}
            <div className="space-y-3 px-2">
              <div>
                <div className="font-mono text-sm font-extrabold text-emerald-400 tabular-nums">
                  {directRegistersToday}
                </div>
                <div className="text-[11px] text-[#9A9182] mt-0.5">number of register</div>
              </div>
              <div>
                <div className="font-mono text-sm font-bold text-[#F5EFE2] tabular-nums">
                  {directDepositsToday}
                </div>
                <div className="text-[11px] text-[#9A9182] mt-0.5">Deposit number</div>
              </div>
              <div>
                <div className="font-mono text-sm font-bold text-[#F5EFE2] tabular-nums">
                  ₹{formatINR(directDepositAmount, 3)}
                </div>
                <div className="text-[11px] text-[#9A9182] mt-0.5">Deposit amount</div>
              </div>
              <div>
                <div className="font-mono text-sm font-bold text-[#F5EFE2] tabular-nums">
                  {directDepositsToday}
                </div>
                <div className="text-[11px] text-[#9A9182] mt-0.5 leading-snug">
                  Number of people making first deposit
                </div>
              </div>
            </div>

            {/* Team Column */}
            <div className="space-y-3 px-2">
              <div>
                <div className="font-mono text-sm font-extrabold text-emerald-400 tabular-nums">
                  {teamRegistersToday}
                </div>
                <div className="text-[11px] text-[#9A9182] mt-0.5">number of register</div>
              </div>
              <div>
                <div className="font-mono text-sm font-bold text-[#F5EFE2] tabular-nums">
                  {teamDepositsToday}
                </div>
                <div className="text-[11px] text-[#9A9182] mt-0.5">Deposit number</div>
              </div>
              <div>
                <div className="font-mono text-sm font-bold text-[#F5EFE2] tabular-nums">
                  ₹{formatINR(teamDepositAmount, 3)}
                </div>
                <div className="text-[11px] text-[#9A9182] mt-0.5">Deposit amount</div>
              </div>
              <div>
                <div className="font-mono text-sm font-bold text-[#F5EFE2] tabular-nums">
                  {teamDepositsToday}
                </div>
                <div className="text-[11px] text-[#9A9182] mt-0.5 leading-snug">
                  Number of people making first deposit
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* INVITATION LINK Primary Gold Pill CTA */}
      <button
        type="button"
        onClick={() => {
          handleCopy('link');
          setDrawer('invite');
        }}
        className="w-full min-h-[48px] rounded-full font-extrabold text-sm tracking-wide uppercase gold-gradient-btn shadow-[0_6px_22px_rgba(232,181,72,0.28)] cursor-pointer"
      >
        {copiedType === 'link' ? 'INVITATION LINK COPIED ✓' : 'INVITATION LINK'}
      </button>

      {/* Action Menu Rows Stack */}
      <div className="space-y-2.5">
        {menuRows.map((row) => (
          <button
            key={row.key}
            type="button"
            onClick={() => setDrawer(row.key)}
            className="w-full rounded-xl px-3.5 py-3 bg-[#1E1B16] hover:bg-[#26221B] border border-[#E8B548]/12 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#2C2518] border border-[#E8B548]/22 flex items-center justify-center shrink-0">
                {row.icon}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] sm:text-sm font-bold text-[#F4EEE1] truncate">
                    {row.title}
                  </span>
                  {row.isNew && (
                    <span className="px-1.5 py-0.5 rounded bg-rose-600 text-[9px] font-black tracking-wider text-white uppercase leading-none shrink-0">
                      NEW
                    </span>
                  )}
                </div>
                {row.subtitle && (
                  <p className="text-[11px] text-[#8E8677] truncate mt-0.5">{row.subtitle}</p>
                )}
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#7D7567] shrink-0" />
          </button>
        ))}

        {/* Quick Copy Invitation Code Row */}
        <div className="w-full rounded-xl px-3.5 py-3 bg-[#1E1B16] border border-[#E8B548]/12 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#2C2518] border border-[#E8B548]/22 flex items-center justify-center shrink-0">
              <Copy className="w-4 h-4 text-[#F4C152]" />
            </div>
            <span className="text-[13px] sm:text-sm font-bold text-[#F4EEE1] truncate">
              Copy invitation code
            </span>
          </div>
          <button
            type="button"
            onClick={() => handleCopy('code')}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#292318] hover:bg-[#352D1E] border border-[#E8B548]/25 text-xs font-mono font-bold text-[#FCE39A] cursor-pointer shrink-0"
          >
            <span>{user.inviteCode}</span>
            {copiedType === 'code' ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#E8B548]" />
            )}
          </button>
        </div>
      </div>

      {/* Bottom "promotion data" Summary Card */}
      <div className="rounded-2xl p-4 bg-[#1E1B15] border border-[#E8B548]/22 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#FDE047] to-[#D97706] text-[#281603] flex items-center justify-center shadow">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <h2 className="text-sm font-bold text-[#F5EFE2]">promotion data</h2>
          </div>
          {user.commissionBalance > 0 && (
            <button
              type="button"
              onClick={onClaimCommission}
              className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold gold-gradient-btn cursor-pointer"
            >
              Claim ₹{formatINR(user.commissionBalance)}
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-y-4 divide-x divide-[#E8B548]/15 text-center">
          <div className="px-2">
            <div className="font-mono text-base font-extrabold text-[#F5EFE2] tabular-nums">
              ₹{formatINR(thisWeekCommission, 3)}
            </div>
            <div className="text-[11px] text-[#8E8677] mt-0.5">This Week</div>
          </div>
          <div className="px-2">
            <div className="font-mono text-base font-extrabold text-[#F5EFE2] tabular-nums">
              ₹{formatINR(totalCommission, 3)}
            </div>
            <div className="text-[11px] text-[#8E8677] mt-0.5">Total commission</div>
          </div>
        </div>

        <div className="grid grid-cols-2 divide-x divide-[#E8B548]/15 text-center pt-1">
          <div className="px-2">
            <div className="font-mono text-base font-extrabold text-[#F5EFE2] tabular-nums">
              {totalDirectSubordinates}
            </div>
            <div className="text-[11px] text-[#8E8677] mt-0.5">direct subordinate</div>
          </div>
          <div className="px-2">
            <div className="font-mono text-base font-extrabold text-[#F5EFE2] tabular-nums">
              {totalTeamSubordinates}
            </div>
            <div className="text-[11px] text-[#8E8677] mt-0.5">Team subordinates (L2–L6)</div>
          </div>
        </div>
      </div>

      {/* INTERACTIVE DETAIL SHEET FOR ALL AGENCY ROWS */}
      {drawer && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setDrawer(null)}
        >
          <div
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-[#1A1711] border border-[#E8B548]/30 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3.5 bg-[#231E15] border-b border-[#E8B548]/15">
              <span className="font-bold text-sm text-[#FCE39A]">
                {drawer === 'invite' && 'Share Invitation Link'}
                {drawer === 'partner' && 'Partner Reward'}
                {drawer === 'commission-dash' && 'Commission Dashboard'}
                {drawer === 'salary' && 'Salary Dashboard'}
                {drawer === 'agent-bot' && 'Agent Bot · Telegram'}
                {drawer === 'subordinate-data' && 'Subordinate Data'}
                {drawer === 'commission-detail' && 'Commission Detail'}
                {drawer === 'rules' && 'Invitation Rules'}
                {drawer === 'agent-service' && 'Agent Line Customer Service'}
                {drawer === 'rebate-ratio' && 'Rebate Ratio'}
                {drawer === 'filter' && 'Commission Period Filter'}
              </span>
              <button
                type="button"
                aria-label="Close detail sheet"
                onClick={() => setDrawer(null)}
                className="w-8 h-8 rounded-full bg-[#15120C] text-[#C8BEA8] hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-3 text-xs text-[#D7CCB5]">
              {drawer === 'invite' && (
                <div className="space-y-3">
                  <p className="text-[#A89F8D]">
                    Share your personal Drakon Max agency link. Earn up to 6-tier team commissions and Win Go partner bonuses automatically.
                  </p>
                  <div className="p-3 rounded-xl bg-[#13100B] border border-[#E8B548]/20 font-mono text-[11px] text-[#FCE39A] break-all">
                    {inviteUrl}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy('link')}
                      className="min-h-[44px] rounded-xl font-extrabold gold-gradient-btn cursor-pointer"
                    >
                      {copiedType === 'link' ? 'Copied Link ✓' : 'Copy Link'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSimulateInvite();
                        setDrawer(null);
                      }}
                      className="min-h-[44px] rounded-xl font-bold bg-[#262118] hover:bg-[#322B1E] border border-[#E8B548]/30 text-[#FCE39A] cursor-pointer"
                    >
                      + Simulate Referral
                    </button>
                  </div>
                </div>
              )}

              {drawer === 'partner' && (
                <div className="space-y-2.5">
                  <div className="p-3.5 rounded-xl bg-[#221D15] border border-[#E8B548]/20">
                    <div className="font-bold text-[#FCE39A]">Direct Friend Recharge Milestone</div>
                    <p className="text-[#A89F8D] mt-1">
                      Invite friends who play Win Go or recharge to unlock instant ₹50 – ₹2,500 partner rewards.
                    </p>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#221D15] border border-[#E8B548]/15">
                    <div>
                      <div className="font-bold text-[#F5EFE2]">Available Partner Bonus</div>
                      <div className="font-mono text-sm font-bold text-[#FCE39A] mt-0.5 tabular-nums">
                        ₹{formatINR(user.commissionBalance)}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={user.commissionBalance <= 0}
                      onClick={onClaimCommission}
                      className="px-4 py-2 rounded-xl font-extrabold gold-gradient-btn disabled:opacity-45 cursor-pointer"
                    >
                      Claim
                    </button>
                  </div>
                </div>
              )}

              {drawer === 'commission-dash' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-xl bg-[#221D15] border border-[#E8B548]/15">
                      <div className="text-[11px] text-[#9A9182]">Claimable Now</div>
                      <div className="font-mono text-lg font-extrabold text-[#FCE39A] mt-1 tabular-nums">
                        ₹{formatINR(user.commissionBalance)}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#221D15] border border-[#E8B548]/15">
                      <div className="text-[11px] text-[#9A9182]">Lifetime Earned</div>
                      <div className="font-mono text-lg font-extrabold text-emerald-400 mt-1 tabular-nums">
                        ₹{formatINR(totalCommission)}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={user.commissionBalance <= 0}
                    onClick={onClaimCommission}
                    className="w-full min-h-[44px] rounded-xl font-extrabold gold-gradient-btn disabled:opacity-45 cursor-pointer"
                  >
                    Transfer ₹{formatINR(user.commissionBalance)} to Wallet
                  </button>
                </div>
              )}

              {drawer === 'salary' && (
                <div className="space-y-2.5">
                  <p className="text-[#A89F8D]">
                    Daily agency salary tiers based on active depositing subordinates:
                  </p>
                  {[
                    { active: '5 Active Players', salary: '₹300 / day' },
                    { active: '15 Active Players', salary: '₹1,200 / day' },
                    { active: '40 Active Players', salary: '₹3,800 / day' },
                    { active: '100 Active Players', salary: '₹12,000 / day' },
                  ].map((s) => (
                    <div
                      key={s.active}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#221D15] border border-[#E8B548]/15"
                    >
                      <span className="font-semibold text-[#F5EFE2]">{s.active}</span>
                      <span className="font-mono font-bold text-[#FCE39A]">{s.salary}</span>
                    </div>
                  ))}
                </div>
              )}

              {drawer === 'agent-bot' && (
                <div className="space-y-3 text-center py-2">
                  <div className="w-12 h-12 rounded-2xl bg-[#2A2214] border border-[#E8B548]/35 text-[#FCE39A] flex items-center justify-center mx-auto">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div className="font-bold text-sm text-[#F5EFE2]">Drakon Max Agent Bot Preview</div>
                  <p className="text-[#A89F8D]">
                    Preview the agent-bot connection flow. Add your own Telegram bot credentials before enabling a live integration.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBotConnected(true)}
                    className="w-full min-h-[44px] rounded-xl font-extrabold gold-gradient-btn cursor-pointer"
                  >
                    {botConnected ? 'Demo connection enabled ✓' : 'Preview bot connection'}
                  </button>
                </div>
              )}

              {drawer === 'subordinate-data' && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-[#9A9182] pb-1">
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#E8B548]" />
                      Total Network: {totalDirectSubordinates + totalTeamSubordinates}
                    </span>
                    <span>L1–L6 Active</span>
                  </div>
                  {SAMPLE_SUBORDINATES.map((sub) => (
                    <div
                      key={sub.uid}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#221D15] border border-[#E8B548]/15"
                    >
                      <div>
                        <div className="font-mono font-bold text-[#F5EFE2]">{sub.uid}</div>
                        <div className="text-[11px] text-[#9A9182]">
                          {sub.tier} · {sub.date}
                        </div>
                      </div>
                      <div className="text-right font-mono tabular-nums">
                        <div className="font-bold text-emerald-400">+₹{formatINR(sub.commission)}</div>
                        <div className="text-[10px] text-[#9A9182]">Dep ₹{sub.deposit}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {drawer === 'commission-detail' && (
                <div className="space-y-2">
                  {[
                    { label: 'Yesterday Settlement', amount: yesterdayCommission },
                    { label: 'This Week Total', amount: thisWeekCommission },
                    { label: 'Cumulative Lifetime', amount: totalCommission },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#221D15] border border-[#E8B548]/15"
                    >
                      <span className="text-[#E6DCC6] font-semibold">{item.label}</span>
                      <span className="font-mono font-bold text-[#FCE39A] tabular-nums">
                        ₹{formatINR(item.amount, 3)}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {drawer === 'rules' && (
                <ol className="space-y-2 list-decimal list-inside text-[#C8BEA8] leading-relaxed">
                  <li>There are 6 subordinate tiers (L1 direct + L2–L6 team) eligible for daily rebate settlement.</li>
                  <li>Commission rebates are calculated daily at 01:00 based on valid lottery, mini-game, and slot turnover.</li>
                  <li>Higher agency levels automatically unlock elevated rebate percentages across every game category.</li>
                  <li>Claimed commissions transfer directly to your main wallet balance with zero waiting period.</li>
                </ol>
              )}

              {drawer === 'agent-service' && (
                <div className="space-y-3 text-center py-2">
                  <div className="w-12 h-12 rounded-full bg-[#2A2214] border border-[#E8B548]/35 text-[#FCE39A] flex items-center justify-center mx-auto">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div className="font-bold text-sm text-[#F5EFE2]">Dedicated Agency Concierge</div>
                  <p className="text-[#A89F8D]">
                    Need custom salary tiers, promotional banners, or team settlement assistance? Our agency desk is online 24/7.
                  </p>
                  <button
                    type="button"
                    onClick={() => setDrawer(null)}
                    className="w-full min-h-[44px] rounded-xl font-extrabold gold-gradient-btn cursor-pointer"
                  >
                    Connect to Agent Support
                  </button>
                </div>
              )}

              {drawer === 'rebate-ratio' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse font-mono text-[11px] tabular-nums">
                    <thead>
                      <tr className="text-[#E8B548] border-b border-[#E8B548]/20">
                        <th className="py-2 pr-2">Level</th>
                        <th className="py-2 pr-2">Team</th>
                        <th className="py-2 pr-2">Lottery</th>
                        <th className="py-2">Mini</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8B548]/10">
                      {REBATE_LEVELS.map((r) => (
                        <tr key={r.level}>
                          <td className="py-2 pr-2 font-bold text-[#FCE39A]">{r.level}</td>
                          <td className="py-2 pr-2 text-[#D7CCB5]">{r.teamCount}</td>
                          <td className="py-2 pr-2 text-emerald-400">{r.lotteryRebate}</td>
                          <td className="py-2 text-amber-300">{r.miniRebate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {drawer === 'filter' && (
                <div className="space-y-2">
                  {(['Yesterday', 'This Week', 'This Month'] as const).map((period) => (
                    <button
                      key={period}
                      type="button"
                      onClick={() => {
                        setPeriodFilter(period);
                        setDrawer(null);
                      }}
                      className={`w-full min-h-[44px] rounded-xl px-4 font-bold text-left flex items-center justify-between cursor-pointer ${
                        periodFilter === period
                          ? 'gold-gradient-btn'
                          : 'bg-[#221D15] text-[#E6DCC6] border border-[#E8B548]/15'
                      }`}
                    >
                      <span>{period}</span>
                      {periodFilter === period && <Check className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
