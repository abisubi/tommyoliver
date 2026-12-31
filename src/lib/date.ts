export const isoToday = () => new Date().toISOString().slice(0, 10);

export function toDisplayDate(value: string | null | undefined): string {
  if (!value) return 'No deadline';
  const date = new Date(`${value.slice(0, 10)}T12:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function isOverdue(value: string | null | undefined, done = false): boolean {
  return Boolean(value && !done && value.slice(0, 10) < isoToday());
}

export function timeToMinutes(value: string): number {
  const [hours, minutes] = value.slice(0, 5).split(':').map(Number);
  return hours * 60 + minutes;
}
