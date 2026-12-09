import React, { useEffect, useState } from 'react';
import Icon from './Icons.jsx';

export default function AddToDesktop() {
  const [installEvent,setInstallEvent] = useState(null);
  const [visible,setVisible] = useState(() => { try { return !sessionStorage.getItem('drakon-install-dismissed'); } catch { return true; } });
  const [installed,setInstalled] = useState(false);
  useEffect(() => {
    const capture = (event) => { event.preventDefault(); setInstallEvent(event); };
    const done = () => { setInstalled(true); setVisible(false); };
    window.addEventListener('beforeinstallprompt',capture);
    window.addEventListener('appinstalled',done);
    return () => { window.removeEventListener('beforeinstallprompt',capture); window.removeEventListener('appinstalled',done); };
  },[]);
  if (!visible || installed) return null;
  const install = async () => {
    if (!installEvent) { window.alert('To install Drakon Max, open your browser menu and choose “Install app” or “Add to Home screen” if available.'); return; }
    installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
  };
  return <div className="install-nudge"><span className="install-mark">DM</span><span className="install-copy"><b>Add to Desktop</b><small>Quick access to Drakon Max</small></span><button onClick={install} aria-label="Install Drakon Max"><Icon name="download" size={16}/></button><button className="install-close" onClick={()=>{setVisible(false);try { sessionStorage.setItem('drakon-install-dismissed','1'); } catch {}}} aria-label="Dismiss install prompt"><Icon name="close" size={14}/></button></div>;
}
