import { forwardRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...args: any[]) => twMerge(clsx(args));

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, hint, error, icon, className, id, ...props }, ref) => (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            'w-full bg-white dark:bg-white/[0.04] border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 shadow-sm dark:shadow-none',
            'focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/50',
            'transition-all duration-200',
            'disabled:opacity-40 disabled:cursor-not-allowed',
            icon && 'pl-10',
            error && 'border-red-500/50 focus:ring-red-500/30',
            className
          )}
          {...props}
        />
      </div>
      {hint  && !error && <p className="text-xs text-zinc-600">{hint}</p>}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
);
Input.displayName = 'Input';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, className, id, ...props }, ref) => (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={id} className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{label}</label>}
      <textarea
        ref={ref}
        id={id}
        className={cn(
          'w-full bg-white dark:bg-white/[0.04] border border-black/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 shadow-sm dark:shadow-none',
          'focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/50',
          'transition-all duration-200 resize-none',
          className
        )}
        {...props}
      />
    </div>
  )
);
Textarea.displayName = 'Textarea';
