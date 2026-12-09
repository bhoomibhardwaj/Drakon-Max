import React, { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import BottomNav from './components/BottomNav.jsx';
import GameModal from './components/GameModal.jsx';
import GameExperience from './components/GameExperience.jsx';
import Toast from './components/Toast.jsx';
import Home from './screens/Home.jsx';
import Games from './screens/Games.jsx';
import Rewards from './screens/Rewards.jsx';
import Activity from './screens/Activity.jsx';
import Profile from './screens/Profile.jsx';
import Agency from './screens/Agency.jsx';
import Lottery from './screens/Lottery.jsx';
import AddToDesktop from './components/AddToDesktop.jsx';
import { DAILY, GAMES } from './data.js';
import { VARIANTS, roundOf, drawNumbers } from './lottery.js';



function SafetyFooter() {
  return <footer className="global-footer">
    <span className="footer-18">18<span>+</span></span>
    <span>ADULTS ONLY · PLAY RESPONSIBLY</span>
    <a href="https://telegram.org/" target="_blank" rel="noreferrer" aria-label="Telegram official website" className="footer-telegram">
      <svg viewBox="0 0 64 64" role="img"><circle cx="32" cy="32" r="30" fill="#229ED9"/><path d="M13 30.2 48.8 16.4c1.7-.6 3.2.4 2.6 3L45.3 47c-.4 1.9-1.6 2.4-3.2 1.4l-9.1-6.7-4.4 4.3c-.5.5-.9.9-1.8.9l.7-9.3 17-15.4c.7-.6-.2-.9-1-.3L22.4 35.1l-9-2.8c-2-.6-2-1.9-.4-2.1Z" fill="#fff"/></svg>
      <b>Telegram</b>
    </a>
  </footer>;
}

function FloatingShortcuts() {
  const [visible,setVisible] = useState(true);
  const items = [
    {label:'LUCKY',emoji:'🍀',tone:'lucky',action:()=>document.querySelector('.nav-item[aria-label="Get ₹500"]')?.click()},
    {label:'INVITE',emoji:'🎁',tone:'invite',action:()=>document.querySelector('.nav-item[aria-label="Promotion"]')?.click()},
    {label:'TELEGRAM',emoji:'➤',tone:'telegram',action:()=>window.open('https://telegram.org/','_blank','noopener,noreferrer')},
    {label:'DRAGON',emoji:'🐉',tone:'dragon',action:()=>window.scrollTo({top:0,behavior:'smooth'})},
    {label:'SUPPORT',emoji:'🎧',tone:'support',action:()=>window.alert('Support center coming soon')},
  ];
  if(!visible) return <button className="float-reopen" onClick={()=>setVisible(true)} aria-label="Show quick links"><span>✦</span><small>OPEN</small></button>;
  return <aside className="floating-shortcuts" aria-label="Quick links">
    {items.map(it=><button key={it.label} className={`shortcut ${it.tone}`} onClick={it.action} aria-label={it.label} title={it.label}><span className="shortcut-orb">{it.label === 'TELEGRAM' ? <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 29.2 53 11.8c2.1-.8 4 .5 3.2 3.8L48 51c-.5 2.4-2 3-4 1.8L32.6 44.4l-5.5 5.4c-.6.6-1.1 1.1-2.2 1.1l.9-11.6 21.1-19.1c.9-.8-.2-1.1-1.2-.4L19.7 37.5 8.4 34c-2.5-.8-2.5-2.4-.4-4.8Z" fill="white"/></svg> : it.emoji}</span><b>{it.label}</b></button>)}
    <button className="float-hide" onClick={()=>setVisible(false)} aria-label="Hide quick links">−</button>
  </aside>;
}

const KEY = 'auralis-demo-v1';
const seed = () => ({
  points: 5000, xp: 0, played: 0, streak: 0, claimedToday: false, claimedMissions: [],
  playedIds: [], earnedToday: 0, spun: 0,
  tickets: {}, results: {}, lotteryPlayed: 0,
  history: [{ id: 1, type: 'bonus', title: 'Welcome bonus', pts: 5000, time: 'Just now' }],
});
// Merge with defaults so progress saved by earlier versions keeps working.
const load = () => { try { return { ...seed(), ...(JSON.parse(localStorage.getItem(KEY)) || {}) }; } catch { return seed(); } };
const level = (xp) => Math.floor(xp / 1000) + 1;
const clock = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const award = (st, pts, entry) => ({
  ...st, points: st.points + pts, xp: st.xp + pts, earnedToday: st.earnedToday + pts,
  history: [{ id: Date.now() + Math.random(), time: clock(), pts, ...entry }, ...st.history].slice(0, 60),
});

// Settle any lottery tickets whose draw time has passed (or the one forced by "Draw now").
function resolveDue(st, force = null) {
  let next = st; const msgs = [];
  for (const v of VARIANTS) {
    const t = next.tickets[v.id];
    if (!t || !(roundOf(v) > t.round || force === v.id)) continue;
    const draw = drawNumbers(v, t.round);
    const matches = t.nums.filter((n) => draw.includes(n)).length;
    const prize = v.prizes[matches] || 0;
    const { [v.id]: _, ...rest } = next.tickets;
    next = award(next, prize, { type: 'lottery', gameId: v.id, title: `${v.name} · ${matches}/${v.pick} matched` });
    next = { ...next, tickets: rest, lotteryPlayed: next.lotteryPlayed + 1,
      results: { ...next.results, [v.id]: { key: Date.now(), nums: t.nums, draw, matches, prize, at: clock() } } };
    msgs.push(prize > 0 ? `${v.name}: ${matches} matched, +${prize.toLocaleString()} pts!` : `${v.name}: ${matches} matched. Better luck next draw`);
  }
  return { next, msgs };
}

export default function App() {
  const [s, setS] = useState(load);
  const [tab, setTab] = useState('home');
  const [game, setGame] = useState(null);
  const [activeGame, setActiveGame] = useState(null);
  const [variant, setVariant] = useState('lotto-classic');
  const [toast, setToast] = useState('');
  const timer = useRef();
  const sRef = useRef(s); sRef.current = s;

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} }, [s]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [tab]);

  const say = useCallback((m) => { setToast(m); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(''), 2800); }, []);

  // Settle lottery tickets as their countdowns finish.
  const settle = useCallback((force = null) => {
    const { next, msgs } = resolveDue(sRef.current, force);
    if (next !== sRef.current) { sRef.current = next; setS(next); say(msgs[0]); }
  }, [say]);
  useEffect(() => {
    const t = setInterval(() => settle(), 1000);
    return () => clearInterval(t);
  }, [settle]); // eslint-disable-line react-hooks/exhaustive-deps

  const onPlayed = (g, r) => setS((st) => {
    const played = st.played + 1;
    return {
      ...award(st, r, { type: 'play', gameId: g.id, title: `Played ${g.name}` }),
      played, playedIds: st.playedIds.includes(g.id) ? st.playedIds : [...st.playedIds, g.id],
    };
  });
  const claimDaily = () => {
    if (s.claimedToday) return;
    const pts = DAILY[Math.min(s.streak, 6)].pts;
    setS((st) => ({ ...award(st, pts, { type: 'reward', title: `Daily check-in · Day ${st.streak + 1}` }), streak: Math.min(st.streak + 1, 7), claimedToday: true }));
    say(`+${pts} points added 🎉`);
  };
  const claimMission = (m) => { setS((st) => ({ ...award(st, m.reward, { type: 'mission', title: `Mission: ${m.title}` }), claimedMissions: [...st.claimedMissions, m.id] })); say(`+${m.reward} points`); };


  const enterDraw = (v, nums) => {
    setS((st) => ({ ...st, tickets: { ...st.tickets, [v.id]: { round: roundOf(v), nums } } }));
    say(`Ticket entered in ${v.name}. Good luck!`);
  };

  const openGame = (g) => {
    if (['lotto-rapid','lotto-classic','lotto-mega','trx-wingo'].includes(g.id)) { setActiveGame(g.id); setGame(null); setTab('experience'); }
    else if (g.kind === 'lottery') { setVariant(g.variant); setTab('lottery'); }
    else setGame(g);
  };
  const onAction = (a) => {
    if (a === 'claim') { setTab('rewards'); claimDaily(); }
    else setTab(a);
  };
  const reset = () => { const f = seed(); sRef.current = f; setS(f); setTab('home'); say('Demo data reset'); };

  const newPlayed = s.playedIds.filter((id) => GAMES.find((g) => g.id === id)?.tag === 'NEW').length;
  const missionProgress = { m1: s.playedIds.length, m2: s.earnedToday, m3: newPlayed, m5: s.lotteryPlayed };
  const navActive = { lottery: 'promotion', experience: 'home' }[tab] || tab;
  const lv = level(s.xp);

  return (
    <div className="app">
      <div className="bg" aria-hidden="true"><i className="o1" /><i className="o2" /><i className="o3" /><i className="grid" /></div>
      <Header points={s.points} level={lv} onHome={() => setTab('home')} onNotify={() => window.alert('Use your browser menu and choose Install app / Add to Home screen when available.')} />
      <main key={tab} className="fade">
        {tab === 'experience' && activeGame && <GameExperience key={activeGame} gameId={activeGame} onBack={() => setTab('home')} />}
        {tab === 'home' && <Home onOpen={openGame} onAction={onAction} goto={setTab} />}
        {tab === 'games' && <Games onOpen={openGame} />}
        {tab === 'promotion' && <Agency />}
        {tab === 'lottery' && <Lottery variantId={variant} setVariantId={setVariant} tickets={s.tickets} results={s.results} onEnter={enterDraw} onDrawNow={(id) => settle(id)} onBack={() => setTab('games')} />}
        {tab === 'rewards' && <Rewards streak={s.streak} claimedToday={s.claimedToday} onClaim={claimDaily} missionProgress={missionProgress} onMissionClaim={claimMission} claimedMissions={s.claimedMissions} />}
        {tab === 'activity' && <Activity items={s.history} played={s.played} lotteryPlayed={s.lotteryPlayed} />}
        {tab === 'profile' && <Profile points={s.points} level={lv} xp={s.xp} played={s.played} streak={s.streak} spun={s.spun} lotteryPlayed={s.lotteryPlayed} onReset={reset} goto={setTab} />}
      </main>
      <SafetyFooter />
      <AddToDesktop />
      {tab === 'home' && <FloatingShortcuts />}
      <BottomNav active={navActive} onChange={setTab} canClaim={!s.claimedToday} />
      <GameModal key={game?.id} game={game} onClose={() => setGame(null)} onPlayed={onPlayed} />
      <Toast msg={toast} />
    </div>
  );
}
