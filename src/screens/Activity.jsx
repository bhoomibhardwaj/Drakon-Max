import React, { useMemo, useState } from 'react';
import Icon from '../components/Icons.jsx';

const PROMOS = [
  { id:'partner-reward', title:'Partner reward', tag:'INVITE & EARN', desc:'Invite friends, help them get started, and track your demo rewards.' },
  { id:'winning-streak', title:'Win Go winning streak', tag:'DAILY EVENT', desc:'Explore the sample streak milestones and activity progress.' },
  { id:'monthly-recharge', title:'Monthly event', tag:'MONTHLY EVENT', desc:'View the monthly event schedule and sample reward information.' },
  { id:'lucky-15-days', title:'15-day cumulative bonus', tag:'15-DAY REWARD', desc:'Track cumulative progress across the 15-day event.' },
  { id:'first-deposit', title:'First milestone', tag:'WELCOME EVENT', desc:'A sample first milestone reward overview.' },
  { id:'second-deposit', title:'Second milestone', tag:'MILESTONE EVENT', desc:'A sample second milestone reward overview.' },
  { id:'third-deposit', title:'Third milestone', tag:'MILESTONE EVENT', desc:'A sample third milestone reward overview.' },
  { id:'invite-friends', title:'Invite friends', tag:'INVITATION EVENT', desc:'Explore invitation progress and reward levels.' },
  { id:'app-download', title:'App download gift', tag:'APP EVENT', desc:'View the app sharing event information.' },
  { id:'lucky-roulette', title:'Lucky roulette', tag:'LUCKY EVENT', desc:'Explore the lucky spin event.' },
  { id:'daily-checkin', title:'Daily check-in', tag:'DAILY EVENT', desc:'Track your daily check-in streak.' },
  { id:'creative-video', title:'Creator event', tag:'CREATOR EVENT', desc:'View the creator event information.' },
  { id:'chicken-road', title:'Mini game event', tag:'GAME EVENT', desc:'Explore this featured mini game event.' },
];
const shortcuts = [
  ['Invitation bonus','🎁','invite'],['Betting rebate','💎','rebate'],['Super Jackpot','👑','jackpot'],['Invite Wheel','🎡','wheel'],['Lucky Win','🍀','lucky'],['Gift','🎀','gift'],['Attendance','📅','attendance'],
];
const rebateTypes = ['All','Lottery','Casino','Sports','Rummy','Slots','Fishing','Arcade','Crash','Live Casino','Poker','Bingo','Table','Cards','Other'];
const prizeLabels = ['₹5','₹10','₹20','₹50','₹100','₹200','₹500','2×','Try again'];

function DetailHeader({title,onBack,tag}) { return <div className="activity-detail-head"><button onClick={onBack} aria-label="Back">‹</button><div><b>{title}</b><small>{tag}</small></div><span className="detail-gem">✦</span></div>; }
function InvitationBonus({onBack}) {
  const levels = Array.from({length:13},(_,i)=>({n:i+1,invites:(i+1)*2,recharge:(i+1)*200,bonus:(i+1)*27}));
  return <div className="activity-detail-page"><DetailHeader title="Invitation bonus" tag="INVITE FRIENDS · 13 LEVELS" onBack={onBack}/>
    <section className="invite-hero"><div><small>INVITE FRIENDS AND EARN</small><h2>Grow together.<br/>Unlock rewards.</h2><p>Invite friends to join and follow their progress. This preview uses demo values.</p></div><span>🎁</span><div className="invite-hero-glow"/></section>
    <div className="detail-action-grid"><article><span>📄</span><b>Invitation reward rules</b><small>View level requirements</small></article><article><span>▤</span><b>Invitation record</b><small>Track invited members</small></article></div>
    <div className="detail-section-title"><div><small>REWARD LADDER</small><h3>Bonus levels <em>13</em></h3></div><span>DEMO PREVIEW</span></div>
    <div className="tier-list">{levels.map(x=><article className="tier-card" key={x.n}><div className="tier-top"><b><i>Bonus {x.n}</i><span>LEVEL {String(x.n).padStart(2,'0')}</span></b><strong>₹{x.bonus.toLocaleString('en-IN')}.000</strong></div><div className="tier-stats"><span>Number of invites <b>{x.invites}</b></span><span>Recharge per person <b>₹{x.recharge.toLocaleString('en-IN')}.000</b></span></div><div className="tier-progress"><i style={{width:`${Math.min(100,x.n*6)}%`}}/></div><small className="tier-foot">Complete the invite and activity requirements to unlock this level.</small></article>)}</div>
  </div>;
}
function BettingRebate({onBack}) {
  const [kind,setKind]=useState('All');
  return <div className="activity-detail-page"><DetailHeader title="Betting rebate" tag="15 GAME CATEGORIES" onBack={onBack}/>
    <div className="rebate-tabs">{rebateTypes.map((t,i)=><button key={t} className={kind===t?'active':''} onClick={()=>setKind(t)}><span>{['▦','♧','▣','⚽','♠','🎰','🐟','🕹','🚀','♛','♦','🎯','♜','🃏','✦'][i]}</span>{t}</button>)}</div>
    <section className="rebate-summary"><div className="rebate-summary-head"><b>{kind} · Total betting rebate</b><span>✦ Demo figures</span></div><strong className="rebate-amount">₹0.00</strong><div className="rebate-vip">VIP1 · 0.05% sample rebate · upgrade VIP to view higher tiers</div><div className="rebate-stats"><article><small>Today's rebate</small><b>0.00</b></article><article><small>Total rebate</small><b>0.00</b></article></div><p>Sample rebate summary. No real-money balance or payout is connected.</p><button disabled>One-Click Rebate</button></section>
    <div className="detail-section-title"><div><small>RECENT ACTIVITY</small><h3>Rebate history</h3></div><span>0 RECORDS</span></div><div className="empty-history"><span>◈</span><b>No rebate history yet</b><small>Your {kind.toLowerCase()} activity summary will appear here when data is available.</small></div>
  </div>;
}
function SuperJackpot({onBack}) {
  return <div className="activity-detail-page"><DetailHeader title="Super Jackpot" tag="GRAND PRIZE EVENT" onBack={onBack}/><section className="jackpot-hero"><div className="jackpot-orbit o-a"/><div className="jackpot-orbit o-b"/><span className="jackpot-crown">♛</span><small>SUPER JACKPOT</small><h1>₹1,00,000</h1><p>THE GRAND PRIZE POOL</p><div className="jackpot-count"><span><b>08</b><small>HOURS</small></span><i>:</i><span><b>24</b><small>MINUTES</small></span><i>:</i><span><b>36</b><small>SECONDS</small></span></div></section><div className="jackpot-info-grid"><article><span>🎟️</span><b>Entry tickets</b><small>Earn demo entries through activity</small></article><article><span>🏆</span><b>Prize tiers</b><small>Grand, major and lucky prizes</small></article></div><section className="jackpot-rules"><h3>How it works</h3><p>Explore the event, review the sample prize tiers and track your entries. This is a UI demo; no real jackpot or cash prize is connected.</p><div><span>01</span> Complete eligible demo activities</div><div><span>02</span> Collect event entries</div><div><span>03</span> Follow the event results</div></section></div>;
}
const DEMO_STORE = 'drakon-activity-demo-v2';
function readDemo() { try { return JSON.parse(localStorage.getItem(DEMO_STORE)) || {}; } catch { return {}; } }
function saveDemo(next) { try { localStorage.setItem(DEMO_STORE, JSON.stringify(next)); } catch {} }
function InviteWheel({onBack}) {
  const prizes = ['₹5','₹10','₹20','₹50','₹100','₹200','₹500','2×','TRY AGAIN'];
  const [state,setState]=useState(readDemo);
  const [turn,setTurn]=useState(0),[spinning,setSpinning]=useState(false),[won,setWon]=useState(null);
  const spins=Number(state.inviteSpins ?? 1);
  const spin=()=>{
    if(spinning || spins<1) return;
    const index=Math.floor(Math.random()*prizes.length);
    const step=360/prizes.length;const current=((turn%360)+360)%360;const delta=(360-(((index+.5)*step+current)%360)+360)%360;const target=turn+360*6+delta;
    setSpinning(true);setWon(null);setTurn(target);
    const next={...state,inviteSpins:spins-1, wheelHistory:[{prize:prizes[index],at:new Date().toLocaleString()},...(state.wheelHistory||[])].slice(0,20)};
    saveDemo(next);setState(next);
    window.setTimeout(()=>{setSpinning(false);setWon(prizes[index]);},4300);
  };
  const gradient='conic-gradient(from 0deg,#f7c65c 0deg 40deg,#8c39c9 40deg 80deg,#e34d78 80deg 120deg,#168fbd 120deg 160deg,#24a77a 160deg 200deg,#ef8a2e 200deg 240deg,#7b56d8 240deg 280deg,#d9a52c 280deg 320deg,#df5574 320deg 360deg)';
  return <div className="activity-detail-page"><DetailHeader title="Invite Wheel" tag="SPIN · CELEBRATE · REPEAT" onBack={onBack}/>
    <section className="invite-wheel-hero premium-wheel">
      <div className="wheel-topline"><span>AVAILABLE SPINS <b>×{spins}</b></span><span className="wheel-ticket">✦ INVITE REWARD</span></div>
      <div className="premium-wheel-stage"><div className="premium-wheel-pointer">▼</div>
        <div className={`premium-wheel-disc ${spinning?'wheel-running':''}`} style={{background:gradient,transform:`rotate(${turn}deg)`}}>
          {prizes.map((p,i)=><span key={p} className="premium-wheel-label" style={{transform:`translate(-50%,-50%) rotate(${i*40+20}deg) translateY(-112px) rotate(${-i*40-20}deg)`}}>{p}</span>)}
          <div className="premium-wheel-hub"><b>DM</b><small>LUCKY</small></div>
        </div>
      </div>
      <button className="wheel-spin-btn" onClick={spin} disabled={spinning||spins<1}>{spinning?'SPINNING…':spins?'SPIN THE WHEEL':'NO SPINS LEFT'}</button>
      <p>{won?`Congratulations! Demo result: ${won}`:'Invite friends to earn additional demo spins and explore the rewards.'}</p>
      <div className="wheel-foot-stats"><span><b>{spins}</b><small>Spins remaining</small></span><span><b>9</b><small>Prize segments</small></span><span><b>FREE</b><small>Demo event</small></span></div>
    </section>
    <section className="jackpot-rules wheel-rules"><h3>Event description & rules</h3><p>Each available spin selects one segment on the wheel. Demo rewards are recorded locally in this browser and have no cash value.</p><div className="wheel-prize-chips">{prizes.map(p=><span key={p}>{p}</span>)}</div><small>Invite rewards and spin availability are illustrative until a real backend is connected.</small></section>
    <section className="jackpot-rules"><h3>Spin history</h3>{(state.wheelHistory||[]).length?(state.wheelHistory||[]).map((h,i)=><div className="demo-history-row" key={i}><b>🎁 {h.prize}</b><small>{h.at}</small></div>):<div className="empty-history"><span>🎡</span><b>No spins yet</b><small>Your spin results will appear here.</small></div>}</section>
  </div>;
}
function LuckyWin({onBack}) {
 const [joined,setJoined]=useState(()=>!!readDemo().luckyJoined);
 const join=()=>{setJoined(true);saveDemo({...readDemo(),luckyJoined:true});};
 return <div className="activity-detail-page"><DetailHeader title="Lucky Win" tag="SPECIAL EVENT · DEMO"/>
 <section className="event-lucky-hero"><div className="event-hero-orb">🍀</div><small>LIMITED-TIME EVENT</small><h1>LUCKY WIN</h1><p>Take part in featured activities, collect demo entries and explore the event rewards.</p><span className="event-prize">✦ LUCKY REWARD POOL ✦</span></section>
 <section className="jackpot-rules"><h3>Event description</h3><p>Lucky Win is a promotional demo event where players can explore participation milestones and track their event status. No cash prize or external payout is connected.</p><h3>How to participate</h3><div><span>01</span> Open eligible demo games and complete a round.</div><div><span>02</span> Review the event rules and participation status.</div><div><span>03</span> Return here to view your event activity.</div><button className="btn-gold wide event-join" onClick={join} disabled={joined}>{joined?'PARTICIPATION RECORDED':'JOIN LUCKY WIN'}</button><small>{joined?'Your demo participation is saved on this device.':'Demo participation only. No real-money entry.'}</small></section>
 <section className="jackpot-rules"><h3>Rewards & rules</h3><p>Rewards shown in this preview are illustrative. Eligibility, reward calculation and event settlement require a verified server-side event service.</p></section></div>;
}
function GiftPage({onBack}) {
 const [code,setCode]=useState(''),[message,setMessage]=useState(''),[history,setHistory]=useState(()=>readDemo().giftHistory||[]);
 const redeem=()=>{const clean=code.trim().toUpperCase();if(!clean){setMessage('Please enter a gift code.');return;}if(clean!=='DEMO-GIFT-2026'){setMessage('This demo code is not valid. Try DEMO-GIFT-2026.');return;}if(history.some(x=>x.code===clean)){setMessage('This demo gift code has already been used.');return;}const next=[{code:clean,status:'Demo accepted',at:new Date().toLocaleString()},...history];setHistory(next);saveDemo({...readDemo(),giftHistory:next});setMessage('Demo code accepted. No real reward or balance was issued.');setCode('');};
 return <div className="activity-detail-page"><DetailHeader title="Gift Centre" tag="REDEEM YOUR GIFT"/>
 <section className="gift-hero"><div>🎁</div><small> A LITTLE SURPRISE FOR YOU</small><h1>Gift Exchange</h1><p>Enter a valid promotional code to preview the redemption flow.</p></section>
 <section className="gift-form-card"><label htmlFor="gift-code">Gift code</label><input id="gift-code" value={code} onChange={e=>{setCode(e.target.value);setMessage('');}} placeholder="Enter your gift code" autoComplete="off"/><button className="btn-gold wide" onClick={redeem}>RECEIVE GIFT</button>{message&&<p className="gift-message" role="status">{message}</p>}<small>Demo code: DEMO-GIFT-2026 · One-time local demonstration only.</small></section>
 <section className="jackpot-rules"><h3>How to redeem</h3><div><span>01</span> Enter your promotional gift code.</div><div><span>02</span> Select Receive Gift to validate the demo code.</div><div><span>03</span> Review the confirmation and redemption record.</div><h3>Redemption history</h3>{history.length?history.map((x,i)=><div className="demo-history-row" key={i}><b>🎁 {x.code}</b><small>{x.at} · {x.status}</small></div>):<div className="empty-history"><span>🎁</span><b>No gift redemptions</b><small>Your accepted demo codes will appear here.</small></div>}</section></div>;
}
function AttendancePage({onBack}) {
 const today=new Date().toISOString().slice(0,10);
 const [state,setState]=useState(readDemo);
 const claimed=state.attendanceDate===today;
 const days=[100,150,200,250,300,400,1000];
 const streak=Number(state.attendanceStreak||0);
 const claim=()=>{if(claimed)return;const next={...state,attendanceDate:today,attendanceStreak:streak+1,attendanceHistory:[{date:today,reward:days[Math.min(streak,6)]},...(state.attendanceHistory||[])].slice(0,30)};saveDemo(next);setState(next);};
 return <div className="activity-detail-page"><DetailHeader title="Attendance" tag="DAILY CHECK-IN REWARDS" onBack={onBack}/>
 <section className="attendance-hero"><small>SHOW UP · CHECK IN · COLLECT</small><h1>Daily Attendance</h1><p>Build your streak and unlock the weekly demo reward track.</p><div className="attendance-progress"><b>{Math.min(streak,7)} / 7 DAYS</b><i><span style={{width:`${Math.min(streak/7*100,100)}%`}}/></i></div></section>
 <div className="attendance-grid">{days.map((reward,i)=>{const completed=claimed?Math.min(7,((streak-1)%7)+1):streak%7;const done=i<completed;return <article className={`attendance-day ${done?'claimed':''} ${i===Math.min(completed,6)&&!claimed?'next':''}`} key={i}><small>DAY {i+1}</small><span>{done?'✓':i===6?'💎':'🎁'}</span><b>+{reward}</b><em>{done?'CLAIMED':i===6?'WEEKLY BONUS':'POINTS'}</em></article>;})}</div>
 <button className="btn-gold wide attendance-claim" onClick={claim} disabled={claimed}>{claimed?'CHECKED IN TODAY':'CLAIM TODAY’S ATTENDANCE'}</button>
 <section className="jackpot-rules"><h3>Attendance rules</h3><p>One demo check-in can be recorded per local calendar day. Progress and history are saved in this browser only. A production cross-device streak requires a server-side account.</p><h3>Attendance history</h3>{(state.attendanceHistory||[]).length?(state.attendanceHistory||[]).map((h,i)=><div className="demo-history-row" key={i}><b>✓ {h.date}</b><small>+{h.reward} demo points</small></div>):<div className="empty-history"><span>📅</span><b>No attendance records</b><small>Claim today's attendance to start your history.</small></div>}</section></div>;
}

export default function Activity({ items = [], played = 0, lotteryPlayed = 0 }) {
  const [page,setPage]=useState(''); const [selected,setSelected]=useState(null); const [details,setDetails]=useState(false);
  const total=items.reduce((a,x)=>a+(x.pts||0),0);
  if(page==='invite')return <InvitationBonus onBack={()=>setPage('')}/>;
  if(page==='rebate')return <BettingRebate onBack={()=>setPage('')}/>;
  if(page==='jackpot')return <SuperJackpot onBack={()=>setPage('')}/>;
  if(page==='wheel')return <InviteWheel onBack={()=>setPage('')}/>;
  if(page==='lucky')return <LuckyWin onBack={()=>setPage('')}/>;
  if(page==='gift')return <GiftPage onBack={()=>setPage('')}/>;
  if(page==='attendance')return <AttendancePage onBack={()=>setPage('')}/>;
  return <div className="screen activity-screen">
    <div className="screen-head"><h2 className="title">Activity</h2><span className="chip-free">EVENTS & REWARDS</span></div>
    <section className="activity-bonus glass"><div className="drakon-wordmark"><span>DRAKON</span><i>✦</i></div><div className="activity-bonus-head"><div><small>Today's bonus</small><strong>₹0.000</strong></div><div><small>Total bonus</small><strong>₹343.000</strong></div></div><p>Win Go streak <b>1</b></p><button className="btn-ghost bonus-details" onClick={()=>setDetails(true)}>Bonus details</button><div className="bonus-shortcuts">{shortcuts.map(([name,emoji,id],i)=><button key={id} onClick={()=>setPage(id)}><span className={`bonus-icon bonus-${i}`}>{emoji}</span><small>{name}</small></button>)}</div></section>
    <div className="activity-extra-stats"><div><b>{total.toLocaleString()}</b><small>Points logged</small></div><div><b>{played}</b><small>Rounds played</small></div><div><b>{lotteryPlayed}</b><small>Draws played</small></div></div>
    <div className="promo-section-head"><div><span>EXCLUSIVE REWARDS</span><h3>Promotions for you</h3></div><i>13 EVENTS</i></div><div className="promo-list">{PROMOS.map((p,i)=><button className="promo-card glass" key={p.id} onClick={()=>setSelected(p)}><div className="promo-image-wrap"><div className={`promo-art promo-art-${i%6}`}>{['🎁','🔥','💎','🌟','🎯','👑'][i%6]}</div><span className="promo-index">{String(i+1).padStart(2,'0')}</span><span className="promo-shine"/></div><div className="promo-caption"><div><small>{p.tag}</small><b>{p.title}</b><span>{p.desc}</span></div><i><Icon name="chevron" size={18}/></i></div></button>)}</div>
    {selected&&<div className="promo-modal-backdrop" onClick={()=>setSelected(null)}><section className="promo-modal glass" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}>×</button><span className="modal-kicker">{selected.tag}</span><h3>{selected.title}</h3><p>{selected.desc}</p><button className="btn-gold wide" onClick={()=>setSelected(null)}>Got it</button></section></div>}
    {details&&<div className="promo-modal-backdrop" onClick={()=>setDetails(false)}><section className="promo-modal glass" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setDetails(false)}>×</button><span className="modal-kicker">BONUS DETAILS</span><h3>Today's bonus</h3><p>Today's bonus ₹0.000 · Total bonus ₹343.000 · Win Go streak 1.</p><button className="btn-gold wide" onClick={()=>setDetails(false)}>Close</button></section></div>}
  </div>;
}
