import React from 'react';
import { Art } from './Art.jsx';

export default function JackpotShowcase() {
  return (
    <section className="jackpot-showcase">
      <div className="jackpot-orbit orbit-one"/><div className="jackpot-orbit orbit-two"/>
      <div className="jackpot-copy">
        <span className="premium-eyebrow">DRAKON MAX · FEATURED DROP</span>
        <h3>SUPER <span>JACKPOT</span></h3>
        <p>A legendary demo treasure is waiting to be discovered.</p>
        <div className="jackpot-value"><small>DEMO JACKPOT</small><strong>5,00,000 <i>PTS</i></strong></div>
        <span className="demo-stamp">SIMULATED POINTS · NO CASH VALUE</span>
      </div>
      <div className="jackpot-art"><div className="chest-aura"/><Art shape="chest" a="#ffe9a6" b="#b86a1d" uid="super-jackpot-chest"/><span className="coin coin-a">✦</span><span className="coin coin-b">◆</span><span className="coin coin-c">✧</span></div>
    </section>
  );
}
