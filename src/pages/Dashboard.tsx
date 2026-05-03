import { AlertTriangle, CheckCircle2, ClipboardList, Clock3, TrendingUp } from 'lucide-react';
import { StatCard } from '../components/dashboard/StatCard';
import { TaskTable } from '../components/tasks/TaskTable';
import { Card } from '../components/ui/Card';
import { useTasks } from '../hooks/useTasks';
import { generateTodayPlan, getTaskStats, sortTasksByScore } from '../utils/scheduling';

export const Dashboard = () => {
  const { tasks, loading, error } = useTasks();
  const stats = getTaskStats(tasks);
  const recommended = sortTasksByScore(tasks).slice(0, 5);
  const plan = generateTodayPlan(tasks, 240);

  if (loading) return <p className="text-sm text-zinc-500">Loading dashboard...</p>;

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-950">Dashboard</h1>
        <p className="mt-2 text-zinc-500">Overview of task workload, completion progress, and today&apos;s recommended work.</p>
      </div>

      {error ? <p className="rounded-md bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total Tasks" value={stats.total} icon={<ClipboardList size={20} />} />
        <StatCard label="Completed" value={stats.completed} detail={`${stats.completionRate}% completion`} icon={<CheckCircle2 size={20} />} accent="bg-emerald-100 text-emerald-700" />
        <StatCard label="Pending" value={stats.pending} icon={<Clock3 size={20} />} accent="bg-amber-100 text-amber-700" />
        <StatCard label="Overdue" value={stats.overdue} icon={<AlertTriangle size={20} />} accent="bg-rose-100 text-rose-700" />
        <StatCard label="Planned Today" value={plan.selectedTasks.length} detail="4 hour default plan" icon={<TrendingUp size={20} />} accent="bg-indigo-100 text-indigo-700" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <TaskTable tasks={recommended} title="Today's Recommended Tasks" emptyMessage="Create tasks to see smart recommendations." />
        <Card className="p-5">
          <h2 className="text-lg font-bold text-zinc-950">Productivity Statistics</h2>
          <div className="mt-5 space-y-4">
            <div>
              <div className="flex justify-between text-sm font-medium">
                <span>Completion Rate</span>
                <span>{stats.completionRate}%</span>
              </div>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-zinc-100">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: `${stats.completionRate}%` }} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-md bg-zinc-100 p-3">
                <p className="font-semibold text-zinc-950">{stats.inProgress}</p>
                <p className="text-zinc-500">In progress</p>
              </div>
              <div className="rounded-md bg-zinc-100 p-3">
                <p className="font-semibold text-zinc-950">{recommended[0]?.calculatedScore ?? 0}</p>
                <p className="text-zinc-500">Top score</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
