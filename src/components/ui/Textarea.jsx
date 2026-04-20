import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

/**
 * Accessible textarea atom with error state support.
 */
const Textarea = forwardRef(function Textarea(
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
      <textarea
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        rows={5}
        className={cn(
          'rounded-lg border bg-white px-4 py-3 text-mountain transition-colors duration-200 resize-none',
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

export default Textarea;
