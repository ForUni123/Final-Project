import { Badge } from '../ui/Badge';
import { Task } from '../../types/task';

export const priorityLabel: Record<Task['priority'], string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High'
};

export const statusLabel: Record<Task['status'], string> = {
  pending: 'Pending',
  'in-progress': 'In Progress',
  completed: 'Completed'
};

export const categoryLabel: Record<Task['category'], string> = {
  university: 'University',
  work: 'Work',
  personal: 'Personal',
  health: 'Health',
  other: 'Other'
};

export const PriorityBadge = ({ priority }: { priority: Task['priority'] }) => {
  const tone = priority === 'high' ? 'rose' : priority === 'medium' ? 'amber' : 'emerald';
  return <Badge tone={tone}>{priorityLabel[priority]}</Badge>;
};

export const StatusBadge = ({ status }: { status: Task['status'] }) => {
  const tone = status === 'completed' ? 'emerald' : status === 'in-progress' ? 'indigo' : 'zinc';
  return <Badge tone={tone}>{statusLabel[status]}</Badge>;
};
