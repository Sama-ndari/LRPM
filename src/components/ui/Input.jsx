import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

/**
 * Accessible form input atom with error state support.
 */
const Input = forwardRef(function Input(
  { label, error, id, className, ...props },
  ref,
) {
  const inputId = id || props.name;
  const errorId = `${inputId}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-mountain">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'rounded-lg border bg-white px-4 py-3 text-mountain transition-colors duration-200',
          'placeholder:text-mountain-light/50',
          'focus:border-gold focus:ring-2 focus:ring-gold/20 focus:outline-none',
          error ? 'border-red-400' : 'border-mist-dark',
          className,
        )}
        {...props}
      />
      {error && (
        <p id={errorId} className="text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
