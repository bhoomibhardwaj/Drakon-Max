import React from 'react';
import Icon from './Icons.jsx';

const ITEMS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'activity', label: 'Activity', icon: 'history' },
  { id: 'rewards', label: 'Get ₹500', icon: 'gift' },
  { id: 'promotion', label: 'Promotion', icon: 'gem' },
  { id: 'profile', label: 'Account', icon: 'user' },
];

export default function BottomNav({ active, onChange, canClaim }) {
  return (
    <nav className="bottom-nav glass" aria-label="Main">
      {ITEMS.map((it) => (
        <button key={it.id} className={`nav-item ${active === it.id ? 'active' : ''}`} onClick={() => onChange(it.id)} aria-label={it.label}>
          <span className="nav-ico"><Icon name={it.icon} size={22} />{it.id === 'rewards' && canClaim && <i className="dot" />}</span>
          <span className="nav-label">{it.label}</span>
        </button>
      ))}
    </nav>
  );
}
