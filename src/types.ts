export type ProjectStatus = 'planning' | 'active' | 'paused' | 'done';

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  color: string;
  progress: number;
  dueDate: string;
  taskCount: { done: number; total: number };
}

export type TaskPriority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  projectId: string;
  done: boolean;
  priority: TaskPriority;
  dueDate: string;
  tags: string[];
}

export interface Note {
  id: string;
  title: string;
  body: string;
  tag: string;
  updatedAt: string;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: string;
  milestones: { label: string; done: boolean }[];
}

export interface Habit {
  id: string;
  name: string;
  streak: number;
  week: boolean[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  day: number;
  month: string;
  time: string;
  kind: 'work' | 'personal' | 'health';
}

export interface ActivityItem {
  id: string;
  text: string;
  time: string;
  icon: 'check' | 'note' | 'target' | 'message';
}
