export const toDateInputValue = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const startOfLocalDay = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
};

export const getDaysUntilDeadline = (deadline: string, today = new Date()): number => {
  const target = startOfLocalDay(new Date(`${deadline}T00:00:00`));
  const current = startOfLocalDay(today);
  const difference = target.getTime() - current.getTime();
  return Math.round(difference / (1000 * 60 * 60 * 24));
};

export const isOverdue = (deadline: string, status: string, today = new Date()): boolean => {
  return status !== 'completed' && getDaysUntilDeadline(deadline, today) < 0;
};

export const formatDate = (deadline: string): string => {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(`${deadline}T00:00:00`));
};

export const formatMinutes = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes === 0 ? `${hours} hr` : `${hours} hr ${remainingMinutes} min`;
};
