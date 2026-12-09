import React, { useRef, useState } from 'react';
import Icon from '../components/Icons.jsx';
import { WHEEL } from '../data.js';

const N = WHEEL.length, STEP = 360 / N, R = 140, CX = 150;
const pt = (r, deg) => [CX + r * Math.sin((deg * Math.PI) / 180), CX - r * Math.cos((deg * Math.PI) / 180)];

export default function Wheel({ spins, onSpin, onDone, onBack }) {
  const [rot, setRot] = useState(0);
  const [busy, setBusy] = useState(false);
  const [popup, setPopup] = useState(null);
  const rotRef = useRef(0);

  const spin = () => {
    if (busy || spins < 1) return;
    const idx = onSpin(); if (idx == null) return;
    setBusy(true); setPopup(null);
    const jitter = (Math.random() - 0.5) * (STEP - 10);
    const base = Math.ceil(rotRef.current / 360) * 360;
    const target = base + 360 * 6 + (360 - idx * STEP) + jitter;
    rotRef.current = target; setRot(target);
    setTimeout(() => { setBusy(false); setPopup(WHEEL[idx]); onDone(); }, 5300);
  };

  return (
    <div className="screen">
      <div className="screen-head"><button className="icon-btn glass-sm" onClick={onBack} aria-label="Back"><Icon name="back" size={18} /></button><h2 className="title">Fortune Wheel</h2><span className="chip-free">{spins} SPIN{spins === 1 ? '' : 'S'}</span></div>

      <div className="wheel-stage">
        <span className="aura big violet" />
        <div className="pointer" aria-hidden="true"><svg viewBox="0 0 40 52"><defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff2c2" /><stop offset="1" stopColor="#d9902f" /></linearGradient></defs><path d="M20 50 L4 18 A18 18 0 1 1 36 18Z" fill="url(#pg)" stroke="#7a4a10" strokeWidth="1.5" /><circle cx="20" cy="16" r="6" fill="#2a1450" /></svg></div>
        <div className="wheel-frame">
          <svg viewBox="0 0 300 300" className="wheel" style={{ transform: `rotate(${rot}deg)`, transition: busy ? 'transform 5.2s cubic-bezier(.12,.72,.08,1)' : 'none' }}>
            <defs>
              {WHEEL.map((s, i) => (<linearGradient key={i} id={`ws${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={s.c1} /><stop offset="1" stopColor={s.c2} /></linearGradient>))}
              <radialGradient id="hub" cx=".4" cy=".3" r=".9"><stop offset="0" stopColor="#fff2c2" /><stop offset="1" stopColor="#b9731c" /></radialGradient>
            </defs>
            <circle cx={CX} cy={CX} r="148" fill="#1a0f33" />
            {WHEEL.map((s, i) => {
              const [x0, y0] = pt(R, i * STEP - STEP / 2), [x1, y1] = pt(R, i * STEP + STEP / 2);
              return (
                <g key={i}>
                  <path d={`M${CX} ${CX} L${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}Z`} fill={`url(#ws${i})`} stroke="rgba(255,255,255,.35)" strokeWidth="1.5" />
                  <g transform={`rotate(${i * STEP} ${CX} ${CX})`}>
                    <text x={CX} y="58" textAnchor="middle" className="w-num">{s.pts}</text>
                    <text x={CX} y="74" textAnchor="middle" className="w-sub">PTS</text>
                  </g>
                </g>
              );
            })}
            {Array.from({ length: 24 }, (_, i) => { const [x, y] = pt(144, i * 15); return <circle key={i} cx={x} cy={y} r="3" className="bulb" style={{ animationDelay: `${(i % 2) * 0.5}s` }} />; })}
            <circle cx={CX} cy={CX} r="30" fill="url(#hub)" stroke="#fff6d6" strokeWidth="3" />
          </svg>
          <button className="spin-btn" disabled={busy || spins < 1} onClick={spin}>{busy ? '…' : 'SPIN'}</button>
        </div>
      </div>

      <p className="muted center">{spins > 0 ? 'Tap SPIN. It’s free!' : 'No spins left. Play 3 demo rounds or claim your daily check-in to earn another.'}</p>
      <div className="stat-grid wheel-stats">
        <div><b>{spins}</b><small>Spins left</small></div>
        <div><b>500</b><small>Top prize</small></div>
        <div><b>Free</b><small>Always</small></div>
      </div>

      {popup && (
        <div className="scrim center-scrim" onClick={() => setPopup(null)}>
          <div className="reward-pop glass" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Reward">
            <div className="confetti" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ '--i': i }} />)}</div>
            <div className="reward-coin"><Icon name="coin" size={44} stroke={1.6} /></div>
            <span className="kicker">YOU WON</span>
            <h2 className="gold-text">+{popup.pts} points</h2>
            <p className="muted">Added to your balance. Come back after more rounds for another spin.</p>
            <button className="btn-gold wide" onClick={() => setPopup(null)}>Awesome!</button>
          </div>
        </div>
      )}
      <p className="legal">Free spins with fictional points only. No cash value.</p>
    </div>
  );
}
