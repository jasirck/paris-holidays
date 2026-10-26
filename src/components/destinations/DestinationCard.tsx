import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Calendar, ArrowRight } from 'lucide-react';
import type { Destination } from '../../types/travel';
import { Badge } from '../ui/Badge';

export interface DestinationCardProps {
  destination: Destination;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-[#E1E7EF] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col text-left">
      
      {/* Media Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        <img
          src={destination.heroImage}
          alt={destination.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <Badge variant="navy" size="sm">
            {destination.region}
          </Badge>
          {destination.isFeatured && (
            <Badge variant="subtleRed" size="sm">
              Featured
            </Badge>
          )}
        </div>

        <div className="absolute bottom-3 right-3">
          <Badge variant="glass" size="sm">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="font-semibold">{destination.rating}</span>
            <span className="text-gray-300">({destination.reviewsCount})</span>
          </Badge>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 text-xs text-[#637187] mb-1.5">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {destination.duration}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {destination.bestSeason}
            </span>
          </div>

          <h3 className="text-lg font-bold font-heading text-[#002050] group-hover:text-[#C80818] transition-colors leading-snug">
            {destination.name}
          </h3>

          <p className="mt-2 text-xs text-[#637187] line-clamp-2 leading-relaxed">
            {destination.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {destination.highlights.slice(0, 2).map((highlight) => (
              <span
                key={highlight}
                className="text-[11px] px-2 py-0.5 bg-[#F7F9FC] text-[#17243A] rounded border border-[#E1E7EF]"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing & CTA Action */}
        <div className="mt-5 pt-4 border-t border-[#E1E7EF] flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#637187] font-medium block">
              Starting from
            </span>
            <span className="text-lg font-bold text-[#002050] font-mono tabular-nums">
              ${destination.startingPrice.toLocaleString()}
            </span>
            <span className="text-xs text-[#637187] ml-1">/ person</span>
          </div>

          <Link
            to={`/destinations/${destination.slug}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#002050] group-hover:text-[#C80818] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002050] rounded py-1 px-2"
          >
            <span>Explore</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
};
