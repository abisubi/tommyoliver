import { useState } from 'react';
import { CheckCircle2, Circle, ListFilter, Plus, Search } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { sampleProjects, sampleTasks } from '@/data/samples';
import type { TaskPriority } from '@/types';

const priorityBadge: Record<TaskPriority, { label: string; tone: 'amber' | 'blue' | 'neutral' }> = {
  high: { label: 'High', tone: 'amber' },
  medium: { label: 'Medium', tone: 'blue' },
  low: { label: 'Low', tone: 'neutral' },
};

type StatusFilter = 'today' | 'upcoming' | 'all' | 'done';

export function TasksPage() {
  const [tasks, setTasks] = useState(sampleTasks);
  const [status, setStatus] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');

  const toggleTask = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const filtered = tasks.filter((t) => {
    const matchesStatus =
      status === 'all' ||
      (status === 'done' && t.done) ||
      (status === 'today' && !t.done && t.dueDate === 'Today') ||
      (status === 'upcoming' && !t.done && t.dueDate !== 'Today');
    const matchesQuery = t.title.toLowerCase().includes(query.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  const openCount = tasks.filter((t) => !t.done).length;

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Tasks"
        subtitle={`${openCount} open · ${tasks.length - openCount} completed`}
        actions={
          <button className="flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-navy-deep shadow-glow transition-all duration-200 hover:brightness-110 active:scale-[0.98]">
            <Plus size={16} />
            New task
          </button>
        }
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2.5 text-sm text-ink-muted">
          <ListFilter size={15} className="text-accent" />
          <div className="flex gap-1">
            {(['today', 'upcoming', 'all', 'done'] as StatusFilter[]).map((key) => (
              <button
                key={key}
                onClick={() => setStatus(key)}
                className={`rounded-lg px-3 py-1 text-xs font-medium capitalize transition-all duration-200 ${
                  status === key ? 'bg-accent/15 text-accent' : 'text-ink-faint hover:text-ink-muted'
                }`}
              >
                {key}
              </button>
            ))}
          </div>
        </div>
        <div className="relative sm:w-64">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tasks"
            className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-faint focus:border-accent/40 focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="Nothing here"
          description="No tasks match this filter right now. Enjoy the clear runway or add something new."
        />
      ) : (
        <Card className="divide-y divide-white/[0.05] overflow-hidden">
          {filtered.map((task) => {
            const project = sampleProjects.find((p) => p.id === task.projectId);
            const badge = priorityBadge[task.priority];
            return (
              <button
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className="group flex w-full items-center gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-white/[0.03]"
              >
                {task.done ? (
                  <CheckCircle2 size={20} className="shrink-0 text-accent" />
                ) : (
                  <Circle size={20} className="shrink-0 text-ink-faint transition-colors group-hover:text-accent" />
                )}
                <div className="min-w-0 flex-1">
                  <p
                    className={`truncate text-sm font-medium ${
                      task.done ? 'text-ink-faint line-through' : 'text-ink'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="mt-0.5 flex items-center gap-2 text-xs text-ink-faint">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: project?.color }}
                    />
                    {project?.name} · {task.dueDate}
                  </p>
                </div>
                <div className="hidden items-center gap-2 sm:flex">
                  {task.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-white/[0.05] px-2 py-0.5 text-[11px] text-ink-faint">
                      #{tag}
                    </span>
                  ))}
                </div>
                {!task.done && <Badge tone={badge.tone}>{badge.label}</Badge>}
              </button>
            );
          })}
        </Card>
      )}
    </div>
  );
}
