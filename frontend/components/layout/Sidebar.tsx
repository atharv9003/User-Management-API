'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, CheckSquare, Users, LogOut, Zap, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useAuth } from '@/context/AuthContext';
import { RoleBadge } from '@/components/ui/Badge';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import toast from 'react-hot-toast';

const cn = (...args: any[]) => twMerge(clsx(args));

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

const adminItems = [
  { href: '/dashboard/users', label: 'Users', icon: Users },
];

export function Sidebar() {
  const pathname = usePathname();
  const router   = useRouter();
  const { user, isAdmin, logout } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success('Signed out');
    router.push('/login');
  };

  return (
    <aside className="fixed inset-y-0 left-0 w-60 flex flex-col bg-white dark:bg-[#0d0d0d] border-r border-black/[0.06] dark:border-white/[0.06] z-30 transition-colors duration-300">

      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 h-14 border-b border-black/[0.06] dark:border-white/[0.06]">
        <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center shadow-glow-sm flex-shrink-0">
          <Zap size={14} className="text-white" />
        </div>
        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">TaskFlow</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {/* Section label */}
        <p className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-widest text-zinc-600">
          Main
        </p>

        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'relative flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-150 group',
                active
                  ? 'text-zinc-900 dark:text-zinc-100 bg-black/[0.06] dark:bg-white/[0.06]'
                  : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-black/[0.04] dark:hover:bg-white/[0.04]'
              )}
            >
              {active && (
                <motion.span
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-xl bg-black/[0.06] dark:bg-white/[0.06]"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              {/* Left accent */}
              {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-full bg-violet-500" />}
              <Icon size={16} className={cn('flex-shrink-0 z-10', active ? 'text-violet-400' : 'text-zinc-600 group-hover:text-zinc-400')} />
              <span className="z-10">{label}</span>
            </Link>
          );
        })}

        {/* Admin section */}
        {isAdmin && (
          <>
            <p className="px-2 mt-4 mb-2 text-[10px] font-semibold uppercase tracking-widest text-zinc-600">
              Admin
            </p>
            {adminItems.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'relative flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-150 group',
                    active
                      ? 'text-zinc-900 dark:text-zinc-100 bg-black/[0.06] dark:bg-white/[0.06]'
                      : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-black/[0.04] dark:hover:bg-white/[0.04]'
                  )}
                >
                  {active && (
                    <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-full bg-amber-400" />
                  )}
                  <Icon size={16} className={cn('flex-shrink-0', active ? 'text-amber-400' : 'text-zinc-600 group-hover:text-zinc-400')} />
                  <span>{label}</span>
                </Link>
              );
            })}
          </>
        )}
      </nav>

      {/* User profile */}
      <div className="px-3 py-3 border-t border-black/[0.06] dark:border-white/[0.06]">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.06]">
          {/* Avatar */}
          <div className="w-8 h-8 rounded-lg bg-violet-600/10 dark:bg-violet-600/20 border border-violet-500/20 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-bold text-violet-600 dark:text-violet-400">
              {user?.name?.charAt(0).toUpperCase() || '?'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 truncate">{user?.name}</p>
            <RoleBadge role={user?.role || 'user'} />
          </div>
          <div className="flex items-center gap-0.5">
            <ThemeToggle />
            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg text-zinc-600 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-500/10 transition-all"
              title="Sign out"
            >
              <LogOut size={14} />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
