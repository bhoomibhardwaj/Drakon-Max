import React from 'react';
import { Logo } from './Art.jsx';
import Icon from './Icons.jsx';

export default function Header({ points, level, onHome, onNotify }) {
  return (
    <header className="header glass">
      <button className="brand" onClick={onHome} aria-label="Drakon Max home">
        <Logo />
        <span className="brand-text"><span className="brand-name">DRAKON MAX</span><small>PLAY · EARN · SHINE</small></span>
      </button>
      <div className="header-right">
        <button className="icon-btn glass-sm" aria-label="Download" title="Install / download" onClick={onNotify}><Icon name="download" size={18} /><i className="dot" /></button>
        <div className="points-chip" title="Fictional points – no cash value">
          <span className="gem" />
          <b key={points} className="pop">{points.toLocaleString()}</b>
          <small>PTS</small>
          <span className="lvl">LV {level}</span>
        </div>
      </div>
    </header>
  );
}
