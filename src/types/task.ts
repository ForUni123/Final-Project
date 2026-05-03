export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'pending' | 'in-progress' | 'completed';
export type TaskCategory = 'university' | 'work' | 'personal' | 'health' | 'other';

export interface Task {
  id: string;
  userId: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  deadline: string;
  duration: number;
  category: TaskCategory;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
  completedAt?: string | null;
  calculatedScore: number;
}

export type TaskInput = Omit<
  Task,
  'id' | 'userId' | 'createdAt' | 'updatedAt' | 'completedAt' | 'calculatedScore'
>;

export interface TodayPlanResult {
  selectedTasks: Task[];
  skippedTasks: Task[];
  totalPlannedDuration: number;
  remainingTime: number;
  availableTime: number;
}

export interface TaskStats {
  total: number;
  completed: number;
  pending: number;
  inProgress: number;
  overdue: number;
  completionRate: number;
}
