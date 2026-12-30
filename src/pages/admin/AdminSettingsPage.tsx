import React, { useState } from 'react';
import { Download, RotateCcw, ShieldAlert, Server, CheckCircle2 } from 'lucide-react';
import { useTravelData } from '../../context/TravelDataContext';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';

export const AdminSettingsPage: React.FC = () => {
  useDocumentMeta({ title: 'Settings & Data | PARiS Holidays Admin' });

  const { destinations, packages, inquiries, testimonials, exportSnapshotJson, resetDemoData } = useTravelData();
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleExport = () => {
    const json = exportSnapshotJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'paris-holidays-backup.json';
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage('JSON backup downloaded.');
  };

  return (
    <div className="space-y-6 text-left max-w-4xl">
      <div className="bg-red-subtle border border-red-brand/20 rounded-2xl p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-red-brand shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-sm space-y-1">
          <h2 className="font-bold text-navy-primary">Client-Side Demo Persistence &amp; Auth Notice</h2>
          <p className="text-xs text-text-primary leading-relaxed">
            This admin console currently stores data in your browser’s <code>localStorage</code> so you can create, edit, and test inquiries immediately on Vercel without a database. Before granting multi-user team access in production, protect <code>/admin</code> with server-side authentication (e.g., JWT/session auth via Django REST Framework) and connect CRUD actions to PostgreSQL endpoints.
          </p>
        </div>
      </div>

      {statusMessage && (
        <div
          aria-live="polite"
          className="flex items-center gap-2 p-3.5 bg-blue-light border border-navy-primary/15 rounded-xl text-xs font-semibold text-navy-primary"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}

      <section className="bg-white rounded-2xl border border-border-gray shadow-card p-6 space-y-4">
        <h2 className="text-lg font-bold font-heading text-navy-primary">Current Dataset Summary</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-canvas-soft border border-border-gray">
            <span className="text-xs text-text-muted block">Destinations</span>
            <span className="text-2xl font-extrabold font-heading text-navy-primary tabular-nums">{destinations.length}</span>
          </div>
          <div className="p-4 rounded-xl bg-canvas-soft border border-border-gray">
            <span className="text-xs text-text-muted block">Packages</span>
            <span className="text-2xl font-extrabold font-heading text-navy-primary tabular-nums">{packages.length}</span>
          </div>
          <div className="p-4 rounded-xl bg-canvas-soft border border-border-gray">
            <span className="text-xs text-text-muted block">Inquiries</span>
            <span className="text-2xl font-extrabold font-heading text-navy-primary tabular-nums">{inquiries.length}</span>
          </div>
          <div className="p-4 rounded-xl bg-canvas-soft border border-border-gray">
            <span className="text-xs text-text-muted block">Reviews</span>
            <span className="text-2xl font-extrabold font-heading text-navy-primary tabular-nums">{testimonials.length}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button variant="primaryNavy" size="md" onClick={handleExport}>
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download JSON Backup</span>
          </Button>
          <Button variant="outlineNavy" size="md" onClick={() => setConfirmReset(true)}>
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset Demo Data</span>
          </Button>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-border-gray shadow-card p-6 space-y-3">
        <div className="flex items-center gap-2 text-navy-primary">
          <Server className="w-5 h-5" aria-hidden="true" />
          <h2 className="text-lg font-bold font-heading">Planned Backend API Endpoints</h2>
        </div>
        <p className="text-xs text-text-muted leading-relaxed">
          Swap <code>TravelDataContext</code> internals to fetch from your Django REST Framework API when ready:
        </p>
        <ul className="text-xs font-mono text-text-primary space-y-1.5 bg-canvas-soft border border-border-gray rounded-xl p-4">
          <li>GET/POST /api/destinations/  |  PATCH/DELETE /api/destinations/:id/</li>
          <li>GET/POST /api/packages/      |  PATCH/DELETE /api/packages/:id/</li>
          <li>GET/POST /api/inquiries/     |  PATCH/DELETE /api/inquiries/:id/</li>
          <li>GET/POST /api/testimonials/  |  PATCH/DELETE /api/testimonials/:id/</li>
        </ul>
      </section>

      <Modal
        isOpen={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Reset All Demo Data?"
        description="This restores the original seed destinations, packages, inquiries, and reviews."
        maxWidth="sm"
      >
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="ghost" size="md" onClick={() => setConfirmReset(false)}>
            Cancel
          </Button>
          <Button
            variant="accentRed"
            size="md"
            onClick={() => {
              resetDemoData();
              setConfirmReset(false);
              setStatusMessage('Demo dataset restored to defaults.');
            }}
          >
            Confirm Reset
          </Button>
        </div>
      </Modal>
    </div>
  );
};
