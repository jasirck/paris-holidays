import React, { useMemo, useState } from 'react';
import { Plus, Search, Pencil, Trash2, Star } from 'lucide-react';
import { useTravelData } from '../../context/TravelDataContext';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { formatCurrency } from '../../lib/format';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Modal } from '../../components/ui/Modal';
import type { Destination, Region } from '../../types/travel';

const REGION_OPTIONS: Region[] = ['Europe', 'Asia', 'Middle East', 'Americas', 'Tropical Islands'];
const SPAN_OPTIONS: NonNullable<Destination['bentoSpan']>[] = ['featured', 'standard', 'tall', 'wide'];

interface DestinationDraft {
  id?: string;
  name: string;
  country: string;
  region: Region;
  tagline: string;
  description: string;
  heroImage: string;
  startingPrice: string;
  duration: string;
  bestSeason: string;
  currency: string;
  visaInfo: string;
  highlightsText: string;
  isFeatured: boolean;
  bentoSpan: NonNullable<Destination['bentoSpan']>;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const DEFAULT_IMG =
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80';

export const AdminDestinationsPage: React.FC = () => {
  useDocumentMeta({ title: 'Destinations | PARiS Holidays Admin' });

  const { destinations, addDestination, updateDestination, deleteDestination } = useTravelData();
  const [searchQuery, setSearchQuery] = useState('');
  const [draft, setDraft] = useState<DestinationDraft | null>(null);
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return destinations.filter(
      (d) =>
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.region.toLowerCase().includes(q)
    );
  }, [destinations, searchQuery]);

  const openCreate = () => {
    setFormError('');
    setDraft({
      name: '',
      country: '',
      region: 'Europe',
      tagline: '',
      description: '',
      heroImage: DEFAULT_IMG,
      startingPrice: '180000',
      duration: '6 Days / 5 Nights',
      bestSeason: 'May – September',
      currency: 'Euro (€)',
      visaInfo: 'Check passport requirements',
      highlightsText: 'Curated private sightseeing\n5-star central hotel stay',
      isFeatured: false,
      bentoSpan: 'standard',
    });
  };

  const openEdit = (d: Destination) => {
    setFormError('');
    setDraft({
      id: d.id,
      name: d.name,
      country: d.country,
      region: d.region,
      tagline: d.tagline,
      description: d.description,
      heroImage: d.heroImage,
      startingPrice: String(d.startingPrice),
      duration: d.duration,
      bestSeason: d.bestSeason,
      currency: d.currency,
      visaInfo: d.visaInfo,
      highlightsText: d.highlights.join('\n'),
      isFeatured: Boolean(d.isFeatured),
      bentoSpan: d.bentoSpan || 'standard',
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;

    const priceNum = Number(draft.startingPrice);
    if (!draft.name.trim() || !draft.country.trim()) {
      setFormError('Destination name and country are required.');
      return;
    }
    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      setFormError('Enter a valid positive starting price.');
      return;
    }

    const existing = draft.id ? destinations.find((d) => d.id === draft.id) : undefined;
    const record: Destination = {
      id: draft.id || `dest-${Date.now()}`,
      slug: existing?.slug || slugify(draft.name),
      name: draft.name.trim(),
      country: draft.country.trim(),
      region: draft.region,
      tagline: draft.tagline.trim() || `${draft.country.trim()} Luxury Escape`,
      description: draft.description.trim() || `Explore ${draft.name.trim()} with PARiS Holidays.`,
      heroImage: draft.heroImage.trim() || DEFAULT_IMG,
      gallery: existing?.gallery || [draft.heroImage.trim() || DEFAULT_IMG],
      startingPrice: priceNum,
      duration: draft.duration.trim() || '6 Days / 5 Nights',
      bestSeason: draft.bestSeason.trim() || 'Year-Round',
      currency: draft.currency.trim() || 'INR',
      visaInfo: draft.visaInfo.trim() || 'Check local visa rules',
      highlights: draft.highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      topAttractions: existing?.topAttractions || [],
      isFeatured: draft.isFeatured,
      bentoSpan: draft.bentoSpan,
      rating: existing?.rating ?? 4.9,
      reviewsCount: existing?.reviewsCount ?? 0,
    };

    if (draft.id) {
      updateDestination(record);
    } else {
      addDestination(record);
    }
    setDraft(null);
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-text-muted">
          Manage destinations, Bento Grid tile spans, and featured placement on the homepage.
        </p>
        <Button variant="accentRed" size="md" onClick={openCreate}>
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Destination</span>
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-border-gray shadow-card p-4 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <label htmlFor="admin-dest-search" className="sr-only">
            Search destinations
          </label>
          <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            id="admin-dest-search"
            type="search"
            placeholder="Search destination, country, region…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full min-h-10 pl-10 pr-4 py-2 text-sm bg-canvas-soft border border-border-gray rounded-lg text-text-primary placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
          />
        </div>
        <span className="text-xs text-text-muted whitespace-nowrap tabular-nums">
          {filtered.length} total
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((d) => (
          <article key={d.id} className="bg-white rounded-2xl border border-border-gray shadow-card overflow-hidden flex flex-col">
            <div className="relative aspect-[16/10] bg-blue-light overflow-hidden">
              <img
                src={d.heroImage}
                alt={d.name}
                width={600}
                height={375}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <Badge variant="navy" size="sm">{d.region}</Badge>
                <Badge variant="glass" size="sm">{d.bentoSpan || 'standard'}</Badge>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h2 className="text-base font-bold font-heading text-navy-primary">{d.name}</h2>
                <p className="text-xs text-text-muted mt-0.5">{d.country} • {d.duration}</p>
                <p className="text-sm font-bold text-navy-primary font-heading tabular-nums mt-2">
                  From {formatCurrency(d.startingPrice)}
                </p>
              </div>

              <div className="pt-3 border-t border-border-gray flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => updateDestination({ ...d, isFeatured: !d.isFeatured })}
                  className={`inline-flex items-center gap-1.5 px-3 min-h-10 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    d.isFeatured
                      ? 'bg-red-subtle text-red-brand border-red-brand/20'
                      : 'bg-canvas-soft text-text-muted border-border-gray hover:text-navy-primary'
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${d.isFeatured ? 'fill-current' : ''}`} aria-hidden="true" />
                  <span>{d.isFeatured ? 'Featured' : 'Feature'}</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(d)}
                    aria-label={`Edit ${d.name}`}
                    className="min-w-10 min-h-10 inline-flex items-center justify-center rounded-lg text-navy-primary hover:bg-blue-light cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(d.id)}
                    aria-label={`Delete ${d.name}`}
                    className="min-w-10 min-h-10 inline-flex items-center justify-center rounded-lg text-text-muted hover:text-red-brand hover:bg-red-subtle cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Modal
        isOpen={Boolean(draft)}
        onClose={() => setDraft(null)}
        title={draft?.id ? 'Edit Destination' : 'Add Destination'}
        description="Updates immediately affect /destinations and the homepage Bento Grid."
        maxWidth="lg"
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
                label="Destination Name"
                required
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="e.g. Santorini & Cyclades…"
              />
              <Input
                label="Country"
                required
                value={draft.country}
                onChange={(e) => setDraft({ ...draft, country: e.target.value })}
                placeholder="e.g. Greece…"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Select
                label="Region"
                value={draft.region}
                options={REGION_OPTIONS.map((r) => ({ value: r, label: r }))}
                onChange={(e) => setDraft({ ...draft, region: e.target.value as Region })}
              />
              <Input
                label="Starting price (INR)"
                type="number"
                min={1}
                required
                value={draft.startingPrice}
                onChange={(e) => setDraft({ ...draft, startingPrice: e.target.value })}
              />
              <Select
                label="Bento Tile Size"
                value={draft.bentoSpan}
                options={SPAN_OPTIONS.map((s) => ({ value: s, label: s }))}
                onChange={(e) =>
                  setDraft({ ...draft, bentoSpan: e.target.value as NonNullable<Destination['bentoSpan']> })
                }
              />
            </div>

            <Input
              label="Tagline"
              value={draft.tagline}
              onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
              placeholder="Concise editorial headline…"
            />

            <div>
              <label htmlFor="dest-desc" className="text-sm font-semibold text-text-primary block mb-1.5">
                Description
              </label>
              <textarea
                id="dest-desc"
                rows={3}
                value={draft.description}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                className="w-full px-3.5 py-2 text-sm bg-white border border-border-gray rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Suggested Duration"
                value={draft.duration}
                onChange={(e) => setDraft({ ...draft, duration: e.target.value })}
              />
              <Input
                label="Best Season"
                value={draft.bestSeason}
                onChange={(e) => setDraft({ ...draft, bestSeason: e.target.value })}
              />
              <Input
                label="Currency"
                value={draft.currency}
                onChange={(e) => setDraft({ ...draft, currency: e.target.value })}
              />
              <Input
                label="Visa Guidelines"
                value={draft.visaInfo}
                onChange={(e) => setDraft({ ...draft, visaInfo: e.target.value })}
              />
            </div>

            <Input
              label="Hero Image URL"
              type="url"
              value={draft.heroImage}
              onChange={(e) => setDraft({ ...draft, heroImage: e.target.value })}
            />

            <div>
              <label htmlFor="dest-highlights" className="text-xs font-medium text-text-muted block mb-1">
                Highlights (1 per line)
              </label>
              <textarea
                id="dest-highlights"
                rows={2}
                value={draft.highlightsText}
                onChange={(e) => setDraft({ ...draft, highlightsText: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-white border border-border-gray rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary cursor-pointer">
              <input
                type="checkbox"
                checked={draft.isFeatured}
                onChange={(e) => setDraft({ ...draft, isFeatured: e.target.checked })}
                className="w-4 h-4 accent-red-brand"
              />
              <span>Show in Homepage Bento Grid</span>
            </label>

            <div className="flex justify-end gap-2 pt-4 border-t border-border-gray">
              <Button variant="ghost" size="md" onClick={() => setDraft(null)}>
                Cancel
              </Button>
              <Button variant="accentRed" size="md" type="submit">
                {draft.id ? 'Save Changes' : 'Create Destination'}
              </Button>
            </div>
          </form>
        )}
      </Modal>

      <Modal
        isOpen={Boolean(confirmDeleteId)}
        onClose={() => setConfirmDeleteId(null)}
        title="Delete Destination?"
        description="This removes the destination from the live storefront."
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
              if (confirmDeleteId) deleteDestination(confirmDeleteId);
              setConfirmDeleteId(null);
            }}
          >
            Delete Destination
          </Button>
        </div>
      </Modal>
    </div>
  );
};
