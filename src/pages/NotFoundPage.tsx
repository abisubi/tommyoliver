import { Link } from 'react-router-dom';
import { ArrowLeft, SearchX } from 'lucide-react';

export function NotFoundPage() {
  return <main className="flex min-h-screen items-center justify-center px-4"><div className="text-center"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15 text-accent"><SearchX size={25} /></span><p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-accent">404</p><h1 className="mt-2 font-display text-2xl font-semibold text-ink">Page not found</h1><p className="mt-2 text-sm text-ink-muted">That link does not point to a Tommy Oliver page.</p><Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-navy-deep"><ArrowLeft size={15} />Go home</Link></div></main>;
}
