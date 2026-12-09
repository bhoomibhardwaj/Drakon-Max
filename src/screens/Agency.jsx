import React, { useState } from 'react';
import Icon from '../components/Icons.jsx';

const ROWS = [
  ['copy','Copy invitation code','30196-731348'],
  ['list','Subordinate data',''],
  ['coin','Commission detail',''],
  ['book','Invitation rules',''],
  ['user','Agent line customer service',''],
  ['rebate','Rebate ratio',''],
];
const SUBORDINATES = [
  { uid: '82***14', level: 'L1 · Direct', joined: 'Dec 08, 2026', status: 'Active', contribution: '1,250 pts' },
  { uid: '46***09', level: 'L1 · Direct', joined: 'Dec 06, 2026', status: 'Active', contribution: '860 pts' },
  { uid: '19***72', level: 'L2 · Team', joined: 'Dec 02, 2026', status: 'Active', contribution: '420 pts' },
  { uid: '73***51', level: 'L2 · Team', joined: 'Nov 29, 2026', status: 'Inactive', contribution: '0 pts' },
];
const COMMISSIONS = [
  { date: 'Dec 09, 2026', source: 'Team activity bonus', amount: '+0.014 pts' },
  { date: 'Dec 08, 2026', source: 'Direct referral demo', amount: '+12 pts' },
  { date: 'Dec 07, 2026', source: 'Team activity bonus', amount: '+8 pts' },
];

function DetailContent({ active }) {
  if (active === 'Subordinate data') return <>
    <div className="promo-stat-row"><div><b>5</b><small>Direct members</small></div><div><b>33</b><small>Team members</small></div><div><b>4</b><small>Sample records</small></div></div>
    <p className="promo-disclaimer">Illustrative demo records. Connect your backend to display real referral data.</p>
    <div className="promo-table"><div className="promo-table-head"><span>Member / Level</span><span>Status</span><span>Activity</span></div>{SUBORDINATES.map(row=><div className="promo-table-row" key={row.uid}><span><b>{row.uid}</b><small>{row.level} · {row.joined}</small></span><span className={row.status==='Active'?'status-active':'status-idle'}>{row.status}</span><span>{row.contribution}</span></div>)}</div>
  </>;
  if (active === 'Commission detail') return <>
    <div className="promo-highlight"><small>Demo commission total</small><b>20.014 pts</b><span>Sample history · points only</span></div>
    <div className="promo-table">{COMMISSIONS.map((row,i)=><div className="promo-commission-row" key={i}><span><b>{row.source}</b><small>{row.date}</small></span><strong>{row.amount}</strong></div>)}</div>
  </>;
  if (active === 'Invitation rules') return <ol className="promo-rules"><li>Share your invitation code with friends.</li><li>New members can enter the code during registration.</li><li>Referral progress appears in Subordinate Data after it is recorded.</li><li>All figures in this demo are simulated points, not cash or withdrawable rewards.</li></ol>;
  if (active === 'Agent line customer service') return <div className="promo-support"><span>🎧</span><b>Partner support</b><p>For account or referral questions, use the support channel configured by your site administrator.</p><small>No external support account is connected in this demo.</small></div>;
  if (active === 'Rebate ratio') return <>
    <div className="promo-stat-row"><div><b>0.8%</b><small>Direct demo rate</small></div><div><b>0.2%</b><small>Team demo rate</small></div></div>
    <p className="promo-disclaimer">Example rates for interface preview only. Actual rates must come from your server configuration.</p>
  </>;
  return <p className="promo-disclaimer">Your invitation code is ready to share.</p>;
}

export default function Agency() {
  const [copied,setCopied]=useState(false);
  const [active,setActive]=useState('');
  const copy=async()=>{try{await navigator.clipboard?.writeText('30196-731348');}catch{}setCopied(true);setTimeout(()=>setCopied(false),1800);};
  return <div className="screen agency-screen">
    <div className="screen-head"><h2 className="title">Promotion</h2><span className="chip-free">PARTNER CENTER</span></div>
    <div className="agency-overview glass"><div><small>Team commission · demo</small><strong>20.014 <em>PTS</em></strong><span>Referral activity overview</span></div><div className="agency-overview-orb">✦</div></div>
    <div className="agency-menu glass">
      {ROWS.map(([ico,name,sub])=><button key={name} className="agency-row" onClick={name==='Copy invitation code'?copy:()=>setActive(name)}>
        <span className="agency-icon"><Icon name={ico==='copy'?'ticket':ico==='list'?'games':ico==='coin'?'coin':ico==='book'?'help':ico==='user'?'user':'chart'} size={19}/></span>
        <b>{name}</b>{name==='Copy invitation code'?<><em>{copied?'Copied!':sub}</em><span className="copy-glyph">▢</span></>:<i>›</i>}
      </button>)}
      <section className="agency-data"><h3><span>✺</span> Promotion data</h3><div className="agency-data-grid">
        <div><strong>₹0.014</strong><small>This week · demo</small></div><div><strong>1,464.282</strong><small>Total commission · demo</small></div><div><strong>5</strong><small>Direct subordinates</small></div><div><strong>33</strong><small>Team subordinates</small></div>
      </div></section>
    </div>
    {active && <div className="promo-modal-backdrop" onClick={()=>setActive('')}><section className="promo-modal glass promo-detail-modal" onClick={e=>e.stopPropagation()}>
      <button className="modal-close" onClick={()=>setActive('')} aria-label="Close">×</button><span className="modal-kicker">PARTNER CENTER</span><h3>{active}</h3><DetailContent active={active}/><button className="btn-gold wide" onClick={()=>setActive('')}>Close</button>
    </section></div>}
  </div>;
}
