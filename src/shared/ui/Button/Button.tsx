import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/shared/lib/cn';

const buttonVariants = cva(
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-clay text-white hover:bg-[#c72828] focus-visible:outline-clay dark:bg-coral dark:hover:bg-ember',
        secondary:
          'border border-ink/15 bg-white text-ink hover:border-clay hover:text-clay focus-visible:outline-clay dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:border-coral dark:hover:text-coral',
        ghost: 'text-ink hover:bg-ink/5 focus-visible:outline-ink dark:text-white dark:hover:bg-white/10 dark:focus-visible:outline-white',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export const Button = ({ className, variant, type = 'button', ...props }: ButtonProps) => {
  return <button className={cn(buttonVariants({ variant }), className)} type={type} {...props} />;
};
