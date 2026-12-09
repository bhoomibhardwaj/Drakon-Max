import React, { useEffect, useState } from 'react';
import { Art, GameLogo } from './Art.jsx';
import Icon from './Icons.jsx';

// Free demo round: no stake, no loss. Awards fictional points only.
export default function GameModal({ game, onClose, onPlayed }) {
  const [phase, setPhase] = useState('idle'); // idle | playing | done
  const [reward, setReward] = useState(0);

  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);

  if (!game) return null;

  const play = () => {
    setPhase('playing');
    setTimeout(() => {
      const r = 10 + Math.floor(Math.random() * 91);
      setReward(r); setPhase('done'); onPlayed(game, r);
    }, 1400);
  };

  return (
    <div className="scrim" onClick={onClose}>
      <div className="sheet glass" role="dialog" aria-modal="true" aria-label={game.name} onClick={(e) => e.stopPropagation()}>
        <div className="grab" />
        <div className="sheet-hero" style={{ '--a': game.a, '--b': game.b }}>
          <span className="aura big" />
          <div className={`hero-art ${phase === 'playing' ? 'spin' : ''}`}><Art shape={game.shape} a="#ffffff" b={game.d} uid={`m-${game.id}`} /></div>
          {phase === 'done' && <div className="confetti" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ '--i': i }} />)}</div>}
        </div>
        <div className="sheet-title"><GameLogo game={game} size={46} /><div><h2 className="wordmark">{game.name}</h2><p className="muted">{game.blurb}</p></div></div>
        <div className="stats">
          <div><b>{game.players.toLocaleString()}</b><small>Playing</small></div>
          <div><b>Free</b><small>Entry</small></div>
          <div><b>10–100</b><small>Pts / round</small></div>
        </div>
        {phase === 'done' && <div className="win pop"><Icon name="sparkle" size={16} /> +{reward} points earned!</div>}
        <button className="btn-gold wide" disabled={phase === 'playing'} onClick={play}>
          {phase === 'idle' && 'Play demo round'}
          {phase === 'playing' && 'Playing…'}
          {phase === 'done' && 'Play again'}
        </button>
        <button className="btn-ghost wide" onClick={onClose}>Close</button>
        <p className="fine">Demo mode · fictional points only · no real money</p>
      </div>
    </div>
  );
}
