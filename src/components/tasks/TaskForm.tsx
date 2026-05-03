import { FormEvent, useEffect, useState } from 'react';
import { Task, TaskInput } from '../../types/task';
import { toDateInputValue } from '../../utils/dateUtils';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Textarea } from '../ui/Textarea';

const tomorrow = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return toDateInputValue(date);
};

const defaultForm: TaskInput = {
  title: '',
  description: '',
  priority: 'medium',
  deadline: tomorrow(),
  duration: 60,
  category: 'university',
  status: 'pending'
};

interface TaskFormProps {
  editingTask?: Task | null;
  onSubmit: (input: TaskInput, taskId?: string) => Promise<void>;
  onCancelEdit?: () => void;
}

export const TaskForm = ({ editingTask, onSubmit, onCancelEdit }: TaskFormProps) => {
  const [form, setForm] = useState<TaskInput>(defaultForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editingTask) {
      const { title, description, priority, deadline, duration, category, status } = editingTask;
      setForm({ title, description: description ?? '', priority, deadline, duration, category, status });
    } else {
      setForm(defaultForm);
    }
  }, [editingTask]);

  const updateField = <Key extends keyof TaskInput>(key: Key, value: TaskInput[Key]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    await onSubmit(
      {
        ...form,
        title: form.title.trim(),
        description: form.description?.trim(),
        duration: Number(form.duration)
      },
      editingTask?.id
    );
    setSaving(false);

    if (!editingTask) {
      setForm(defaultForm);
    }
  };

  return (
    <Card className="p-5">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-zinc-950">{editingTask ? 'Edit Task' : 'Create Task'}</h2>
        <p className="text-sm text-zinc-500">Each task stores the data required by the scheduling algorithm.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <Input label="Title" value={form.title} onChange={(event) => updateField('title', event.target.value)} required />
          <Input
            label="Deadline"
            type="date"
            value={form.deadline}
            onChange={(event) => updateField('deadline', event.target.value)}
            required
          />
        </div>

        <Textarea
          label="Description"
          value={form.description}
          onChange={(event) => updateField('description', event.target.value)}
          placeholder="Optional notes, deliverables, or context"
        />

        <div className="grid gap-4 md:grid-cols-4">
          <Select label="Priority" value={form.priority} onChange={(event) => updateField('priority', event.target.value as TaskInput['priority'])}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>

          <Select label="Category" value={form.category} onChange={(event) => updateField('category', event.target.value as TaskInput['category'])}>
            <option value="university">University</option>
            <option value="work">Work</option>
            <option value="personal">Personal</option>
            <option value="health">Health</option>
            <option value="other">Other</option>
          </Select>

          <Select label="Status" value={form.status} onChange={(event) => updateField('status', event.target.value as TaskInput['status'])}>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </Select>

          <Input
            label="Duration (minutes)"
            type="number"
            min={5}
            step={5}
            value={form.duration}
            onChange={(event) => updateField('duration', Number(event.target.value))}
            required
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={saving || form.title.trim().length === 0}>
            {saving ? 'Saving...' : editingTask ? 'Update Task' : 'Add Task'}
          </Button>
          {editingTask ? (
            <Button type="button" variant="secondary" onClick={onCancelEdit}>
              Cancel
            </Button>
          ) : null}
        </div>
      </form>
    </Card>
  );
};
