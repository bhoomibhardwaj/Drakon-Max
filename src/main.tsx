import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

try {
  const savedTheme = localStorage.getItem('drakonmax_theme');
  document.documentElement.classList.toggle('theme-dark', savedTheme === 'dark');
  document.documentElement.classList.toggle('theme-light', savedTheme !== 'dark');
} catch {
  document.documentElement.classList.add('theme-light');
}

createRoot(document.getElementById('root')!).render(<App />);
