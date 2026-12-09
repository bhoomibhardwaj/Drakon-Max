import React, { useEffect, useMemo, useState } from 'react';

const initial = [24,31,28,43,37,52,48,61,55,68,63,77];
export default function DemoEarningsChart() {
  const [values,setValues] = useState(initial);
  useEffect(() => {
    const id = window.setInterval(() => setValues(v => [...v.slice(1), Math.max(18,Math.min(88,v[v.length-1] + Math.round((Math.random()-.42)*17)))]), 2400);
    return () => window.clearInterval(id);
  }, []);
  const points = useMemo(() => values.map((v,i) => `${20+i*32},${145-v*1.25}`).join(' '),[values]);
  const area = `20,145 ${points} 372,145`;
  return (
    <section className="earnings-panel">
      <div className="section-heading"><div><span className="premium-eyebrow">LIVE SIMULATION</span><h3>TODAY'S EARNINGS CHART</h3></div><span className="demo-pill">DEMO DATA</span></div>
      <div className="chart-stats"><div><small>Demo points today</small><strong>— <em>PTS</em></strong><span>Illustrative only</span></div><div><small>Activity trend</small><strong className="trend-up">↗ Updating</strong><span>Auto-refresh simulation</span></div></div>
      <div className="chart-wrap">
        <div className="chart-y"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div>
        <svg viewBox="0 0 392 160" role="img" aria-label="Continuously updating illustrative demo points chart" preserveAspectRatio="none">
          <defs><linearGradient id="chartFillDrakon" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#a66bff" stopOpacity=".48"/><stop offset="100%" stopColor="#22d3ee" stopOpacity="0"/></linearGradient><linearGradient id="chartLineDrakon"><stop stopColor="#c58aff"/><stop offset="55%" stopColor="#4bdcff"/><stop offset="100%" stopColor="#ffd27a"/></linearGradient></defs>
          {[20,51,82,113,145].map(y=><line key={y} x1="20" y1={y} x2="372" y2={y} stroke="rgba(255,255,255,.11)" strokeDasharray="3 5"/>)}
          <polygon points={area} fill="url(#chartFillDrakon)"/><polyline points={points} fill="none" stroke="url(#chartLineDrakon)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
          {values.map((v,i)=><circle key={i} cx={20+i*32} cy={145-v*1.25} r={i===values.length-1?5:2.5} fill="#f6d28b" stroke="#fff" strokeWidth="1.5"/>)}
        </svg>
      </div>
      <div className="chart-x"><span>09:00</span><span>11:00</span><span>13:00</span><span>15:00</span><span>NOW</span></div>
      <p className="chart-disclaimer">All figures and movement are randomly simulated for interface demonstration. They are not real earnings, financial returns or withdrawable money.</p>
    </section>
  );
}
