import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Compass, ShieldCheck, Award, HeartHandshake, Sparkles, ArrowRight, Star, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { BentoGrid } from '../components/destinations/BentoGrid';
import { BentoCard } from '../components/destinations/BentoCard';
import { PackageCard } from '../components/packages/PackageCard';
import { DESTINATIONS, TOUR_PACKAGES, TESTIMONIALS } from '../data/mockData';
import type { Region } from '../types/travel';

export interface HomePageProps {
  onOpenInquiry: (packageContext?: { id?: string; title?: string; destination?: string }) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenInquiry }) => {
  const navigate = useNavigate();
  const [searchDestination, setSearchDestination] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [activeTab, setActiveTab] = useState<string>('All');

  const featuredDestinations = DESTINATIONS.filter((d) => d.isFeatured);

  const filteredPackages = activeTab === 'All'
    ? TOUR_PACKAGES
    : activeTab === 'Honeymoon'
    ? TOUR_PACKAGES.filter((p) => p.travelTheme === 'Honeymoon')
    : TOUR_PACKAGES.filter((p) => p.region === activeTab as Region);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/packages?search=${encodeURIComponent(searchDestination)}&month=${encodeURIComponent(selectedMonth)}`);
  };

  return (
    <div className="w-full flex flex-col">
      
      {/* 1.0 IMMERSIVE HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#001638] text-white">
        {/* Background Editorial Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2000&q=85"
            alt="Paris Architecture and Eiffel Tower at Sunset"
            className="w-full h-full object-cover opacity-45 scale-105 animate-in fade-in duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001638] via-[#001638]/40 to-[#001638]/60" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
          
          {/* Subtle Tagline Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-semibold tracking-wider uppercase text-white mb-6 animate-in slide-in-from-bottom-3 duration-500">
            <Sparkles className="w-3.5 h-3.5 text-[#C80818]" />
            <span>DREAM. PLAN. TRAVEL.</span>
          </div>

          {/* Main Editorial Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-heading tracking-tight max-w-4xl text-balance leading-[1.1] animate-in slide-in-from-bottom-4 duration-700">
            Crafted Journeys. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-gray-300">
              Unforgettable Horizons.
            </span>
          </h1>

          {/* Supporting Subhead */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl text-balance leading-relaxed animate-in slide-in-from-bottom-5 duration-700">
            Bespoke international holiday packages, private luxury tours, and curated travel experiences orchestrated by your personal concierge.
          </p>

          {/* Floating Search Interface (Selective Glassmorphism) */}
          <div className="mt-10 w-full max-w-4xl bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl shadow-2xl border border-white/40 text-[#17243A] animate-in slide-in-from-bottom-6 duration-700">
            <form onSubmit={handleHeroSearch} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
              
              {/* Destination Input */}
              <div className="text-left px-3 py-2 border border-[#E1E7EF] rounded-xl bg-white hover:border-[#002050]/40 transition-colors">
                <label htmlFor="search-dest" className="text-[11px] font-bold text-[#637187] uppercase tracking-wider block">
                  Where to?
                </label>
                <div className="flex items-center gap-2 mt-1">
                  <Compass className="w-4 h-4 text-[#002050] shrink-0" />
                  <input
                    id="search-dest"
                    type="text"
                    placeholder="e.g. Paris, Switzerland, Japan..."
                    value={searchDestination}
                    onChange={(e) => setSearchDestination(e.target.value)}
                    className="w-full text-sm font-medium text-[#17243A] placeholder:text-gray-400 bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              {/* Travel Period / Month */}
              <div className="text-left px-3 py-2 border border-[#E1E7EF] rounded-xl bg-white hover:border-[#002050]/40 transition-colors">
                <label htmlFor="search-month" className="text-[11px] font-bold text-[#637187] uppercase tracking-wider block">
                  When?
                </label>
                <div className="flex items-center gap-2 mt-1">
                  <Clock className="w-4 h-4 text-[#002050] shrink-0" />
                  <select
                    id="search-month"
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="w-full text-sm font-medium text-[#17243A] bg-transparent focus:outline-none cursor-pointer"
                  >
                    <option value="">Any Season / Flexible</option>
                    <option value="May">May 2026</option>
                    <option value="Jun">June 2026</option>
                    <option value="Jul">July 2026</option>
                    <option value="Aug">August 2026</option>
                    <option value="Sep">September 2026</option>
                    <option value="Oct">October 2026</option>
                  </select>
                </div>
              </div>

              {/* Search CTA Button */}
              <Button
                variant="accentRed"
                size="lg"
                type="submit"
                className="w-full h-full min-h-[52px] justify-center text-base"
              >
                <Search className="w-4 h-4" />
                <span>Search Experiences</span>
              </Button>
            </form>

            {/* Quick Filter Tags */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs text-[#637187]">
              <span className="font-semibold text-[#002050]">Trending Searches:</span>
              <button
                type="button"
                onClick={() => setSearchDestination('Paris')}
                className="hover:text-[#C80818] underline underline-offset-2"
              >
                Paris & Riviera
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => setSearchDestination('Swiss Alps')}
                className="hover:text-[#C80818] underline underline-offset-2"
              >
                Swiss Alps Glacier Express
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={() => setSearchDestination('Maldives')}
                className="hover:text-[#C80818] underline underline-offset-2"
              >
                Maldives Overwater
              </button>
            </div>
          </div>

          {/* Trust Indicators Strip */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-gray-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Bonded & Insured Tours</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>4.95/5 Rating from 500+ Travelers</span>
            </div>
            <div className="flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-[#C80818]" />
              <span>24/7 Dedicated Concierge Support</span>
            </div>
          </div>

        </div>
      </section>

      {/* 2.0 CURATED DESTINATIONS BENTO GRID */}
      <section className="py-20 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 text-left">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C80818] uppercase tracking-wider mb-2">
                <span>Curated Escapes</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#002050] leading-tight">
                Explore Iconic Global Destinations
              </h2>
              <p className="mt-2 text-sm text-[#637187] max-w-xl">
                From historical grand capitals to pristine private atolls, each journey is handcrafted with privileged access and 5-star luxury.
              </p>
            </div>

            <Link
              to="/destinations"
              className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-bold text-[#002050] hover:text-[#C80818] transition-colors"
            >
              <span>View All Destinations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Bento Grid */}
          <BentoGrid>
            {featuredDestinations.map((dest) => (
              <BentoCard
                key={dest.id}
                title={dest.name}
                subtitle={dest.tagline}
                price={dest.startingPrice}
                duration={dest.duration}
                rating={dest.rating}
                imageSrc={dest.heroImage}
                span={dest.bentoSpan || 'standard'}
                badgeText={dest.isFeatured ? 'Trending' : undefined}
                onClick={() => navigate(`/destinations/${dest.slug}`)}
              />
            ))}
          </BentoGrid>

        </div>
      </section>

      {/* 3.0 FEATURED HOLIDAY PACKAGES */}
      <section className="py-20 bg-white border-t border-[#E1E7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 text-left">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C80818] uppercase tracking-wider mb-2">
                <span>Handcrafted Itineraries</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#002050] leading-tight">
                Featured Holiday Packages
              </h2>
              <p className="mt-2 text-sm text-[#637187] max-w-xl">
                Complete vacation journeys featuring luxury hotel accommodations, private chauffeur transfers, and guided sightseeing.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
              {['All', 'Europe', 'Asia', 'Tropical Islands', 'Honeymoon'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    activeTab === tab
                      ? 'bg-[#002050] text-white shadow-xs'
                      : 'bg-[#F7F9FC] text-[#637187] hover:text-[#002050] border border-[#E1E7EF]'
                  }`}
                >
                  {tab === 'All' ? 'All Packages' : tab}
                </button>
              ))}
            </div>
          </div>

          {/* Package Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onQuickInquire={(p) => onOpenInquiry({ id: p.id, title: p.title, destination: p.destinationName })}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/packages">
              <Button variant="outlineNavy" size="lg">
                <span>Browse All Holiday Packages</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

        </div>
      </section>

      {/* 4.0 THE PARIS HOLIDAYS DISTINCTION */}
      <section className="py-20 bg-[#F7F9FC] border-t border-[#E1E7EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-[#C80818] uppercase tracking-wider block mb-2">
              Why Travel With Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#002050]">
              The PARiS Holidays Distinction
            </h2>
            <p className="mt-3 text-sm text-[#637187] leading-relaxed">
              We do not sell pre-packaged group tours off a shelf. Every detail is calibrated around your pace, preferences, and passions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            
            <div className="p-6 bg-white rounded-2xl border border-[#E1E7EF] shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#EAF0F8] text-[#002050] flex items-center justify-center mb-5 font-bold">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-heading text-[#002050]">100% Tailor-Made</h3>
              <p className="mt-2 text-xs text-[#637187] leading-relaxed">
                Flexible start dates, custom route alterations, and private vehicles so you never share your vacation with strangers.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-[#E1E7EF] shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#FCEBED] text-[#C80818] flex items-center justify-center mb-5 font-bold">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-heading text-[#002050]">Handpicked 5-Star Stays</h3>
              <p className="mt-2 text-xs text-[#637187] leading-relaxed">
                We personally inspect our partner palaces, boutique villas, and overwater suites to ensure uncompromising quality.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-[#E1E7EF] shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#EAF0F8] text-[#002050] flex items-center justify-center mb-5 font-bold">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-heading text-[#002050]">Dedicated Concierge</h3>
              <p className="mt-2 text-xs text-[#637187] leading-relaxed">
                Direct WhatsApp and telephone access to your personal travel specialist before, during, and after your trip.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-[#E1E7EF] shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-[#FCEBED] text-[#C80818] flex items-center justify-center mb-5 font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-heading text-[#002050]">Transparent Pricing</h3>
              <p className="mt-2 text-xs text-[#637187] leading-relaxed">
                Clear itemized inclusions. No surprise resort fees, no hidden transfers, and complete financial peace of mind.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 5.0 SEASONAL CAMPAIGN BANNER */}
      <section className="py-16 bg-[#001638] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#002050] to-[#001638] border border-white/10 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-left">
            
            <div className="space-y-4 max-w-xl">
              <Badge variant="subtleRed" size="md">
                Early-Bird Offer • Summer 2027
              </Badge>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading text-white leading-tight">
                Reserve Your Summer 2027 European Grand Tour Today
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Lock in early-bird flight pricing, guaranteed Seine-view suites, and complimentary private airport transfers on all bookings confirmed before November 30.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Button
                variant="accentRed"
                size="lg"
                onClick={() => onOpenInquiry({ title: 'Summer 2027 European Grand Tour Special' })}
                className="w-full sm:w-auto"
              >
                Claim Exclusive Offer
              </Button>
              <Link to="/contact">
                <Button variant="outlineWhite" size="lg" className="w-full sm:w-auto">
                  Speak to an Agent
                </Button>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 6.0 VERIFIED TRAVELER TESTIMONIALS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-[#C80818] uppercase tracking-wider block mb-2">
              Authentic Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#002050]">
              Loved by Discerning Travelers
            </h2>
            <p className="mt-3 text-sm text-[#637187]">
              Read verified reviews from clients who entrusted their holiday dreams to PARiS Holidays.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="p-6 bg-[#F7F9FC] rounded-2xl border border-[#E1E7EF] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-[#17243A] italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E1E7EF] flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#002050]/20"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-[#002050]">{t.name}</h4>
                    <p className="text-xs text-[#637187]">{t.location} • {t.packageTitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};
