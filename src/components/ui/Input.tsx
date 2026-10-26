import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  helperText,
  id,
  className = '',
  required,
  ...props
}, ref) => {
  const generatedId = React.useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  return (
    <div className="w-full flex flex-col gap-1.5 text-left">
      {label && (
        <label htmlFor={inputId} className="text-sm font-semibold text-[#17243A] flex items-center justify-between">
          <span>{label} {required && <span className="text-[#C80818]">*</span>}</span>
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : helperText ? helperId : undefined}
        className={`w-full h-11 px-3.5 py-2 text-sm text-[#17243A] bg-white border rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002050] focus-visible:border-transparent disabled:bg-[#F7F9FC] disabled:text-[#637187] ${
          error ? 'border-[#C80818] focus-visible:ring-[#C80818]' : 'border-[#E1E7EF] hover:border-[#637187]/40'
        } ${className}`}
        {...props}
      />
      {error && (
        <p id={errorId} className="text-xs text-[#C80818] font-medium" role="alert">
          {error}
        </p>
      )}
      {!error && helperText && (
        <p id={helperId} className="text-xs text-[#637187]">
          {helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
