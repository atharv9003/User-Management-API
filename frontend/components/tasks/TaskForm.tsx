'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import type { Task, TaskStatus } from '@/types';

interface Props {
  task?: Task | null;
  onSubmit: (data: { title: string; description: string; status: TaskStatus }) => Promise<void>;
  onClose: () => void;
}

const statuses: { value: TaskStatus; label: string; color: string }[] = [
  { value: 'pending',     label: 'Pending',     color: 'border-amber-400/40 bg-amber-400/10 text-amber-400'   },
  { value: 'in-progress', label: 'In Progress', color: 'border-violet-400/40 bg-violet-400/10 text-violet-400' },
  { value: 'completed',   label: 'Completed',   color: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-400' },
];

export function TaskForm({ task, onSubmit, onClose }: Props) {
  const [title,       setTitle]       = useState('');
  const [description, setDescription] = useState('');
  const [status,      setStatus]      = useState<TaskStatus>('pending');
  const [loading,     setLoading]     = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
      setStatus(task.status);
    }
  }, [task]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    try {
      await onSubmit({ title: title.trim(), description: description.trim(), status });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="task-title"
        label="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        autoFocus
        maxLength={100}
      />

      <Textarea
        id="task-desc"
        label="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Add details (optional)..."
        rows={3}
        maxLength={500}
      />

      {/* Status Picker */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Status</label>
        <div className="grid grid-cols-3 gap-2">
          {statuses.map(s => (
            <button
              key={s.value}
              type="button"
              onClick={() => setStatus(s.value)}
              className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all duration-150
                ${status === s.value
                  ? s.color
                  : 'border-black/5 dark:border-white/8 bg-black/[0.02] dark:bg-white/[0.03] text-zinc-600 hover:text-zinc-900 dark:hover:text-zinc-300 hover:border-black/15 dark:hover:border-white/15'
                }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-1">
        <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={loading} className="flex-1" id="task-submit">
          {task ? 'Save changes' : 'Create task'}
        </Button>
      </div>
    </form>
  );
}
