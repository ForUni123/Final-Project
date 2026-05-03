import { Task, TaskStats, TodayPlanResult } from '../types/task';
import { getDaysUntilDeadline, isOverdue } from './dateUtils';

const PRIORITY_WEIGHTS: Record<Task['priority'], number> = {
  high: 30,
  medium: 20,
  low: 10
};

export const getPriorityWeight = (priority: Task['priority']): number => {
  return PRIORITY_WEIGHTS[priority];
};

export const getDeadlineUrgency = (deadline: string, today = new Date()): number => {
  const daysUntilDeadline = getDaysUntilDeadline(deadline, today);

  if (daysUntilDeadline < 0) return 50;
  if (daysUntilDeadline === 0) return 40;
  if (daysUntilDeadline === 1) return 30;
  if (daysUntilDeadline <= 3) return 20;
  if (daysUntilDeadline <= 7) return 10;
  return 5;
};

export const getDurationFactor = (duration: number): number => {
  if (duration < 30) return 10;
  if (duration <= 120) return 5;
  return 0;
};

export const getStatusFactor = (status: Task['status']): number => {
  return status === 'in-progress' ? 10 : 0;
};

export const calculateTaskScore = (
  task: Pick<Task, 'priority' | 'deadline' | 'duration' | 'status'>,
  today = new Date()
): number => {
  if (task.status === 'completed') return 0;

  return (
    getPriorityWeight(task.priority) +
    getDeadlineUrgency(task.deadline, today) +
    getDurationFactor(task.duration) +
    getStatusFactor(task.status)
  );
};

export const withCalculatedScores = (tasks: Task[], today = new Date()): Task[] => {
  return tasks.map((task) => ({
    ...task,
    calculatedScore: calculateTaskScore(task, today)
  }));
};

export const getActiveTasks = (tasks: Task[], today = new Date()): Task[] => {
  return withCalculatedScores(tasks, today).filter((task) => task.status !== 'completed');
};

export const sortTasksByScore = (tasks: Task[], today = new Date()): Task[] => {
  return getActiveTasks(tasks, today).sort((a, b) => {
    if (b.calculatedScore !== a.calculatedScore) {
      return b.calculatedScore - a.calculatedScore;
    }

    return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
  });
};

export const generateTodayPlan = (
  tasks: Task[],
  availableTime: number,
  today = new Date()
): TodayPlanResult => {
  const sortedTasks = sortTasksByScore(tasks, today);
  const selectedTasks: Task[] = [];
  const skippedTasks: Task[] = [];
  let remainingTime = availableTime;

  sortedTasks.forEach((task) => {
    if (task.duration <= remainingTime) {
      selectedTasks.push(task);
      remainingTime -= task.duration;
    } else {
      skippedTasks.push(task);
    }
  });

  return {
    selectedTasks,
    skippedTasks,
    totalPlannedDuration: availableTime - remainingTime,
    remainingTime,
    availableTime
  };
};

export const getTaskStats = (tasks: Task[], today = new Date()): TaskStats => {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === 'completed').length;
  const pending = tasks.filter((task) => task.status === 'pending').length;
  const inProgress = tasks.filter((task) => task.status === 'in-progress').length;
  const overdue = tasks.filter((task) => isOverdue(task.deadline, task.status, today)).length;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  return {
    total,
    completed,
    pending,
    inProgress,
    overdue,
    completionRate
  };
};
