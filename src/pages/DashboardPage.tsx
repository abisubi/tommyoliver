import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  CalendarDays,
  CheckSquare,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  MessageSquare,
  NotebookPen,
  Play,
  Target,
} from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { sampleActivity, sampleChat, sampleProjects, sampleTasks } from '@/data/samples';

const activityIcons = {
  check: CheckCircle2,
  note: NotebookPen,
  target: Target,
  message: MessageSquare,
};

const statusTone = {
  active: 'accent',
  planning: 'blue',
  paused: 'amber',
  done: 'green',
} as const;

export function DashboardPage() {
  const todayTasks = sampleTasks.filter((t) => t.dueDate === 'Today' && !t.done);
  const activeProjects = sampleProjects.filter((p) => p.status === 'active');
  const doneCount = sampleTasks.filter((t) => t.done).length;

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Good morning, Alex"
        subtitle="Tuesday, December 30 — here is your day at a glance."
        actions={
          <Link
            to="/assistant"
            className="flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-navy-deep shadow-glow transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
          >
            <Bot size={16} />
            Plan my day
          </Link>
        }
      />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard label="Tasks due today" value={String(todayTasks.length)} hint="2 high priority" icon={CheckSquare} />
        <StatCard label="Active projects" value={String(activeProjects.length)} hint="1 ahead of schedule" icon={Play} />
        <StatCard label="Completed" value={String(doneCount)} hint="This week" icon={CheckCircle2} />
        <StatCard label="Best streak" value="31 days" hint="Read 20 pages" icon={Flame} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">Today's focus</h2>
            <Link to="/tasks" className="flex items-center gap-1 text-sm font-medium text-accent transition-opacity hover:opacity-80">
              All tasks <ArrowRight size={14} />
            </Link>
          </div>
          <ul className="space-y-2">
            {todayTasks.map((task) => {
              const project = sampleProjects.find((p) => p.id === task.projectId);
              return (
                <li
                  key={task.id}
                  className="group flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 transition-colors duration-200 hover:border-accent/25"
                >
                  <Circle size={18} className="shrink-0 text-ink-faint transition-colors group-hover:text-accent" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">{task.title}</p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-faint">
                      <Clock size={11} />
                      {project?.name}
                    </p>
                  </div>
                  {task.priority === 'high' && <Badge tone="amber">High</Badge>}
                </li>
              );
            })}
          </ul>
        </Card>

        <Card className="p-6">
          <h2 className="mb-5 font-display text-lg font-semibold text-ink">Recent activity</h2>
          <ul className="space-y-4">
            {sampleActivity.map((item) => {
              const Icon = activityIcons[item.icon];
              return (
                <li key={item.id} className="flex gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent/12 text-accent">
                    <Icon size={14} />
                  </span>
                  <div>
                    <p className="text-sm leading-snug text-ink">{item.text}</p>
                    <p className="mt-0.5 text-xs text-ink-faint">{item.time}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">Active projects</h2>
            <Link to="/projects" className="flex items-center gap-1 text-sm font-medium text-accent transition-opacity hover:opacity-80">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="space-y-4">
            {activeProjects.map((project) => (
              <div key={project.id}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-medium text-ink">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: project.color }} />
                    {project.name}
                  </span>
                  <span className="text-xs text-ink-faint">
                    {project.taskCount.done}/{project.taskCount.total} tasks · {project.progress}%
                  </span>
                </div>
                <ProgressBar value={project.progress} color={project.color} />
              </div>
            ))}
          </div>
        </Card>

        <Card className="flex flex-col p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">Ask the assistant</h2>
            <Badge tone="accent">Preview</Badge>
          </div>
          <div className="flex-1 space-y-3">
            {sampleChat.map((msg) => (
              <div
                key={msg.id}
                className={
                  msg.role === 'user'
                    ? 'ml-6 rounded-xl rounded-br-sm bg-accent/15 px-4 py-2.5 text-sm text-ink'
                    : 'mr-6 rounded-xl rounded-bl-sm bg-white/[0.05] px-4 py-2.5 text-sm leading-relaxed text-ink-muted'
                }
              >
                {msg.text}
              </div>
            ))}
          </div>
          <Link
            to="/assistant"
            className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-accent/30 bg-accent/10 px-4 py-2.5 text-sm font-medium text-accent transition-colors duration-200 hover:bg-accent/20"
          >
            <CalendarDays size={15} />
            Open AI Assistant
          </Link>
        </Card>
      </div>
    </div>
  );
}
