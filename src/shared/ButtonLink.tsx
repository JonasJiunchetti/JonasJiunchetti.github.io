import type { ComponentProps } from 'react';

interface Props extends ComponentProps<'a'> {
  variant?: 'solid' | 'outline';
}

const variants = {
  solid: 'bg-accent text-surface hover:bg-accent-strong',
  outline: 'border border-line text-ink hover:border-accent',
};

export function ButtonLink({ variant = 'solid', className = '', ...props }: Props) {
  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-6 text-base font-medium transition-colors ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
