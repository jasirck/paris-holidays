import React, { useMemo, useState } from 'react';
import { Search, Download, Mail, Phone, Trash2, Eye, MessageCircle } from 'lucide-react';
import { useTravelData } from '../../context/TravelDataContext';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { Select } from '../../components/ui/Select';
import type { InquiryRecord, InquiryStatus } from '../../types/travel';

const STATUS_FILTERS: ('All' | InquiryStatus)[] = [
  'All',
  'New',
  'Contacted',
  'Quoted',
  'Confirmed',
  'Archived',
];

const STATUS_BADGE_MAP: Record<InquiryStatus, 'red' | 'subtleBlue' | 'navy' | 'neutral' | 'subtleRed'> = {
  New: 'red',
  Contacted: 'subtleBlue',
  Quoted: 'subtleRed',
  Confirmed: 'navy',
  Archived: 'neutral',
};

const DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

export const AdminInquiriesPage: React.FC = () => {
  useDocumentMeta({ title: 'Inquiries | PARiS Holidays Admin' });

  const { inquiries, updateInquiryStatus, updateInquiryNotes, deleteInquiry } = useTravelData();
  const [statusFilter, setStatusFilter] = useState<'All' | InquiryStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const activeInquiry: InquiryRecord | undefined = inquiries.find((i) => i.id === activeId);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries
      .filter((inq) => {
        const matchesStatus = statusFilter === 'All' || inq.status === statusFilter;
        const matchesSearch =
          !q ||
          inq.fullName.toLowerCase().includes(q) ||
          inq.email.toLowerCase().includes(q) ||
          inq.referenceId.toLowerCase().includes(q) ||
          (inq.packageName || '').toLowerCase().includes(q) ||
          (inq.destination || '').toLowerCase().includes(q);
        return matchesStatus && matchesSearch;
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [inquiries, statusFilter, searchQuery]);

  const handleExportCsv = () => {
    const header = [
      'Reference',
      'Status',
      'Full Name',
      'Email',
      'Phone',
      'Package / Destination',
      'Travel Date',
      'Adults',
      'Children',
      'Departure City',
      'Hotel Tier',
      'Created At',
    ];
    const rows = filtered.map((i) =>
      [
        i.referenceId,
        i.status,
        i.fullName,
        i.email,
        i.phone,
        i.packageName || i.destination || 'Custom',
        i.travelDate,
        String(i.travelersAdults),
        String(i.travelersChildren),
        i.departureCity,
        i.hotelPreference,
        i.createdAt,
      ]
        .map((val) => `"${String(val).replace(/"/g, '""')}"`)
        .join(',')
    );
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'paris-holidays-inquiries.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-text-muted">
          Track, qualify, and respond to quote requests submitted through the website.
        </p>
        <Button variant="outlineNavy" size="md" onClick={handleExportCsv} disabled={filtered.length === 0}>
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Export CSV</span>
        </Button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-2xl border border-border-gray shadow-card p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter inquiries by status">
          {STATUS_FILTERS.map((st) => {
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(st)}
                className={`min-h-10 px-3.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary ${
                  active
                    ? 'bg-navy-primary text-white'
                    : 'bg-canvas-soft text-text-muted hover:text-navy-primary border border-border-gray'
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>

        <div className="relative min-w-[240px]">
          <label htmlFor="admin-inq-search" className="sr-only">
            Search inquiries
          </label>
          <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            id="admin-inq-search"
            type="search"
            placeholder="Search name, email, ref…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full min-h-10 pl-10 pr-4 py-2 text-sm bg-canvas-soft border border-border-gray rounded-lg text-text-primary placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
          />
        </div>
      </div>

      {/* Inquiries Table */}
      <div className="bg-white rounded-2xl border border-border-gray shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-canvas-soft border-b border-border-gray text-xs font-medium text-text-muted">
              <tr>
                <th className="px-5 py-3">Client</th>
                <th className="px-5 py-3">Trip or destination</th>
                <th className="px-5 py-3">Travel date</th>
                <th className="px-5 py-3">Party</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-gray">
              {filtered.map((inq) => (
                <tr key={inq.id} className="hover:bg-canvas-soft/60 transition-colors">
                  <td className="px-5 py-4">
                    <div className="font-bold text-navy-primary">{inq.fullName}</div>
                    <div className="text-xs text-text-muted tabular-nums">
                      #{inq.referenceId} • {DATE_FORMATTER.format(new Date(inq.createdAt))}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-medium text-text-primary max-w-[240px] truncate">
                      {inq.packageName || inq.destination || 'Custom Journey'}
                    </div>
                    <div className="text-xs text-text-muted">{inq.hotelPreference}</div>
                  </td>
                  <td className="px-5 py-4 text-text-primary whitespace-nowrap">{inq.travelDate}</td>
                  <td className="px-5 py-4 text-text-muted tabular-nums whitespace-nowrap">
                    {inq.travelersAdults}A{inq.travelersChildren > 0 ? ` / ${inq.travelersChildren}C` : ''}
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant={STATUS_BADGE_MAP[inq.status]} size="sm">
                      {inq.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setActiveId(inq.id)}
                        aria-label={`View inquiry from ${inq.fullName}`}
                        className="min-w-10 min-h-10 inline-flex items-center justify-center rounded-lg text-navy-primary hover:bg-blue-light transition-colors cursor-pointer"
                      >
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(inq.id)}
                        aria-label={`Delete inquiry from ${inq.fullName}`}
                        className="min-w-10 min-h-10 inline-flex items-center justify-center rounded-lg text-text-muted hover:text-red-brand hover:bg-red-subtle transition-colors cursor-pointer"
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
                    No inquiries match your current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inquiry Detail Modal */}
      <Modal
        isOpen={Boolean(activeInquiry)}
        onClose={() => setActiveId(null)}
        title={activeInquiry ? `Inquiry #${activeInquiry.referenceId}` : ''}
        description={activeInquiry ? `${activeInquiry.fullName} • ${activeInquiry.source === 'contact-page' ? 'Contact Form' : 'Quote Drawer'}` : ''}
        maxWidth="lg"
      >
        {activeInquiry && (
          <div className="space-y-5 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-canvas-soft rounded-xl border border-border-gray text-sm">
              <div>
                <span className="text-xs font-bold uppercase text-text-muted block">Trip</span>
                <span className="font-bold text-navy-primary">
                  {activeInquiry.packageName || activeInquiry.destination || 'Custom Journey'}
                </span>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-text-muted block">Preferred Dates</span>
                <span className="font-semibold text-text-primary">{activeInquiry.travelDate}</span>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-text-muted block">Departure City</span>
                <span className="text-text-primary">{activeInquiry.departureCity}</span>
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-text-muted block">Travelers &amp; Tier</span>
                <span className="text-text-primary tabular-nums">
                  {activeInquiry.travelersAdults} Adults, {activeInquiry.travelersChildren} Children • {activeInquiry.hotelPreference}
                </span>
              </div>
            </div>

            {activeInquiry.specialRequests && (
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                  Customer Requests
                </span>
                <p className="text-sm text-text-primary bg-white border border-border-gray rounded-xl p-3.5 leading-relaxed">
                  {activeInquiry.specialRequests}
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${activeInquiry.email}?subject=PARiS%20Holidays%20Quote%20%23${activeInquiry.referenceId}`}
                className="inline-flex items-center gap-2 min-h-11 px-4 rounded-lg bg-navy-primary hover:bg-navy-deep text-white text-xs font-bold transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email Client</span>
              </a>
              <a
                href={`tel:${activeInquiry.phone}`}
                className="inline-flex items-center gap-2 min-h-11 px-4 rounded-lg bg-blue-light hover:bg-navy-primary hover:text-white text-navy-primary text-xs font-bold transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{activeInquiry.phone}</span>
              </a>
              <a
                href={`https://wa.me/${activeInquiry.phone.replace(/[^\d]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-11 px-4 rounded-lg border border-border-gray hover:bg-canvas-soft text-navy-primary text-xs font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-border-gray">
              <Select
                label="Pipeline Status"
                value={activeInquiry.status}
                options={STATUS_FILTERS.filter((s) => s !== 'All').map((s) => ({ value: s, label: s }))}
                onChange={(e) => updateInquiryStatus(activeInquiry.id, e.target.value as InquiryStatus)}
              />
            </div>

            <div>
              <label htmlFor="admin-inq-notes" className="text-sm font-semibold text-text-primary block mb-1.5">
                Internal Concierge Notes
              </label>
              <textarea
                id="admin-inq-notes"
                rows={3}
                placeholder="Track follow-up calls, quoted flight fares, hotel holds…"
                value={activeInquiry.internalNotes || ''}
                onChange={(e) => updateInquiryNotes(activeInquiry.id, e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-border-gray rounded-lg text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="primaryNavy" size="md" onClick={() => setActiveId(null)}>
                Done
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(confirmDeleteId)}
        onClose={() => setConfirmDeleteId(null)}
        title="Delete Inquiry?"
        description="This permanently removes the inquiry from local storage."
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
              if (confirmDeleteId) deleteInquiry(confirmDeleteId);
              setConfirmDeleteId(null);
            }}
          >
            Delete Inquiry
          </Button>
        </div>
      </Modal>
    </div>
  );
};
