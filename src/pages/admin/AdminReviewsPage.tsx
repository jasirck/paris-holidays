import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Star } from 'lucide-react';
import { useTravelData } from '../../context/TravelDataContext';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Modal } from '../../components/ui/Modal';
import type { Testimonial } from '../../types/travel';

interface ReviewDraft {
  id?: string;
  name: string;
  location: string;
  packageTitle: string;
  travelDate: string;
  rating: string;
  avatar: string;
  quote: string;
}

const DEFAULT_AVATAR =
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80';

export const AdminReviewsPage: React.FC = () => {
  useDocumentMeta({ title: 'Guest Reviews | PARiS Holidays Admin' });

  const { testimonials, addTestimonial, updateTestimonial, deleteTestimonial } = useTravelData();
  const [draft, setDraft] = useState<ReviewDraft | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const openCreate = () => {
    setDraft({
      name: '',
      location: '',
      packageTitle: '',
      travelDate: 'December 2026',
      rating: '5',
      avatar: DEFAULT_AVATAR,
      quote: '',
    });
  };

  const openEdit = (t: Testimonial) => {
    setDraft({
      id: t.id,
      name: t.name,
      location: t.location,
      packageTitle: t.packageTitle,
      travelDate: t.travelDate,
      rating: String(t.rating),
      avatar: t.avatar,
      quote: t.quote,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft || !draft.name.trim() || !draft.quote.trim()) return;

    const record: Testimonial = {
      id: draft.id || `test-${Date.now()}`,
      name: draft.name.trim(),
      location: draft.location.trim() || 'Verified Guest',
      packageTitle: draft.packageTitle.trim() || 'Custom Itinerary',
      travelDate: draft.travelDate.trim() || 'Recent',
      rating: Math.min(5, Math.max(1, Number(draft.rating) || 5)),
      avatar: draft.avatar.trim() || DEFAULT_AVATAR,
      quote: draft.quote.trim(),
    };

    if (draft.id) {
      updateTestimonial(record);
    } else {
      addTestimonial(record);
    }
    setDraft(null);
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-text-muted">
          Publish authentic, verified guest reviews displayed on the homepage.
        </p>
        <Button variant="accentRed" size="md" onClick={openCreate}>
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Review</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <article key={t.id} className="bg-white rounded-2xl border border-border-gray shadow-card p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-1" aria-label={`${t.rating} out of 5 stars`}>
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-navy-primary text-navy-primary" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="text-sm text-text-primary leading-relaxed">
                “{t.quote}”
              </blockquote>
            </div>

            <div className="pt-4 border-t border-border-gray flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={t.avatar}
                  alt={t.name}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover shrink-0 border border-border-gray"
                />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-navy-primary truncate">{t.name}</div>
                  <div className="text-xs text-text-muted truncate">{t.location}</div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(t)}
                  aria-label={`Edit review from ${t.name}`}
                  className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-lg text-navy-primary hover:bg-blue-light cursor-pointer"
                >
                  <Pencil className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(t.id)}
                  aria-label={`Delete review from ${t.name}`}
                  className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-lg text-text-muted hover:text-red-brand hover:bg-red-subtle cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Modal
        isOpen={Boolean(draft)}
        onClose={() => setDraft(null)}
        title={draft?.id ? 'Edit Guest Review' : 'Add Guest Review'}
        description="Only publish authentic, verifiable guest testimonials."
        maxWidth="md"
      >
        {draft && (
          <form onSubmit={handleSave} className="space-y-4 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Guest Name"
                required
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
              <Input
                label="Location"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Tour Taken"
                value={draft.packageTitle}
                onChange={(e) => setDraft({ ...draft, packageTitle: e.target.value })}
              />
              <Input
                label="Travel Date"
                value={draft.travelDate}
                onChange={(e) => setDraft({ ...draft, travelDate: e.target.value })}
              />
              <Select
                label="Rating"
                value={draft.rating}
                options={[
                  { value: '5', label: '5 Stars' },
                  { value: '4', label: '4 Stars' },
                  { value: '3', label: '3 Stars' },
                ]}
                onChange={(e) => setDraft({ ...draft, rating: e.target.value })}
              />
            </div>

            <Input
              label="Avatar URL"
              type="url"
              value={draft.avatar}
              onChange={(e) => setDraft({ ...draft, avatar: e.target.value })}
            />

            <div>
              <label htmlFor="review-quote" className="text-sm font-semibold text-text-primary block mb-1.5">
                Review Quote <span className="text-red-brand" aria-hidden="true">*</span>
              </label>
              <textarea
                id="review-quote"
                rows={4}
                required
                value={draft.quote}
                onChange={(e) => setDraft({ ...draft, quote: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-border-gray rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-border-gray">
              <Button variant="ghost" size="md" onClick={() => setDraft(null)}>
                Cancel
              </Button>
              <Button variant="accentRed" size="md" type="submit">
                {draft.id ? 'Save Changes' : 'Publish Review'}
              </Button>
            </div>
          </form>
        )}
      </Modal>

      <Modal
        isOpen={Boolean(confirmDeleteId)}
        onClose={() => setConfirmDeleteId(null)}
        title="Delete Review?"
        description="This removes the testimonial from the homepage."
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
              if (confirmDeleteId) deleteTestimonial(confirmDeleteId);
              setConfirmDeleteId(null);
            }}
          >
            Delete Review
          </Button>
        </div>
      </Modal>
    </div>
  );
};
