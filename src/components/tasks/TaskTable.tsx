import { CheckCircle2, Clock3, Pencil, PlayCircle, Trash2 } from 'lucide-react';
import { Task, TaskStatus } from '../../types/task';
import { formatDate, formatMinutes, isOverdue } from '../../utils/dateUtils';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { PriorityBadge, StatusBadge, categoryLabel } from './TaskMeta';

interface TaskTableProps {
  tasks: Task[];
  title?: string;
  emptyMessage?: string;
  onEdit?: (task: Task) => void;
  onDelete?: (taskId: string) => void;
  onStatusChange?: (taskId: string, status: TaskStatus) => void;
}

export const TaskTable = ({
  tasks,
  title,
  emptyMessage = 'No tasks found.',
  onEdit,
  onDelete,
  onStatusChange
}: TaskTableProps) => {
  return (
    <Card className="overflow-hidden">
      {title ? (
        <div className="border-b border-zinc-200 px-5 py-4">
          <h2 className="text-lg font-bold text-zinc-950">{title}</h2>
        </div>
      ) : null}

      {tasks.length === 0 ? (
        <div className="px-5 py-10 text-center text-sm text-zinc-500">{emptyMessage}</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-zinc-100 text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                <th className="px-5 py-3">Task</th>
                <th className="px-5 py-3">Priority</th>
                <th className="px-5 py-3">Deadline</th>
                <th className="px-5 py-3">Duration</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Score</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {tasks.map((task) => (
                <tr key={task.id} className="align-top hover:bg-zinc-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-zinc-950">{task.title}</p>
                    {task.description ? <p className="mt-1 max-w-md text-xs text-zinc-500">{task.description}</p> : null}
                  </td>
                  <td className="px-5 py-4">
                    <PriorityBadge priority={task.priority} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="font-medium text-zinc-700">{formatDate(task.deadline)}</span>
                      {isOverdue(task.deadline, task.status) ? <Badge tone="rose">Overdue</Badge> : null}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-zinc-700">{formatMinutes(task.duration)}</td>
                  <td className="px-5 py-4 text-zinc-700">{categoryLabel[task.category]}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={task.status} />
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex h-9 min-w-12 items-center justify-center rounded-md bg-zinc-950 px-3 font-bold text-white">
                      {task.calculatedScore}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-2">
                      {onStatusChange && task.status !== 'completed' ? (
                        <Button
                          type="button"
                          variant="ghost"
                          className="px-2"
                          title="Mark completed"
                          onClick={() => onStatusChange(task.id, 'completed')}
                        >
                          <CheckCircle2 size={16} />
                        </Button>
                      ) : null}
                      {onStatusChange && task.status === 'pending' ? (
                        <Button
                          type="button"
                          variant="ghost"
                          className="px-2"
                          title="Mark in progress"
                          onClick={() => onStatusChange(task.id, 'in-progress')}
                        >
                          <PlayCircle size={16} />
                        </Button>
                      ) : null}
                      {onStatusChange && task.status === 'in-progress' ? (
                        <Button
                          type="button"
                          variant="ghost"
                          className="px-2"
                          title="Move to pending"
                          onClick={() => onStatusChange(task.id, 'pending')}
                        >
                          <Clock3 size={16} />
                        </Button>
                      ) : null}
                      {onEdit ? (
                        <Button type="button" variant="secondary" className="px-2" title="Edit task" onClick={() => onEdit(task)}>
                          <Pencil size={16} />
                        </Button>
                      ) : null}
                      {onDelete ? (
                        <Button type="button" variant="danger" className="px-2" title="Delete task" onClick={() => onDelete(task.id)}>
                          <Trash2 size={16} />
                        </Button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};
