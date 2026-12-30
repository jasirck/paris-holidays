import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Star } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { formatCurrency } from '../../lib/format';

export type BentoSpan = 'featured' | 'standard' | 'tall' | 'wide';

export interface BentoCardProps {
  title: string;
  subtitle: string;
  price?: number;
  duration?: string;
  rating?: number;
  imageSrc: string;
  span?: BentoSpan;
  badgeText?: string;
  to?: string;
  onClick?: () => void;
}

const SPAN_CLASSES: Record<BentoSpan, string> = {
  featured: 'col-span-1 md:col-span-2 md:row-span-2 min-h-[360px] md:min-h-[584px]',
  standard: 'col-span-1 row-span-1 min-h-[280px]',
  tall: 'col-span-1 md:row-span-2 min-h-[360px] md:min-h-[584px]',
  wide: 'col-span-1 md:col-span-2 row-span-1 min-h-[280px]',
};

export const BentoCard: React.FC<BentoCardProps> = ({
  title,
  subtitle,
  price,
  duration,
  rating,
  imageSrc,
  span = 'standard',
  badgeText,
  to,
  onClick,
}) => {
  const containerClassName = `group relative block w-full h-full overflow-hidden rounded-2xl cursor-pointer border border-border-gray/40 shadow-card hover:shadow-elevated transition-[box-shadow,border-color] duration-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand focus-visible:ring-offset-2 ${SPAN_CLASSES[span]}`;

  const content = (
    <>
      <img
        src={imageSrc}
        alt={title}
        width={800}
        height={600}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/40 to-navy-deep/15" aria-hidden="true" />

      <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between gap-6">
        <div className="flex items-center justify-between gap-2">
          {badgeText ? (
            <Badge variant="glass" size="sm">
              {rating ? (
                <>
                  <Star className="w-3.5 h-3.5 fill-current text-white" aria-hidden="true" />
                  <span className="tabular-nums">{rating}</span>
                  <span aria-hidden="true">·</span>
                </>
              ) : null}
              <span>{badgeText}</span>
            </Badge>
          ) : rating ? (
            <Badge variant="glass" size="sm">
              <Star className="w-3.5 h-3.5 fill-current text-white" aria-hidden="true" />
              <span className="tabular-nums">{rating}</span>
            </Badge>
          ) : <span />}

          <span
            className="w-10 h-10 rounded-full bg-navy-deep/50 backdrop-blur-md flex items-center justify-center text-white border border-white/30 group-hover:bg-red-brand group-hover:border-red-brand transition-colors duration-200 shrink-0"
            aria-hidden="true"
          >
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <div className="flex flex-col justify-end text-white text-left">
          {duration && (
            <div className="flex items-center gap-1.5 text-xs font-medium text-gray-200 mb-2">
              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{duration}</span>
            </div>
          )}

          <h3 className="text-xl md:text-2xl font-semibold font-heading leading-tight">
            {title}
          </h3>

          <p className="mt-1.5 text-xs sm:text-sm text-gray-200 line-clamp-2 leading-relaxed">
            {subtitle}
          </p>

          {price !== undefined && (
            <div className="mt-4 flex items-baseline justify-between gap-2 border-t border-white/20 pt-3">
              <span className="text-xs text-gray-200 font-medium">Starting from</span>
              <div className="text-right">
                <span className="text-lg md:text-xl font-semibold text-white font-heading tabular-nums">
                  {formatCurrency(price)}
                </span>
                <span className="text-xs text-gray-200 ml-1">/ person</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        onClick={onClick}
        className={containerClassName}
        aria-label={`View details for ${title}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={containerClassName}
      aria-label={`View details for ${title}`}
    >
      {content}
    </button>
  );
};
