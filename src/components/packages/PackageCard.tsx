import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Star, Plane, Hotel, Check, ArrowRight } from 'lucide-react';
import type { TourPackage } from '../../types/travel';
import { Badge } from '../ui/Badge';

export interface PackageCardProps {
  pkg: TourPackage;
  onQuickInquire?: (pkg: TourPackage) => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({ pkg, onQuickInquire }) => {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-[#E1E7EF] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col text-left">
      
      {/* Top Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
        <img
          src={pkg.heroImage}
          alt={pkg.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Badges Overlay */}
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

        {/* Duration Chip */}
        <div className="absolute bottom-3 left-3 z-10">
          <Badge variant="glass" size="sm">
            <Clock className="w-3.5 h-3.5" />
            <span>{pkg.durationDays}D / {pkg.durationNights}N</span>
          </Badge>
        </div>

        {/* Rating Chip */}
        <div className="absolute bottom-3 right-3 z-10">
          <Badge variant="glass" size="sm">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="font-semibold">{pkg.rating}</span>
            <span className="text-gray-300">({pkg.reviewsCount})</span>
          </Badge>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs font-semibold text-[#637187] uppercase tracking-wider block mb-1">
            {pkg.destinationName}
          </span>

          <h3 className="text-lg font-bold font-heading text-[#002050] group-hover:text-[#C80818] transition-colors leading-snug">
            {pkg.title}
          </h3>

          {/* Quick Perks Strip */}
          <div className="mt-3 flex items-center gap-3 text-xs text-[#17243A]">
            <div className="flex items-center gap-1 text-[#002050]">
              <Hotel className="w-3.5 h-3.5 text-[#C80818]" />
              <span className="font-semibold">{pkg.hotelRating}-Star Luxury</span>
            </div>
            {pkg.flightIncluded && (
              <div className="flex items-center gap-1 text-[#002050]">
                <Plane className="w-3.5 h-3.5 text-[#C80818]" />
                <span className="font-semibold">Flights Included</span>
              </div>
            )}
          </div>

          {/* Bullet Highlights */}
          <ul className="mt-3.5 space-y-1.5 text-xs text-[#637187]">
            {pkg.highlights.slice(0, 2).map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5 line-clamp-1">
                <Check className="w-3.5 h-3.5 text-[#002050] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Price & Action Strip */}
        <div className="mt-5 pt-4 border-t border-[#E1E7EF] flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] uppercase tracking-wider text-[#637187] font-medium">
                From
              </span>
              {pkg.originalPrice && (
                <span className="text-xs text-[#637187] line-through font-mono tabular-nums">
                  ${pkg.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-[#002050] font-mono tabular-nums">
                ${pkg.price.toLocaleString()}
              </span>
              <span className="text-xs text-[#637187]">/ person</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onQuickInquire && (
              <button
                type="button"
                onClick={() => onQuickInquire(pkg)}
                className="px-3 py-1.5 text-xs font-semibold text-[#002050] bg-[#EAF0F8] hover:bg-[#002050] hover:text-white rounded-lg transition-colors"
              >
                Inquire
              </button>
            )}
            <Link
              to={`/packages/${pkg.slug}`}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold text-white bg-[#002050] hover:bg-[#001638] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002050]"
            >
              <span>Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </article>
  );
};
