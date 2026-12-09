import React from 'react';
import GameCard from './GameCard.jsx';
import Icon from './Icons.jsx';

export default function GameRow({ title, icon, games, onOpen, onViewAll, layout = 'carousel' }) {
  if (!games.length) return null;
  const isGrid = layout === 'grid';
  return (
    <section className={`row ${isGrid ? 'row-grid-section' : ''}`}>
      <div className="row-head">
        <h3><span className="h-badge"><Icon name={icon} size={16} /></span>{title}<em>{games.length}</em></h3>
        {onViewAll && <button className="pill" onClick={onViewAll}>View all <Icon name="chevron" size={12} /></button>}
      </div>
      <div className={isGrid ? 'row-grid' : 'row-scroll'}>
        {games.map((g) => <GameCard key={g.id} game={g} onOpen={onOpen} size={isGrid ? 'grid' : 'md'} />)}
      </div>
    </section>
  );
}
