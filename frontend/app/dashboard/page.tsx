'use client';

import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { useTasks } from '@/hooks/useTasks';
import { TaskList } from '@/components/tasks/TaskList';
import { StatsGrid } from '@/components/tasks/StatsGrid';
import { TaskForm } from '@/components/tasks/TaskForm';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import type { Task, TaskStatus } from '@/types';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const { tasks, isLoading, pagination, loadTasks, addTask, editTask, removeTask } = useTasks();
  const [filter, setFilter] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    loadTasks({ status: filter || undefined });
  }, [loadTasks, filter]);

  const handleOpenNew = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this task?')) {
      await removeTask(id);
      toast.success('Task deleted');
    }
  };

  const handleFormSubmit = async (data: { title: string; description: string; status: TaskStatus }) => {
    if (editingTask) {
      await editTask(editingTask._id, data);
      toast.success('Task updated');
    } else {
      await addTask(data);
      toast.success('Task created');
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Stats Overview */}
      <StatsGrid tasks={tasks} total={pagination.total} />

      {/* Main Content Area */}
      <div className="space-y-6">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center p-1 bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.06] rounded-xl w-fit">
            {[
              { label: 'All Tasks',   value: '' },
              { label: 'Pending',     value: 'pending' },
              { label: 'In Progress', value: 'in-progress' },
              { label: 'Completed',   value: 'completed' },
            ].map(tab => (
              <button
                key={tab.label}
                onClick={() => setFilter(tab.value)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filter === tab.value
                    ? 'bg-white dark:bg-white/[0.08] text-zinc-900 dark:text-white shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300 hover:bg-black/[0.04] dark:hover:bg-white/[0.04]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Button onClick={handleOpenNew} className="shrink-0">
            <Plus size={16} /> New Task
          </Button>
        </div>

        {/* Task Grid */}
        <TaskList
          tasks={tasks}
          isLoading={isLoading}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Task Create/Edit Modal */}
      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTask ? 'Edit Task' : 'Create New Task'}
      >
        <TaskForm
          task={editingTask}
          onSubmit={handleFormSubmit}
          onClose={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
