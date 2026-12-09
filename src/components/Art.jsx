import React from 'react';

// Original, hand-built SVG illustrations with 3D-style shading (no third-party artwork).
// a = highlight tone, b = deep tone.
export function Art({ shape, a = '#fff', b = '#4a2a7a', uid = 'x' }) {
  const L = `l-${uid}`, R = `r-${uid}`, G = `gd-${uid}`;
  const lin = `url(#${L})`, rad = `url(#${R})`, gold = `url(#${G})`;
  const T = { fontFamily: 'Space Grotesk, Sora, sans-serif', fontWeight: 800 };
  const shine = <ellipse cx="48" cy="46" rx="10" ry="6" fill="#fff" opacity=".45" transform="rotate(-30 48 46)" />;

  const shapes = {
    planet: <>
      <ellipse cx="60" cy="64" rx="54" ry="13" fill="none" stroke={gold} strokeWidth="6" opacity=".6" transform="rotate(-18 60 64)" />
      <circle cx="60" cy="60" r="31" fill={rad} />{shine}
      <path d="M8 70 Q60 92 112 56" fill="none" stroke={gold} strokeWidth="6" strokeLinecap="round" transform="rotate(-18 60 64) translate(0 -4)" />
      <circle cx="98" cy="26" r="5" fill={gold} /><circle cx="20" cy="30" r="3" fill="#fff" opacity=".7" />
    </>,
    gem: <>
      <polygon points="60,16 96,48 60,104 24,48" fill={lin} />
      <polygon points="60,16 78,48 60,104 42,48" fill="#fff" opacity=".24" />
      <polygon points="24,48 96,48 60,34" fill="#fff" opacity=".2" />
      <polygon points="24,48 42,48 60,104" fill="#000" opacity=".12" />
      <path d="M100 22l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" opacity=".9" />
    </>,
    coin: <>
      <ellipse cx="60" cy="68" rx="38" ry="38" fill={b} /><circle cx="60" cy="60" r="38" fill={rad} />
      <circle cx="60" cy="60" r="29" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeDasharray="3 5" />
      <path d="M60 38l6.5 14 15 2-11 10.5 3 15L60 72l-13.5 7.5 3-15L38.5 54l15-2z" fill="#fff" opacity=".92" />{shine}
    </>,
    rocket: <g transform="rotate(35 60 60)">
      <path d="M52 86 Q60 116 68 86Z" fill="#ffd166" /><path d="M55 86 Q60 104 65 86Z" fill="#fff" opacity=".8" />
      <path d="M60 10 C80 30 82 62 74 86 H46 C38 62 40 30 60 10Z" fill={lin} />
      <path d="M60 10 C70 30 72 62 66 86 H60Z" fill="#fff" opacity=".22" />
      <circle cx="60" cy="48" r="10" fill="#0d0a12" /><circle cx="60" cy="48" r="6.5" fill="#8be9ff" /><circle cx="58" cy="46" r="2" fill="#fff" />
      <path d="M46 68 L30 90 L50 84Z M74 68 L90 90 L70 84Z" fill={gold} />
    </g>,
    grid: <>
      {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => {
        const gem = r === 1 && c === 1;
        return <g key={`${r}${c}`}><rect x={20 + c * 28} y={20 + r * 28} width="25" height="25" rx="7" fill={gem ? gold : '#fff'} opacity={gem ? 1 : (r + c) % 2 ? 0.28 : 0.5} />
          {gem && <polygon points="60.5,50 68,60 60.5,72 53,60" fill="#fff" />}</g>;
      }))}
    </>,
    pearl: <>
      <path d="M14 66 C14 36 106 36 106 66 C100 84 20 84 14 66Z" fill={lin} />
      <path d="M14 66 C20 100 100 100 106 66 C90 76 30 76 14 66Z" fill={b} />
      <path d="M26 58 Q60 40 94 58" stroke="#fff" strokeOpacity=".5" strokeWidth="3" fill="none" />
      <circle cx="60" cy="62" r="17" fill={rad} />{<ellipse cx="54" cy="55" rx="5" ry="3" fill="#fff" opacity=".8" />}
      <circle cx="96" cy="26" r="4" fill="#fff" opacity=".6" /><circle cx="108" cy="14" r="2.5" fill="#fff" opacity=".5" />
    </>,
    dice: <>
      <polygon points="60,18 98,38 60,58 22,38" fill="#fff" opacity=".95" />
      <polygon points="22,38 60,58 60,102 22,80" fill={lin} />
      <polygon points="98,38 60,58 60,102 98,80" fill={b} />
      <ellipse cx="60" cy="38" rx="7" ry="3.6" fill={b} />
      {[[34, 54], [48, 70], [38, 78]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="4" ry="4.6" fill="#fff" />)}
      {[[72, 62], [86, 54], [72, 84], [86, 76], [79, 69]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.6" fill="#fff" />)}
    </>,
    plane: <g transform="rotate(-18 60 60)">
      <path d="M8 62 L110 40 L72 62 L110 84Z" fill={lin} />
      <path d="M72 62 L50 96 L58 62Z" fill={b} /><path d="M8 62 L72 62" stroke="#fff" strokeOpacity=".7" strokeWidth="3" />
      <path d="M8 62 L110 40 L72 62Z" fill="#fff" opacity=".28" />
      <path d="M4 82h22M0 92h16" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
    </g>,
    ball: <>
      <circle cx="60" cy="60" r="38" fill={rad} />
      <polygon points="60,38 79,52 72,75 48,75 41,52" fill="#0d0a12" opacity=".7" />
      <path d="M60 22v16M79 52l17-6M72 75l11 15M48 75L37 90M41 52L24 46" stroke="#0d0a12" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" />{shine}
    </>,
    card: <>
      <rect x="18" y="26" width="54" height="78" rx="10" fill="#fff" opacity=".4" transform="rotate(-16 45 65)" />
      <rect x="38" y="16" width="60" height="86" rx="11" fill={lin} stroke="#fff" strokeOpacity=".5" strokeWidth="2" transform="rotate(10 68 59)" />
      <g transform="rotate(10 68 59)"><path d="M68 38c11 12 18 16 18 26a10 10 0 01-18 5 10 10 0 01-18-5c0-10 7-14 18-26z" fill="#fff" /><path d="M64 80h8l-4-8z" fill="#fff" /></g>
    </>,
    chest: <>
      <ellipse cx="60" cy="104" rx="40" ry="7" fill="#000" opacity=".3" />
      <rect x="20" y="58" width="80" height="44" rx="9" fill={lin} />
      <path d="M20 66 Q60 10 100 66Z" fill={gold} /><path d="M20 66 Q60 10 100 66Z" fill="#fff" opacity=".25" />
      <rect x="52" y="62" width="16" height="22" rx="4" fill="#0d0a12" opacity=".7" /><circle cx="60" cy="71" r="3" fill="#ffd166" />
      <circle cx="28" cy="38" r="10" fill={gold} /><circle cx="94" cy="32" r="8" fill={gold} /><circle cx="62" cy="20" r="9" fill={gold} />
    </>,
    comet: <>
      <path d="M96 24 L14 84 L22 96 L104 40Z" fill={lin} opacity=".55" /><path d="M92 28 L30 90" stroke="#fff" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round" />
      <circle cx="90" cy="34" r="24" fill={rad} />{<ellipse cx="82" cy="26" rx="7" ry="4" fill="#fff" opacity=".6" />}
      <circle cx="30" cy="30" r="3" fill="#fff" /><circle cx="18" cy="52" r="2" fill="#fff" opacity=".7" />
    </>,
    fish: <>
      <ellipse cx="56" cy="60" rx="36" ry="24" fill={lin} />
      <path d="M88 60 L112 40 L112 80Z" fill={b} /><path d="M50 38 Q62 20 74 40Z" fill={b} />
      <path d="M48 40 Q62 60 48 80" stroke="#fff" strokeOpacity=".55" strokeWidth="4" fill="none" />
      <circle cx="38" cy="54" r="6" fill="#fff" /><circle cx="37" cy="54" r="3" fill="#0d0a12" />
      <ellipse cx="50" cy="46" rx="14" ry="5" fill="#fff" opacity=".3" transform="rotate(-12 50 46)" />
      <circle cx="22" cy="30" r="4" fill="#fff" opacity=".5" /><circle cx="14" cy="18" r="2.5" fill="#fff" opacity=".4" />
    </>,
    wheelart: <>
      <circle cx="60" cy="60" r="46" fill={gold} />
      <circle cx="60" cy="60" r="40" fill={b} />
      {Array.from({ length: 8 }, (_, i) => {
        const a0 = (i * 45 - 22.5) * Math.PI / 180, a1 = (i * 45 + 22.5) * Math.PI / 180;
        const p = (r, t) => `${60 + r * Math.sin(t)} ${60 - r * Math.cos(t)}`;
        return <path key={i} d={`M60 60 L${p(40, a0)} A40 40 0 0 1 ${p(40, a1)}Z`} fill={i % 2 ? '#fff' : a} opacity={i % 2 ? 0.35 : 0.9} />;
      })}
      <circle cx="60" cy="60" r="11" fill={gold} /><circle cx="60" cy="60" r="5" fill="#0d0a12" opacity=".6" />
      <path d="M60 6 L69 22 L51 22Z" fill="#fff" stroke="#0d0a12" strokeOpacity=".4" strokeWidth="1.5" />
    </>,
    lotto: <>
      <path d="M8 40h26M2 56h24M10 72h20" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
      <circle cx="68" cy="60" r="38" fill={rad} />
      <circle cx="68" cy="60" r="22" fill="#fff" opacity=".92" />
      <text x="68" y="71" textAnchor="middle" fontSize="32" fill={b} style={T}>7</text>{shine}
    </>,
    ticket: <>
      <g transform="rotate(-8 60 60)">
        <path d="M12 34h96v14a8 8 0 000 16v22H12V64a8 8 0 000-16z" fill={lin} stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
        <path d="M84 34v52" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeDasharray="4 4" />
        <path d="M18 34h96v10H18z" fill="#fff" opacity=".18" />
        {[24, 40, 56].map((x, i) => <circle key={i} cx={x} cy="60" r="8" fill="#fff" opacity=".92" />)}
        <text x="96" y="66" textAnchor="middle" fontSize="18" fill="#fff" style={T}>★</text>
      </g>
    </>,
    mega: <>
      <circle cx="38" cy="76" r="24" fill={rad} /><circle cx="84" cy="74" r="24" fill={lin} /><circle cx="60" cy="86" r="22" fill={rad} />
      <text x="38" y="85" textAnchor="middle" fontSize="22" fill="#fff" style={T}>9</text>
      <text x="84" y="83" textAnchor="middle" fontSize="22" fill="#fff" style={T}>21</text>
      <path d="M32 40l9-12 9 10 10-14 10 14 9-10 9 12-4 14H36z" fill={gold} stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" transform="translate(0 -4)" />
      <circle cx="60" cy="24" r="3" fill="#fff" />
    </>,
  };

  return (
    <svg viewBox="0 0 120 120" className="art" aria-hidden="true">
      <defs>
        <linearGradient id={L} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
        <radialGradient id={R} cx=".34" cy=".3" r=".85"><stop offset="0" stopColor="#fff" /><stop offset=".28" stopColor={a} /><stop offset="1" stopColor={b} /></radialGradient>
        <linearGradient id={G} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2c2" /><stop offset=".5" stopColor="#f2b544" /><stop offset="1" stopColor="#b9731c" /></linearGradient>
      </defs>
      <g style={{ filter: 'drop-shadow(0 8px 10px rgba(0,0,0,.4))' }}>{shapes[shape] || shapes.gem}</g>
    </svg>
  );
}

// Drakon Max emblem: a glowing "D" inside a double orbit.
export function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="logo-svg">
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2c2" /><stop offset=".55" stopColor="#f2b544" /><stop offset="1" stopColor="#b9731c" /></linearGradient>
        <linearGradient id="lg2" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#8b5cf6" /><stop offset="1" stopColor="#22d3ee" /></linearGradient>
        <radialGradient id="lg3" cx=".5" cy=".4" r=".7"><stop offset="0" stopColor="#3b1d6e" /><stop offset="1" stopColor="#120a24" /></radialGradient>
      </defs>
      <circle cx="24" cy="24" r="21" fill="url(#lg3)" stroke="url(#lg1)" strokeWidth="2" />
      <ellipse cx="24" cy="24" rx="21" ry="8" fill="none" stroke="url(#lg2)" strokeWidth="1.6" transform="rotate(-28 24 24)" opacity=".95" />
      <path fillRule="evenodd" d="M14 11h9.5a13 13 0 010 26H14zM19.5 16v16h4a8 8 0 000-16z" fill="url(#lg1)" />
      <circle cx="38" cy="11" r="2" fill="#fff" />
    </svg>
  );
}

// Rounded-square game logo badge (used in cards, history, modal).
export function GameLogo({ game, size = 44 }) {
  return (
    <span className="glogo" style={{ width: size, height: size, '--a': game.a, '--b': game.b }}>
      <Art shape={game.shape} a="#ffffff" b={game.d} uid={`gl-${game.id}-${size}`} />
    </span>
  );
}
