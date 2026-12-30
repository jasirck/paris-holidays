import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { PackageCard } from '../components/packages/PackageCard';
import { useTravelData } from '../context/TravelDataContext';
import { Button } from '../components/ui/Button';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export interface PackagesPageProps {
  onOpenInquiry: (packageContext?: { id?: string; title?: string; destination?: string }) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

const THEMES = ['All', 'Luxury', 'Cultural', 'Honeymoon'] as const;

export const PackagesPage: React.FC<PackagesPageProps> = ({ onOpenInquiry }) => {
  useDocumentMeta({
    title: 'Holiday Packages | PARiS Holidays',
    description:
      'Browse luxury holiday packages with 5-star accommodations, private transfers, guided sightseeing, and transparent inclusions.',
  });

  const { packages } = useTravelData();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const selectedTheme = searchParams.get('theme') || 'All';
  const selectedMonth = searchParams.get('month') || '';
  const sortBy = (searchParams.get('sort') as SortOption) || 'featured';

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'All' || (key === 'sort' && value === 'featured')) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredPackages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return packages.filter((pkg) => {
      const matchesTheme = selectedTheme === 'All' || pkg.travelTheme === selectedTheme;
      const matchesMonth = !selectedMonth || pkg.availableMonths.includes(selectedMonth);
      const matchesSearch =
        !query ||
        pkg.title.toLowerCase().includes(query) ||
        pkg.destinationName.toLowerCase().includes(query) ||
        pkg.country.toLowerCase().includes(query);
      return matchesTheme && matchesMonth && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [packages, selectedTheme, selectedMonth, searchQuery, sortBy]);

  const hasActiveFilters = selectedTheme !== 'All' || Boolean(searchQuery) || Boolean(selectedMonth);

  return (
    <div className="w-full bg-canvas-soft min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left mb-10">
          <span className="text-xs font-medium text-red-brand block mb-2">
            Itineraries
          </span>
          <h1 className="text-3xl sm:text-5xl font-medium font-heading text-navy-primary tracking-[-0.025em]">
            Holiday packages
          </h1>
          <p className="mt-3 text-sm sm:text-base text-text-muted max-w-2xl leading-relaxed">
            Every package covers vetted 4- and 5-star hotels, private ground transfers, guided visits, and 24/7 trip desk support.
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-border-gray shadow-card mb-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter packages by travel style">
            {THEMES.map((theme) => {
              const active = selectedTheme === theme;
              return (
                <button
                  key={theme}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateParam('theme', theme)}
                  className={`min-h-11 px-4 text-xs font-semibold rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary ${
                    active
                      ? 'bg-navy-primary text-white shadow-subtle'
                      : 'bg-canvas-soft text-text-muted hover:text-navy-primary border border-border-gray'
                  }`}
                >
                  {theme === 'All' ? 'All Styles' : `${theme} Tours`}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-56">
              <label htmlFor="pkg-search" className="sr-only">
                Search holiday packages
              </label>
              <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="pkg-search"
                name="search"
                type="search"
                autoComplete="off"
                placeholder="Search packages…"
                value={searchQuery}
                onChange={(e) => updateParam('search', e.target.value)}
                className="w-full min-h-11 pl-10 pr-4 py-2 text-sm bg-canvas-soft border border-border-gray rounded-lg text-text-primary placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
              />
            </div>

            <div className="flex items-center gap-2 text-xs text-text-muted">
              <SlidersHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
              <label htmlFor="pkg-sort" className="sr-only">
                Sort holiday packages
              </label>
              <select
                id="pkg-sort"
                value={sortBy}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="w-full sm:w-auto min-h-11 px-3 py-2 text-xs font-medium bg-canvas-soft border border-border-gray rounded-lg text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary cursor-pointer"
              >
                <option value="featured">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted mb-6 px-1" aria-live="polite">
          <span>
            Showing <strong className="text-navy-primary tabular-nums">{filteredPackages.length}</strong>{' '}
            {filteredPackages.length === 1 ? 'vacation package' : 'vacation packages'}
            {selectedMonth ? ` available in ${selectedMonth}` : ''}
          </span>
          {hasActiveFilters && (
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

        {filteredPackages.length > 0 ? (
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
        ) : (
          <div className="bg-white rounded-2xl border border-border-gray p-12 text-center max-w-md mx-auto my-12 space-y-4 shadow-card">
            <h2 className="text-lg font-bold font-heading text-navy-primary">No packages match your search</h2>
            <p className="text-xs text-text-muted leading-relaxed">
              We can build a fully custom holiday package for any destination and travel month. Speak directly to our travel designers.
            </p>
            <Button variant="outlineNavy" size="md" onClick={resetFilters}>
              Reset Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
