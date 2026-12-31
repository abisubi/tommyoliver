import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { initializeAnalytics } from '@/lib/analytics';

const key = 'tommy-oliver-cookie-consent';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const consent = localStorage.getItem(key); if (consent === 'accepted') initializeAnalytics(); else if (!consent) setVisible(true); }, []);
  if (!visible) return null;
  const accept = () => { localStorage.setItem(key, 'accepted'); initializeAnalytics(); setVisible(false); };
  const decline = () => { localStorage.setItem(key, 'declined'); setVisible(false); };
  return <div className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-white/[0.12] bg-navy-deep/95 p-4 shadow-card backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between"><p className="text-xs leading-relaxed text-ink-muted">We use optional, privacy-friendly analytics to improve Tommy Oliver. Core workspace features work without analytics. Read our <Link to="/privacy" className="text-accent hover:underline">Privacy Policy</Link>.</p><div className="flex shrink-0 gap-2"><button onClick={decline} className="rounded-lg border border-white/[0.1] px-3 py-2 text-xs text-ink-muted hover:text-ink">Decline</button><button onClick={accept} className="rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-navy-deep">Accept analytics</button></div></div>;
}
