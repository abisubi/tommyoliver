import { BookOpen, Dumbbell, Moon, Plane, Salad, Users, Wallet } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';

const lifeAreas = [
  {
    icon: Wallet,
    title: 'Finance',
    summary: 'Emergency fund at 72% of the 3-month target. Subscriptions down to 6 after the audit.',
    badge: 'On track',
    tone: 'green' as const,
    progress: 72,
  },
  {
    icon: Dumbbell,
    title: 'Health & Fitness',
    summary: 'Training plan week 6 of 12. Long run up to 12 km. Resting heart rate trending down.',
    badge: 'Strong',
    tone: 'accent' as const,
    progress: 50,
  },
  {
    icon: Users,
    title: 'Relationships',
    summary: 'Dinner with Sam on Friday. Two calls with family planned this week.',
    badge: 'Scheduled',
    tone: 'blue' as const,
    progress: 60,
  },
  {
    icon: BookOpen,
    title: 'Learning',
    summary: 'Deep Work chapter 3 done. Course progress: 8 of 24 lessons this month.',
    badge: 'Steady',
    tone: 'amber' as const,
    progress: 33,
  },
  {
    icon: Salad,
    title: 'Nutrition',
    summary: 'Home cooking 5 of 7 days last week. Meal prep on Sundays is working well.',
    badge: 'On track',
    tone: 'green' as const,
    progress: 71,
  },
  {
    icon: Moon,
    title: 'Rest & Sleep',
    summary: 'Averaging 7.2 hours. Screen curfew at 22:30 improved sleep quality this month.',
    badge: 'Improving',
    tone: 'accent' as const,
    progress: 80,
  },
  {
    icon: Plane,
    title: 'Travel & Fun',
    summary: 'Spring trip planning starts in February. Budget set aside: 40% of target.',
    badge: 'Planned',
    tone: 'pink' as const,
    progress: 40,
  },
];

export function PersonalLifePage() {
  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Personal Life"
        subtitle="A balanced view of everything outside of work."
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {lifeAreas.map(({ icon: Icon, title, summary, badge, tone, progress }) => (
          <Card key={title} className="p-6 transition-all duration-300 hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/12 text-accent">
                <Icon size={18} />
              </span>
              <Badge tone={tone}>{badge}</Badge>
            </div>
            <h3 className="mt-4 font-display font-semibold text-ink">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{summary}</p>
            <div className="mt-4">
              <div className="mb-1.5 flex justify-between text-xs text-ink-faint">
                <span>Balance score</span>
                <span>{progress}%</span>
              </div>
              <ProgressBar value={progress} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
