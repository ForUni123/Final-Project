import { TaskTable } from '../components/tasks/TaskTable';
import { Card } from '../components/ui/Card';
import { useTasks } from '../hooks/useTasks';
import { sortTasksByScore } from '../utils/scheduling';

export const SmartSchedule = () => {
  const { tasks, loading, setTaskStatus } = useTasks();
  const smartTasks = sortTasksByScore(tasks);

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-950">Smart Schedule</h1>
        <p className="mt-2 text-zinc-500">Active tasks sorted by calculated priority score in descending order.</p>
      </div>

      <Card className="p-5">
        <h2 className="text-lg font-bold text-zinc-950">Scoring Formula</h2>
        <p className="mt-2 text-sm text-zinc-600">
          Task Score = Priority Weight + Deadline Urgency + Duration Factor + Status Factor
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <div className="rounded-md bg-zinc-100 p-3 text-sm">High 30, Medium 20, Low 10</div>
          <div className="rounded-md bg-rose-50 p-3 text-sm">Overdue 50, Today 40, Tomorrow 30</div>
          <div className="rounded-md bg-emerald-50 p-3 text-sm">Short tasks get a small completion bonus</div>
          <div className="rounded-md bg-indigo-50 p-3 text-sm">In progress tasks receive +10</div>
        </div>
      </Card>

      {loading ? (
        <p className="text-sm text-zinc-500">Loading smart schedule...</p>
      ) : (
        <TaskTable tasks={smartTasks} title="Smart Priority List" onStatusChange={setTaskStatus} />
      )}
    </div>
  );
};
