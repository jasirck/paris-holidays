import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { useTravelData } from '../../context/TravelDataContext';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { formatCurrency } from '../../lib/format';
import { Badge } from '../../components/ui/Badge';
import type { InquiryStatus } from '../../types/travel';

const STATUS_ORDER: InquiryStatus[] = ['New', 'Contacted', 'Quoted', 'Confirmed', 'Archived'];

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
  hour: 'numeric',
  minute: '2-digit',
});

export const AdminOverviewPage: React.FC = () => {
  useDocumentMeta({
    title: 'Admin Overview | PARiS Holidays',
    description: 'Manage inquiries, holiday packages, destinations, and guest reviews.',
  });

  const { destinations, packages, inquiries, testimonials } = useTravelData();

  const openInquiries = inquiries.filter((i) => i.status !== 'Archived' && i.status !== 'Confirmed').length;
  const confirmedCount = inquiries.filter((i) => i.status === 'Confirmed').length;
  const avgPackagePrice = packages.length
    ? Math.round(packages.reduce((acc, p) => acc + p.price, 0) / packages.length)
    : 0;

  const statusCounts = STATUS_ORDER.map((status) => ({
    status,
    count: inquiries.filter((i) => i.status === status).length,
  }));
  const maxStatusCount = Math.max(1, ...statusCounts.map((s) => s.count));

  const regionCounts = destinations.reduce<Record<string, number>>((acc, d) => {
    acc[d.region] = (acc[d.region] || 0) + 1;
    return acc;
  }, {});
  const regionEntries = Object.entries(regionCounts).sort((a, b) => b[1] - a[1]);

  const recentInquiries = [...inquiries]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6 text-left">
      {/* Compact numeric KPI row (no decorative icon tiles) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4" aria-label="Key metrics">
        <div className="bg-white rounded-xl border border-border-gray p-5 space-y-1.5">
          <span className="text-xs font-medium text-text-muted block">Open inquiries</span>
          <div className="text-3xl font-semibold font-heading text-navy-primary tabular-nums leading-tight">
            {openInquiries}
          </div>
          <p className="text-xs text-text-muted tabular-nums">
            {confirmedCount} confirmed bookings
          </p>
        </div>

        <div className="bg-white rounded-xl border border-border-gray p-5 space-y-1.5">
          <span className="text-xs font-medium text-text-muted block">Published packages</span>
          <div className="text-3xl font-semibold font-heading text-navy-primary tabular-nums leading-tight">
            {packages.length}
          </div>
          <p className="text-xs text-text-muted tabular-nums">
            {packages.filter((p) => p.isBestseller).length} marked bestseller
          </p>
        </div>

        <div className="bg-white rounded-xl border border-border-gray p-5 space-y-1.5">
          <span className="text-xs font-medium text-text-muted block">Destinations</span>
          <div className="text-3xl font-semibold font-heading text-navy-primary tabular-nums leading-tight">
            {destinations.length}
          </div>
          <p className="text-xs text-text-muted tabular-nums">
            {destinations.filter((d) => d.isFeatured).length} featured on home
          </p>
        </div>

        <div className="bg-white rounded-xl border border-border-gray p-5 space-y-1.5">
          <span className="text-xs font-medium text-text-muted block">Average package value</span>
          <div className="text-3xl font-semibold font-heading text-navy-primary tabular-nums leading-tight">
            {formatCurrency(avgPackagePrice)}
          </div>
          <p className="text-xs text-text-muted tabular-nums">
            {testimonials.length} guest reviews live
          </p>
        </div>
      </section>

      {/* Asymmetric Data Row: Primary Pipeline Chart (2/3) + Compact Region List (1/3) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-border-gray p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold font-heading text-navy-primary">Inquiry pipeline</h2>
              <p className="text-xs text-text-muted mt-0.5">Active leads by workflow stage</p>
            </div>
            <Link to="/admin/inquiries" className="text-xs font-medium text-navy-primary hover:text-red-brand inline-flex items-center gap-1">
              <span>Manage</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-4">
            {statusCounts.map(({ status, count }) => (
              <div key={status} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-text-primary">{status}</span>
                  <span className="font-medium text-navy-primary tabular-nums">{count}</span>
                </div>
                <div className="h-2.5 w-full bg-canvas-soft rounded-md overflow-hidden">
                  <div
                    className={`h-full rounded-md transition-[width] duration-300 ${
                      status === 'New' ? 'bg-red-brand' : 'bg-navy-primary/80'
                    }`}
                    style={{ width: `${(count / maxStatusCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border-gray p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold font-heading text-navy-primary">Portfolio by region</h2>
              <p className="text-xs text-text-muted mt-0.5">Active destinations</p>
            </div>
            <Link to="/admin/destinations" className="text-xs font-medium text-navy-primary hover:text-red-brand">
              Edit
            </Link>
          </div>

          <ul className="divide-y divide-border-gray text-sm">
            {regionEntries.map(([region, count]) => (
              <li key={region} className="py-2.5 flex items-center justify-between gap-2">
                <span className="text-text-primary">{region}</span>
                <span className="text-xs font-medium text-text-muted tabular-nums">{count}</span>
              </li>
            ))}
            {regionEntries.length === 0 && (
              <li className="py-4 text-xs text-text-muted">No destinations added yet.</li>
            )}
          </ul>
        </div>
      </section>

      {/* Recent Inquiries + Quick Actions */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-border-gray overflow-hidden">
          <div className="px-6 py-4 border-b border-border-gray flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold font-heading text-navy-primary">Recent inquiries</h2>
              <p className="text-xs text-text-muted mt-0.5">Latest quote and contact submissions</p>
            </div>
            <Link to="/admin/inquiries" className="text-xs font-medium text-navy-primary hover:text-red-brand inline-flex items-center gap-1">
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-border-gray">
            {recentInquiries.map((inq) => (
              <Link
                key={inq.id}
                to="/admin/inquiries"
                className="px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-canvas-soft transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-navy-primary">{inq.fullName}</span>
                    <span className="text-xs text-text-muted tabular-nums">#{inq.referenceId}</span>
                  </div>
                  <p className="text-xs text-text-muted truncate mt-0.5">
                    {inq.packageName || inq.destination || 'Custom journey'} · {inq.travelDate}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-text-muted tabular-nums">
                    {DATE_FORMATTER.format(new Date(inq.createdAt))}
                  </span>
                  <Badge variant={STATUS_BADGE_MAP[inq.status]} size="sm">
                    {inq.status}
                  </Badge>
                </div>
              </Link>
            ))}
            {recentInquiries.length === 0 && (
              <div className="px-6 py-10 text-center text-sm text-text-muted">
                No inquiries yet. Submit a quote request on the storefront to see it appear here live.
              </div>
            )}
          </div>
        </div>

        <div className="bg-navy-deep text-white rounded-xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-gray-300 block">
              Quick actions
            </span>
            <h2 className="text-lg font-semibold font-heading">Catalog updates</h2>
            <p className="text-xs text-gray-300 leading-relaxed">
              Changes made here update the storefront in this browser immediately.
            </p>
          </div>

          <div className="space-y-2">
            <Link
              to="/admin/packages"
              className="w-full flex items-center justify-between min-h-10 px-4 rounded-lg bg-red-brand hover:bg-red-hover text-white text-sm font-medium transition-colors"
            >
              <span className="flex items-center gap-2">
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Manage packages</span>
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              to="/admin/destinations"
              className="w-full flex items-center justify-between min-h-10 px-4 rounded-lg bg-white/10 hover:bg-white/15 text-white text-sm font-medium transition-colors"
            >
              <span>Manage destinations</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              to="/admin/settings"
              className="w-full flex items-center justify-between min-h-10 px-4 rounded-lg bg-white/10 hover:bg-white/15 text-white text-sm font-medium transition-colors"
            >
              <span>Export data backup</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
