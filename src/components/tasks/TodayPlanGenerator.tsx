import { Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Task } from '../../types/task';
import { formatMinutes } from '../../utils/dateUtils';
import { generateTodayPlan } from '../../utils/scheduling';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Select } from '../ui/Select';
import { TaskTable } from './TaskTable';

export const TodayPlanGenerator = ({ tasks }: { tasks: Task[] }) => {
  const [availableTime, setAvailableTime] = useState(240);
  const [remainingSeconds, setRemainingSeconds] = useState(availableTime * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    setRemainingSeconds(availableTime * 60);
    setIsRunning(false);
  }, [availableTime]);

  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setInterval(() => {
      setRemainingSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          setIsRunning(false);
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning]);

  const liveAvailableMinutes = Math.ceil(remainingSeconds / 60);
  const plan = useMemo(() => generateTodayPlan(tasks, liveAvailableMinutes), [tasks, liveAvailableMinutes]);

  const countdown = useMemo(() => {
    const hours = Math.floor(remainingSeconds / 3600);
    const minutes = Math.floor((remainingSeconds % 3600) / 60);
    const seconds = remainingSeconds % 60;

    return [hours, minutes, seconds].map((value) => String(value).padStart(2, '0')).join(':');
  }, [remainingSeconds]);

  return (
    <div className="grid gap-5">
      <Card className="p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-lg font-bold text-zinc-950">Today's Plan Generator</h2>
            <p className="mt-1 text-sm text-zinc-500">Greedy selection chooses the highest scoring tasks that fit your available time.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <Select label="Available time" value={availableTime} onChange={(event) => setAvailableTime(Number(event.target.value))}>
              <option value={60}>1 hour</option>
              <option value={120}>2 hours</option>
              <option value={240}>4 hours</option>
              <option value={360}>6 hours</option>
            </Select>
            <Button type="button" icon={isRunning ? <Pause size={16} /> : <Play size={16} />} onClick={() => setIsRunning((current) => !current)}>
              {isRunning ? 'Pause Timer' : 'Start Timer'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              icon={<RotateCcw size={16} />}
              onClick={() => {
                setRemainingSeconds(availableTime * 60);
                setIsRunning(false);
              }}
            >
              Reset
            </Button>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-4">
          <div className="rounded-md bg-zinc-100 p-4">
            <p className="text-sm font-medium text-zinc-700">Live Time Left</p>
            <p className="mt-1 text-2xl font-bold text-zinc-950">{countdown}</p>
          </div>
          <div className="rounded-md bg-emerald-50 p-4">
            <p className="text-sm font-medium text-emerald-700">Planned Duration</p>
            <p className="mt-1 text-2xl font-bold text-emerald-950">{formatMinutes(plan.totalPlannedDuration)}</p>
          </div>
          <div className="rounded-md bg-amber-50 p-4">
            <p className="text-sm font-medium text-amber-700">Remaining Time</p>
            <p className="mt-1 text-2xl font-bold text-amber-950">{formatMinutes(Math.max(plan.remainingTime, 0))}</p>
          </div>
          <div className="rounded-md bg-indigo-50 p-4">
            <p className="text-sm font-medium text-indigo-700">Selected Tasks</p>
            <p className="mt-1 text-2xl font-bold text-indigo-950">{plan.selectedTasks.length}</p>
          </div>
        </div>
      </Card>

      <TaskTable tasks={plan.selectedTasks} title="Selected Tasks" emptyMessage="No active tasks fit into the selected time." />
      <TaskTable tasks={plan.skippedTasks} title="Skipped Because of Time Limit" emptyMessage="No tasks were skipped." />
    </div>
  );
};
