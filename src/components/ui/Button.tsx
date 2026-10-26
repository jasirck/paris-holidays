import React from 'react';

export const BUTTON_VARIANTS = {
  primaryNavy: 'bg-[#002050] hover:bg-[#001638] text-white border-transparent focus-visible:ring-[#002050]',
  accentRed: 'bg-[#C80818] hover:bg-[#A60714] text-white border-transparent focus-visible:ring-[#C80818] shadow-sm',
  outlineNavy: 'bg-transparent border-[#002050] text-[#002050] hover:bg-[#EAF0F8] focus-visible:ring-[#002050]',
  outlineWhite: 'bg-transparent border-white text-white hover:bg-white/10 focus-visible:ring-white',
  ghost: 'bg-transparent text-[#002050] hover:bg-[#F7F9FC] border-transparent focus-visible:ring-[#002050]',
} as const;

export type ButtonVariant = keyof typeof BUTTON_VARIANTS;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primaryNavy',
  size = 'md',
  isLoading = false,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs font-semibold rounded-lg h-9',
    md: 'px-5 py-2.5 text-sm font-semibold rounded-lg h-11',
    lg: 'px-7 py-3.5 text-base font-bold rounded-xl h-14',
  }[size];

  return (
    <button
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 border font-sans cursor-pointer transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${BUTTON_VARIANTS[variant]} ${sizeStyles} ${className}`}
      {...props}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          <span>Loading...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
};
