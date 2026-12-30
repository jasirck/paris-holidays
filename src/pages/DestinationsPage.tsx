import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Compass, RotateCcw } from 'lucide-react';
import { DestinationCard } from '../components/destinations/DestinationCard';
import { useTravelData } from '../context/TravelDataContext';
import { Button } from '../components/ui/Button';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const REGIONS = ['All', 'Europe', 'Asia', 'Middle East', 'Tropical Islands'] as const;

export const DestinationsPage: React.FC = () => {
  useDocumentMeta({
    title: 'Destinations | PARiS Holidays',
    description: 'Explore curated luxury travel destinations across Europe, Asia, the Middle East, and tropical islands.',
  });

  const { destinations } = useTravelData();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedRegion = searchParams.get('region') || 'All';
  const searchQuery = searchParams.get('search') || '';

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'All') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredDestinations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return destinations.filter((d) => {
      const matchesRegion = selectedRegion === 'All' || d.region === selectedRegion;
      const matchesSearch =
        !query ||
        d.name.toLowerCase().includes(query) ||
        d.country.toLowerCase().includes(query) ||
        d.tagline.toLowerCase().includes(query);
      return matchesRegion && matchesSearch;
    });
  }, [destinations, selectedRegion, searchQuery]);

  return (
    <div className="w-full bg-canvas-soft min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left mb-10">
          <span className="text-xs font-medium text-red-brand block mb-2">
            Worldwide portfolio
          </span>
          <h1 className="text-3xl sm:text-5xl font-medium font-heading text-navy-primary tracking-[-0.025em]">
            Destinations
          </h1>
          <p className="mt-3 text-sm sm:text-base text-text-muted max-w-2xl leading-relaxed">
            Private multi-city itineraries across Europe, Japan, the Maldives, and Dubai.
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-border-gray shadow-card mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter destinations by region">
            {REGIONS.map((reg) => {
              const active = selectedRegion === reg;
              return (
                <button
                  key={reg}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateParam('region', reg)}
                  className={`min-h-11 px-4 text-xs font-semibold rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary ${
                    active
                      ? 'bg-navy-primary text-white shadow-subtle'
                      : 'bg-canvas-soft text-text-muted hover:text-navy-primary border border-border-gray'
                  }`}
                >
                  {reg}
                </button>
              );
            })}
          </div>

          <div className="relative min-w-[240px]">
            <label htmlFor="dest-search" className="sr-only">
              Search destination or country
            </label>
            <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              id="dest-search"
              name="search"
              type="search"
              autoComplete="off"
              placeholder="Search destination, country…"
              value={searchQuery}
              onChange={(e) => updateParam('search', e.target.value)}
              className="w-full min-h-11 pl-10 pr-4 py-2 text-sm bg-canvas-soft border border-border-gray rounded-lg text-text-primary placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted mb-6 px-1" aria-live="polite">
          <span>
            Showing <strong className="text-navy-primary tabular-nums">{filteredDestinations.length}</strong>{' '}
            {filteredDestinations.length === 1 ? 'destination' : 'destinations'}
          </span>
          {(selectedRegion !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 min-h-11 px-2 text-red-brand font-semibold hover:underline cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {filteredDestinations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-border-gray p-12 text-center max-w-md mx-auto my-12 space-y-4 shadow-card">
            <Compass className="w-12 h-12 text-text-muted mx-auto opacity-40" aria-hidden="true" />
            <h2 className="text-lg font-bold font-heading text-navy-primary">No destinations found</h2>
            <p className="text-xs text-text-muted leading-relaxed">
              We couldn’t find a destination matching your filters. Reset filters or contact our concierge for a custom itinerary.
            </p>
            <Button variant="outlineNavy" size="md" onClick={resetFilters}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
