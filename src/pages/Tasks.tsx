import { useMemo, useState } from 'react';
import { Task, TaskInput } from '../types/task';
import { TaskFilters, FilterState } from '../components/tasks/TaskFilters';
import { TaskForm } from '../components/tasks/TaskForm';
import { TaskTable } from '../components/tasks/TaskTable';
import { TodayPlanGenerator } from '../components/tasks/TodayPlanGenerator';
import { Button } from '../components/ui/Button';
import { useTasks } from '../hooks/useTasks';
import { isOverdue } from '../utils/dateUtils';
import { sortTasksByScore, withCalculatedScores } from '../utils/scheduling';

const defaultFilters: FilterState = {
  search: '',
  priority: 'all',
  category: 'all',
  status: 'all',
  sortBy: 'deadline'
};

const tabs = ['All Tasks', 'Smart Priority List', "Today's Plan", 'Completed Tasks', 'Overdue Tasks'] as const;
type TaskTab = (typeof tabs)[number];

export const Tasks = () => {
  const { tasks, loading, createTask, updateTask, deleteTask, setTaskStatus } = useTasks();
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [activeTab, setActiveTab] = useState<TaskTab>('All Tasks');
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const filteredTasks = useMemo(() => {
    const scoredTasks = withCalculatedScores(tasks);
    const filtered = scoredTasks.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(filters.search.toLowerCase());
      const matchesPriority = filters.priority === 'all' || task.priority === filters.priority;
      const matchesCategory = filters.category === 'all' || task.category === filters.category;
      const matchesStatus = filters.status === 'all' || task.status === filters.status;
      return matchesSearch && matchesPriority && matchesCategory && matchesStatus;
    });

    return filtered.sort((a, b) => {
      if (filters.sortBy === 'score') return b.calculatedScore - a.calculatedScore;
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });
  }, [filters, tasks]);

  const visibleTasks = useMemo(() => {
    if (activeTab === 'Smart Priority List') return sortTasksByScore(filteredTasks);
    if (activeTab === 'Completed Tasks') return filteredTasks.filter((task) => task.status === 'completed');
    if (activeTab === 'Overdue Tasks') return filteredTasks.filter((task) => isOverdue(task.deadline, task.status));
    return filteredTasks;
  }, [activeTab, filteredTasks]);

  const handleSubmit = async (input: TaskInput, taskId?: string) => {
    if (taskId) {
      await updateTask(taskId, input);
      setEditingTask(null);
      return;
    }

    await createTask(input);
  };

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-950">Tasks</h1>
        <p className="mt-2 text-zinc-500">Create and manage tasks with the fields used by the scheduling algorithm.</p>
      </div>

      <TaskForm editingTask={editingTask} onSubmit={handleSubmit} onCancelEdit={() => setEditingTask(null)} />

      <TaskFilters filters={filters} onChange={setFilters} />

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <Button key={tab} type="button" variant={activeTab === tab ? 'primary' : 'secondary'} onClick={() => setActiveTab(tab)}>
            {tab}
          </Button>
        ))}
      </div>

      {loading ? (
        <p className="text-sm text-zinc-500">Loading tasks...</p>
      ) : activeTab === "Today's Plan" ? (
        <TodayPlanGenerator tasks={filteredTasks} />
      ) : (
        <TaskTable
          tasks={visibleTasks}
          title={activeTab}
          onEdit={setEditingTask}
          onDelete={deleteTask}
          onStatusChange={setTaskStatus}
        />
      )}
    </div>
  );
};
