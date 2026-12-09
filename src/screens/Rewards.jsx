import React from 'react';
import Icon from '../components/Icons.jsx';
import { DAILY, MISSIONS } from '../data.js';

export default function Rewards({ streak, claimedToday, onClaim, missionProgress, onMissionClaim, claimedMissions }) {
  return (
    <div className="screen">
      <div className="screen-head"><h2 className="title">Rewards</h2><span className="chip-free">{streak}-DAY STREAK</span></div>

      <section className="panel glass">
        <div className="panel-head"><h3><Icon name="gift" size={18} /> Daily check-in</h3><span className="muted">Day {Math.min(streak + (claimedToday ? 0 : 1), 7)} of 7</span></div>
        <div className="days">
          {DAILY.map((d) => {
            const done = d.day <= streak; const today = d.day === streak + 1 && !claimedToday;
            return (
              <div key={d.day} className={`day ${done ? 'done' : ''} ${today ? 'today' : ''} ${d.day === 7 ? 'big' : ''}`}>
                <small>Day {d.day}</small><span><Icon name={done ? 'check' : d.day === 7 ? 'gem' : 'coin'} size={22} /></span><b>+{d.pts}</b>
              </div>
            );
          })}
        </div>
        <button className="btn-gold wide" disabled={claimedToday} onClick={onClaim}>{claimedToday ? 'Come back tomorrow' : 'Claim today’s reward'}</button>
      </section>

      <section className="panel glass">
        <div className="panel-head"><h3><Icon name="target" size={18} /> Missions</h3><span className="muted">{claimedMissions.length}/{MISSIONS.length} done</span></div>
        {MISSIONS.map((m) => {
          const p = Math.min(missionProgress[m.id] || 0, m.goal); const ready = p >= m.goal; const got = claimedMissions.includes(m.id);
          return (
            <div key={m.id} className="mission">
              <span className="m-ico"><Icon name={m.icon} size={18} /></span>
              <div className="mi">
                <b>{m.title}</b>
                <div className="bar"><i style={{ width: `${(p / m.goal) * 100}%` }} /></div>
                <small>{p}/{m.goal}</small>
              </div>
              <button className={ready && !got ? 'btn-gold sm' : 'btn-ghost sm'} disabled={!ready || got} onClick={() => onMissionClaim(m)}>{got ? 'Claimed' : `+${m.reward}`}</button>
            </div>
          );
        })}
      </section>
    </div>
  );
}
