import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Calendar, DollarSign, FileCheck, Star, ArrowLeft, Send } from 'lucide-react';
import { useTravelData } from '../context/TravelDataContext';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { StickyMobileBar } from '../components/ui/StickyMobileBar';
import { PackageCard } from '../components/packages/PackageCard';
import { formatCurrency } from '../lib/format';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export interface DestinationDetailPageProps {
  onOpenInquiry: (packageContext?: { id?: string; title?: string; destination?: string }) => void;
}

export const DestinationDetailPage: React.FC<DestinationDetailPageProps> = ({ onOpenInquiry }) => {
  const { destinations, packages } = useTravelData();
  const { slug } = useParams<{ slug: string }>();
  const destination = destinations.find((d) => d.slug === slug);

  useDocumentMeta({
    title: destination ? `${destination.name} | PARiS Holidays` : 'Destination Not Found | PARiS Holidays',
    description: destination?.description,
  });

  if (!destination) {
    return (
      <div className="py-24 text-center max-w-md mx-auto px-4">
        <h1 className="text-2xl font-bold font-heading text-navy-primary">Destination Not Found</h1>
        <p className="mt-2 text-sm text-text-muted">The requested travel destination could not be located.</p>
        <Link to="/destinations" className="mt-6 inline-block">
          <Button variant="primaryNavy" size="md">
            Browse All Destinations
          </Button>
        </Link>
      </div>
    );
  }

  const relatedPackages = packages.filter((p) => p.destinationId === destination.id);
  const openCustomQuote = () =>
    onOpenInquiry({
      destination: destination.name,
      title: `Custom ${destination.name} Private Tour`,
    });

  return (
    <div className="w-full bg-canvas-soft pb-28 lg:pb-20">
      <div className="relative min-h-[55vh] flex items-end justify-start bg-navy-deep text-white">
        <img
          src={destination.heroImage}
          alt={destination.name}
          width={1200}
          height={800}
          fetchPriority="high"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-transparent" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full text-left">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-200 hover:text-white mb-6 transition-colors min-h-11"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Destinations</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="glass">{destination.region}</Badge>
            <Badge variant="subtleRed">{destination.country}</Badge>
            <Badge variant="glass">
              <Star className="w-3.5 h-3.5 fill-current text-white" aria-hidden="true" />
              <span className="tabular-nums">{destination.rating}</span>
              <span className="text-gray-200 tabular-nums">({destination.reviewsCount} reviews)</span>
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-medium font-heading text-white tracking-[-0.025em]">
            {destination.name}
          </h1>

          <p className="mt-3 text-base sm:text-lg text-gray-200 max-w-2xl leading-relaxed">
            {destination.tagline}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white rounded-2xl border border-border-gray shadow-elevated p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 bg-blue-light rounded-xl text-navy-primary shrink-0">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-medium text-text-muted block">Suggested stay</span>
              <span className="text-sm font-bold text-navy-primary">{destination.duration}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 bg-red-subtle rounded-xl text-red-brand shrink-0">
              <Calendar className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-medium text-text-muted block">Best season</span>
              <span className="text-sm font-bold text-navy-primary">{destination.bestSeason}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 bg-blue-light rounded-xl text-navy-primary shrink-0">
              <DollarSign className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-medium text-text-muted block">Currency</span>
              <span className="text-sm font-bold text-navy-primary">{destination.currency}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 bg-red-subtle rounded-xl text-red-brand shrink-0">
              <FileCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-medium text-text-muted block">Visa guidelines</span>
              <span className="text-sm font-bold text-navy-primary block truncate">{destination.visaInfo}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10 text-left">
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-border-gray shadow-card space-y-4">
            <h2 className="text-2xl font-bold font-heading text-navy-primary">
              The PARiS Holidays Experience in {destination.name}
            </h2>
            <p className="text-sm text-text-primary leading-relaxed">
              {destination.description}
            </p>

            <div className="pt-4 border-t border-border-gray">
              <h3 className="text-xs font-semibold text-navy-primary mb-3">
                Included highlights
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-text-primary">
                {destination.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-brand shrink-0" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold font-heading text-navy-primary">
              Must-Visit Landmarks &amp; Experiences
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {destination.topAttractions.map((att) => (
                <div key={att.name} className="p-5 bg-white rounded-xl border border-border-gray shadow-subtle">
                  <h3 className="text-sm font-bold text-navy-primary mb-1">{att.name}</h3>
                  <p className="text-xs text-text-muted leading-relaxed">{att.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <h2 className="text-xl font-bold font-heading text-navy-primary">
              Featured Packages for {destination.name}
            </h2>
            {relatedPackages.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedPackages.map((pkg) => (
                  <PackageCard
                    key={pkg.id}
                    pkg={pkg}
                    onQuickInquire={(p) =>
                      onOpenInquiry({ id: p.id, title: p.title, destination: destination.name })
                    }
                  />
                ))}
              </div>
            ) : (
              <div className="p-6 bg-white rounded-xl border border-border-gray text-center text-sm text-text-muted">
                Custom itineraries for {destination.name} are available upon request through our concierge.
              </div>
            )}
          </div>
        </div>

        <aside className="hidden lg:block space-y-6">
          <div className="sticky top-28 bg-navy-primary text-white p-8 rounded-2xl shadow-elevated border border-navy-deep space-y-6">
            <span className="text-xs font-medium text-red-subtle block">
              Private tour
            </span>

            <div>
              <span className="text-xs text-gray-300 block">Starting from</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-bold font-heading tabular-nums text-white">
                  {formatCurrency(destination.startingPrice)}
                </span>
                <span className="text-xs text-gray-300">/ traveler</span>
              </div>
            </div>

            <p className="text-xs text-gray-200 leading-relaxed border-t border-white/10 pt-4">
              Looking for a custom itinerary, private villa, or specific travel dates to {destination.name}? Our concierge team builds tailored proposals within 4 business hours.
            </p>

            <Button
              variant="accentRed"
              size="lg"
              className="w-full"
              onClick={openCustomQuote}
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Request Custom Quote</span>
            </Button>

            <div className="pt-2 text-center text-xs text-gray-300">
              No charges today • Zero commitment • Transparent pricing
            </div>
          </div>
        </aside>
      </div>

      <StickyMobileBar
        price={destination.startingPrice}
        ctaText="Get Custom Quote"
        onAction={openCustomQuote}
      />
    </div>
  );
};
