import { Task } from '../types/task';
import { toDateInputValue } from './dateUtils';
import { sortTasksByScore } from './scheduling';

export interface PerformanceResult {
  numberOfTasks: number;
  schedulingTime: number;
  status: 'Passed' | 'Needs Review';
}

const priorities: Task['priority'][] = ['low', 'medium', 'high'];
const categories: Task['category'][] = ['university', 'work', 'personal', 'health', 'other'];
const statuses: Task['status'][] = ['pending', 'in-progress', 'completed'];

const createSampleTasks = (count: number): Task[] => {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + ((index % 14) - 3));

    return {
      id: `sample-${index}`,
      userId: 'performance-test',
      title: `Sample task ${index + 1}`,
      description: 'Generated task for scheduling performance evaluation.',
      priority: priorities[index % priorities.length],
      deadline: toDateInputValue(date),
      duration: 20 + ((index * 13) % 180),
      category: categories[index % categories.length],
      status: statuses[index % statuses.length],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completedAt: null,
      calculatedScore: 0
    };
  });
};

export const runSchedulingPerformanceTest = (): PerformanceResult[] => {
  return [10, 100, 500, 1000].map((size) => {
    const tasks = createSampleTasks(size);
    const start = performance.now();
    sortTasksByScore(tasks);
    const end = performance.now();
    const schedulingTime = Number((end - start).toFixed(2));

    return {
      numberOfTasks: size,
      schedulingTime,
      status: schedulingTime < 250 ? 'Passed' : 'Needs Review'
    };
  });
};
