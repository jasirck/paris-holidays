import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Star, Plane, Hotel, Check, X, ShieldCheck, ArrowLeft, Send, MessageCircle } from 'lucide-react';
import { TOUR_PACKAGES } from '../data/mockData';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ItineraryTimeline } from '../components/packages/ItineraryTimeline';

export interface PackageDetailPageProps {
  onOpenInquiry: (packageContext?: { id: string; title: string; destination?: string }) => void;
}

export const PackageDetailPage: React.FC<PackageDetailPageProps> = ({ onOpenInquiry }) => {
  const { slug } = useParams<{ slug: string }>();

  const pkg = TOUR_PACKAGES.find((p) => p.slug === slug);

  if (!pkg) {
    return (
      <div className="py-24 text-center max-w-md mx-auto px-4">
        <h2 className="text-2xl font-bold font-heading text-[#002050]">Package Not Found</h2>
        <p className="mt-2 text-sm text-[#637187]">The requested vacation package could not be located.</p>
        <Link to="/packages" className="mt-6 inline-block">
          <Button variant="primaryNavy" size="md">
            Browse All Packages
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#F7F9FC] pb-24">
      
      {/* 1.0 EDITORIAL HERO HEADER */}
      <div className="relative min-h-[55vh] flex items-end justify-start bg-[#001638] text-white">
        <img
          src={pkg.heroImage}
          alt={pkg.title}
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#001638] via-[#001638]/40 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full text-left">
          <Link
            to="/packages"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Packages</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            {pkg.badgeText && <Badge variant="red">{pkg.badgeText}</Badge>}
            <Badge variant="glass">{pkg.travelTheme}</Badge>
            <Badge variant="subtleBlue">{pkg.destinationName}</Badge>
            <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-xs font-bold text-white border border-white/20">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{pkg.rating}</span>
              <span className="text-gray-300">({pkg.reviewsCount} reviews)</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight max-w-3xl">
            {pkg.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-200">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#C80818]" />
              <strong>{pkg.durationDays} Days / {pkg.durationNights} Nights</strong>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Hotel className="w-4 h-4 text-[#C80818]" />
              {pkg.hotelRating}-Star Luxury Properties
            </span>
            {pkg.flightIncluded && (
              <>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Plane className="w-4 h-4 text-[#C80818]" />
                  Round-Trip Flights Included
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 2.0 TWO-COLUMN CONTENT GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-10 text-left">
        
        {/* Left 2 Columns: Highlights, Timeline & Inclusions */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Package Overview */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E1E7EF] shadow-xs space-y-4">
            <h2 className="text-2xl font-bold font-heading text-[#002050]">
              Trip Overview & Essential Highlights
            </h2>
            <p className="text-sm text-[#17243A] leading-relaxed">
              Experience the pinnacle of hospitality and cultural discovery across {pkg.country}. Crafted for discerning travelers seeking authentic luxury without the stress of logistics.
            </p>

            <div className="pt-4 border-t border-[#E1E7EF]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#002050] mb-3">
                Included Highlights:
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#17243A]">
                {pkg.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Day-by-Day Accordion Timeline */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E1E7EF] shadow-xs">
            <ItineraryTimeline itinerary={pkg.itinerary} />
          </div>

          {/* Inclusions vs Exclusions Comparison Box */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E1E7EF] shadow-xs space-y-6">
            <h3 className="text-xl font-bold font-heading text-[#002050]">
              Transparent Package Conditions
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Inclusions Column */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-100">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>What is Included</span>
                </div>
                <ul className="space-y-2 text-xs text-[#17243A]">
                  {pkg.inclusions.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0 mt-1.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exclusions Column */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-700 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
                  <X className="w-4 h-4 text-gray-500" />
                  <span>Not Included</span>
                </div>
                <ul className="space-y-2 text-xs text-[#637187]">
                  {pkg.exclusions.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0 mt-1.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>

        {/* Right 1 Column: Sticky Booking Summary Card */}
        <div className="space-y-6">
          <div className="sticky top-28 bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-[#E1E7EF] space-y-6">
            
            <div className="border-b border-[#E1E7EF] pb-4">
              <span className="text-[11px] font-bold text-[#C80818] uppercase tracking-wider block">
                Guaranteed Departure Quote
              </span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#002050] font-mono tabular-nums">
                  ${pkg.price.toLocaleString()}
                </span>
                <span className="text-xs text-[#637187]">/ person</span>
              </div>
              {pkg.originalPrice && (
                <div className="flex items-center gap-2 mt-1 text-xs text-[#637187]">
                  <span className="line-through font-mono tabular-nums">${pkg.originalPrice.toLocaleString()}</span>
                  <span className="text-[#C80818] font-bold">Save ${pkg.originalPrice - pkg.price}</span>
                </div>
              )}
            </div>

            {/* Quick Trip Metadata */}
            <div className="space-y-2.5 text-xs text-[#17243A]">
              <div className="flex items-center justify-between">
                <span className="text-[#637187]">Duration:</span>
                <span className="font-bold">{pkg.durationDays} Days / {pkg.durationNights} Nights</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#637187]">Accommodation:</span>
                <span className="font-bold">{pkg.hotelRating}-Star Boutique & Palace</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#637187]">Flight Class:</span>
                <span className="font-bold">{pkg.flightIncluded ? 'Included (Cabin Class Option)' : 'Available On Request'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#637187]">Available Months:</span>
                <span className="font-bold">{pkg.availableMonths.join(', ')}</span>
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="space-y-3 pt-2">
              <Button
                variant="accentRed"
                size="lg"
                className="w-full justify-center"
                onClick={() => onOpenInquiry({ id: pkg.id, title: pkg.title, destination: pkg.destinationName })}
              >
                <Send className="w-4 h-4" />
                <span>Enquire for This Tour</span>
              </Button>

              <a
                href="https://wa.me/33123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#EAF0F8] hover:bg-[#002050] hover:text-white text-[#002050] rounded-xl text-xs font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Instant WhatsApp Concierge</span>
              </a>
            </div>

            {/* Trust Assurance List */}
            <div className="pt-4 border-t border-[#E1E7EF] space-y-2 text-xs text-[#637187]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>No charges until itinerary is approved</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#002050] shrink-0" />
                <span>Personal quote within 4 business hours</span>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
