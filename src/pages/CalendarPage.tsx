import { CalendarDays, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { sampleEvents } from '@/data/samples';

const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// January 2026 starts on a Thursday (offset 3 from Monday)
const cells = Array.from({ length: 35 }, (_, i) => i - 2);

const kindStyles = {
  work: 'bg-accent/15 text-accent border-accent/25',
  personal: 'bg-pink-400/15 text-pink-300 border-pink-400/25',
  health: 'bg-sky-400/15 text-sky-300 border-sky-400/25',
} as const;

export function CalendarPage() {
  const upcoming = [...sampleEvents].sort((a, b) => a.day - b.day).slice(0, 4);

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Calendar"
        subtitle="January 2026 — 7 events scheduled."
        actions={
          <div className="flex items-center gap-2">
            <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] text-ink-muted transition-colors hover:border-accent/30 hover:text-accent">
              <ChevronLeft size={16} />
            </button>
            <button className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] text-ink-muted transition-colors hover:border-accent/30 hover:text-accent">
              <ChevronRight size={16} />
            </button>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="mb-4 grid grid-cols-7 gap-1 text-center text-xs font-medium uppercase tracking-wider text-ink-faint">
            {daysOfWeek.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {cells.map((day, i) => {
              const isValid = day >= 1 && day <= 31;
              const dayEvents = sampleEvents.filter((e) => e.day === day);
              const isToday = day === 30;
              return (
                <div
                  key={i}
                  className={`flex min-h-[84px] flex-col rounded-lg border p-1.5 transition-colors duration-200 ${
                    isValid
                      ? isToday
                        ? 'border-accent/40 bg-accent/[0.07]'
                        : 'border-white/[0.05] bg-white/[0.02] hover:border-white/[0.12]'
                      : 'border-transparent'
                  }`}
                >
                  {isValid && (
                    <>
                      <span
                        className={`mb-1 text-xs font-medium ${
                          isToday ? 'text-accent' : 'text-ink-muted'
                        }`}
                      >
                        {day}
                      </span>
                      <div className="space-y-1">
                        {dayEvents.map((e) => (
                          <span
                            key={e.id}
                            className={`block truncate rounded px-1.5 py-0.5 text-[10px] font-medium ${kindStyles[e.kind]}`}
                            title={`${e.title} — ${e.time}`}
                          >
                            {e.title}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold text-ink">
            <Clock size={17} className="text-accent" />
            Upcoming
          </h2>
          <ul className="space-y-4">
            {upcoming.map((event) => (
              <li key={event.id} className="flex gap-3">
                <div
                  className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border ${kindStyles[event.kind]}`}
                >
                  <span className="text-[9px] font-semibold uppercase">{event.month}</span>
                  <span className="font-display text-sm font-semibold">{event.day}</span>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">{event.title}</p>
                  <p className="mt-0.5 text-xs text-ink-faint">
                    {event.time} · {event.kind === 'work' ? 'Work' : event.kind === 'health' ? 'Health' : 'Personal'}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-accent/30 bg-accent/10 px-4 py-2.5 text-sm font-medium text-accent transition-colors duration-200 hover:bg-accent/20">
            <CalendarDays size={15} />
            Add event
          </button>
        </Card>
      </div>
    </div>
  );
}
