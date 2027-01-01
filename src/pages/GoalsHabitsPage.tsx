import { Flame, Plus, Target } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { CheckCircle2, Circle } from 'lucide-react';
import { sampleGoals, sampleHabits } from '@/data/samples';

const dayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function GoalsHabitsPage() {
  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Goals & Habits"
        subtitle="Long-term targets and the daily routines that get you there."
        actions={
          <button className="flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-navy-deep shadow-glow transition-all duration-200 hover:brightness-110 active:scale-[0.98]">
            <Plus size={16} />
            New goal
          </button>
        }
      />

      <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-ink">
        <Target size={18} className="text-accent" />
        Goals
      </h2>
      <div className="grid gap-5 lg:grid-cols-3">
        {sampleGoals.map((goal) => (
          <Card key={goal.id} className="p-6 transition-all duration-300 hover:-translate-y-0.5">
            <div className="flex items-start justify-between">
              <h3 className="font-display font-semibold text-ink">{goal.title}</h3>
              <Badge tone="accent">{goal.target}</Badge>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{goal.description}</p>
            <div className="mt-4">
              <div className="mb-1.5 flex justify-between text-xs text-ink-faint">
                <span>Progress</span>
                <span>{goal.progress}%</span>
              </div>
              <ProgressBar value={goal.progress} />
            </div>
            <ul className="mt-4 space-y-2">
              {goal.milestones.map((m) => (
                <li key={m.label} className="flex items-center gap-2.5 text-sm">
                  {m.done ? (
                    <CheckCircle2 size={16} className="shrink-0 text-accent" />
                  ) : (
                    <Circle size={16} className="shrink-0 text-ink-faint" />
                  )}
                  <span className={m.done ? 'text-ink-faint line-through' : 'text-ink-muted'}>
                    {m.label}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <h2 className="mb-4 mt-10 flex items-center gap-2 font-display text-lg font-semibold text-ink">
        <Flame size={18} className="text-accent" />
        Habits this week
      </h2>
      <Card className="divide-y divide-white/[0.05] overflow-hidden">
        {sampleHabits.map((habit) => (
          <div key={habit.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
            <div className="min-w-[160px] flex-1">
              <p className="text-sm font-medium text-ink">{habit.name}</p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-faint">
                <Flame size={11} className="text-amber-400" />
                {habit.streak} day streak
              </p>
            </div>
            <div className="flex gap-1.5">
              {habit.week.map((done, i) => (
                <span
                  key={i}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-[10px] font-semibold transition-all duration-200 ${
                    done
                      ? 'bg-accent/20 text-accent ring-1 ring-accent/40'
                      : 'bg-white/[0.04] text-ink-faint ring-1 ring-white/[0.06]'
                  }`}
                >
                  {dayLabels[i]}
                </span>
              ))}
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}
