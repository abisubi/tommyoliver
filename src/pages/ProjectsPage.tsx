import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { CalendarClock, MoreHorizontal, Plus, Search, Trash2, X } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { EmptyState } from '@/components/ui/EmptyState';
import { supabase } from '@/lib/supabase';
import { toDisplayDate } from '@/lib/date';
import type { Project, ProjectStatus } from '@/types';

const statusFilters: { key: ProjectStatus | 'all'; label: string }[] = [
  { key: 'all', label: 'All' }, { key: 'active', label: 'Active' },
  { key: 'planning', label: 'Planning' }, { key: 'paused', label: 'Paused' }, { key: 'done', label: 'Done' },
];
const statusBadge: Record<ProjectStatus, { label: string; tone: 'accent' | 'blue' | 'amber' | 'green' }> = {
  active: { label: 'Active', tone: 'accent' }, planning: { label: 'Planning', tone: 'blue' },
  paused: { label: 'Paused', tone: 'amber' }, done: { label: 'Done', tone: 'green' },
};
type Draft = { name: string; description: string; status: ProjectStatus; color: string; progress: number; dueDate: string };
const emptyDraft: Draft = { name: '', description: '', status: 'planning', color: '#4FD1C5', progress: 0, dueDate: '' };

export function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<ProjectStatus | 'all'>('all');
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    const [{ data, error: projectError }, { data: taskRows }] = await Promise.all([
      supabase.from('projects').select('*').order('created_at', { ascending: false }),
      supabase.from('tasks').select('project_id, status'),
    ]);
    if (projectError) { setError(projectError.message); return; }
    const counts = new Map<string, { done: number; total: number }>();
    (taskRows ?? []).forEach((task) => {
      if (!task.project_id) return;
      const current = counts.get(task.project_id) ?? { done: 0, total: 0 };
      current.total += 1;
      if (task.status === 'done') current.done += 1;
      counts.set(task.project_id, current);
    });
    setProjects((data ?? []).map((p) => ({
      id: p.id, name: p.name, description: p.description ?? '', status: p.status,
      color: p.color, progress: p.progress, dueDate: p.due_date ?? '', taskCount: counts.get(p.id) ?? { done: 0, total: 0 },
    })));
  };

  useEffect(() => { void load(); }, []);
  const visible = useMemo(() => projects.filter((p) => {
    const text = `${p.name} ${p.description}`.toLowerCase();
    return (filter === 'all' || p.status === filter) && text.includes(query.toLowerCase());
  }), [filter, projects, query]);
  const startNew = () => { setEditingId(null); setDraft(emptyDraft); setError(null); setOpen(true); };
  const edit = (project: Project) => { setEditingId(project.id); setDraft({ name: project.name, description: project.description, status: project.status, color: project.color, progress: project.progress, dueDate: project.dueDate }); setError(null); setOpen(true); };
  const save = async (event: FormEvent) => {
    event.preventDefault();
    if (!draft.name.trim()) { setError('A project name is required.'); return; }
    setBusy(true); setError(null);
    const payload = { name: draft.name.trim(), description: draft.description.trim() || null, status: draft.status, color: draft.color, progress: Number(draft.progress), due_date: draft.dueDate || null };
    const result = editingId ? await supabase.from('projects').update(payload).eq('id', editingId) : await supabase.from('projects').insert(payload);
    setBusy(false);
    if (result.error) { setError(result.error.message); return; }
    setOpen(false); await load();
  };
  const remove = async (project: Project) => {
    if (!window.confirm(`Delete “${project.name}”? Its tasks will also be removed.`)) return;
    setBusy(true); setError(null);
    const { error: deleteError } = await supabase.from('projects').delete().eq('id', project.id);
    setBusy(false);
    if (deleteError) setError(deleteError.message); else await load();
  };

  return <div className="animate-fade-up">
    <PageHeader title="Projects" subtitle={`${projects.length} projects · ${projects.filter((p) => p.status === 'active').length} active`} actions={<button onClick={startNew} className="flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-navy-deep shadow-glow"><Plus size={16} />New project</button>} />
    {error && <p className="mb-4 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">{error}</p>}
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div className="flex flex-wrap gap-2">{statusFilters.map(({ key, label }) => <button key={key} onClick={() => setFilter(key)} className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${filter === key ? 'bg-accent/15 text-accent ring-1 ring-accent/40' : 'text-ink-faint hover:bg-white/[0.05]'}`}>{label}</button>)}</div><div className="relative sm:w-64"><Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects" className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-faint focus:border-accent/40 focus:outline-none" /></div></div>
    {visible.length === 0 ? <EmptyState title="No projects found" description="Create a project to give your tasks a clear home." action={<button onClick={startNew} className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-navy-deep">Create project</button>} /> : <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{visible.map((project, i) => { const badge = statusBadge[project.status]; return <Card key={project.id} className="flex flex-col p-6 animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}><div className="flex items-start justify-between"><div className="flex items-center gap-3"><span className="h-9 w-9 rounded-xl" style={{ backgroundColor: `${project.color}22`, border: `1px solid ${project.color}55` }} /><div><h3 className="font-display font-semibold text-ink">{project.name}</h3><Badge tone={badge.tone} className="mt-1">{badge.label}</Badge></div></div><div className="flex gap-1"><button onClick={() => edit(project)} title="Edit project" className="rounded-lg p-1.5 text-ink-faint hover:bg-white/[0.06] hover:text-ink"><MoreHorizontal size={16} /></button><button onClick={() => void remove(project)} title="Delete project" className="rounded-lg p-1.5 text-ink-faint hover:bg-red-400/10 hover:text-red-300"><Trash2 size={15} /></button></div></div><p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted">{project.description || 'No description yet.'}</p><div className="mt-5"><div className="mb-1.5 flex justify-between text-xs"><span className="text-ink-faint">{project.progress}% complete</span><span className="flex items-center gap-1 text-ink-faint"><CalendarClock size={12} />{toDisplayDate(project.dueDate)}</span></div><ProgressBar value={project.progress} color={project.color} /><p className="mt-2 text-xs text-ink-faint">{project.taskCount.done} of {project.taskCount.total} tasks done</p></div></Card>; })}</div>}
    {open && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4" role="dialog" aria-modal="true"><Card className="w-full max-w-lg p-6"><div className="mb-5 flex items-center justify-between"><h2 className="font-display text-lg font-semibold text-ink">{editingId ? 'Edit project' : 'New project'}</h2><button onClick={() => setOpen(false)} className="text-ink-faint hover:text-ink"><X size={18} /></button></div><form onSubmit={save} className="space-y-4"><input autoFocus required value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Project name" className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-sm text-ink focus:border-accent/40 focus:outline-none" /><textarea value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} placeholder="Description" rows={3} className="w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-sm text-ink focus:border-accent/40 focus:outline-none" /><div className="grid grid-cols-2 gap-3"><select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as ProjectStatus })} className="rounded-xl border border-white/[0.08] bg-navy px-3 py-3 text-sm text-ink"><option value="planning">Planning</option><option value="active">Active</option><option value="paused">Paused</option><option value="done">Done</option></select><input type="date" value={draft.dueDate} onChange={(e) => setDraft({ ...draft, dueDate: e.target.value })} className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-3 text-sm text-ink" /></div><div className="grid grid-cols-[1fr_auto] items-center gap-3"><label className="text-sm text-ink-muted">Progress: {draft.progress}%<input type="range" min="0" max="100" value={draft.progress} onChange={(e) => setDraft({ ...draft, progress: Number(e.target.value) })} className="mt-2 w-full accent-accent" /></label><input type="color" value={draft.color} onChange={(e) => setDraft({ ...draft, color: e.target.value })} className="h-10 w-12 rounded-lg border-0 bg-transparent" /></div>{error && <p className="text-sm text-red-300">{error}</p>}<button disabled={busy} className="w-full rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-navy-deep disabled:opacity-60">{busy ? 'Saving…' : editingId ? 'Save changes' : 'Create project'}</button></form></Card></div>}
  </div>;
}
