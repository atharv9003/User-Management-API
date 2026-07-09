'use client';

import { motion } from 'framer-motion';
import { CheckCheck, Clock, Loader2, ListTodo } from 'lucide-react';
import type { Task } from '@/types';

interface Props {
  tasks: Task[];
  total: number;
}

export function StatsGrid({ tasks, total }: Props) {
  const pending    = tasks.filter(t => t.status === 'pending').length;
  const inProgress = tasks.filter(t => t.status === 'in-progress').length;
  const completed  = tasks.filter(t => t.status === 'completed').length;

  const stats = [
    {
      label: 'Total Tasks',
      value: total,
      icon: ListTodo,
      color: 'text-zinc-400',
      bg: 'bg-zinc-400/10',
      border: 'border-zinc-400/20',
      bar: 'bg-zinc-400',
    },
    {
      label: 'Pending',
      value: pending,
      icon: Clock,
      color: 'text-amber-400',
      bg: 'bg-amber-400/10',
      border: 'border-amber-400/20',
      bar: 'bg-amber-400',
    },
    {
      label: 'In Progress',
      value: inProgress,
      icon: Loader2,
      color: 'text-violet-400',
      bg: 'bg-violet-400/10',
      border: 'border-violet-400/20',
      bar: 'bg-violet-400',
    },
    {
      label: 'Completed',
      value: completed,
      icon: CheckCheck,
      color: 'text-emerald-400',
      bg: 'bg-emerald-400/10',
      border: 'border-emerald-400/20',
      bar: 'bg-emerald-400',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07, duration: 0.35 }}
          className="relative overflow-hidden bg-white dark:bg-[#111111] border border-black/[0.06] dark:border-white/[0.07] rounded-2xl p-4 group hover:border-black/[0.12] dark:hover:border-white/[0.12] transition-colors shadow-sm dark:shadow-none"
        >
          <div className="flex items-start justify-between mb-3">
            <div className={`w-8 h-8 rounded-lg ${s.bg} border ${s.border} flex items-center justify-center flex-shrink-0`}>
              <s.icon size={15} className={s.color} />
            </div>
            <span className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 tabular-nums">{s.value}</span>
          </div>
          <p className="text-xs font-medium text-zinc-500">{s.label}</p>

          {/* Bottom progress line */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-black/[0.04] dark:bg-white/[0.04]">
            <motion.div
              className={`h-full ${s.bar} opacity-60`}
              initial={{ width: 0 }}
              animate={{ width: total > 0 ? `${(s.value / total) * 100}%` : '0%' }}
              transition={{ delay: i * 0.07 + 0.3, duration: 0.6, ease: 'easeOut' }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
