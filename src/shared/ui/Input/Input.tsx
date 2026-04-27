import type { InputHTMLAttributes } from 'react';

import { cn } from '@/shared/lib/cn';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export const Input = ({ className, error, id, label, ...props }: InputProps) => {
  const inputId = id ?? props.name;
  const errorId = error && inputId ? `${inputId}-error` : undefined;

  return (
    <label className="grid gap-2 text-sm font-medium text-ink dark:text-white" htmlFor={inputId}>
      {label}
      <input
        aria-describedby={errorId}
        aria-invalid={Boolean(error)}
        className={cn(
          'h-11 rounded-md border border-ink/20 bg-white px-3 text-base text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-clay focus:ring-2 focus:ring-clay/20 dark:border-white/15 dark:bg-white/10 dark:text-white dark:placeholder:text-white/40',
          error && 'border-clay focus:border-clay focus:ring-clay/20',
          className,
        )}
        id={inputId}
        {...props}
      />
      {error ? (
        <span className="text-sm font-normal text-clay" id={errorId}>
          {error}
        </span>
      ) : null}
    </label>
  );
};
