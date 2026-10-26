import React from 'react';
import { ArrowUpRight, Clock, Star } from 'lucide-react';
import { Badge } from '../ui/Badge';

export interface BentoCardProps {
  title: string;
  subtitle: string;
  price?: number;
  duration?: string;
  rating?: number;
  imageSrc: string;
  span?: 'featured' | 'standard' | 'tall';
  badgeText?: string;
  onClick?: () => void;
}

export const BentoCard: React.FC<BentoCardProps> = ({
  title,
  subtitle,
  price,
  duration,
  rating,
  imageSrc,
  span = 'standard',
  badgeText,
  onClick,
}) => {
  const spanClasses = {
    featured: 'col-span-1 md:col-span-2 row-span-1 md:row-span-2 min-h-[380px] md:min-h-[460px]',
    standard: 'col-span-1 row-span-1 min-h-[240px]',
    tall: 'col-span-1 row-span-1 md:row-span-2 min-h-[320px] md:min-h-[460px]',
  }[span];

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
      className={`group relative overflow-hidden rounded-2xl cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C80818] ${spanClasses}`}
      aria-label={`View details for ${title}`}
    >
      {/* Background Image with Hover Zoom */}
      <img
        src={imageSrc}
        alt={title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Layered Gradient for Contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#001638]/95 via-[#001638]/40 to-transparent transition-opacity duration-300" />

      {/* Top Badge Strip */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
        {badgeText ? (
          <Badge variant="glass">{badgeText}</Badge>
        ) : rating ? (
          <Badge variant="glass">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{rating}</span>
          </Badge>
        ) : <div />}

        <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 group-hover:bg-[#C80818] group-hover:border-[#C80818] transition-all duration-300">
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      {/* Bottom Content Area */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end text-white text-left z-10">
        {duration && (
          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-200 mb-2">
            <Clock className="w-3.5 h-3.5" />
            <span>{duration}</span>
          </div>
        )}

        <h3 className="text-xl md:text-2xl font-bold font-heading leading-tight group-hover:text-red-100 transition-colors">
          {title}
        </h3>

        <p className="mt-1.5 text-xs sm:text-sm text-gray-200 line-clamp-2 leading-relaxed">
          {subtitle}
        </p>

        {price && (
          <div className="mt-4 flex items-baseline justify-between border-t border-white/20 pt-3">
            <span className="text-xs text-gray-300 uppercase tracking-wider font-medium">Starting from</span>
            <div className="text-right">
              <span className="text-lg md:text-xl font-bold text-white font-mono tabular-nums">
                ${price.toLocaleString()}
              </span>
              <span className="text-[10px] text-gray-300 ml-1">/ person</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
