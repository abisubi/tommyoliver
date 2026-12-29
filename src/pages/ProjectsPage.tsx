import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, MoreHorizontal, Plus, Search } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { sampleProjects } from '@/data/samples';
import type { ProjectStatus } from '@/types';

const statusFilters: { key: ProjectStatus | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'planning', label: 'Planning' },
  { key: 'paused', label: 'Paused' },
  { key: 'done', label: 'Done' },
];

const statusBadge: Record<ProjectStatus, { label: string; tone: 'accent' | 'blue' | 'amber' | 'green' }> = {
  active: { label: 'Active', tone: 'accent' },
  planning: { label: 'Planning', tone: 'blue' },
  paused: { label: 'Paused', tone: 'amber' },
  done: { label: 'Done', tone: 'green' },
};

export function ProjectsPage() {
  const [filter, setFilter] = useState<ProjectStatus | 'all'>('all');
  const [query, setQuery] = useState('');

  const projects = sampleProjects.filter((p) => {
    const matchesFilter = filter === 'all' || p.status === filter;
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Projects"
        subtitle={`${sampleProjects.length} projects · ${sampleProjects.filter((p) => p.status === 'active').length} active`}
        actions={
          <button className="flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-navy-deep shadow-glow transition-all duration-200 hover:brightness-110 active:scale-[0.98]">
            <Plus size={16} />
            New project
          </button>
        }
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {statusFilters.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                filter === key
                  ? 'bg-accent/15 text-accent ring-1 ring-accent/40'
                  : 'text-ink-faint hover:bg-white/[0.05] hover:text-ink-muted'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="relative sm:w-64">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects"
            className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-faint focus:border-accent/40 focus:outline-none"
          />
        </div>
      </div>

      {projects.length === 0 ? (
        <EmptyState
          title="No projects found"
          description="Try a different filter or search term, or create a new project to get started."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, i) => {
            const badge = statusBadge[project.status];
            return (
              <Card
                key={project.id}
                className="animate-fade-up flex flex-col p-6"
              >
                <div style={{ animationDelay: `${i * 40}ms` }} className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-9 w-9 rounded-xl"
                      style={{ backgroundColor: `${project.color}22`, border: `1px solid ${project.color}55` }}
                    />
                    <div>
                      <h3 className="font-display font-semibold text-ink">{project.name}</h3>
                      <Badge tone={badge.tone} className="mt-1">{badge.label}</Badge>
                    </div>
                  </div>
                  <button className="rounded-lg p-1.5 text-ink-faint transition-colors hover:bg-white/[0.06] hover:text-ink">
                    <MoreHorizontal size={16} />
                  </button>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted">{project.description}</p>

                <div className="mt-5">
                  <div className="mb-1.5 flex justify-between text-xs">
                    <span className="text-ink-faint">{project.progress}% complete</span>
                    <span className="flex items-center gap-1 text-ink-faint">
                      <CalendarClock size={12} />
                      {project.dueDate}
                    </span>
                  </div>
                  <ProgressBar value={project.progress} color={project.color} />
                  <p className="mt-2 text-xs text-ink-faint">
                    {project.taskCount.done} of {project.taskCount.total} tasks done
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
