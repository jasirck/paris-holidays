import React from 'react';

const BADGE_VARIANTS = {
  navy: 'bg-navy-primary text-white',
  red: 'bg-red-brand text-white',
  subtleRed: 'bg-red-subtle text-red-brand border border-red-brand/20',
  subtleBlue: 'bg-blue-light text-navy-primary border border-navy-primary/15',
  glass: 'bg-navy-deep/55 backdrop-blur-md text-white border border-white/25',
  neutral: 'bg-gray-100 text-text-primary border border-border-gray',
} as const;

export type BadgeVariant = keyof typeof BADGE_VARIANTS;

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
}

const BADGE_SIZES = {
  sm: 'px-2.5 py-0.5 text-xs',
  md: 'px-3 py-1 text-xs md:text-sm',
} as const;

export const Badge: React.FC<BadgeProps> = ({
  variant = 'subtleBlue',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium tracking-wide transition-colors ${BADGE_VARIANTS[variant]} ${BADGE_SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};
