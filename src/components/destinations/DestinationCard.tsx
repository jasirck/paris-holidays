import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Calendar, ArrowRight } from 'lucide-react';
import type { Destination } from '../../types/travel';
import { Badge } from '../ui/Badge';
import { formatCurrency } from '../../lib/format';

export interface DestinationCardProps {
  destination: Destination;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-border-gray hover:border-navy-primary/25 shadow-subtle hover:shadow-card transition-[border-color,box-shadow] duration-200 flex flex-col text-left">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-blue-light">
        <img
          src={destination.heroImage}
          alt={destination.name}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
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
            <Star className="w-3 h-3 fill-current text-white" aria-hidden="true" />
            <span className="font-semibold tabular-nums">{destination.rating}</span>
            <span className="text-gray-200 tabular-nums">({destination.reviewsCount})</span>
          </Badge>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-muted mb-2">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {destination.duration}
            </span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {destination.bestSeason}
            </span>
          </div>

          <h3 className="text-lg font-bold font-heading text-navy-primary group-hover:text-red-brand transition-colors leading-snug">
            {destination.name}
          </h3>

          <p className="mt-2 text-sm text-text-muted line-clamp-2 leading-relaxed">
            {destination.description}
          </p>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {destination.highlights.slice(0, 2).map((highlight) => (
              <span
                key={highlight}
                className="text-xs px-2.5 py-0.5 bg-canvas-soft text-text-primary rounded-md border border-border-gray"
              >
                {highlight}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-border-gray flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="text-xs text-text-muted font-medium block">
              Starting from
            </span>
            <span className="text-lg font-semibold text-navy-primary font-heading tabular-nums">
              {formatCurrency(destination.startingPrice)}
            </span>
            <span className="text-xs text-text-muted ml-1">/ person</span>
          </div>

          <Link
            to={`/destinations/${destination.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-primary hover:text-red-brand transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary focus-visible:ring-offset-2 rounded-lg min-h-11 px-3 shrink-0"
          >
            <span>Explore</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};
