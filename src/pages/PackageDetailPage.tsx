import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Star, Plane, Hotel, Check, X, ShieldCheck, ArrowLeft, Send, MessageCircle } from 'lucide-react';
import { useTravelData } from '../context/TravelDataContext';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { StickyMobileBar } from '../components/ui/StickyMobileBar';
import { ItineraryTimeline } from '../components/packages/ItineraryTimeline';
import { formatCurrency } from '../lib/format';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export interface PackageDetailPageProps {
  onOpenInquiry: (packageContext?: { id?: string; title?: string; destination?: string }) => void;
}

export const PackageDetailPage: React.FC<PackageDetailPageProps> = ({ onOpenInquiry }) => {
  const { packages } = useTravelData();
  const { slug } = useParams<{ slug: string }>();
  const pkg = packages.find((p) => p.slug === slug);

  useDocumentMeta({
    title: pkg ? `${pkg.title} | PARiS Holidays` : 'Package Not Found | PARiS Holidays',
    description: pkg
      ? `${pkg.durationDays} days / ${pkg.durationNights} nights in ${pkg.destinationName}. Starting from ${formatCurrency(pkg.price)} per person.`
      : undefined,
  });

  if (!pkg) {
    return (
      <div className="py-24 text-center max-w-md mx-auto px-4">
        <h1 className="text-2xl font-bold font-heading text-navy-primary">Package Not Found</h1>
        <p className="mt-2 text-sm text-text-muted">The requested vacation package could not be located.</p>
        <Link to="/packages" className="mt-6 inline-block">
          <Button variant="primaryNavy" size="md">
            Browse All Packages
          </Button>
        </Link>
      </div>
    );
  }

  const openPackageInquiry = () =>
    onOpenInquiry({ id: pkg.id, title: pkg.title, destination: pkg.destinationName });

  const touristTripJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: pkg.title,
    description: pkg.highlights.join('. '),
    touristType: pkg.travelTheme,
    offers: {
      '@type': 'Offer',
      price: pkg.price,
      priceCurrency: 'INR',
    },
  });

  return (
    <div className="w-full bg-canvas-soft pb-28 lg:pb-24">
      <script type="application/ld+json">{touristTripJsonLd}</script>

      {/* 1.0 EDITORIAL HERO HEADER */}
      <div className="relative min-h-[55vh] flex items-end justify-start bg-navy-deep text-white">
        <img
          src={pkg.heroImage}
          alt={pkg.title}
          width={1000}
          height={625}
          fetchPriority="high"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-transparent" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full text-left">
          <Link
            to="/packages"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-200 hover:text-white mb-6 transition-colors min-h-11"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Packages</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            {pkg.badgeText && <Badge variant="red">{pkg.badgeText}</Badge>}
            <Badge variant="glass">{pkg.travelTheme}</Badge>
            <Badge variant="subtleBlue">{pkg.destinationName}</Badge>
            <Badge variant="glass">
              <Star className="w-3.5 h-3.5 fill-current text-white" aria-hidden="true" />
              <span className="tabular-nums">{pkg.rating}</span>
              <span className="text-gray-200 tabular-nums">({pkg.reviewsCount} reviews)</span>
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-5xl font-medium font-heading text-white tracking-[-0.025em] max-w-3xl">
            {pkg.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-gray-200">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-red-subtle shrink-0" aria-hidden="true" />
              <strong>{pkg.durationDays} Days / {pkg.durationNights} Nights</strong>
            </span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Hotel className="w-4 h-4 text-red-subtle shrink-0" aria-hidden="true" />
              {pkg.hotelRating}-Star Luxury Properties
            </span>
            {pkg.flightIncluded && (
              <>
                <span aria-hidden="true">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <Plane className="w-4 h-4 text-red-subtle shrink-0" aria-hidden="true" />
                  Round-Trip Flights Included
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 2.0 TWO-COLUMN CONTENT GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-10 text-left">
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-border-gray shadow-card space-y-4">
            <h2 className="text-2xl font-bold font-heading text-navy-primary">
              Trip Overview &amp; Essential Highlights
            </h2>
            <p className="text-sm text-text-primary leading-relaxed">
              Experience the pinnacle of hospitality and cultural discovery across {pkg.country}. Crafted for discerning travelers seeking authentic luxury without the stress of logistics.
            </p>

            <div className="pt-4 border-t border-border-gray">
              <h3 className="text-xs font-semibold text-navy-primary mb-3">
                Included highlights
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-text-primary">
                {pkg.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-navy-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-border-gray shadow-card">
            <ItineraryTimeline itinerary={pkg.itinerary} />
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-border-gray shadow-card space-y-6">
            <h2 className="text-xl font-bold font-heading text-navy-primary">
              Transparent Package Conditions
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-navy-primary bg-blue-light px-3.5 py-2.5 rounded-lg border border-navy-primary/15">
                  <Check className="w-4 h-4 text-navy-primary shrink-0" aria-hidden="true" />
                  <span>What Is Included</span>
                </div>
                <ul className="space-y-2.5 text-sm text-text-primary">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-navy-primary shrink-0 mt-2" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-text-primary bg-canvas-soft px-3.5 py-2.5 rounded-lg border border-border-gray">
                  <X className="w-4 h-4 text-text-muted shrink-0" aria-hidden="true" />
                  <span>Not Included</span>
                </div>
                <ul className="space-y-2.5 text-sm text-text-muted">
                  {pkg.exclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-text-muted/60 shrink-0 mt-2" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Booking Summary Card (Desktop) */}
        <aside className="hidden lg:block space-y-6">
          <div className="sticky top-28 bg-white p-8 rounded-2xl shadow-elevated border border-border-gray space-y-6">
            <div className="border-b border-border-gray pb-4">
              <span className="text-xs font-medium text-red-brand block">
                Private tour quote
              </span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl font-semibold text-navy-primary font-heading tabular-nums">
                  {formatCurrency(pkg.price)}
                </span>
                <span className="text-xs text-text-muted">/ person</span>
              </div>
              {pkg.originalPrice && (
                <div className="flex items-center gap-2 mt-1 text-xs text-text-muted">
                  <span className="line-through tabular-nums">{formatCurrency(pkg.originalPrice)}</span>
                  <span className="text-red-brand font-bold tabular-nums">
                    Save {formatCurrency(pkg.originalPrice - pkg.price)}
                  </span>
                </div>
              )}
            </div>

            <dl className="space-y-2.5 text-xs text-text-primary">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-text-muted">Duration</dt>
                <dd className="font-bold tabular-nums">{pkg.durationDays} Days / {pkg.durationNights} Nights</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-text-muted">Accommodation</dt>
                <dd className="font-bold">{pkg.hotelRating}-Star Boutique &amp; Palace</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-text-muted">Flights</dt>
                <dd className="font-bold">{pkg.flightIncluded ? 'Included (Cabin Option)' : 'On Request'}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-text-muted">Available Months</dt>
                <dd className="font-bold">{pkg.availableMonths.join(', ')}</dd>
              </div>
            </dl>

            <div className="space-y-3 pt-2">
              <Button
                variant="accentRed"
                size="lg"
                className="w-full"
                onClick={openPackageInquiry}
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Enquire for This Tour</span>
              </Button>

              <a
                href="https://wa.me/33123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 min-h-11 px-4 bg-blue-light hover:bg-navy-primary hover:text-white text-navy-primary rounded-xl text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>

            <div className="pt-4 border-t border-border-gray space-y-2 text-xs text-text-muted">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-navy-primary shrink-0" aria-hidden="true" />
                <span>No charges until itinerary is approved</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-navy-primary shrink-0" aria-hidden="true" />
                <span>Personal quote within 4 business hours</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Persistent Mobile Conversion Bar (§8 of Design Strategy) */}
      <StickyMobileBar
        price={pkg.price}
        ctaText="Enquire Now"
        onAction={openPackageInquiry}
      />
    </div>
  );
};
