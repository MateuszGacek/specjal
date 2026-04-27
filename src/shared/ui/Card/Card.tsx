import type { HTMLAttributes } from 'react';

import { cn } from '@/shared/lib/cn';

type CardProps = HTMLAttributes<HTMLElement>;

export const Card = ({ className, ...props }: CardProps) => {
  return (
    <article
      className={cn(
        'rounded-2xl border border-ink/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5',
        className,
      )}
      {...props}
    />
  );
};
