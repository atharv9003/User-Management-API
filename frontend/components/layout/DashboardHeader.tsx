'use client';

import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export function DashboardHeader() {
  const pathname = usePathname();
  const { user } = useAuth();
  
  // Create a nice title based on the path
  let title = 'Dashboard';
  let subtitle = 'Manage your tasks and projects.';
  
  if (pathname === '/dashboard/users') {
    title = 'User Management';
    subtitle = 'Manage system users and roles.';
  } else if (user?.role === 'admin') {
    title = 'Admin Dashboard';
    subtitle = 'Overview of all tasks across the system.';
  }

  return (
    <header className="sticky top-0 z-20 flex items-end justify-between px-8 py-6 bg-zinc-50/80 dark:bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/[0.06] transition-colors duration-300">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white mb-1">
          {title}
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-500">
          {subtitle}
        </p>
      </div>
      
      {/* Optional: Add global actions here like a search bar or quick add button */}
    </header>
  );
}
