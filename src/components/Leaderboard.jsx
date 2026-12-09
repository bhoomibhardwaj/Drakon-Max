import React, { useEffect, useMemo, useState } from 'react';
import Icon from './Icons.jsx';

// Fictional, points-only activity. Entries rotate locally; no real winners or payouts.
const DEMO_WINNERS = [
  { name: 'mem***1946', pts: 46642, avatar: '👩🏻‍🚀', tone: 'violet', game: 'Win Go' },
  { name: 'mem***6616', pts: 4003, avatar: '🧑🏽‍🎤', tone: 'blue', game: 'Win Go' },
  { name: 'mem***9222', pts: 4106, avatar: '👩🏽', tone: 'rose', game: 'Lucky Draw' },
  { name: 'mem***8166', pts: 2370, avatar: '🧔🏻‍♂️', tone: 'gold', game: 'Win Go' },
  { name: 'mem***9899', pts: 2085, avatar: '👩🏻‍🎨', tone: 'pink', game: 'Mega Spin' },
  { name: 'sky***0505', pts: 5280, avatar: '🧑🏼‍🚀', tone: 'cyan', game: 'Lucky Draw' },
  { name: 'zen***7821', pts: 3190, avatar: '👨🏾‍🎤', tone: 'blue', game: 'Win Go' },
  { name: 'lux***pro', pts: 8750, avatar: '👩🏼‍🚀', tone: 'rose', game: 'Mega Spin' },
  { name: 'nova***221', pts: 1560, avatar: '🧑🏻‍🎨', tone: 'gold', game: 'Win Go' },
  { name: 'max***067', pts: 6920, avatar: '👨🏻‍🚀', tone: 'violet', game: 'Lucky Draw' },
];

export default function Leaderboard() {
  const [offset, setOffset] = useState(0);
  const [period, setPeriod] = useState('Today');
  useEffect(() => {
    const timer = window.setInterval(() => setOffset((v) => (v + 1) % DEMO_WINNERS.length), 2600);
    return () => window.clearInterval(timer);
  }, []);
  const visible = useMemo(() => Array.from({ length: 5 }, (_, i) => DEMO_WINNERS[(offset + i) % DEMO_WINNERS.length]), [offset]);

  return (
    <section className="live-winners" aria-label="Demo winners activity">
      <div className="lw-glow" />
      <div className="lw-heading">
        <div className="lw-title-icon"><Icon name="trophy" size={21} /></div>
        <div className="lw-heading-copy"><span className="lw-eyebrow">DRAKON MAX · COMMUNITY</span><h3>Winning Information</h3><p>Rotating fictional demo activity · points only</p></div>
        <span className="lw-live"><i /> LIVE</span>
      </div>
      <div className="lw-tabs" role="group" aria-label="Activity period">
        {['Today', 'This week', 'All time'].map((item) => <button key={item} className={period === item ? 'active' : ''} onClick={() => { setPeriod(item); setOffset(item === 'Today' ? 0 : item === 'This week' ? 3 : 6); }}>{item}</button>)}
      </div>
      <div className="lw-list" aria-live="polite">
        {visible.map((p, i) => (
          <div className={`lw-row ${i === 0 ? 'featured' : ''}`} key={`${p.name}-${offset}`}>
            <div className={`lw-avatar ${p.tone}`} aria-hidden="true"><span>{p.avatar}</span><i /></div>
            <div className="lw-user"><b>{p.name}</b><small><span className="lw-game-dot" />{p.game} · Demo round</small></div>
            <div className="lw-result"><span className="lw-game-logo"><Icon name="sparkle" size={13} /></span><div><b>+{p.pts.toLocaleString('en-IN')}</b><small>bonus pts</small></div></div>
          </div>
        ))}
      </div>
      <div className="lw-foot"><span><Icon name="shield" size={13} /> Fictional activity feed</span><span>Points only · No cash prizes</span></div>
    </section>
  );
}
