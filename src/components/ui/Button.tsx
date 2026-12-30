import React from 'react';

const BUTTON_VARIANTS = {
  primaryNavy: 'bg-navy-primary hover:bg-navy-deep text-white border-transparent focus-visible:ring-navy-primary',
  accentRed: 'bg-red-brand hover:bg-red-hover text-white border-transparent focus-visible:ring-red-brand shadow-xs',
  outlineNavy: 'bg-transparent border-navy-primary text-navy-primary hover:bg-blue-light focus-visible:ring-navy-primary',
  outlineWhite: 'bg-transparent border-white text-white hover:bg-white/10 focus-visible:ring-white',
  ghost: 'bg-transparent text-navy-primary hover:bg-canvas-soft border-transparent focus-visible:ring-navy-primary',
} as const;

export type ButtonVariant = keyof typeof BUTTON_VARIANTS;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

const BUTTON_SIZES = {
  sm: 'px-3.5 py-1.5 text-xs font-semibold rounded-lg min-h-9',
  md: 'px-5 py-2.5 text-sm font-semibold rounded-lg min-h-11',
  lg: 'px-7 py-3.5 text-base font-bold rounded-xl min-h-14',
} as const;

export const Button: React.FC<ButtonProps> = ({
  variant = 'primaryNavy',
  size = 'md',
  isLoading = false,
  children,
  className = '',
  disabled,
  type = 'button',
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 border font-sans cursor-pointer transition-[background-color,color,border-color,box-shadow,transform] duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          <span>Loading…</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
};
