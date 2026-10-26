import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Calendar, DollarSign, FileCheck, Star, ArrowLeft, Send } from 'lucide-react';
import { DESTINATIONS, TOUR_PACKAGES } from '../data/mockData';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { PackageCard } from '../components/packages/PackageCard';

export interface DestinationDetailPageProps {
  onOpenInquiry: (packageContext?: { id?: string; title?: string; destination?: string }) => void;
}

export const DestinationDetailPage: React.FC<DestinationDetailPageProps> = ({ onOpenInquiry }) => {
  const { slug } = useParams<{ slug: string }>();

  const destination = DESTINATIONS.find((d) => d.slug === slug);

  if (!destination) {
    return (
      <div className="py-24 text-center max-w-md mx-auto px-4">
        <h2 className="text-2xl font-bold font-heading text-[#002050]">Destination Not Found</h2>
        <p className="mt-2 text-sm text-[#637187]">The requested travel destination could not be located.</p>
        <Link to="/destinations" className="mt-6 inline-block">
          <Button variant="primaryNavy" size="md">
            Browse All Destinations
          </Button>
        </Link>
      </div>
    );
  }

  const relatedPackages = TOUR_PACKAGES.filter((p) => p.destinationId === destination.id);

  return (
    <div className="w-full bg-[#F7F9FC] pb-20">
      
      {/* 1.0 PANORAMIC HERO HEADER */}
      <div className="relative min-h-[60vh] flex items-end justify-start bg-[#001638] text-white">
        <img
          src={destination.heroImage}
          alt={destination.name}
          className="absolute inset-0 w-full h-full object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#001638] via-[#001638]/40 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full text-left">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Destinations</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="glass">{destination.region}</Badge>
            <Badge variant="subtleRed">{destination.country}</Badge>
            <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-xs font-bold text-white border border-white/20">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{destination.rating}</span>
              <span className="text-gray-300">({destination.reviewsCount} reviews)</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight">
            {destination.name}
          </h1>

          <p className="mt-3 text-base sm:text-lg text-gray-200 max-w-2xl leading-relaxed">
            {destination.tagline}
          </p>
        </div>
      </div>

      {/* 2.0 QUICK FACTS RIBBON */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white rounded-2xl border border-[#E1E7EF] shadow-lg p-5 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#EAF0F8] rounded-xl text-[#002050] shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#637187] block">Suggested Stay</span>
              <span className="text-xs sm:text-sm font-bold text-[#002050]">{destination.duration}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#FCEBED] rounded-xl text-[#C80818] shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#637187] block">Best Season</span>
              <span className="text-xs sm:text-sm font-bold text-[#002050]">{destination.bestSeason}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#EAF0F8] rounded-xl text-[#002050] shrink-0">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#637187] block">Currency</span>
              <span className="text-xs sm:text-sm font-bold text-[#002050]">{destination.currency}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#FCEBED] rounded-xl text-[#C80818] shrink-0">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#637187] block">Visa Guidelines</span>
              <span className="text-xs sm:text-sm font-bold text-[#002050] truncate">{destination.visaInfo}</span>
            </div>
          </div>

        </div>
      </div>

      {/* 3.0 MAIN EDITORIAL CONTENT & ATTRACTIONS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10 text-left">
        
        {/* Left 2 Columns: Story & Highlights */}
        <div className="lg:col-span-2 space-y-10">
          
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E1E7EF] shadow-xs space-y-4">
            <h2 className="text-2xl font-bold font-heading text-[#002050]">
              The PARiS Holidays Experience in {destination.name}
            </h2>
            <p className="text-sm text-[#17243A] leading-relaxed">
              {destination.description}
            </p>

            <div className="pt-4 border-t border-[#E1E7EF]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#002050] mb-3">
                Key Curated Highlights:
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#17243A]">
                {destination.highlights.map((h, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C80818] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Top Attractions Cards */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-heading text-[#002050]">
              Must-Visit Landmarks & Experiences
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {destination.topAttractions.map((att, idx) => (
                <div key={idx} className="p-5 bg-white rounded-xl border border-[#E1E7EF] shadow-xs">
                  <h4 className="text-sm font-bold text-[#002050] mb-1">{att.name}</h4>
                  <p className="text-xs text-[#637187] leading-relaxed">{att.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Curated Tour Packages for this Destination */}
          <div className="space-y-4 pt-6">
            <h3 className="text-xl font-bold font-heading text-[#002050]">
              Featured Packages for {destination.name}
            </h3>
            {relatedPackages.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedPackages.map((pkg) => (
                  <PackageCard
                    key={pkg.id}
                    pkg={pkg}
                    onQuickInquire={(p) => onOpenInquiry({ id: p.id, title: p.title, destination: destination.name })}
                  />
                ))}
              </div>
            ) : (
              <div className="p-6 bg-white rounded-xl border border-[#E1E7EF] text-center text-xs text-[#637187]">
                Custom itineraries for {destination.name} are available upon request through our concierge.
              </div>
            )}
          </div>

        </div>

        {/* Right 1 Column: Sticky Custom Quote Inquiry Card */}
        <div className="space-y-6">
          <div className="sticky top-28 bg-[#002050] text-white p-6 sm:p-8 rounded-2xl shadow-xl border border-[#001638] space-y-6">
            <span className="text-xs font-bold text-[#C80818] uppercase tracking-wider block">
              Tailor-Made Tour
            </span>

            <div>
              <span className="text-xs text-gray-300 block">Starting from</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-bold font-mono tabular-nums text-white">
                  ${destination.startingPrice.toLocaleString()}
                </span>
                <span className="text-xs text-gray-300">/ traveler</span>
              </div>
            </div>

            <p className="text-xs text-gray-200 leading-relaxed border-t border-white/10 pt-4">
              Looking for a custom itinerary, private villa, or specific travel dates to {destination.name}? Our concierge team will build your custom proposal in hours.
            </p>

            <Button
              variant="accentRed"
              size="lg"
              className="w-full justify-center"
              onClick={() => onOpenInquiry({ destination: destination.name, title: `Custom ${destination.name} Private Tour` })}
            >
              <Send className="w-4 h-4" />
              <span>Request Custom Quote</span>
            </Button>

            <div className="pt-2 text-center text-[11px] text-gray-400">
              100% Tailor-made • Zero commitment • Transparent pricing
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
