import React, { useState } from 'react';
import Icon from '../components/Icons.jsx';

function AccountDetail({ active, points, played, streak }) {
  const descriptions = {
    'Illegal activity': ['Account safety status', 'No suspicious activity is recorded in this local demo.', 'Keep your login details private and use only trusted devices.'],
    'Notification': ['No new notifications', 'You are all caught up.', 'Game updates and account notices will appear here when available.'],
    'Gifts': ['Gift centre', 'No gifts are waiting to be claimed.', 'New demo rewards will be listed here.'],
    'Game statistics': [`${played} games played`, `${points.toLocaleString('en-IN')} demo points balance`, `Current check-in streak: ${streak} days`],
    'Game History': ['Recent game activity', `${played} demo games played`, 'Open Activity from the bottom navigation to review point history.'],
    'Transaction': ['Transaction history', 'No real-money transactions are supported.', 'This project uses simulated points only.'],
    'Deposit': ['Demo points only', 'No payment gateway is connected.', 'Deposits and cash payments are disabled in this entertainment demo.'],
    'Withdraw': ['Withdrawals unavailable', 'Demo points have no cash value and cannot be withdrawn.', 'No bank or wallet payout service is connected.'],
    'My wallet and available balance': [`${points.toLocaleString('en-IN')} PTS`, 'Your balance is simulated and stored locally in this browser.'],
    'Enter Wallet': [`${points.toLocaleString('en-IN')} PTS available`, 'This is a demo wallet. No deposits or withdrawals are processed.'],
    'VIP': ['VIP 1 · Starter', 'Your demo level increases as you earn experience points.', 'VIP benefits are illustrative and do not represent cash rewards.'],
    'Settings': ['Preferences', 'Account preferences are stored in this demo interface.', 'Language and display options can be configured here.'],
    'Feedback': ['Share feedback', 'Thanks for helping improve Drakon Max.', 'Feedback submission is not connected to a server yet.'],
    'Announcement': ['Latest announcement', 'Welcome to Drakon Max.', 'This is a local demo announcement.'],
    'Customer Service': ['Customer service', 'No external support provider is connected.', 'Please contact the website administrator for assistance.'],
    "Beginner's Guide": ['Getting started', 'Choose a game, read its instructions, then try a free demo round.', 'Your points are fictional and have no monetary value.'],
    'About us': ['About Drakon Max', 'A fictional gaming interface built as an entertainment demo.', 'Adults 18+ · Play responsibly.'],
    'Language': ['Language', 'English is currently selected.', 'Additional languages can be connected later.'],
  };
  const lines = descriptions[active] || [active, 'This account section is ready for connected account data.', 'No external account service is connected in this demo.'];
  return <div className="account-detail-content"><div className="account-detail-icon">✦</div>{lines.map((line,i)=><p key={i} className={i===0?'account-detail-lead':''}>{line}</p>)}</div>;
}

export default function Profile({ points, level, xp, played, streak, onReset, goto }) {
  const [active,setActive]=useState('');
  const actions = [
    ['Wallet','wallet','My wallet and available balance'],['Deposit','deposit','Deposit history and payment options'],
    ['Withdraw','withdraw','Withdrawal history and status'],['VIP','vip','VIP level and benefits'],
  ];
  const quick = [
    ['Game History','history','My game history'],['Transaction','transaction','My transaction history'],
    ['Deposit','deposit','My deposit history'],['Withdraw','withdraw','My withdraw history'],
  ];
  const menu = [['Illegal activity','shield'],['Notification','megaphone'],['Gifts','gift'],['Game statistics','chart']];
  const service = [['Settings','settings'],['Feedback','message'],['Announcement','megaphone'],['Customer Service','headphones'],["Beginner's Guide",'book'],['About us','info']];
  return <div className="screen account-screen">
    <section className="account-identity">
      <div className="account-avatar"><img src="/promotions/power-avatar.jpg" alt="Power profile avatar"/><span>✦</span></div>
      <div className="account-identity-copy"><div className="account-name">POWER <button onClick={()=>setActive('Edit nickname')}>✎</button> <span className="vip-mini">◈ VIP1</span></div>
        <div className="account-uid">UID&nbsp; | &nbsp;30196 <button onClick={()=>{navigator.clipboard?.writeText('30196');setActive('UID copied')}}><Icon name="copy" size={14}/></button></div>
        <small>Last login: 2026-12-08 09:03</small>
      </div>
    </section>
    <section className="account-wallet-card glass">
      <div className="wallet-balance"><div><small>Total balance</small><strong>₹0.892 <button aria-label="Refresh balance" onClick={()=>setActive('Balance refreshed')}>⟳</button></strong></div><button className="btn-gold" onClick={()=>setActive('Enter Wallet')}>Enter Wallet</button></div>
      <div className="wallet-actions">{actions.map(([name,ico])=><button key={name} onClick={()=>setActive(name)} className={`wallet-${ico}`}><span><Icon name={ico==='wallet'?'wallet':ico==='deposit'?'gift':ico==='withdraw'?'credit': 'gem'} size={25}/></span><b>{name}</b></button>)}</div>
    </section>
    <div className="account-quick">{quick.map(([name,ico,sub])=><button key={name} className="account-quick-card glass" onClick={()=>setActive(name)}><span className={`quick-symbol q-${ico}`}><Icon name={ico==='history'?'history':ico==='transaction'?'ticket':ico==='deposit'?'arrow-down-left':'arrow-up-right'} size={22}/></span><span><b>{name}</b><small>{sub}</small></span></button>)}</div>
    <section className="account-menu glass">
      {menu.map(([name,ico])=><button key={name} onClick={()=>setActive(name)}><span><Icon name={ico} size={20}/></span><b>{name}</b><i>›</i></button>)}
      <button onClick={()=>setActive('Language')}><span><Icon name="globe" size={20}/></span><b>Language</b><em>English</em><i>›</i></button>
    </section>
    <section className="service-center glass"><h3>SERVICE CENTER</h3><div>{service.map(([name,ico])=><button key={name} onClick={()=>setActive(name)}><Icon name={ico} size={23}/><small>{name}</small></button>)}</div></section>
    <button className="account-logout" onClick={()=>setActive('Log out')}>⇥ &nbsp; LOG OUT</button>
    <p className="legal">18+ · Please play responsibly.</p>
    {active && <div className="promo-modal-backdrop" onClick={()=>setActive('')}><section className="promo-modal glass account-detail-modal" onClick={e=>e.stopPropagation()}>
      <button className="modal-close" onClick={()=>setActive('')} aria-label="Close">×</button><span className="modal-kicker">ACCOUNT CENTER</span><h3>{active}</h3>
      {active==='Log out' ? <p>Reset this local demo session and return to the home screen?</p> : <AccountDetail active={active} points={points} played={played} streak={streak}/>}
      <div className="modal-actions"><button className="btn-ghost" onClick={()=>setActive('')}>Close</button><button className="btn-gold" onClick={()=>{if(active==='Log out')onReset?.();setActive('');}}> {active==='Log out'?'Confirm':'Done'} </button></div>
    </section></div>}
  </div>;
}
