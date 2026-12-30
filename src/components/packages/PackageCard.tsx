import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Star, Plane, Hotel, Check, ArrowRight } from 'lucide-react';
import type { TourPackage } from '../../types/travel';
import { Badge } from '../ui/Badge';
import { formatCurrency } from '../../lib/format';

export interface PackageCardProps {
  pkg: TourPackage;
  onQuickInquire?: (pkg: TourPackage) => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({ pkg, onQuickInquire }) => {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-border-gray hover:border-navy-primary/25 shadow-subtle hover:shadow-card transition-[border-color,box-shadow] duration-200 flex flex-col text-left">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-blue-light">
        <img
          src={pkg.heroImage}
          alt={pkg.title}
          width={800}
          height={500}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />

        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
          {pkg.badgeText && (
            <Badge variant="red" size="sm">
              {pkg.badgeText}
            </Badge>
          )}
          <Badge variant="navy" size="sm">
            {pkg.travelTheme}
          </Badge>
        </div>

        <div className="absolute bottom-3 left-3 z-10">
          <Badge variant="glass" size="sm">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="tabular-nums">{pkg.durationDays}D / {pkg.durationNights}N</span>
          </Badge>
        </div>

        <div className="absolute bottom-3 right-3 z-10">
          <Badge variant="glass" size="sm">
            <Star className="w-3.5 h-3.5 fill-current text-white" aria-hidden="true" />
            <span className="font-semibold tabular-nums">{pkg.rating}</span>
            <span className="text-gray-200 tabular-nums">({pkg.reviewsCount})</span>
          </Badge>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs font-medium text-text-muted block mb-1">
            {pkg.destinationName}
          </span>

          <h3 className="text-lg font-semibold font-heading text-navy-primary group-hover:text-red-brand transition-colors leading-snug">
            {pkg.title}
          </h3>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-text-primary">
            <div className="flex items-center gap-1.5 text-navy-primary">
              <Hotel className="w-3.5 h-3.5 text-red-brand shrink-0" aria-hidden="true" />
              <span className="font-semibold">{pkg.hotelRating}-Star Luxury</span>
            </div>
            {pkg.flightIncluded && (
              <div className="flex items-center gap-1.5 text-navy-primary">
                <Plane className="w-3.5 h-3.5 text-red-brand shrink-0" aria-hidden="true" />
                <span className="font-semibold">Flights Included</span>
              </div>
            )}
          </div>

          <ul className="mt-3.5 space-y-1.5 text-xs text-text-muted">
            {pkg.highlights.slice(0, 2).map((item) => (
              <li key={item} className="flex items-start gap-1.5 min-w-0">
                <Check className="w-3.5 h-3.5 text-navy-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span className="line-clamp-1">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 pt-4 border-t border-border-gray flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-text-muted font-medium">
                From
              </span>
              {pkg.originalPrice && (
                <span className="text-xs text-text-muted line-through tabular-nums">
                  {formatCurrency(pkg.originalPrice)}
                </span>
              )}
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-navy-primary font-heading tabular-nums">
                {formatCurrency(pkg.price)}
              </span>
              <span className="text-xs text-text-muted">/ person</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onQuickInquire && (
              <button
                type="button"
                onClick={() => onQuickInquire(pkg)}
                className="min-h-11 px-3.5 text-xs font-semibold text-navy-primary bg-blue-light hover:bg-navy-primary hover:text-white rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary focus-visible:ring-offset-2"
              >
                Inquire
              </button>
            )}
            <Link
              to={`/packages/${pkg.slug}`}
              className="inline-flex items-center gap-1 min-h-11 px-3.5 text-xs font-bold text-white bg-navy-primary hover:bg-navy-deep rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary focus-visible:ring-offset-2"
            >
              <span>Details</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
