import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';

type TypographyVariant = 'h1' | 'h2' | 'body' | 'small';

type TypographyProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  variant: TypographyVariant;
};

const styles: Record<TypographyVariant, string> = {
  h1: 'font-display text-4xl font-bold leading-tight tracking-normal text-ink dark:text-white sm:text-5xl',
  h2: 'font-display text-2xl font-semibold leading-tight tracking-normal text-ink dark:text-white sm:text-3xl',
  body: 'text-base leading-7 text-ink/75 dark:text-white/75',
  small: 'text-sm leading-6 text-ink/60 dark:text-white/60',
};

export const Typography = ({ children, className, variant, ...props }: TypographyProps) => {
  const classNames = cn(styles[variant], className);

  if (variant === 'h1') {
    return (
      <h1 className={classNames} {...props}>
        {children}
      </h1>
    );
  }

  if (variant === 'h2') {
    return (
      <h2 className={classNames} {...props}>
        {children}
      </h2>
    );
  }

  if (variant === 'small') {
    return (
      <small className={classNames} {...props}>
        {children}
      </small>
    );
  }

  return (
    <p className={classNames} {...props}>
      {children}
    </p>
  );
};
