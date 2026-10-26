import React from 'react';

export const BADGE_VARIANTS = {
  navy: 'bg-[#002050] text-white',
  red: 'bg-[#C80818] text-white',
  subtleRed: 'bg-[#FCEBED] text-[#C80818] border border-[#C80818]/20',
  subtleBlue: 'bg-[#EAF0F8] text-[#002050] border border-[#002050]/15',
  glass: 'bg-white/20 backdrop-blur-md text-white border border-white/25',
  neutral: 'bg-gray-100 text-[#17243A] border border-gray-200',
} as const;

export type BadgeVariant = keyof typeof BADGE_VARIANTS;

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'subtleBlue',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-xs md:text-sm font-medium',
  }[size];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium tracking-wide transition-colors ${BADGE_VARIANTS[variant]} ${sizeStyles} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};
