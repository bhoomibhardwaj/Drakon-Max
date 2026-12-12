import React from 'react';
import GameArtwork from './LegacyGameArtwork.jsx';

export default function GameCard({ game, onOpen, size = 'md' }) {
  // 3D tilt micro-interaction (pointer devices only)
  const move = (e) => {
    if (e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty('--ry', `${x * 14}deg`);
    e.currentTarget.style.setProperty('--rx', `${-y * 14}deg`);
    e.currentTarget.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
    e.currentTarget.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  };
  const leave = (e) => { e.currentTarget.style.setProperty('--ry', '0deg'); e.currentTarget.style.setProperty('--rx', '0deg'); };
  const label = game.kind === 'lottery' ? 'Free draw' : game.kind === 'wheel' ? 'Free spin' : `${game.players.toLocaleString()} playing`;

  return (
    <button className={`card ${size}`} onClick={() => onOpen(game)} onPointerMove={move} onPointerLeave={leave} style={{ '--a': game.a, '--b': game.b }} aria-label={`Open ${game.name}`}>
      {game.tag && <span className={`badge ${game.tag.toLowerCase()}`}>{game.tag}</span>}
      <span className="aura" />
      <span className="art-wrap"><GameArtwork shape={game.shape} uid={`c-${game.id}-${size}`} a={game.a} b={game.d || game.b} /></span>
      <span className="floor" />
      <span className="card-foot">
        <strong>{game.name}</strong>
        <small><i className="live" />{label}</small>
      </span>
      <span className="sheen" />
    </button>
  );
}

