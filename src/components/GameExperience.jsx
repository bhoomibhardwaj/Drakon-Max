import React, { useEffect, useMemo, useState } from 'react';
import Icon from './Icons.jsx';

const GAME_META = {
  'lotto-rapid': { name: 'WinGo', subtitle: 'Colour, number & size challenge', accent: '#ef5369', modes: ['30 Sec', '1 Min', '3 Min', '5 Min'], guide: 'Pick a colour, a number from 0–9, or Big / Small. A fresh demo result appears when you play.' },
  'lotto-classic': { name: 'K3', subtitle: 'Triple dice · sum & parity', accent: '#e58a32', modes: ['30 Sec', '1 Min', '3 Min', '5 Min'], guide: 'Choose Big, Small, Odd, Even or an exact sum. Three dice are rolled for every round.' },
  'lotto-mega': { name: '5D', subtitle: 'Five digit number draw', accent: '#9b75d6', modes: ['1 Min', '3 Min', '5 Min'], guide: 'Set one digit in each of the five positions. Try a random pick or create your own five-digit number.' },
  'trx-wingo': { name: 'TRX WinGo', subtitle: 'Neon colour & number challenge', accent: '#239e9a', modes: ['30 Sec', '1 Min', '3 Min', '5 Min'], guide: 'A TRX-inspired colour and number demo. Select a colour, number or size and try the next round.' },
};
const INITIAL_HISTORY = [
  { period: '202612091632', value: '7', detail: 'Green · Small' },
  { period: '202612091631', value: '14', detail: 'Red · Big' },
  { period: '202612091630', value: '3', detail: 'Violet · Small' },
  { period: '202612091629', value: '8', detail: 'Red · Big' },
];
const PERIOD_SECONDS = { '30 Sec': 30, '1 Min': 60, '3 Min': 180, '5 Min': 300 };
const colorFor = n => n === 0 || n === 5 ? 'Violet' : n % 2 ? 'Green' : 'Red';
const randomDigits = count => Array.from({ length: count }, () => Math.floor(Math.random() * 10));

function Die({ value }) {
  const dots = { 1:[4], 2:[0,8], 3:[0,4,8], 4:[0,2,6,8], 5:[0,2,4,6,8], 6:[0,2,3,5,6,8] };
  return <div className="die-real" aria-label={`Die showing ${value}`}>{Array.from({length:9},(_,i)=><i key={i} className={(dots[value] || []).includes(i)?'pip':''}/>)}</div>;
}

export default function GameExperience({ gameId, onBack }) {
  const meta = GAME_META[gameId] || GAME_META['lotto-rapid'];
  const isK3 = gameId === 'lotto-classic';
  const is5D = gameId === 'lotto-mega';
  const isTrx = gameId === 'trx-wingo';
  const [mode, setMode] = useState(meta.modes[0]);
  const [choice, setChoice] = useState('');
  const [amount, setAmount] = useState('X1');
  const [balance, setBalance] = useState(5000);
  const [now, setNow] = useState(Date.now());
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [myHistory, setMyHistory] = useState([]);
  const [last, setLast] = useState(null);
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState('game');
  const [digits, setDigits] = useState(['0','0','0','0','0']);
  const [dice, setDice] = useState([2,4,5]);
  const duration = PERIOD_SECONDS[mode] || 30;
  const seconds = Math.ceil((duration * 1000 - (now % (duration * 1000))) / 1000);
  const period = Math.floor(now / (duration * 1000));
  const periodLabel = useMemo(() => `${new Date().toISOString().slice(0,10).replaceAll('-','')}${String(period).padStart(6,'0').slice(-6)}`, [period]);

  useEffect(() => { const t = window.setInterval(() => setNow(Date.now()), 250); return () => window.clearInterval(t); }, []);
  const options = isK3
    ? ['Big', 'Small', 'Odd', 'Even', ...Array.from({length:16},(_,i)=>`Sum ${i+3}`)]
    : is5D ? ['Big', 'Small', 'Odd', 'Even', 'Dragon', 'Tiger']
    : ['Green', 'Violet', 'Red', ...Array.from({length:10},(_,i)=>String(i)), 'Big', 'Small'];

  const play = () => {
    if ((!choice && !is5D) || busy) return;
    setBusy(true);
    window.setTimeout(() => {
      const roll = isK3 ? randomDigits(3).map(n => n % 6 + 1) : null;
      const sum = roll ? roll.reduce((a,b)=>a+b,0) : null;
      const drawnDigits = is5D ? randomDigits(5) : null;
      const n = Math.floor(Math.random() * 10);
      const value = isK3 ? roll.join(' · ') : is5D ? drawnDigits.join('') : String(n);
      const outcome = isK3 ? `Sum ${sum} · ${sum >= 11 ? 'Big' : 'Small'} · ${sum % 2 ? 'Odd' : 'Even'}` : is5D ? `Your pick ${digits.join('')} · Draw ${drawnDigits.join('')}` : `${colorFor(n)} · ${n >= 5 ? 'Big' : 'Small'}`;
      const multiplier = Number(amount.slice(1)) || 1;
      const matched = is5D ? digits.join('') === drawnDigits.join('') : isK3 ? (choice === 'Big' ? sum >= 11 : choice === 'Small' ? sum <= 10 : choice === 'Odd' ? sum % 2 === 1 : choice === 'Even' ? sum % 2 === 0 : choice === `Sum ${sum}`) : choice === colorFor(n) || choice === String(n) || choice === (n >= 5 ? 'Big' : 'Small');
      const detail = `${outcome} · ${is5D ? (matched ? 'Exact match' : 'No exact match') : `Pick ${choice} · ${matched ? 'Matched' : 'Not matched'}`}`;
      const row = { period: periodLabel, value, detail };
      setDice(roll || [2,4,5]); setLast({ ...row, matched }); setHistory(h => [row, ...h].slice(0,20));
      setMyHistory(h => [row, ...h].slice(0,20)); setBusy(false); setChoice('');
      setBalance(b => b + (matched ? 10 * multiplier : 2));
    }, 650);
  };

  return <div className={`screen experience ${isK3?'k3-experience':''} ${isTrx?'trx-experience':''}`} style={{'--game-accent':meta.accent}}>
    <div className="experience-top">
      <button className="icon-btn glass-sm" onClick={onBack} aria-label="Back"><Icon name="back" size={18}/></button>
      <div className="experience-brand"><span className="experience-mark">{isK3?'⚄':is5D?'５D':isTrx?'◈':'●'}</span><div><b>{meta.name}</b><small>{meta.subtitle}</small></div></div>
      <span className="chip-live"><i className="live"/> DEMO</span>
    </div>
    <section className="wallet-glass glass"><div className="wallet-label">✦ Demo points balance</div><strong>✧ {balance.toLocaleString('en-IN')} <small>PTS</small></strong><p>Free practice rounds · Points have no cash value</p></section>
    <div className="game-tabs">{meta.modes.map(m=><button key={m} className={mode===m?'active':''} onClick={()=>{setMode(m);setChoice('')}}><span>◷</span><b>{meta.name}</b><small>{m}</small></button>)}</div>
    <section className="game-guide glass"><div className="guide-icon">✦</div><div><b>How to play</b><p>{meta.guide}</p><small>Practice mode · No deposits · Points are for fun only</small></div></section>
    <section className="period-banner glass"><div><span className="how-pill">▣ &nbsp; DEMO ROUND</span><b>{meta.name} · {mode}</b><div className="period-dots">{(isK3?['⚄','⚂','⚅']:is5D?['0','3','8','2','6']:['●','●','●','●','●']).map((x,i)=><span key={i}>{x}</span>)}</div></div><div className="countdown"><b>Time remaining</b><strong>00:{String(seconds).padStart(2,'0')}</strong><small>Period {periodLabel}</small></div></section>

    {isK3 ? <section className="dice-stage glass"><div className="dice-row">{dice.map((v,i)=><Die key={i} value={v}/>)}</div><b>Triple Dice · Sum {dice.reduce((a,b)=>a+b,0)}</b><small>Choose Big, Small, Odd, Even or a sum from 3 to 18</small></section>
      : is5D ? <section className="number-stage five-stage glass"><div className="stage-glow"/><div className="five-digit-slots">{digits.map((d,i)=><div key={i}><b>{d}</b><small>Digit {i+1}</small></div>)}</div><div className="digit-picks">{digits.map((d,i)=><div className="digit-column" key={i}><small>#{i+1}</small><div>{Array.from({length:10},(_,n)=><button key={n} className={d===String(n)?'selected':''} onClick={()=>setDigits(old=>old.map((x,j)=>j===i?String(n):x))}>{n}</button>)}</div></div>)}</div><small>Choose one digit in each position to create your five-digit pick</small></section>
      : <section className="number-stage glass"><div className="stage-glow"/><div className={`number-orbs ${isTrx?'trx-orbs':''}`}>{Array.from({length:10},(_,i)=><span className={`number-orb orb-${i%3}`} key={i}>{i}</span>)}</div><small>{isTrx?'TRX-inspired demo draw · Choose a number or colour':'Choose a colour, number or size'}</small></section>}

    <section className="play-panel glass"><div className="panel-switch"><button className={tab==='game'?'selected':''} onClick={()=>setTab('game')}>Play options</button><button className={tab==='my'?'selected':''} onClick={()=>setTab('my')}>My history</button><button className={tab==='history'?'selected':''} onClick={()=>setTab('history')}>Results</button></div>
      {tab==='game' ? <>
        {!is5D && <><div className="choice-grid">{options.map(o=><button key={o} className={`choice ${choice===o?'chosen':''} ${['Green','Odd'].includes(o)?'green':['Red','Even'].includes(o)?'red':o==='Violet'?'violet':['Big','Small'].includes(o)||o.startsWith('Sum')?'gold':''}`} onClick={()=>setChoice(o)}>{o}</button>)}</div><button className="btn-ghost wide" onClick={()=>setChoice(options[Math.floor(Math.random()*options.length)])}>↻ Random selection</button></>}
        {is5D && <><div className="selected-five">Your five-digit pick: <b>{digits.join('')}</b></div><button className="btn-ghost wide" onClick={()=>setDigits(randomDigits(5).map(String))}>↻ Randomize five digits</button></>}
        <div className="amount-row"><b>Demo multiplier</b>{['X1','X5','X10','X20','X50','X100'].map(a=><button key={a} className={amount===a?'on':''} onClick={()=>setAmount(a)}>{a}</button>)}</div>
        <button className="play-round" disabled={(!choice&&!is5D)||busy} onClick={play}>{busy?'Preparing demo round…':is5D?'Try five-digit pick · Free demo':choice?`Try ${choice} · Free demo`:'Select an option to play'}</button>
        <p className="demo-note">No deposit · No real-money betting · Simulated results only</p>
      </> : <div className="history-list"><div className="history-head"><span>Period</span><span>Result</span><span>Details</span></div>{(tab==='my'?myHistory:history).length ? (tab==='my'?myHistory:history).map((h,i)=><div className="history-row" key={h.period+i}><span>{h.period}</span><b>{h.value}</b><span>{h.detail}</span></div>) : <p className="empty-history">No rounds played in this session yet.</p>}</div>}
      {last&&tab==='game'&&<div className={`last-result ${last.matched?'result-win':'result-miss'}`}><b>{last.matched?'🎉 Nice match!':'✨ Round complete'}</b><span>Result: <strong>{last.value}</strong></span><small>{last.detail}</small></div>}
    </section>
    <p className="experience-foot">DRAKON MAX · Entertainment demo for adults 18+. All points are fictional and cannot be withdrawn.</p>
  </div>;
}
