import { describe, expect, it } from 'vitest';
import { Task } from '../types/task';
import { calculateTaskScore, generateTodayPlan, sortTasksByScore } from './scheduling';

const today = new Date('2026-05-03T10:00:00');

const createTask = (overrides: Partial<Task>): Task => ({
  id: 'task-1',
  userId: 'user-1',
  title: 'Base task',
  description: '',
  priority: 'medium',
  deadline: '2026-05-05',
  duration: 60,
  category: 'university',
  status: 'pending',
  createdAt: '2026-05-01T09:00:00.000Z',
  updatedAt: '2026-05-01T09:00:00.000Z',
  completedAt: null,
  calculatedScore: 0,
  ...overrides
});

describe('priority-based scheduling', () => {
  it('gives a high priority task a higher score than a low priority task', () => {
    const highPriorityScore = calculateTaskScore(createTask({ priority: 'high' }), today);
    const lowPriorityScore = calculateTaskScore(createTask({ priority: 'low' }), today);

    expect(highPriorityScore).toBeGreaterThan(lowPriorityScore);
  });

  it('adds urgency bonus for overdue tasks', () => {
    const overdueScore = calculateTaskScore(createTask({ deadline: '2026-05-01' }), today);
    const futureScore = calculateTaskScore(createTask({ deadline: '2026-05-20' }), today);

    expect(overdueScore).toBeGreaterThan(futureScore);
  });

  it('excludes completed tasks from the active smart schedule', () => {
    const tasks = [
      createTask({ id: 'active', status: 'pending' }),
      createTask({ id: 'done', status: 'completed' })
    ];

    const sortedTasks = sortTasksByScore(tasks, today);

    expect(sortedTasks).toHaveLength(1);
    expect(sortedTasks[0].id).toBe('active');
  });

  it("does not let today's plan exceed the available time", () => {
    const tasks = [
      createTask({ id: 'a', duration: 90, priority: 'high' }),
      createTask({ id: 'b', duration: 90, priority: 'medium' }),
      createTask({ id: 'c', duration: 90, priority: 'low' })
    ];

    const plan = generateTodayPlan(tasks, 180, today);

    expect(plan.totalPlannedDuration).toBeLessThanOrEqual(180);
    expect(plan.selectedTasks).toHaveLength(2);
  });

  it('sorts tasks by score descending', () => {
    const tasks = [
      createTask({ id: 'low', priority: 'low', deadline: '2026-05-20' }),
      createTask({ id: 'high', priority: 'high', deadline: '2026-05-03' }),
      createTask({ id: 'medium', priority: 'medium', deadline: '2026-05-05' })
    ];

    const sortedTasks = sortTasksByScore(tasks, today);

    expect(sortedTasks[0].id).toBe('high');
    expect(sortedTasks[0].calculatedScore).toBeGreaterThanOrEqual(sortedTasks[1].calculatedScore);
  });
});
