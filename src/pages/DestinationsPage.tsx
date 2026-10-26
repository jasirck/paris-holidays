import { useState, useMemo } from 'react';
import { Search, Compass, RotateCcw } from 'lucide-react';
import { DestinationCard } from '../components/destinations/DestinationCard';
import { DESTINATIONS } from '../data/mockData';
import { Button } from '../components/ui/Button';

export const DestinationsPage: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const regions: string[] = ['All', 'Europe', 'Asia', 'Middle East', 'Tropical Islands'];

  const filteredDestinations = useMemo(() => {
    return DESTINATIONS.filter((d) => {
      const matchesRegion = selectedRegion === 'All' || d.region === selectedRegion;
      const matchesSearch =
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.tagline.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesRegion && matchesSearch;
    });
  }, [selectedRegion, searchQuery]);

  return (
    <div className="w-full bg-[#F7F9FC] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Ribbon */}
        <div className="text-left mb-10">
          <span className="text-xs font-bold text-[#C80818] uppercase tracking-wider block mb-2">
            Worldwide Portfolio
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#002050] tracking-tight">
            Curated Global Destinations
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#637187] max-w-2xl leading-relaxed">
            Handcrafted luxury itineraries across Europe’s grand historic capitals, secluded Polynesian and Maldivian lagoons, and iconic Asian cultural capitals.
          </p>
        </div>

        {/* Filter and Search Controls */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E1E7EF] shadow-xs mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Region Tabs */}
          <div className="flex flex-wrap gap-2">
            {regions.map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setSelectedRegion(reg)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  selectedRegion === reg
                    ? 'bg-[#002050] text-white shadow-xs'
                    : 'bg-[#F7F9FC] text-[#637187] hover:text-[#002050] border border-[#E1E7EF]'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-[#637187] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search destination, country..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs bg-[#F7F9FC] border border-[#E1E7EF] rounded-lg text-[#17243A] placeholder:text-[#637187] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002050]"
            />
          </div>

        </div>

        {/* Results Count Strip */}
        <div className="flex items-center justify-between text-xs text-[#637187] mb-6 px-1">
          <span>
            Showing <strong className="text-[#002050]">{filteredDestinations.length}</strong> luxury destination portfolios
          </span>
          {(selectedRegion !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedRegion('All');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-1 text-[#C80818] font-semibold hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {/* Destination Grid */}
        {filteredDestinations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#E1E7EF] p-12 text-center max-w-md mx-auto my-12 space-y-4">
            <Compass className="w-12 h-12 text-[#637187] mx-auto opacity-40" />
            <h3 className="text-lg font-bold font-heading text-[#002050]">No destinations found</h3>
            <p className="text-xs text-[#637187] leading-relaxed">
              We couldn’t find a destination matching your filters. Contact our concierge to request a custom itinerary for any destination worldwide.
            </p>
            <Button
              variant="outlineNavy"
              size="sm"
              onClick={() => {
                setSelectedRegion('All');
                setSearchQuery('');
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

      </div>
    </div>
  );
};
