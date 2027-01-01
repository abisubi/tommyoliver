import { useState } from 'react';
import { NotebookPen, Plus, Search } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { sampleNotes } from '@/data/samples';

const tagTone: Record<string, 'accent' | 'blue' | 'amber'> = {
  Planning: 'accent',
  Work: 'blue',
  Ideas: 'amber',
};

export function NotesPage() {
  const [query, setQuery] = useState('');
  const notes = sampleNotes.filter(
    (n) =>
      n.title.toLowerCase().includes(query.toLowerCase()) ||
      n.body.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Notes"
        subtitle={`${sampleNotes.length} notes · journal, ideas and meeting notes`}
        actions={
          <button className="flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-navy-deep shadow-glow transition-all duration-200 hover:brightness-110 active:scale-[0.98]">
            <Plus size={16} />
            New note
          </button>
        }
      />

      <div className="relative mb-6 sm:w-80">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search notes"
          className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink-faint focus:border-accent/40 focus:outline-none"
        />
      </div>

      {notes.length === 0 ? (
        <EmptyState
          icon={NotebookPen}
          title="No notes found"
          description="Nothing matches that search. Try another word or start a new note."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {notes.map((note) => (
            <Card key={note.id} className="flex flex-col p-6 transition-all duration-300 hover:-translate-y-0.5">
              <div className="flex items-center justify-between">
                <Badge tone={tagTone[note.tag] ?? 'neutral'}>{note.tag}</Badge>
                <span className="text-xs text-ink-faint">{note.updatedAt}</span>
              </div>
              <h3 className="mt-3 font-display font-semibold text-ink">{note.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                {note.body.length > 140 ? `${note.body.slice(0, 140)}…` : note.body}
              </p>
              <button className="mt-4 text-left text-sm font-medium text-accent transition-opacity hover:opacity-80">
                Read note
              </button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
