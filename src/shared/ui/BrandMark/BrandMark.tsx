import type { HTMLAttributes } from 'react';

import { cn } from '@/shared/lib/cn';

type BrandMarkProps = HTMLAttributes<HTMLDivElement> & {
  compact?: boolean;
  inverted?: boolean;
};

export const BrandMark = ({ className, compact = false, inverted = false, ...props }: BrandMarkProps) => {
  return (
    <div className={cn('flex items-center gap-3', className)} {...props}>
      <span
        aria-hidden="true"
        className={cn(
          'grid size-11 place-items-center rounded-2xl bg-clay font-display text-2xl font-black leading-none text-cream shadow-sm',
          inverted && 'bg-cream text-clay',
        )}
      >
        S
      </span>
      {!compact ? (
        <span className="grid gap-0.5">
          <span className={cn('font-display text-2xl font-bold leading-none text-ink dark:text-white', inverted && 'text-white')}>
            Specjał
          </span>
          <span
            className={cn(
              'text-[0.68rem] font-bold uppercase leading-none tracking-[0.18em] text-ink/55 dark:text-white/60',
              inverted && 'text-white/70',
            )}
          >
            Kuchnia Polska
          </span>
        </span>
      ) : null}
    </div>
  );
};
