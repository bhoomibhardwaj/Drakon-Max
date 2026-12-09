import React, { useState } from 'react';
import GameCard from '../components/GameCard.jsx';
import CategoryTabs from '../components/CategoryTabs.jsx';
import Icon from '../components/Icons.jsx';
import { CATEGORIES, GAMES } from '../data.js';

export default function Games({ onOpen }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [sort, setSort] = useState('players');
  const list = GAMES.filter((g) => (cat === 'all' || g.cat.includes(cat)) && g.name.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => (sort === 'players' ? b.players - a.players : a.name.localeCompare(b.name)));
  return (
    <div className="screen">
      <div className="screen-head"><h2 className="title">All Games</h2><span className="chip-free">{list.length} TITLES</span></div>
      <label className="search glass-sm"><Icon name="search" size={18} /><input placeholder="Search games…" value={q} onChange={(e) => setQ(e.target.value)} />{q && <button type="button" aria-label="Clear search" onClick={() => setQ('')}><Icon name="close" size={16} /></button>}</label>
      <CategoryTabs items={CATEGORIES} active={cat} onChange={setCat} />
      <div className="seg">
        <button className={sort === 'players' ? 'on' : ''} onClick={() => setSort('players')}>Most played</button>
        <button className={sort === 'az' ? 'on' : ''} onClick={() => setSort('az')}>A – Z</button>
      </div>
      <div className="grid">{list.map((g) => <GameCard key={g.id} game={g} onOpen={onOpen} size="grid" />)}</div>
      {!list.length && <p className="empty">No games match “{q}”.</p>}
    </div>
  );
}
