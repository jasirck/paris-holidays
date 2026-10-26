import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { PackageCard } from '../components/packages/PackageCard';
import { TOUR_PACKAGES } from '../data/mockData';
import { Button } from '../components/ui/Button';

export interface PackagesPageProps {
  onOpenInquiry: (packageContext?: { id: string; title: string; destination?: string }) => void;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({ onOpenInquiry }) => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedTheme, setSelectedTheme] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const themes = ['All', 'Luxury', 'Cultural', 'Honeymoon'];

  const filteredPackages = useMemo(() => {
    return TOUR_PACKAGES.filter((pkg) => {
      const matchesTheme = selectedTheme === 'All' || pkg.travelTheme === selectedTheme;
      const matchesSearch =
        pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.destinationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.country.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTheme && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // default featured
    });
  }, [selectedTheme, searchQuery, sortBy]);

  return (
    <div className="w-full bg-[#F7F9FC] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Ribbon */}
        <div className="text-left mb-10">
          <span className="text-xs font-bold text-[#C80818] uppercase tracking-wider block mb-2">
            Curated Itineraries
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#002050] tracking-tight">
            Luxury Holiday Packages
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#637187] max-w-2xl leading-relaxed">
            Every holiday package includes 5-star hotel accommodations, private ground transfers, guided sightseeing, and our 24/7 travel concierge.
          </p>
        </div>

        {/* Filter and Sorting Toolbar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E1E7EF] shadow-xs mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Theme Filters */}
          <div className="flex flex-wrap gap-2">
            {themes.map((theme) => (
              <button
                key={theme}
                type="button"
                onClick={() => setSelectedTheme(theme)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  selectedTheme === theme
                    ? 'bg-[#002050] text-white shadow-xs'
                    : 'bg-[#F7F9FC] text-[#637187] hover:text-[#002050] border border-[#E1E7EF]'
                }`}
              >
                {theme === 'All' ? 'All Styles' : `${theme} Tours`}
              </button>
            ))}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full sm:w-auto min-w-[220px]">
              <Search className="w-4 h-4 text-[#637187] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search packages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs bg-[#F7F9FC] border border-[#E1E7EF] rounded-lg text-[#17243A] placeholder:text-[#637187] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002050]"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto text-xs text-[#637187]">
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full sm:w-auto px-2.5 py-2 text-xs bg-[#F7F9FC] border border-[#E1E7EF] rounded-lg text-[#17243A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002050]"
              >
                <option value="featured">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-[#637187] mb-6 px-1">
          <span>
            Showing <strong className="text-[#002050]">{filteredPackages.length}</strong> vacation packages
          </span>
          {(selectedTheme !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedTheme('All');
                setSearchQuery('');
              }}
              className="inline-flex items-center gap-1 text-[#C80818] font-semibold hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {/* Package Grid */}
        {filteredPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onQuickInquire={(p) => onOpenInquiry({ id: p.id, title: p.title, destination: p.destinationName })}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#E1E7EF] p-12 text-center max-w-md mx-auto my-12 space-y-4">
            <h3 className="text-lg font-bold font-heading text-[#002050]">No packages match your search</h3>
            <p className="text-xs text-[#637187] leading-relaxed">
              We can build a fully custom holiday package for any destination. Speak directly to our travel designers.
            </p>
            <Button
              variant="outlineNavy"
              size="sm"
              onClick={() => {
                setSelectedTheme('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </Button>
          </div>
        )}

      </div>
    </div>
  );
};
