import React from 'react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(({
  label,
  options,
  error,
  id,
  className = '',
  required,
  ...props
}, ref) => {
  const generatedId = React.useId();
  const selectId = id || generatedId;

  return (
    <div className="w-full flex flex-col gap-1.5 text-left">
      {label && (
        <label htmlFor={selectId} className="text-sm font-semibold text-[#17243A]">
          {label} {required && <span className="text-[#C80818]">*</span>}
        </label>
      )}
      <select
        ref={ref}
        id={selectId}
        required={required}
        aria-invalid={Boolean(error)}
        className={`w-full h-11 px-3.5 py-2 text-sm text-[#17243A] bg-white border rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002050] focus-visible:border-transparent ${
          error ? 'border-[#C80818] focus-visible:ring-[#C80818]' : 'border-[#E1E7EF] hover:border-[#637187]/40'
        } ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-xs text-[#C80818] font-medium" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

Select.displayName = 'Select';
