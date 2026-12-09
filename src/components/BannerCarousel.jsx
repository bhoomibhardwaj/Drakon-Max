import React, { useEffect, useRef, useState } from 'react';
import { Art } from './Art.jsx';
import Icon from './Icons.jsx';

export default function BannerCarousel({ banners, onAction }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(null);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % banners.length), 4500);
    return () => clearInterval(t);
  }, [paused, banners.length]);

  const go = (n) => setI((n + banners.length) % banners.length);
  const onEnd = (x) => {
    if (startX.current == null) return;
    const d = x - startX.current;
    if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1));
    startX.current = null; setPaused(false);
  };

  return (
    <section className="carousel" aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { startX.current = e.touches[0].clientX; setPaused(true); }}
      onTouchEnd={(e) => onEnd(e.changedTouches[0].clientX)}>
      <div className="track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {banners.map((b) => (
          <article key={b.id} className="slide" style={{ '--a': b.a, '--b': b.b, '--c': b.c }}>
            <div className="slide-copy">
              <span className="kicker">{b.kicker}</span>
              <h2>{b.title}</h2>
              <p>{b.sub}</p>
              <button className="btn-gold" onClick={() => onAction(b.action)}>{b.cta}</button>
            </div>
            <div className="slide-art"><Art shape={b.art} a="#fff2c2" b="#c9852a" uid={`b${b.id}`} /></div>
            <span className="spark s1" /><span className="spark s2" /><span className="spark s3" />
          </article>
        ))}
      </div>
      <button className="arrow l" aria-label="Previous" onClick={() => go(i - 1)}><Icon name="back" size={16} /></button>
      <button className="arrow r" aria-label="Next" onClick={() => go(i + 1)}><Icon name="chevron" size={16} /></button>
      <div className="dots">
        {banners.map((b, n) => <button key={b.id} aria-label={`Slide ${n + 1}`} className={n === i ? 'on' : ''} onClick={() => go(n)} />)}
      </div>
    </section>
  );
}
