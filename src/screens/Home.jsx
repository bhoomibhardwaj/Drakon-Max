import React, { useMemo, useState } from 'react';
import BannerCarousel from '../components/BannerCarousel.jsx';
import CategoryTabs from '../components/CategoryTabs.jsx';
import GameRow from '../components/GameRow.jsx';
import GameCard from '../components/GameCard.jsx';
import Leaderboard from '../components/Leaderboard.jsx';
import Icon from '../components/Icons.jsx';
import DemoEarningsChart from '../components/DemoEarningsChart.jsx';
import TelegramCommunity from '../components/TelegramCommunity.jsx';
import { BANNERS, CATEGORIES, GAMES } from '../data.js';

export default function Home({ onOpen, onAction, goto }) {
  const [cat, setCat] = useState('all');
  const filtered = useMemo(() => GAMES.filter((g) => g.cat.includes(cat)), [cat]);
  const featured = [
    { id:'lotto-rapid', name:'WinGo', kind:'lottery', variant:'lotto-rapid', cat:['lottery'], tag:'LIVE', players:2144, a:'#ff526f', b:'#ffb52e', d:'#9b263f', shape:'wingo', blurb:'Colour, number and size prediction · 30-second rounds.' },
    { id:'lotto-classic', name:'K3', kind:'lottery', variant:'lotto-classic', cat:['lottery'], tag:'LIVE', players:3380, a:'#ff9d36', b:'#ffe16a', d:'#9b4d16', shape:'k3', blurb:'Triple dice results, sum and parity challenges.' },
    { id:'lotto-mega', name:'5D', kind:'lottery', variant:'lotto-mega', cat:['lottery'], tag:'LIVE', players:1902, a:'#b56bff', b:'#55caff', d:'#46218d', shape:'fiveD', blurb:'Five-digit draw with number and size selections.' },
    { id:'trx-wingo', name:'TRX WinGo', kind:'demo', cat:['lottery','popular'], tag:'NEW', players:1260, a:'#36d5ca', b:'#4c8dff', d:'#145b8c', shape:'trx', blurb:'Fast colour and number rounds in TRX style.' },
  ];
  const trending = [...GAMES].filter(g => g.kind !== 'wheel').sort((a, b) => b.players - a.players).slice(0, 9);
  const popular = GAMES.filter((g) => g.cat.includes('popular') && g.kind !== 'wheel');
  const fresh = GAMES.filter((g) => g.tag === 'NEW' && g.kind !== 'wheel');
  const miniGames = GAMES.filter((g) => g.kind !== 'lottery' && g.kind !== 'wheel');
  const slots = GAMES.filter((g) => g.cat.includes('slots') && g.kind !== 'wheel');
  const fishing = GAMES.filter((g) => g.cat.includes('ocean'));
  const sports = GAMES.filter((g) => g.cat.includes('sports'));
  const casino = GAMES.filter((g) => g.cat.includes('casino') && g.kind !== 'wheel');

  return (
    <div className="screen home-screen">
      <BannerCarousel banners={BANNERS.filter(b => b.action !== 'wheel')} onAction={onAction} />
      <div className="ticker glass-sm"><span className="t-ico"><Icon name="megaphone" size={16} /></span><div><span className="marq"><i>Welcome to Drakon Max · Explore games, rewards and daily activities.</i><i>Welcome to Drakon Max · Explore games, rewards and daily activities.</i></span></div><button className="pill gold" onClick={() => goto('rewards')}>Details</button></div>
      <CategoryTabs items={CATEGORIES} active={cat} onChange={setCat} />

      {cat === 'all' ? <>
        <section className="featured-games home-featured">
          <div className="row-head"><h3><span className="h-badge"><Icon name="lottery" size={16}/></span>Lottery <em>4</em></h3><button className="pill gold" onClick={() => goto('lottery')}>View all <Icon name="chevron" size={12}/></button></div>
          <div className="grid">{featured.map(g => <GameCard key={g.id} game={g} onOpen={onOpen} size="grid" />)}</div>
        </section>
        <GameRow title="Recommended Games" icon="sparkle" games={trending} onOpen={onOpen} onViewAll={() => goto('games')} layout="grid" />
        <GameRow title="Popular Games" icon="crown" games={popular} onOpen={onOpen} onViewAll={() => setCat('popular')} layout="grid" />
        <GameRow title="Mini Games" icon="bolt" games={miniGames} onOpen={onOpen} onViewAll={() => setCat('arcade')} layout="grid" />
        <GameRow title="Slots" icon="cards" games={slots} onOpen={onOpen} onViewAll={() => setCat('slots')} layout="grid" />
        <GameRow title="Fishing" icon="fish" games={fishing} onOpen={onOpen} onViewAll={() => setCat('ocean')} layout="grid" />
        <GameRow title="Sports" icon="ball" games={sports} onOpen={onOpen} onViewAll={() => setCat('sports')} layout="grid" />
        <GameRow title="Casino" icon="gem" games={casino} onOpen={onOpen} onViewAll={() => setCat('casino')} layout="grid" />
        <GameRow title="New Games" icon="rocket" games={fresh} onOpen={onOpen} onViewAll={() => goto('games')} layout="grid" />
        <Leaderboard />
        <DemoEarningsChart />
        <TelegramCommunity />
      </> : <section className="row category-results">
        <div className="row-head"><h3><span className="h-badge"><Icon name={CATEGORIES.find(c => c.id === cat)?.icon || 'games'} size={16}/></span>{CATEGORIES.find(c => c.id === cat)?.label || 'Games'} <em>{filtered.length}</em></h3>
          {cat === 'lottery' && <button className="pill gold" onClick={() => goto('lottery')}>Open Lottery</button>}</div>
        <div className="grid">{filtered.map(g => <GameCard key={g.id} game={g} onOpen={onOpen} size="grid" />)}</div>
      </section>}
      <div className="age-notice"><span className="age-mark">18+</span><div><b>18+ ONLY</b><small>Play responsibly. This is an entertainment demo.</small></div></div>
      <p className="legal">DRAKON MAX is a fictional entertainment demo. It uses simulated points only. Points have no monetary value and cannot be bought, sold or withdrawn. No real-money prizes or payouts.</p>
    </div>
  );
}
