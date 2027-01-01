import { Bot, CalendarClock, Sparkles, Sun, Sunrise, Sunset } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { sampleTasks } from '@/data/samples';

const blocks = [
  {
    icon: Sunrise,
    label: 'Morning',
    time: '08:00 – 11:00',
    focus: 'Deep work',
    suggestion: 'Review hero section copy — your most demanding task, scheduled at your peak hours.',
    task: 't1',
    tone: 'accent' as const,
  },
  {
    icon: Sun,
    label: 'Midday',
    time: '11:30 – 12:30',
    focus: 'Admin & quick wins',
    suggestion: 'Send invoice to client, then fix the mobile navigation overlap (est. 45 min).',
    task: 't2',
    tone: 'blue' as const,
  },
  {
    icon: Sunset,
    label: 'Afternoon',
    time: '14:00 – 16:30',
    focus: 'Creative work',
    suggestion: 'Draft the Q1 article outline and update design tokens in Figma.',
    task: 't4',
    tone: 'amber' as const,
  },
  {
    icon: CalendarClock,
    label: 'Evening',
    time: '18:00 – 19:00',
    focus: 'Life admin',
    suggestion: 'Compare desk converters and book the dentist appointment — low effort tasks.',
    task: 't5',
    tone: 'pink' as const,
  },
];

export function PlannerPage() {
  const todayTasks = sampleTasks.filter((t) => !t.done && t.dueDate === 'Today');

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Smart Planner"
        subtitle="A suggested flow for today, built from your tasks and priorities."
        actions={
          <button className="flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-navy-deep shadow-glow transition-all duration-200 hover:brightness-110 active:scale-[0.98]">
            <Sparkles size={16} />
            Regenerate plan
          </button>
        }
      />

      <Card className="mb-6 flex items-start gap-4 border-accent/25 bg-accent/[0.06] p-5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
          <Bot size={19} />
        </span>
        <div>
          <h2 className="font-display font-semibold text-ink">Assistant summary</h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">
            You have {todayTasks.length} tasks due today across 2 projects. Your plan protects 90
            minutes of deep work in the morning and batches low-energy tasks into the evening.
            Total scheduled load: 6.5 hours — leave the 17:00–18:00 window unscheduled as a buffer.
          </p>
        </div>
      </Card>

      <div className="grid gap-5 md:grid-cols-2">
        {blocks.map(({ icon: Icon, label, time, focus, suggestion, tone }) => (
          <Card key={label} className="p-6 transition-all duration-300 hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    tone === 'accent'
                      ? 'bg-accent/15 text-accent'
                      : tone === 'blue'
                        ? 'bg-sky-400/15 text-sky-300'
                        : tone === 'amber'
                          ? 'bg-amber-400/15 text-amber-300'
                          : 'bg-pink-400/15 text-pink-300'
                  }`}
                >
                  <Icon size={17} />
                </span>
                <div>
                  <h3 className="font-display font-semibold text-ink">{label}</h3>
                  <p className="text-xs text-ink-faint">{time}</p>
                </div>
              </div>
              <Badge tone={tone}>{focus}</Badge>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">{suggestion}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
