import { Task } from '../../types/task';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

export interface FilterState {
  search: string;
  priority: 'all' | Task['priority'];
  category: 'all' | Task['category'];
  status: 'all' | Task['status'];
  sortBy: 'deadline' | 'score';
}

interface TaskFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

export const TaskFilters = ({ filters, onChange }: TaskFiltersProps) => {
  const update = <Key extends keyof FilterState>(key: Key, value: FilterState[Key]) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-4 shadow-soft md:grid-cols-5">
      <Input label="Search" value={filters.search} onChange={(event) => update('search', event.target.value)} placeholder="Task title" />
      <Select label="Priority" value={filters.priority} onChange={(event) => update('priority', event.target.value as FilterState['priority'])}>
        <option value="all">All</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </Select>
      <Select label="Category" value={filters.category} onChange={(event) => update('category', event.target.value as FilterState['category'])}>
        <option value="all">All</option>
        <option value="university">University</option>
        <option value="work">Work</option>
        <option value="personal">Personal</option>
        <option value="health">Health</option>
        <option value="other">Other</option>
      </Select>
      <Select label="Status" value={filters.status} onChange={(event) => update('status', event.target.value as FilterState['status'])}>
        <option value="all">All</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </Select>
      <Select label="Sort" value={filters.sortBy} onChange={(event) => update('sortBy', event.target.value as FilterState['sortBy'])}>
        <option value="deadline">Deadline</option>
        <option value="score">Calculated score</option>
      </Select>
    </div>
  );
};
