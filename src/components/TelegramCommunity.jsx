import React from 'react';

// Add your official community invite before publishing.
export const TELEGRAM_URL = 'ADD_YOUR_TELEGRAM_LINK_HERE';
export default function TelegramCommunity() {
  const configured = /^https:\/\/(t\.me|telegram\.me)\//i.test(TELEGRAM_URL);
  const join = () => { if (configured) window.open(TELEGRAM_URL, '_blank', 'noopener,noreferrer'); else window.alert('Telegram community link has not been configured yet.'); };
  return (
    <section className="telegram-panel">
      <div className="telegram-logo"><svg viewBox="0 0 64 64" aria-label="Telegram paper-plane logo" role="img"><defs><linearGradient id="tgBlue" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#45ddff"/><stop offset="1" stopColor="#1688ed"/></linearGradient></defs><circle cx="32" cy="32" r="30" fill="url(#tgBlue)"/><path d="M13 30.2 48.8 16.4c1.7-.6 3.2.4 2.6 3L45.3 47c-.4 1.9-1.6 2.4-3.2 1.4l-9.1-6.7-4.4 4.3c-.5.5-.9.9-1.8.9l.7-9.3 17-15.4c.7-.6-.2-.9-1-.3L22.4 35.1l-9-2.8c-2-.6-2-1.9-.4-2.1Z" fill="#fff"/></svg></div>
      <div className="telegram-copy"><span className="premium-eyebrow">STAY IN THE LOOP</span><h3>JOIN OUR TELEGRAM COMMUNITY</h3><p>Updates, announcements and community news — all in one place.</p><button className="telegram-join" onClick={join}>JOIN TELEGRAM <span>↗</span></button></div>
    </section>
  );
}
