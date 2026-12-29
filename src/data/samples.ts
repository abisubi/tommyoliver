import type {
  ActivityItem,
  CalendarEvent,
  ChatMessage,
  Goal,
  Habit,
  Note,
  Project,
  Task,
} from '@/types';

export const sampleProjects: Project[] = [
  {
    id: 'p1',
    name: 'Website Redesign',
    description: 'Full redesign of the marketing site with a new brand system.',
    status: 'active',
    color: '#4FD1C5',
    progress: 68,
    dueDate: 'Feb 14',
    taskCount: { done: 17, total: 25 },
  },
  {
    id: 'p2',
    name: 'Mobile App MVP',
    description: 'First version of the iOS app covering the core flow only.',
    status: 'active',
    color: '#63B3ED',
    progress: 35,
    dueDate: 'Mar 03',
    taskCount: { done: 7, total: 20 },
  },
  {
    id: 'p3',
    name: 'Q1 Content Plan',
    description: 'Editorial calendar, article drafts and newsletter setup.',
    status: 'planning',
    color: '#F6AD55',
    progress: 10,
    dueDate: 'Jan 31',
    taskCount: { done: 2, total: 12 },
  },
  {
    id: 'p4',
    name: 'Home Office Setup',
    description: 'New desk, lighting and acoustic panels for the studio room.',
    status: 'paused',
    color: '#F687B3',
    progress: 50,
    dueDate: 'Mar 20',
    taskCount: { done: 3, total: 6 },
  },
  {
    id: 'p5',
    name: 'Personal Finance Audit',
    description: 'Review subscriptions, savings rate and investment mix.',
    status: 'done',
    color: '#68D391',
    progress: 100,
    dueDate: 'Dec 18',
    taskCount: { done: 9, total: 9 },
  },
];

export const sampleTasks: Task[] = [
  { id: 't1', title: 'Review hero section copy', projectId: 'p1', done: false, priority: 'high', dueDate: 'Today', tags: ['design'] },
  { id: 't2', title: 'Send invoice to client', projectId: 'p1', done: false, priority: 'high', dueDate: 'Today', tags: ['admin'] },
  { id: 't3', title: 'Fix mobile navigation overlap', projectId: 'p2', done: false, priority: 'medium', dueDate: 'Today', tags: ['dev'] },
  { id: 't4', title: 'Draft Q1 article outline', projectId: 'p3', done: false, priority: 'medium', dueDate: 'Tomorrow', tags: ['writing'] },
  { id: 't5', title: 'Compare desk standing converters', projectId: 'p4', done: false, priority: 'low', dueDate: 'Tomorrow', tags: ['shopping'] },
  { id: 't6', title: 'Update design tokens in Figma', projectId: 'p1', done: false, priority: 'medium', dueDate: 'Fri, Jan 2', tags: ['design'] },
  { id: 't7', title: 'Book dentist appointment', projectId: 'p2', done: false, priority: 'low', dueDate: 'Fri, Jan 2', tags: ['health'] },
  { id: 't8', title: 'Set up analytics events', projectId: 'p2', done: true, priority: 'medium', dueDate: 'Done', tags: ['dev'] },
  { id: 't9', title: 'Archive old project files', projectId: 'p5', done: true, priority: 'low', dueDate: 'Done', tags: ['admin'] },
];

export const sampleNotes: Note[] = [
  {
    id: 'n1',
    title: 'Monday planning',
    body: 'Big three for the week: ship the hero section, close the invoice thread, and outline the first Q1 article. Keep mornings for deep work, afternoons for calls.',
    tag: 'Planning',
    updatedAt: 'Today, 8:12 AM',
  },
  {
    id: 'n2',
    title: 'Client call — redesign scope',
    body: 'They want to keep the current logo but refresh everything else. Timeline is firm for mid-February. Next step: send the revised milestone plan by Wednesday.',
    tag: 'Work',
    updatedAt: 'Yesterday, 4:40 PM',
  },
  {
    id: 'n3',
    title: 'Reading notes — Deep Work',
    body: 'Chapter 3 resonates: schedule focus blocks the night before. Try two 90-minute blocks daily and protect them like meetings.',
    tag: 'Ideas',
    updatedAt: 'Dec 27',
  },
];

export const sampleGoals: Goal[] = [
  {
    id: 'g1',
    title: 'Run a half marathon',
    description: 'Race in April. Build up the long run by 1 km per week.',
    progress: 42,
    target: 'Apr 2026',
    milestones: [
      { label: 'Run 10 km without stopping', done: true },
      { label: 'Run 15 km without stopping', done: false },
      { label: 'Complete a test half', done: false },
    ],
  },
  {
    id: 'g2',
    title: 'Launch mobile app MVP',
    description: 'Ship to TestFlight with the core flow stable and crash-free.',
    progress: 35,
    target: 'Mar 2026',
    milestones: [
      { label: 'Core flow prototype', done: true },
      { label: 'Beta build on TestFlight', done: false },
    ],
  },
  {
    id: 'g3',
    title: 'Save 3-month emergency fund',
    description: 'Move a fixed amount on payday, automatically.',
    progress: 72,
    target: 'Jun 2026',
    milestones: [
      { label: '1 month saved', done: true },
      { label: '2 months saved', done: true },
      { label: '3 months saved', done: false },
    ],
  },
];

export const sampleHabits: Habit[] = [
  { id: 'h1', name: 'Morning run', streak: 12, week: [true, true, false, true, true, true, false] },
  { id: 'h2', name: 'Read 20 pages', streak: 31, week: [true, true, true, true, true, true, true] },
  { id: 'h3', name: 'No phone before 9am', streak: 5, week: [true, false, true, true, true, false, false] },
  { id: 'h4', name: 'Evening journal', streak: 8, week: [true, true, true, false, true, true, false] },
];

export const sampleEvents: CalendarEvent[] = [
  { id: 'e1', title: 'Client sync — redesign', day: 1, month: 'JAN', time: '10:00', kind: 'work' },
  { id: 'e2', title: 'Gym — upper body', day: 1, month: 'JAN', time: '18:30', kind: 'health' },
  { id: 'e3', title: 'Draft article outline', day: 2, month: 'JAN', time: '09:00', kind: 'work' },
  { id: 'e4', title: 'Dinner with Sam', day: 2, month: 'JAN', time: '19:00', kind: 'personal' },
  { id: 'e5', title: 'Design review call', day: 4, month: 'JAN', time: '14:00', kind: 'work' },
  { id: 'e6', title: 'Long run — 12 km', day: 5, month: 'JAN', time: '08:00', kind: 'health' },
  { id: 'e7', title: 'Budget check-in', day: 7, month: 'JAN', time: '20:00', kind: 'personal' },
];

export const sampleChat: ChatMessage[] = [
  { id: 'c1', role: 'user', text: 'What should I focus on today?' },
  {
    id: 'c2',
    role: 'assistant',
    text: 'You have 3 tasks due today. The two high-priority ones are “Review hero section copy” and “Send invoice to client” — both on Website Redesign. I would start with the invoice since it takes 10 minutes and unblocks billing, then move to deep work on the hero copy.',
  },
];

export const sampleActivity: ActivityItem[] = [
  { id: 'a1', text: 'Completed “Set up analytics events” on Mobile App MVP', time: '2h ago', icon: 'check' },
  { id: 'a2', text: 'Added note “Monday planning”', time: '5h ago', icon: 'note' },
  { id: 'a3', text: 'Milestone reached: 2 months saved', time: 'Yesterday', icon: 'target' },
  { id: 'a4', text: 'Asked the assistant to plan the week', time: 'Yesterday', icon: 'message' },
];

export const weeklyFocus = [
  { day: 'Mon', hours: 4.5 },
  { day: 'Tue', hours: 6 },
  { day: 'Wed', hours: 5.5 },
  { day: 'Thu', hours: 3.5 },
  { day: 'Fri', hours: 6.5 },
  { day: 'Sat', hours: 2 },
  { day: 'Sun', hours: 1.5 },
];
