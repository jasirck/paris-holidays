import React, { useMemo, useState } from 'react';
import { Plus, Search, Pencil, Trash2, Copy, Star, Plane } from 'lucide-react';
import { useTravelData } from '../../context/TravelDataContext';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { formatCurrency } from '../../lib/format';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Modal } from '../../components/ui/Modal';
import type { Region, TourPackage, TravelTheme } from '../../types/travel';

const REGION_OPTIONS: Region[] = ['Europe', 'Asia', 'Middle East', 'Americas', 'Tropical Islands'];
const THEME_OPTIONS: TravelTheme[] = ['Luxury', 'Cultural', 'Family', 'Honeymoon', 'Adventure'];

interface PackageDraft {
  id?: string;
  title: string;
  destinationId: string;
  country: string;
  region: Region;
  durationDays: string;
  durationNights: string;
  price: string;
  originalPrice: string;
  travelTheme: TravelTheme;
  hotelRating: string;
  flightIncluded: boolean;
  isBestseller: boolean;
  badgeText: string;
  heroImage: string;
  highlightsText: string;
  inclusionsText: string;
  exclusionsText: string;
  monthsText: string;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const DEFAULT_HERO =
  'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1000&q=80';

export const AdminPackagesPage: React.FC = () => {
  useDocumentMeta({ title: 'Packages | PARiS Holidays Admin' });

  const { packages, destinations, addPackage, updatePackage, deletePackage } = useTravelData();
  const [searchQuery, setSearchQuery] = useState('');
  const [themeFilter, setThemeFilter] = useState<'All' | TravelTheme>('All');
  const [draft, setDraft] = useState<PackageDraft | null>(null);
  const [formError, setFormError] = useState<string>('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return packages.filter((pkg) => {
      const matchesTheme = themeFilter === 'All' || pkg.travelTheme === themeFilter;
      const matchesQuery =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.destinationName.toLowerCase().includes(q) ||
        pkg.country.toLowerCase().includes(q);
      return matchesTheme && matchesQuery;
    });
  }, [packages, searchQuery, themeFilter]);

  const openCreate = () => {
    setFormError('');
    setDraft({
      title: '',
      destinationId: destinations[0]?.id || '',
      country: destinations[0]?.country || '',
      region: destinations[0]?.region || 'Europe',
      durationDays: '7',
      durationNights: '6',
      price: '210000',
      originalPrice: '',
      travelTheme: 'Luxury',
      hotelRating: '5',
      flightIncluded: true,
      isBestseller: false,
      badgeText: '',
      heroImage: DEFAULT_HERO,
      highlightsText: 'Private chauffeur airport transfers\nCurated guided sightseeing tour',
      inclusionsText: 'Luxury hotel accommodations with daily breakfast\nPrivate airport transfers',
      exclusionsText: 'Personal expenses\nOptional travel insurance',
      monthsText: 'May, Jun, Jul, Aug, Sep',
    });
  };

  const openEdit = (pkg: TourPackage) => {
    setFormError('');
    setDraft({
      id: pkg.id,
      title: pkg.title,
      destinationId: pkg.destinationId,
      country: pkg.country,
      region: pkg.region,
      durationDays: String(pkg.durationDays),
      durationNights: String(pkg.durationNights),
      price: String(pkg.price),
      originalPrice: pkg.originalPrice ? String(pkg.originalPrice) : '',
      travelTheme: pkg.travelTheme,
      hotelRating: String(pkg.hotelRating),
      flightIncluded: pkg.flightIncluded,
      isBestseller: Boolean(pkg.isBestseller),
      badgeText: pkg.badgeText || '',
      heroImage: pkg.heroImage,
      highlightsText: pkg.highlights.join('\n'),
      inclusionsText: pkg.inclusions.join('\n'),
      exclusionsText: pkg.exclusions.join('\n'),
      monthsText: pkg.availableMonths.join(', '),
    });
  };

  const handleDuplicate = (pkg: TourPackage) => {
    const copyId = `pkg-${Date.now()}`;
    addPackage({
      ...pkg,
      id: copyId,
      slug: `${slugify(pkg.title)}-copy-${Date.now().toString().slice(-4)}`,
      title: `${pkg.title} (Copy)`,
      isBestseller: false,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;

    const priceNum = Number(draft.price);
    if (!draft.title.trim()) {
      setFormError('Package title is required.');
      return;
    }
    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      setFormError('Please enter a valid positive starting price.');
      return;
    }

    const matchedDest = destinations.find((d) => d.id === draft.destinationId);
    const origNum = draft.originalPrice ? Number(draft.originalPrice) : undefined;
    const discountPercent =
      origNum && origNum > priceNum ? Math.round(((origNum - priceNum) / origNum) * 100) : undefined;

    const existing = draft.id ? packages.find((p) => p.id === draft.id) : undefined;
    const splitLines = (text: string) =>
      text
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

    const record: TourPackage = {
      id: draft.id || `pkg-${Date.now()}`,
      slug: existing?.slug || slugify(draft.title),
      title: draft.title.trim(),
      destinationId: draft.destinationId,
      destinationName: matchedDest?.name || draft.country || 'Custom Destination',
      country: draft.country.trim() || matchedDest?.country || 'International',
      region: draft.region,
      durationDays: Math.max(1, Number(draft.durationDays) || 1),
      durationNights: Math.max(0, Number(draft.durationNights) || 0),
      price: priceNum,
      originalPrice: origNum && origNum > priceNum ? origNum : undefined,
      discountPercent,
      travelTheme: draft.travelTheme,
      hotelRating: Math.min(5, Math.max(3, Number(draft.hotelRating) || 5)),
      flightIncluded: draft.flightIncluded,
      heroImage: draft.heroImage.trim() || DEFAULT_HERO,
      gallery: existing?.gallery || [draft.heroImage.trim() || DEFAULT_HERO],
      highlights: splitLines(draft.highlightsText),
      inclusions: splitLines(draft.inclusionsText),
      exclusions: splitLines(draft.exclusionsText),
      itinerary: existing?.itinerary || [
        {
          dayNumber: 1,
          title: 'Arrival & Welcome Transfer',
          description: 'Private chauffeur arrival transfer and check-in to your selected hotel.',
          meals: ['Dinner'],
          hotel: `${Math.min(5, Math.max(3, Number(draft.hotelRating) || 5))}-Star Luxury Partner Hotel`,
          activities: ['Private Airport Pickup', 'Welcome Orientation'],
        },
      ],
      availableMonths: draft.monthsText
        .split(',')
        .map((m) => m.trim())
        .filter(Boolean),
      badgeText: draft.badgeText.trim() || undefined,
      isBestseller: draft.isBestseller,
      rating: existing?.rating ?? 5.0,
      reviewsCount: existing?.reviewsCount ?? 0,
    };

    if (draft.id) {
      updatePackage(record);
    } else {
      addPackage(record);
    }
    setDraft(null);
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-text-muted">
          Create, edit, duplicate, or remove holiday packages shown on the live storefront.
        </p>
        <Button variant="accentRed" size="md" onClick={openCreate}>
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Package</span>
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-border-gray shadow-card p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter packages by theme">
          {(['All', ...THEME_OPTIONS] as const).map((t) => {
            const active = themeFilter === t;
            return (
              <button
                key={t}
                type="button"
                aria-pressed={active}
                onClick={() => setThemeFilter(t)}
                className={`min-h-10 px-3.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  active
                    ? 'bg-navy-primary text-white'
                    : 'bg-canvas-soft text-text-muted hover:text-navy-primary border border-border-gray'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        <div className="relative min-w-[240px]">
          <label htmlFor="admin-pkg-search" className="sr-only">
            Search packages
          </label>
          <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            id="admin-pkg-search"
            type="search"
            placeholder="Search title, destination…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full min-h-10 pl-10 pr-4 py-2 text-sm bg-canvas-soft border border-border-gray rounded-lg text-text-primary placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-border-gray shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-canvas-soft border-b border-border-gray text-xs font-medium text-text-muted">
              <tr>
                <th className="px-4 py-3">Package</th>
                <th className="px-3 py-3">Style and perks</th>
                <th className="px-3 py-3">Duration</th>
                <th className="px-3 py-3">Price</th>
                <th className="px-3 py-3">Bestseller</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-gray">
              {filtered.map((pkg) => (
                <tr key={pkg.id} className="hover:bg-canvas-soft/60 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={pkg.heroImage}
                        alt={pkg.title}
                        width={56}
                        height={40}
                        className="w-14 h-10 rounded-lg object-cover shrink-0 bg-blue-light"
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-navy-primary truncate max-w-[190px]">{pkg.title}</div>
                        <div className="text-xs text-text-muted truncate max-w-[190px]">{pkg.destinationName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3.5">
                    <div className="flex flex-col items-start gap-1">
                      <Badge variant="subtleBlue" size="sm">{pkg.travelTheme}</Badge>
                      {pkg.flightIncluded && (
                        <span className="inline-flex items-center gap-1 text-xs text-text-muted">
                          <Plane className="w-3 h-3" aria-hidden="true" />
                          Flights
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-3.5 text-text-primary tabular-nums whitespace-nowrap">
                    {pkg.durationDays}D / {pkg.durationNights}N
                  </td>
                  <td className="px-3 py-3.5 font-bold text-navy-primary font-heading tabular-nums whitespace-nowrap">
                    {formatCurrency(pkg.price)}
                  </td>
                  <td className="px-3 py-3.5">
                    <button
                      type="button"
                      onClick={() => updatePackage({ ...pkg, isBestseller: !pkg.isBestseller })}
                      aria-label={`Toggle bestseller for ${pkg.title}`}
                      className={`inline-flex items-center gap-1 px-2.5 min-h-9 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        pkg.isBestseller
                          ? 'bg-red-subtle text-red-brand border-red-brand/20'
                          : 'bg-canvas-soft text-text-muted border-border-gray hover:text-navy-primary'
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${pkg.isBestseller ? 'fill-current' : ''}`} aria-hidden="true" />
                      <span>{pkg.isBestseller ? 'Yes' : 'No'}</span>
                    </button>
                  </td>
                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-0.5">
                      <button
                        type="button"
                        onClick={() => openEdit(pkg)}
                        aria-label={`Edit ${pkg.title}`}
                        className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-lg text-navy-primary hover:bg-blue-light cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDuplicate(pkg)}
                        aria-label={`Duplicate ${pkg.title}`}
                        className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-lg text-text-muted hover:text-navy-primary hover:bg-canvas-soft cursor-pointer"
                      >
                        <Copy className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(pkg.id)}
                        aria-label={`Delete ${pkg.title}`}
                        className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-lg text-text-muted hover:text-red-brand hover:bg-red-subtle cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-text-muted">
                    No holiday packages match your filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Modal */}
      <Modal
        isOpen={Boolean(draft)}
        onClose={() => setDraft(null)}
        title={draft?.id ? 'Edit Holiday Package' : 'Add Holiday Package'}
        description="Published changes appear immediately on /packages and the homepage."
        maxWidth="xl"
      >
        {draft && (
          <form onSubmit={handleSave} className="space-y-4 text-left">
            {formError && (
              <div role="alert" className="p-3 rounded-lg bg-red-subtle border border-red-brand/20 text-xs font-semibold text-red-brand">
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Package Title"
                required
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="e.g. Grand Riviera Escape…"
              />
              <Select
                label="Primary Destination"
                value={draft.destinationId}
                options={destinations.map((d) => ({ value: d.id, label: d.name }))}
                onChange={(e) => {
                  const dest = destinations.find((d) => d.id === e.target.value);
                  setDraft({
                    ...draft,
                    destinationId: e.target.value,
                    country: dest?.country || draft.country,
                    region: dest?.region || draft.region,
                  });
                }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Country / Route"
                value={draft.country}
                onChange={(e) => setDraft({ ...draft, country: e.target.value })}
              />
              <Select
                label="Region"
                value={draft.region}
                options={REGION_OPTIONS.map((r) => ({ value: r, label: r }))}
                onChange={(e) => setDraft({ ...draft, region: e.target.value as Region })}
              />
              <Select
                label="Travel Theme"
                value={draft.travelTheme}
                options={THEME_OPTIONS.map((t) => ({ value: t, label: t }))}
                onChange={(e) => setDraft({ ...draft, travelTheme: e.target.value as TravelTheme })}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Input
                label="Days"
                type="number"
                min={1}
                value={draft.durationDays}
                onChange={(e) => setDraft({ ...draft, durationDays: e.target.value })}
              />
              <Input
                label="Nights"
                type="number"
                min={0}
                value={draft.durationNights}
                onChange={(e) => setDraft({ ...draft, durationNights: e.target.value })}
              />
              <Input
                label="Price (INR)"
                type="number"
                min={1}
                required
                value={draft.price}
                onChange={(e) => setDraft({ ...draft, price: e.target.value })}
              />
              <Input
                label="Original Price"
                type="number"
                min={0}
                placeholder="Optional…"
                value={draft.originalPrice}
                onChange={(e) => setDraft({ ...draft, originalPrice: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Select
                label="Hotel Rating"
                value={draft.hotelRating}
                options={[
                  { value: '5', label: '5-Star Luxury' },
                  { value: '4', label: '4-Star Boutique' },
                  { value: '3', label: '3-Star Comfort' },
                ]}
                onChange={(e) => setDraft({ ...draft, hotelRating: e.target.value })}
              />
              <Input
                label="Badge Text"
                placeholder="e.g. Bestseller…"
                value={draft.badgeText}
                onChange={(e) => setDraft({ ...draft, badgeText: e.target.value })}
              />
              <Input
                label="Available Months"
                placeholder="May, Jun, Jul…"
                value={draft.monthsText}
                onChange={(e) => setDraft({ ...draft, monthsText: e.target.value })}
              />
            </div>

            <Input
              label="Hero Image URL"
              type="url"
              value={draft.heroImage}
              onChange={(e) => setDraft({ ...draft, heroImage: e.target.value })}
            />

            <div className="flex flex-wrap gap-6 pt-1">
              <label className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.flightIncluded}
                  onChange={(e) => setDraft({ ...draft, flightIncluded: e.target.checked })}
                  className="w-4 h-4 accent-navy-primary"
                />
                <span>Flights Included</span>
              </label>
              <label className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.isBestseller}
                  onChange={(e) => setDraft({ ...draft, isBestseller: e.target.checked })}
                  className="w-4 h-4 accent-red-brand"
                />
                <span>Mark as Bestseller</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="pkg-highlights" className="text-xs font-medium text-text-muted block mb-1">
                  Highlights (1 per line)
                </label>
                <textarea
                  id="pkg-highlights"
                  rows={3}
                  value={draft.highlightsText}
                  onChange={(e) => setDraft({ ...draft, highlightsText: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-white border border-border-gray rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
                />
              </div>
              <div>
                <label htmlFor="pkg-inclusions" className="text-xs font-medium text-text-muted block mb-1">
                  Inclusions (1 per line)
                </label>
                <textarea
                  id="pkg-inclusions"
                  rows={3}
                  value={draft.inclusionsText}
                  onChange={(e) => setDraft({ ...draft, inclusionsText: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-white border border-border-gray rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
                />
              </div>
              <div>
                <label htmlFor="pkg-exclusions" className="text-xs font-medium text-text-muted block mb-1">
                  Exclusions (1 per line)
                </label>
                <textarea
                  id="pkg-exclusions"
                  rows={3}
                  value={draft.exclusionsText}
                  onChange={(e) => setDraft({ ...draft, exclusionsText: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-white border border-border-gray rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-border-gray">
              <Button variant="ghost" size="md" onClick={() => setDraft(null)}>
                Cancel
              </Button>
              <Button variant="accentRed" size="md" type="submit">
                {draft.id ? 'Save Changes' : 'Create Package'}
              </Button>
            </div>
          </form>
        )}
      </Modal>

      <Modal
        isOpen={Boolean(confirmDeleteId)}
        onClose={() => setConfirmDeleteId(null)}
        title="Delete Package?"
        description="This removes the package from the live storefront and local storage."
        maxWidth="sm"
      >
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="ghost" size="md" onClick={() => setConfirmDeleteId(null)}>
            Cancel
          </Button>
          <Button
            variant="accentRed"
            size="md"
            onClick={() => {
              if (confirmDeleteId) deletePackage(confirmDeleteId);
              setConfirmDeleteId(null);
            }}
          >
            Delete Package
          </Button>
        </div>
      </Modal>
    </div>
  );
};
