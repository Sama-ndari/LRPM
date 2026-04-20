import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

const VARIANTS = {
  primary:
    'bg-gold text-mountain-dark hover:bg-gold-light focus-visible:ring-gold',
  secondary:
    'bg-mountain text-mist hover:bg-mountain-light focus-visible:ring-mountain',
  outline:
    'border-2 border-gold text-gold hover:bg-gold hover:text-mountain-dark focus-visible:ring-gold',
  ghost:
    'text-mountain hover:bg-mountain/5 focus-visible:ring-mountain',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

/**
 * Reusable Button atom with variant/size support.
 * Forwards ref for accessibility and Framer Motion compatibility.
 */
const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', className, children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-semibold',
        'transition-all duration-300 ease-out',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-50',
        'cursor-pointer',
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;
