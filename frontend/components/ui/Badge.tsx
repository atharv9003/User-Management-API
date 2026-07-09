import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { TaskStatus } from '@/types';

const cn = (...args: any[]) => twMerge(clsx(args));

interface BadgeProps {
  status: TaskStatus;
  className?: string;
}

const config: Record<TaskStatus, { label: string; dot: string; bg: string; text: string; border: string }> = {
  'pending':     { label: 'Pending',     dot: 'bg-amber-400',   bg: 'bg-amber-400/10',   text: 'text-amber-400',   border: 'border-amber-400/20'   },
  'in-progress': { label: 'In Progress', dot: 'bg-violet-400',  bg: 'bg-violet-400/10',  text: 'text-violet-400',  border: 'border-violet-400/20'  },
  'completed':   { label: 'Completed',   dot: 'bg-emerald-400', bg: 'bg-emerald-400/10', text: 'text-emerald-400', border: 'border-emerald-400/20' },
};

export function StatusBadge({ status, className }: BadgeProps) {
  const c = config[status];
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border', c.bg, c.text, c.border, className)}>
      <span className={cn('w-1.5 h-1.5 rounded-full', c.dot)} />
      {c.label}
    </span>
  );
}

export function RoleBadge({ role }: { role: 'user' | 'admin' }) {
  return role === 'admin' ? (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-amber-400/10 text-amber-500 dark:text-amber-400 border border-amber-400/20">
      ✦ Admin
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-black/5 dark:border-white/8">
      User
    </span>
  );
}
