import { BarChart3, CheckCircle2, Clock3, Zap } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { Card } from '@/components/ui/Card';
import { weeklyFocus } from '@/data/samples';

const maxHours = Math.max(...weeklyFocus.map((d) => d.hours));

const completionByWeek = [
  { label: 'Week 1', value: 62 },
  { label: 'Week 2', value: 74 },
  { label: 'Week 3', value: 58 },
  { label: 'Week 4', value: 81 },
  { label: 'This week', value: 90 },
];

export function AnalyticsPage() {
  return (
    <div className="animate-fade-up">
      <PageHeader title="Analytics" subtitle="How your time and energy are being spent." />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard label="Focus hours" value="29.5" hint="This week" icon={Clock3} />
        <StatCard label="Tasks completed" value="12" hint="Up 20% vs last week" icon={CheckCircle2} />
        <StatCard label="Completion rate" value="90%" hint="Best week this month" icon={Zap} />
        <StatCard label="Active streak" value="31 days" hint="Personal best" icon={BarChart3} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="mb-6 font-display text-lg font-semibold text-ink">Focus hours per day</h2>
          <div className="flex h-52 items-end justify-between gap-3">
            {weeklyFocus.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-full w-full items-end">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-accent/40 to-accent transition-all duration-500 hover:brightness-125"
                    style={{ height: `${(d.hours / maxHours) * 100}%` }}
                    title={`${d.hours} hours`}
                  />
                </div>
                <span className="text-xs text-ink-faint">{d.day}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="mb-6 font-display text-lg font-semibold text-ink">Task completion by week</h2>
          <div className="space-y-5">
            {completionByWeek.map((w) => (
              <div key={w.label}>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="text-ink-muted">{w.label}</span>
                  <span className="text-ink-faint">{w.value}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent/50 to-accent transition-all duration-700"
                    style={{ width: `${w.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted">
            Your completion rate has improved steadily over the last month. Weeks with more
            scheduled deep-work blocks consistently perform best.
          </p>
        </Card>
      </div>
    </div>
  );
}
