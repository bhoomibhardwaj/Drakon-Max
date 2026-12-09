import React, { useEffect, useState } from 'react';
import { Art } from '../components/Art.jsx';
import Icon from '../components/Icons.jsx';
import { VARIANTS, msLeft, fmtClock, quickPick } from '../lottery.js';
import { GAMES } from '../data.js';

function Ring({ v }) {
  const [, tick] = useState(0);
  useEffect(() => { const t = setInterval(() => tick((n) => n + 1), 250); return () => clearInterval(t); }, []);
  const left = msLeft(v); const frac = left / (v.period * 1000); const C = 2 * Math.PI * 52;
  return (
    <div className="ring" style={{ '--acc': v.accent }}>
      <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" className="ring-bg" /><circle cx="60" cy="60" r="52" className="ring-fg" strokeDasharray={C} strokeDashoffset={C * (1 - frac)} /></svg>
      <div><b>{fmtClock(left)}</b><small>NEXT DRAW</small></div>
    </div>
  );
}

const Ball = ({ n, cls = '', i = 0 }) => <span className={`ball ${cls}`} style={{ '--i': i }}>{n}</span>;

export default function Lottery({ variantId, setVariantId, tickets, results, onEnter, onDrawNow, onBack }) {
  const v = VARIANTS.find((x) => x.id === variantId) || VARIANTS[0];
  const game = GAMES.find((g) => g.id === v.id);
  const [picked, setPicked] = useState([]);
  const ticket = tickets[v.id]; const res = results[v.id];

  useEffect(() => { setPicked([]); }, [v.id]);

  const toggle = (n) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : p.length < v.pick ? [...p, n].sort((a, b) => a - b) : p));
  const ready = picked.length === v.pick;

  return (
    <div className="screen">
      <div className="screen-head"><button className="icon-btn glass-sm" onClick={onBack} aria-label="Back"><Icon name="back" size={18} /></button><h2 className="title">Lottery</h2><span className="chip-free">FREE ENTRY</span></div>

      <div className="variants">
        {VARIANTS.map((x) => {
          const g = GAMES.find((gm) => gm.id === x.id);
          return (
            <button key={x.id} className={`variant ${x.id === v.id ? 'on' : ''}`} style={{ '--a': g.a, '--b': g.b }} onClick={() => setVariantId(x.id)}>
              <span className="v-art"><Art shape={g.shape} a="#fff" b={g.d} uid={`v-${x.id}`} /></span>
              <b>{x.name}</b><small>{x.tagline}</small>
              {tickets[x.id] && <span className="v-dot" title="Ticket in play" />}
            </button>
          );
        })}
      </div>

      <section className="panel glass hero-lotto" style={{ '--acc': v.accent }}>
        <div className="hl-top">
          <div><span className="kicker">{v.tagline.toUpperCase()}</span><h3>{v.name}</h3>
            <p className="muted">Top prize <b className="gold-text">{v.prizes[v.pick].toLocaleString()} pts</b></p></div>
          <Ring v={v} />
        </div>
        <div className="prize-strip">
          {v.prizes.map((p, m) => m >= 2 && <div key={m} className={m === v.pick ? 'top' : ''}><small>{m} match</small><b>{p.toLocaleString()}</b></div>)}
        </div>
      </section>

      {ticket ? (
        <section className="panel glass ticket-card">
          <div className="panel-head"><h3><Icon name="ticket" size={18} /> Your ticket is in</h3><span className="chip-live"><i className="live" />Waiting for draw</span></div>
          <div className="ball-row">{ticket.nums.map((n, i) => <Ball key={n} n={n} i={i} cls="gold" />)}</div>
          <p className="muted center">Results arrive when the countdown hits zero. Stay here or browse. We&rsquo;ll notify you.</p>
          <button className="btn-gold wide" onClick={() => onDrawNow(v.id)}><Icon name="bolt" size={16} /> Draw now (demo)</button>
        </section>
      ) : (
        <section className="panel glass picker">
          <div className="panel-head"><h3>Choose {v.pick} numbers</h3><span className="muted">{picked.length}/{v.pick}</span></div>
          <div className="tray">{Array.from({ length: v.pick }, (_, i) => picked[i] ? <Ball key={picked[i]} n={picked[i]} cls="gold" /> : <span key={i} className="ball blank">?</span>)}</div>
          <div className="num-grid" style={{ '--cols': v.max > 20 ? 6 : 5 }}>
            {Array.from({ length: v.max }, (_, i) => i + 1).map((n) => (
              <button key={n} className={`num ${picked.includes(n) ? 'sel' : ''}`} onClick={() => toggle(n)} aria-pressed={picked.includes(n)}>{n}</button>
            ))}
          </div>
          <div className="picker-actions">
            <button className="btn-ghost" onClick={() => setPicked(quickPick(v))}><Icon name="shuffle" size={15} /> Quick pick</button>
            <button className="btn-ghost" onClick={() => setPicked([])}>Clear</button>
          </div>
          <button className="btn-gold wide" disabled={!ready} onClick={() => { onEnter(v, picked); setPicked([]); }}>{ready ? 'Enter free draw' : `Pick ${v.pick - picked.length} more`}</button>
        </section>
      )}

      {res && (
        <section className={`panel glass result ${res.prize > 0 ? 'won' : ''}`} key={res.key}>
          <div className="panel-head"><h3><Icon name="trophy" size={18} /> Last result</h3><span className="muted">{res.at}</span></div>
          <p className="muted">Winning numbers</p>
          <div className="ball-row">{res.draw.map((n, i) => <Ball key={n} n={n} i={i} cls={res.nums.includes(n) ? 'hit' : 'cyan'} />)}</div>
          <p className="muted">Your numbers</p>
          <div className="ball-row small">{res.nums.map((n, i) => <Ball key={n} n={n} i={i} cls={res.draw.includes(n) ? 'hit' : 'dim'} />)}</div>
          <div className={`result-banner ${res.prize > 0 ? 'win' : ''}`}>
            {res.prize > 0 ? <><Icon name="sparkle" size={18} /> {res.matches} matched · +{res.prize.toLocaleString()} points!</> : <>{res.matches} matched · no prize this time. Try again!</>}
          </div>
        </section>
      )}
      <p className="legal">Free-entry demo draws with fictional points. No purchase, no cash value, no real-money play.</p>
    </div>
  );
}
