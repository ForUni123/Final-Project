import { TodayPlanGenerator } from '../components/tasks/TodayPlanGenerator';
import { useTasks } from '../hooks/useTasks';

export const TodayPlan = () => {
  const { tasks, loading } = useTasks();

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-950">Today&apos;s Plan</h1>
        <p className="mt-2 text-zinc-500">Enter your available time and generate a realistic daily task plan.</p>
      </div>

      {loading ? <p className="text-sm text-zinc-500">Loading tasks...</p> : <TodayPlanGenerator tasks={tasks} />}
    </div>
  );
};
