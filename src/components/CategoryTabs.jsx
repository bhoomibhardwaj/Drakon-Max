import React from 'react';
import GameArtwork from './LegacyGameArtwork.jsx';

const categoryArt = {
  all: ['grid', '#bca6ff', '#4931a8'],
  lottery: ['mega', '#ffe28a', '#a84d18'],
  popular: ['coin', '#fff0a8', '#a65a0b'],
  arcade: ['rocket', '#8ff6ff', '#1558c8'],
  puzzle: ['gem', '#a9ffe3', '#087c78'],
  space: ['planet', '#d8b5ff', '#4a24a8'],
  ocean: ['fish', '#9ffcff', '#0873a8'],
  sports: ['ball', '#d9ff9c', '#367c1d'],
  cards: ['card', '#ffb8d4', '#8e245e'],
  slots: ['coin', '#ffe6a0', '#9b4d19'],
  casino: ['wheelart', '#c8a6ff', '#43208e'],
};

export default function CategoryTabs({ items, active, onChange }) {
  return (
    <nav className="tabs" aria-label="Game categories">
      {items.map((c) => {
        const [shape, a, b] = categoryArt[c.id] || ['gem', '#d8c4ff', '#5632a8'];
        return (
          <button key={c.id} className={`tab ${active === c.id ? 'active' : ''}`} onClick={(e) => {
            onChange(c.id);
            e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
          }}>
            <span className="tab-ico category-art"><GameArtwork shape={shape} uid={`cat-${c.id}`} /></span>
            <span>{c.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

