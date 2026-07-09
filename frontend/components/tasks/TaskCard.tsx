'use client';

import { motion } from 'framer-motion';
import { MoreHorizontal, Pencil, Trash2, Calendar } from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Task } from '@/types';
import { StatusBadge } from '@/components/ui/Badge';

const cn = (...args: any[]) => twMerge(clsx(args));

const statusBorder: Record<string, string> = {
  'pending':     'border-l-amber-400/60',
  'in-progress': 'border-l-violet-400/60',
  'completed':   'border-l-emerald-400/60',
};

interface Props {
  task: Task;
  index: number;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function TaskCard({ task, index, onEdit, onDelete }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  const owner = typeof task.userId === 'object' ? task.userId : null;

  const date = new Date(task.createdAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      layout
      className={cn(
        'group relative bg-white dark:bg-[#111111] border border-black/[0.06] dark:border-white/[0.07] border-l-2 rounded-2xl p-4 shadow-sm dark:shadow-none',
        'hover:border-black/[0.12] dark:hover:border-white/[0.12] hover:-translate-y-0.5 hover:shadow-card-hover',
        'transition-all duration-200',
        statusBorder[task.status]
      )}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <StatusBadge status={task.status} />

        {/* Menu */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5 transition-all opacity-0 group-hover:opacity-100"
            aria-label="Task actions"
          >
            <MoreHorizontal size={14} />
          </button>

          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="absolute right-0 top-8 z-20 w-36 bg-white dark:bg-[#1a1a1a] border border-black/10 dark:border-white/10 rounded-xl shadow-modal overflow-hidden"
              >
                <button
                  onClick={() => { onEdit(task); setMenuOpen(false); }}
                  className="flex items-center gap-2.5 w-full px-3 py-2 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  <Pencil size={12} className="text-zinc-500" /> Edit task
                </button>
                <button
                  onClick={() => { onDelete(task._id); setMenuOpen(false); }}
                  className="flex items-center gap-2.5 w-full px-3 py-2 text-xs text-red-400 hover:bg-red-400/10 transition-colors"
                >
                  <Trash2 size={12} /> Delete
                </button>
              </motion.div>
            </>
          )}
        </div>
      </div>

      {/* Title */}
      <h3 className={cn(
        'text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-snug mb-1.5',
        task.status === 'completed' && 'line-through text-zinc-400 dark:text-zinc-500'
      )}>
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="text-xs text-zinc-600 dark:text-zinc-500 leading-relaxed line-clamp-2 mb-3">
          {task.description}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-black/[0.06] dark:border-white/[0.06]">
        <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-600">
          <Calendar size={10} />
          {date}
        </div>
        {owner && (
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-md bg-violet-600/10 dark:bg-violet-600/15 border border-violet-500/20 flex items-center justify-center">
              <span className="text-[9px] font-bold text-violet-600 dark:text-violet-400">
                {owner.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <span className="text-[11px] text-zinc-500 dark:text-zinc-600 hidden sm:block">{owner.name}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
