import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Compass, ShieldCheck, Award, HeartHandshake, ArrowRight, Star, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { BentoGrid } from '../components/destinations/BentoGrid';
import { BentoCard } from '../components/destinations/BentoCard';
import { PackageCard } from '../components/packages/PackageCard';
import { useTravelData } from '../context/TravelDataContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { Region } from '../types/travel';

export interface HomePageProps {
  onOpenInquiry: (packageContext?: { id?: string; title?: string; destination?: string }) => void;
}

const PACKAGE_TABS = ['All', 'Europe', 'Asia', 'Tropical Islands', 'Honeymoon'] as const;

export const HomePage: React.FC<HomePageProps> = ({ onOpenInquiry }) => {
  useDocumentMeta({
    title: 'PARiS Holidays | Luxury Travel & Bespoke Tour Packages',
    description:
      'Crafted journeys, luxury holiday packages, and curated international tours by PARiS Holidays. Dream. Plan. Travel.',
  });

  const { destinations, packages, testimonials } = useTravelData();
  const navigate = useNavigate();
  const [searchDestination, setSearchDestination] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [activeTab, setActiveTab] = useState<string>('All');

  const featuredDestinations = destinations.filter((d) => d.isFeatured);

  const filteredPackages =
    activeTab === 'All'
      ? packages
      : activeTab === 'Honeymoon'
      ? packages.filter((p) => p.travelTheme === 'Honeymoon')
      : packages.filter((p) => p.region === (activeTab as Region));

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchDestination.trim()) params.set('search', searchDestination.trim());
    if (selectedMonth) params.set('month', selectedMonth);
    const query = params.toString();
    navigate(query ? `/packages?${query}` : '/packages');
  };

  return (
    <div className="w-full flex flex-col">
      {/* 1.0 IMMERSIVE HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-navy-deep text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2000&q=85"
            alt="Paris architecture and the Eiffel Tower at sunset"
            width={2000}
            height={1333}
            fetchPriority="high"
            loading="eager"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/45 to-navy-deep/65" aria-hidden="true" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 text-left w-full flex flex-col items-start">
          {/* Brand hairline signature + location cue */}
          <div className="inline-flex items-center gap-2.5 text-xs font-medium text-gray-200 mb-6 anim-rise-in">
            <span className="w-1.5 h-1.5 rounded-full bg-red-brand shrink-0" aria-hidden="true" />
            <span>Paris · Zurich · Kyoto · Maldives</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium font-heading tracking-[-0.03em] max-w-3xl leading-[1.08] anim-rise-in">
            Private journeys across Europe, Japan, and the Maldives
          </h1>

          <p className="mt-5 text-base sm:text-lg text-gray-200 max-w-xl leading-relaxed anim-rise-in">
            Multi-city itineraries, vetted 4- and 5-star stays, private transfers, and one travel specialist who handles the details from departure to return.
          </p>

          {/* Floating Search Interface (Selective Glassmorphism) */}
          <div className="mt-10 w-full max-w-4xl bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-elevated border border-white/40 text-text-primary anim-rise-in">
            <form onSubmit={handleHeroSearch} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
              <div className="text-left px-3.5 py-2.5 border border-border-gray rounded-xl bg-white hover:border-navy-primary/40 focus-within:ring-2 focus-within:ring-navy-primary transition-colors">
                <label htmlFor="search-dest" className="text-xs font-medium text-text-muted block">
                  Destination
                </label>
                <div className="flex items-center gap-2 mt-1">
                  <Compass className="w-4 h-4 text-text-muted shrink-0" aria-hidden="true" />
                  <input
                    id="search-dest"
                    name="destination"
                    type="text"
                    autoComplete="off"
                    placeholder="Paris, Switzerland, Japan"
                    value={searchDestination}
                    onChange={(e) => setSearchDestination(e.target.value)}
                    className="w-full text-sm font-medium text-text-primary placeholder:text-text-muted/70 bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              <div className="text-left px-3.5 py-2.5 border border-border-gray rounded-xl bg-white hover:border-navy-primary/40 focus-within:ring-2 focus-within:ring-navy-primary transition-colors">
                <label htmlFor="search-month" className="text-xs font-medium text-text-muted block">
                  Travel month
                </label>
                <div className="flex items-center gap-2 mt-1">
                  <Clock className="w-4 h-4 text-text-muted shrink-0" aria-hidden="true" />
                  <select
                    id="search-month"
                    name="month"
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="w-full text-sm font-medium text-text-primary bg-white focus:outline-none cursor-pointer"
                  >
                    <option value="">Any season</option>
                    <option value="Mar">March 2027</option>
                    <option value="Apr">April 2027</option>
                    <option value="May">May 2027</option>
                    <option value="Jun">June 2027</option>
                    <option value="Jul">July 2027</option>
                    <option value="Aug">August 2027</option>
                    <option value="Sep">September 2027</option>
                    <option value="Oct">October 2027</option>
                    <option value="Nov">November 2027</option>
                  </select>
                </div>
              </div>

              <Button
                variant="accentRed"
                size="lg"
                type="submit"
                className="w-full h-full min-h-14 text-sm sm:text-base"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>Search packages</span>
              </Button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-text-muted">
              <span className="font-medium text-navy-primary">Popular:</span>
              <button
                type="button"
                onClick={() => setSearchDestination('Paris')}
                className="hover:text-red-brand underline underline-offset-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary rounded px-1"
              >
                Paris &amp; Riviera
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setSearchDestination('Swiss Alps')}
                className="hover:text-red-brand underline underline-offset-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary rounded px-1"
              >
                Swiss Alps
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setSearchDestination('Maldives')}
                className="hover:text-red-brand underline underline-offset-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary rounded px-1"
              >
                Maldives
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-gray-200">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gray-200" aria-hidden="true" />
              <span>Itemized pricing before deposit</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-gray-200" aria-hidden="true" />
              <span>Private parties only</span>
            </div>
            <div className="flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-gray-200" aria-hidden="true" />
              <span>24/7 trip desk support</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2.0 CURATED DESTINATIONS BENTO GRID */}
      <section className="py-20 bg-canvas-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 text-left">
            <div>
              <span className="text-xs font-medium text-red-brand block mb-2">
                Destinations
              </span>
              <h2 className="text-3xl sm:text-4xl font-medium font-heading text-navy-primary leading-tight tracking-[-0.02em]">
                Where our travelers go
              </h2>
              <p className="mt-2 text-sm text-text-muted max-w-xl">
                Six regions planned directly with local guides, rail operators, and hotel partners.
              </p>
            </div>

            <Link
              to="/destinations"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-primary hover:text-red-brand transition-colors min-h-11 px-2 -ml-2 md:ml-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
            >
              <span>View All Destinations</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <BentoGrid>
            {featuredDestinations.map((dest) => (
              <BentoCard
                key={dest.id}
                to={`/destinations/${dest.slug}`}
                title={dest.name}
                subtitle={dest.tagline}
                price={dest.startingPrice}
                duration={dest.duration}
                rating={dest.rating}
                imageSrc={dest.heroImage}
                span={dest.bentoSpan || 'standard'}
                badgeText="Trending"
              />
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* 3.0 FEATURED HOLIDAY PACKAGES */}
      <section className="py-20 bg-white border-t border-border-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 text-left">
            <div>
              <span className="text-xs font-medium text-red-brand block mb-2">
                Itineraries
              </span>
              <h2 className="text-3xl sm:text-4xl font-medium font-heading text-navy-primary leading-tight tracking-[-0.02em]">
                Featured holiday packages
              </h2>
              <p className="mt-2 text-sm text-text-muted max-w-xl">
                Complete routes covering hotels, private transfers, rail passes, and guided visits.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter holiday packages">
              {PACKAGE_TABS.map((tab) => {
                const isSelected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab)}
                    className={`min-h-11 px-4 text-xs font-semibold rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary ${
                      isSelected
                        ? 'bg-navy-primary text-white shadow-subtle'
                        : 'bg-canvas-soft text-text-muted hover:text-navy-primary border border-border-gray'
                    }`}
                  >
                    {tab === 'All' ? 'All Packages' : tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onQuickInquire={(p) =>
                  onOpenInquiry({ id: p.id, title: p.title, destination: p.destinationName })
                }
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/packages">
              <Button variant="outlineNavy" size="lg">
                <span>Browse All Holiday Packages</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 4.0 HOW WE PLAN */}
      <section className="py-20 bg-canvas-soft border-t border-border-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-medium text-red-brand block mb-2">
              How we work
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium font-heading text-navy-primary tracking-[-0.02em]">
              Built around your dates, not a group bus
            </h2>
            <p className="mt-3 text-sm text-text-muted leading-relaxed">
              Every route is quoted around your preferred departure airport, pacing, and hotel tier.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            <div className="p-6 bg-white rounded-2xl border border-border-gray shadow-subtle">
              <Compass className="w-5 h-5 text-text-muted mb-4" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-base font-semibold font-heading text-navy-primary">Private routes</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                Flexible start dates and private vehicles for your traveling party alone.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-border-gray shadow-subtle">
              <Award className="w-5 h-5 text-text-muted mb-4" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-base font-semibold font-heading text-navy-primary">Vetted stays</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                4- and 5-star partner hotels, alpine lodges, and overwater villas.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-border-gray shadow-subtle">
              <HeartHandshake className="w-5 h-5 text-text-muted mb-4" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-base font-semibold font-heading text-navy-primary">One trip desk</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                Direct WhatsApp and phone contact before, during, and after travel.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-border-gray shadow-subtle">
              <ShieldCheck className="w-5 h-5 text-text-muted mb-4" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="text-base font-semibold font-heading text-navy-primary">Itemized pricing</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                Inclusions, exclusions, and local taxes listed before you commit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5.0 SEASONAL CAMPAIGN BANNER */}
      <section className="py-16 bg-navy-deep text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-navy-primary border border-white/10 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-left">
            <div className="space-y-4 max-w-xl">
              <Badge variant="subtleRed" size="md">
                Summer 2027 planning
              </Badge>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium font-heading text-white leading-tight tracking-[-0.02em]">
                Plan your summer 2027 European route
              </h2>
              <p className="text-sm text-gray-200 leading-relaxed">
                Start early for preferred flight routing, river-view suites in Paris, and private rail connections into Switzerland.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Button
                variant="accentRed"
                size="lg"
                onClick={() =>
                  onOpenInquiry({ title: 'Summer 2027 European Grand Tour' })
                }
                className="w-full sm:w-auto"
              >
                Get a custom quote
              </Button>
              <Link to="/contact" className="w-full sm:w-auto">
                <Button variant="outlineWhite" size="lg" className="w-full">
                  Speak to an agent
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6.0 TRAVELER TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-medium text-red-brand block mb-2">
              Guest notes
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium font-heading text-navy-primary tracking-[-0.02em]">
              From recent trips
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {testimonials.map((t) => (
              <figure
                key={t.id}
                className="p-6 bg-canvas-soft rounded-2xl border border-border-gray flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4" aria-label={`${t.rating} out of 5 stars`}>
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-navy-primary text-navy-primary" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="text-sm text-text-primary leading-relaxed">
                    “{t.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 pt-4 border-t border-border-gray flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    width={40}
                    height={40}
                    loading="lazy"
                    className="w-10 h-10 rounded-full object-cover border border-border-gray shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-navy-primary truncate">{t.name}</div>
                    <div className="text-xs text-text-muted truncate">
                      {t.location} · {t.packageTitle}
                    </div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
