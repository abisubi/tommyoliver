import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const pages: Record<string, { title: string; description: string }> = {
  '/': { title: 'Tommy Oliver — Life & Project Workspace', description: 'A calm, private workspace for projects, tasks, notes, routines, and plans.' },
  '/projects': { title: 'Projects — Tommy Oliver', description: 'Manage project plans, deadlines, categories, status, and progress.' },
  '/tasks': { title: 'Tasks — Tommy Oliver', description: 'Organise tasks, subtasks, priorities, deadlines, and Kanban views.' },
  '/planner': { title: 'Smart Planner — Tommy Oliver', description: 'Plan realistic daily focus blocks and weekly schedules.' },
  '/notes': { title: 'Notes — Tommy Oliver', description: 'Capture searchable knowledge and project documentation.' },
  '/privacy': { title: 'Privacy Policy — Tommy Oliver', description: 'How Tommy Oliver protects and uses your workspace data.' },
  '/terms': { title: 'Terms and Conditions — Tommy Oliver', description: 'Terms for using the Tommy Oliver productivity workspace.' },
};

export function SeoMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = pages[pathname] ?? { title: 'Tommy Oliver — Page not found', description: 'The requested Tommy Oliver page could not be found.' };
    document.title = page.title;
    let description = document.querySelector('meta[name="description"]');
    if (!description) { description = document.createElement('meta'); description.setAttribute('name', 'description'); document.head.appendChild(description); }
    description.setAttribute('content', page.description);
  }, [pathname]);
  return null;
}
