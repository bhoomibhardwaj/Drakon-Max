import React from 'react';
import { Art } from './Art.jsx';

const artMap = { wheelart: 'wheel', wheel: 'wheel', chest: 'chest', dice: 'dice', rocket: 'rocket', coin: 'crown', fish: 'fish', card: 'cards' };

// Original, self-contained illustrated game emblems. Each card gets unique SVG
// gradient IDs so artwork never inherits another card's colours.
export default function GameArtwork({ shape, className = '', uid = 'art', a = '#ffb347', b = '#6b2b85' }) {
  const id = String(uid).replace(/[^a-zA-Z0-9_-]/g, '');
  const gradient = (name) => `${name}-${id}`;
  const defs = <defs>
    <linearGradient id={gradient('gold')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff8c8"/><stop offset=".38" stopColor="#ffc34d"/><stop offset=".72" stopColor="#e77b25"/><stop offset="1" stopColor="#8e3d20"/></linearGradient>
    <linearGradient id={gradient('red')} x1="0" y1="0" x2=".9" y2="1"><stop stopColor="#ffb0b7"/><stop offset=".4" stopColor="#ff5268"/><stop offset="1" stopColor="#a90f4d"/></linearGradient>
    <linearGradient id={gradient('purple')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f5c6ff"/><stop offset=".45" stopColor="#a64cff"/><stop offset="1" stopColor="#4d2ba2"/></linearGradient>
    <linearGradient id={gradient('blue')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d4f5ff"/><stop offset=".42" stopColor="#55a9ff"/><stop offset="1" stopColor="#2145a8"/></linearGradient>
    <linearGradient id={gradient('teal')} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c4fff0"/><stop offset=".45" stopColor="#25d0b8"/><stop offset="1" stopColor="#087c91"/></linearGradient>
    <linearGradient id={gradient('tray')} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffe9a3"/><stop offset=".5" stopColor="#d88936"/><stop offset="1" stopColor="#793b25"/></linearGradient>
    <radialGradient id={gradient('shine')} cx=".3" cy=".2" r=".8"><stop stopColor="#fff" stopOpacity=".9"/><stop offset=".35" stopColor="#fff" stopOpacity=".22"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></radialGradient>
    <filter id={gradient('shadow')} x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur in="SourceAlpha" stdDeviation="4"/><feOffset dy="5"/><feComponentTransfer><feFuncA type="linear" slope=".32"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>;
  const star = (x,y,s=1) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-14 4-4 15-3 6 4 9 15 0 9-9 15-6 4-15-3-4-4Z" fill="#ffe89a" stroke="#fff8d9" strokeWidth="2"/>;
  const orb = (x,y,r,color,text) => <g filter={`url(#${gradient('shadow')})`}><circle cx={x} cy={y} r={r} fill={color} stroke="#fff0c8" strokeWidth="2"/><circle cx={x-r*.28} cy={y-r*.3} r={r*.55} fill={`url(#${gradient('shine')})`}/>{text && <text x={x} y={y+r*.27} textAnchor="middle" fontSize={r*.85} fontWeight="1000" fill="white">{text}</text>}</g>;
  let picture;
  if (shape === 'wingo') picture = <>
    <ellipse cx="62" cy="105" rx="49" ry="9" fill="#4b2030" opacity=".28"/>{star(29,32,.72)}{star(92,20,.86)}
    <g filter={`url(#${gradient('shadow')})`}><circle cx="67" cy="66" r="43" fill={`url(#${gradient('gold')})`} stroke="#fff0a7" strokeWidth="3"/><circle cx="67" cy="66" r="33" fill={`url(#${gradient('red')})`} stroke="#ffd5b7" strokeWidth="3"/><circle cx="55" cy="53" r="12" fill="white" opacity=".24"/><text x="67" y="82" textAnchor="middle" fontSize="43" fontWeight="1000" fill="#fff">8</text></g>
    <path d="m82 8 6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2Z" fill="#ffe88e" stroke="white" strokeWidth="2"/>
    {orb(24,96,13,`url(#${gradient('teal')})`,'5')}{orb(105,100,12,`url(#${gradient('teal')})`,'7')}
    <circle cx="27" cy="25" r="7" fill="#ffcf57" stroke="white" strokeWidth="2"/>
  </>;
  else if (shape === 'k3') picture = <>
    <ellipse cx="61" cy="104" rx="49" ry="10" fill="#552c1d" opacity=".3"/>{star(23,37,.7)}{star(99,25,.6)}
    <path d="M12 74Q15 58 60 55Q105 58 108 74L101 96Q60 112 19 96Z" fill={`url(#${gradient('tray')})`} stroke="#ffe7a3" strokeWidth="3"/>
    <ellipse cx="60" cy="73" rx="43" ry="15" fill="#f9d17b" stroke="#fff0bb" strokeWidth="3"/>
    <g transform="translate(31 8) rotate(-10 31 40)" filter={`url(#${gradient('shadow')})`}><path d="M5 25 30 8 61 18 37 38Z" fill="#fff2df"/><path d="M5 25 37 38 37 78 5 61Z" fill="#f7b1a2"/><path d="M37 38 61 18 61 58 37 78Z" fill="#f16b68"/><g fill="#e52f4d"><circle cx="21" cy="33" r="4"/><circle cx="48" cy="29" r="4"/><circle cx="21" cy="53" r="4"/><circle cx="48" cy="52" r="4"/><circle cx="36" cy="57" r="4"/></g><path d="M12 26 30 14 54 22" fill="none" stroke="white" strokeWidth="3" opacity=".8"/></g>
    <ellipse cx="61" cy="83" rx="18" ry="7" fill="#8b2240"/><ellipse cx="61" cy="80" rx="14" ry="5" fill="#ff6b8a" stroke="#ffd3b1" strokeWidth="2"/>
  </>;
  else if (shape === 'fiveD') picture = <>
    <ellipse cx="62" cy="107" rx="49" ry="8" fill="#342052" opacity=".3"/>{star(22,31,.8)}{star(100,23,.62)}
    <path d="M12 79Q12 70 24 70H98Q110 70 110 80V99Q110 105 101 105H20Q12 105 12 98Z" fill={`url(#${gradient('tray')})`} stroke="#ffe9b1" strokeWidth="3"/>
    <path d="M20 78H102V93H20Z" fill="#ffcf76" stroke="#fff0c5" strokeWidth="2"/><path d="M25 85h70" stroke="#a95d31" strokeWidth="3" strokeDasharray="4 4"/>
    {orb(61,53,37,`url(#${gradient('purple')})`,'5D')}{orb(26,86,10,`url(#${gradient('teal')})`,'9')}{orb(97,87,11,`url(#${gradient('red')})`,'8')}
    <path d="M35 25q18-20 37-4" fill="none" stroke="#fff" strokeWidth="3" opacity=".6" strokeLinecap="round"/>
  </>;
  else if (shape === 'trx') picture = <>
    <ellipse cx="60" cy="107" rx="43" ry="8" fill="#153f5b" opacity=".28"/>{star(24,28,.7)}{star(101,31,.62)}
    <path d="M60 8 105 29 97 83 60 111 23 83 15 29Z" fill={`url(#${gradient('teal')})`} stroke="#e2fff8" strokeWidth="4" filter={`url(#${gradient('shadow')})`}/>
    <path d="M37 35h46v10H66v42H54V45H37Z" fill="#fff"/><path d="M42 60h36v9H42Z" fill="#fff" opacity=".9"/>
    <circle cx="94" cy="21" r="11" fill="#ffe58a" stroke="white" strokeWidth="3"/><path d="M94 15v12m-4-8h8" stroke="#76501b" strokeWidth="2" strokeLinecap="round"/>
    {orb(24,91,10,`url(#${gradient('blue')})`,'T')}
  </>;
  else {
    const file = artMap[shape];
    if (file) return <img className={`game-artwork ${className}`} src={`/artworks/${file}.webp`} alt="" aria-hidden="true" draggable="false" loading="lazy"/>;
    return <Art shape={shape} uid={uid} a={a} b={b}/>;
  }
  return <svg className={`game-artwork ${className}`} viewBox="0 0 120 120" role="img" aria-label={`${shape} game illustration`}>{defs}{picture}</svg>;
}
