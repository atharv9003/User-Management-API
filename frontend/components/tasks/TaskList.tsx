'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ClipboardList } from 'lucide-react';
import type { Task } from '@/types';
import { TaskCard } from './TaskCard';

interface Props {
  tasks: Task[];
  isLoading: boolean;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

function Skeleton() {
  return (
    <div className="bg-white dark:bg-[#111111] border border-black/[0.06] dark:border-white/[0.07] rounded-2xl p-4 space-y-3 animate-pulse shadow-sm dark:shadow-none">
      <div className="flex justify-between">
        <div className="h-5 w-20 bg-black/5 dark:bg-white/5 rounded-full" />
        <div className="h-5 w-5 bg-black/5 dark:bg-white/5 rounded-lg" />
      </div>
      <div className="h-4 w-3/4 bg-black/5 dark:bg-white/5 rounded-lg" />
      <div className="h-3 w-full bg-black/5 dark:bg-white/5 rounded-lg" />
      <div className="h-3 w-2/3 bg-black/5 dark:bg-white/5 rounded-lg" />
      <div className="pt-2 border-t border-black/5 dark:border-white/5 flex justify-between">
        <div className="h-3 w-16 bg-black/5 dark:bg-white/5 rounded" />
        <div className="h-5 w-5 bg-black/5 dark:bg-white/5 rounded-md" />
      </div>
    </div>
  );
}

export function TaskList({ tasks, isLoading, onEdit, onDelete }: Props) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {[...Array(6)].map((_, i) => <Skeleton key={i} />)}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-24 text-center"
      >
        <div className="w-14 h-14 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.07] flex items-center justify-center mb-4">
          <ClipboardList size={24} className="text-zinc-500 dark:text-zinc-600" />
        </div>
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-400 mb-1">No tasks yet</h3>
        <p className="text-xs text-zinc-500 dark:text-zinc-600">Create your first task to get started.</p>
      </motion.div>
    );
  }

  return (
    <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      <AnimatePresence mode="popLayout">
        {tasks.map((task, i) => (
          <TaskCard key={task._id} task={task} index={i} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
