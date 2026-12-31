import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Scale } from 'lucide-react';

const sections = {
  privacy: {
    title: 'Privacy Policy',
    icon: ShieldCheck,
    intro: 'Tommy Oliver keeps your productivity data private and uses it only to provide the workspace features you request.',
    points: [
      ['What we store', 'Your account details, projects, tasks, notes, schedules, and assistant conversation history that you create in the app.'],
      ['How we use it', 'To provide authentication, productivity features, analytics inside your workspace, and answers from your authorised records.'],
      ['AI processing', 'Text assistant requests are sent from a secure server function to the configured AI provider. Provider keys are never exposed in your browser.'],
      ['Your control', 'You can edit or delete your records from the app. Database access is protected by authenticated, owner-scoped policies.'],
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    icon: Scale,
    intro: 'By using Tommy Oliver, you agree to use the service responsibly and keep your account credentials secure.',
    points: [
      ['Personal use', 'Tommy Oliver is a personal planning and knowledge workspace. Do not use it for unlawful, abusive, or harmful activity.'],
      ['Your content', 'You retain responsibility for the content you add and for reviewing any AI-generated suggestions before acting on them.'],
      ['Availability', 'The service may change or be temporarily unavailable while improvements, maintenance, or security updates are made.'],
      ['Important decisions', 'AI responses are general productivity assistance, not professional medical, legal, financial, or safety advice.'],
    ],
  },
} as const;

export function LegalPage({ kind }: { kind: keyof typeof sections }) {
  const section = sections[kind];
  const Icon = section.icon;
  return (
    <main className="min-h-screen px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-ink-muted hover:text-accent">
          <ArrowLeft size={15} /> Back to Tommy Oliver
        </Link>
        <div className="glass rounded-2xl p-6 sm:p-10">
          <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent"><Icon size={20} /></span><h1 className="font-display text-2xl font-semibold text-ink">{section.title}</h1></div>
          <p className="mt-6 text-base leading-relaxed text-ink-muted">{section.intro}</p>
          <div className="mt-8 space-y-6">{section.points.map(([heading, text]) => <section key={heading}><h2 className="font-display text-base font-semibold text-ink">{heading}</h2><p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{text}</p></section>)}</div>
          <p className="mt-10 border-t border-white/[0.06] pt-5 text-xs text-ink-faint">Last updated: December 2026. Replace this general template with your organisation’s reviewed legal text before public launch.</p>
        </div>
      </div>
    </main>
  );
}
