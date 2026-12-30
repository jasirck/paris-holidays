import React from 'react';
import { Send } from 'lucide-react';
import { Button } from './Button';
import { formatCurrency } from '../../lib/format';

export interface StickyMobileBarProps {
  label?: string;
  price: number;
  ctaText: string;
  onAction: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({
  label = 'Starting from',
  price,
  ctaText,
  onAction,
}) => {
  return (
    <div
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-border-gray shadow-elevated px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      role="region"
      aria-label="Quick booking action"
    >
      <div className="flex items-center justify-between gap-4 max-w-xl mx-auto">
        <div className="text-left min-w-0">
          <span className="text-[11px] font-medium text-text-muted uppercase tracking-wider block">
            {label}
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-extrabold text-navy-primary font-heading tabular-nums">
              {formatCurrency(price)}
            </span>
            <span className="text-xs text-text-muted">/ person</span>
          </div>
        </div>

        <Button
          variant="accentRed"
          size="md"
          onClick={onAction}
          className="shrink-0 px-5"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{ctaText}</span>
        </Button>
      </div>
    </div>
  );
};
