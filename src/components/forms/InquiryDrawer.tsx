import React, { useRef, useState } from 'react';
import { CheckCircle, ShieldCheck, Clock, Send } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { useTravelData } from '../../context/TravelDataContext';
import type { InquiryFormData } from '../../types/travel';

export interface InquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialContext?: {
    id?: string;
    title?: string;
    destination?: string;
  };
}

const INITIAL_FORM: InquiryFormData = {
  packageName: '',
  destination: '',
  fullName: '',
  email: '',
  phone: '',
  travelersAdults: 2,
  travelersChildren: 0,
  travelDate: '',
  departureCity: '',
  hotelPreference: '5-Star Luxury',
  specialRequests: '',
};

const REQUIRED_FIELDS: (keyof InquiryFormData)[] = [
  'fullName',
  'email',
  'phone',
  'departureCity',
  'travelDate',
];

export const InquiryDrawer: React.FC<InquiryDrawerProps> = ({
  isOpen,
  onClose,
  initialContext,
}) => {
  const { addInquiry } = useTravelData();
  const [formData, setFormData] = useState<InquiryFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState<string>('');
  const formRef = useRef<HTMLFormElement>(null);

  const selectedPackageName = formData.packageName || initialContext?.title || '';
  const selectedDestination = formData.destination || initialContext?.destination || '';

  const completedRequired = REQUIRED_FIELDS.filter((field) =>
    String(formData[field] ?? '').trim().length > 0
  ).length;
  const progressPercent = Math.round((completedRequired / REQUIRED_FIELDS.length) * 100);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Please enter your full name';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address (e.g. name@example.com)';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required for quote confirmation';
    if (!formData.travelDate.trim()) newErrors.travelDate = 'Please enter your estimated travel dates';
    if (!formData.departureCity.trim()) newErrors.departureCity = 'Please enter your departure city';

    setErrors(newErrors);

    const firstInvalidField = Object.keys(newErrors)[0];
    if (firstInvalidField && formRef.current) {
      const target = formRef.current.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`);
      target?.focus();
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const saved = addInquiry(
        {
          ...formData,
          packageId: initialContext?.id,
          packageName: selectedPackageName || undefined,
          destination: selectedDestination || undefined,
        },
        'quote-drawer'
      );
      setReferenceId(saved.referenceId);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 650);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setReferenceId('');
    setFormData(INITIAL_FORM);
    setErrors({});
    onClose();
  };

  const updateField = <K extends keyof InquiryFormData>(key: K, value: InquiryFormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={isSubmitted ? 'Inquiry Confirmed' : 'Request Your Tailored Travel Quote'}
      description={
        isSubmitted
          ? `Reference #${referenceId}`
          : initialContext?.title
          ? `Inquiring for: ${initialContext.title}`
          : 'Tell us about your dream trip. Our concierge team will build your custom itinerary.'
      }
      maxWidth="lg"
    >
      <div aria-live="polite">
        {isSubmitted ? (
          <div className="text-center py-8 space-y-5 anim-fade-in">
            <div className="w-16 h-16 bg-blue-light text-navy-primary rounded-full flex items-center justify-center mx-auto border border-navy-primary/15">
              <CheckCircle className="w-9 h-9" aria-hidden="true" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold font-heading text-navy-primary">
                Thank You, {formData.fullName}!
              </h3>
              <p className="text-sm text-text-primary max-w-md mx-auto leading-relaxed">
                We have received your travel request for{' '}
                <strong>{selectedPackageName || selectedDestination || 'your custom journey'}</strong>.
              </p>
            </div>

            <div className="p-4 bg-canvas-soft border border-border-gray rounded-xl max-w-md mx-auto text-xs text-text-muted space-y-2 text-left">
              <div className="flex items-center gap-2 text-navy-primary font-semibold">
                <Clock className="w-4 h-4 text-red-brand shrink-0" aria-hidden="true" />
                <span>Response Window: Within 4 Business Hours</span>
              </div>
              <p>
                Reference <strong className="text-navy-primary tabular-nums">#{referenceId}</strong>. A Senior Travel Specialist will reach out via{' '}
                <strong className="text-text-primary">{formData.email}</strong> or{' '}
                <strong className="text-text-primary">{formData.phone}</strong> with pricing, flight options, and tailored itinerary adjustments.
              </p>
            </div>

            <div className="pt-4">
              <Button variant="primaryNavy" size="md" onClick={handleReset}>
                Close &amp; Continue Browsing
              </Button>
            </div>
          </div>
        ) : (
          <form ref={formRef} noValidate onSubmit={handleSubmit} className="space-y-5 text-left">
            {/* Compact completion indicator (inspired by reference dashboard progress bars) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-navy-primary">Quote Details Progress</span>
                <span className="text-text-muted tabular-nums">
                  {completedRequired} / {REQUIRED_FIELDS.length} required fields
                </span>
              </div>
              <div className="h-1.5 w-full bg-blue-light rounded-full overflow-hidden" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100} aria-label="Inquiry completion progress">
                <div
                  className="h-full bg-navy-primary transition-[width] duration-300 ease-out rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-3 bg-blue-light border border-navy-primary/15 rounded-xl text-xs text-navy-primary">
              <ShieldCheck className="w-4 h-4 text-red-brand shrink-0" aria-hidden="true" />
              <span>
                <strong>Zero Obligation:</strong> Free itinerary planning, transparent pricing, and 100% tailor-made options.
              </span>
            </div>

            {initialContext?.title && (
              <div className="p-3 bg-canvas-soft border border-border-gray rounded-lg text-xs">
                <span className="text-text-muted block">Selected Tour Package</span>
                <span className="font-bold text-navy-primary text-sm">{initialContext.title}</span>
              </div>
            )}

            <div className="space-y-4">
              <h4 className="text-xs font-semibold text-navy-primary border-b border-border-gray pb-1.5">
                1. Your contact information
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  name="fullName"
                  label="Full Name"
                  autoComplete="name"
                  required
                  placeholder="e.g. Catherine Dupont…"
                  value={formData.fullName}
                  error={errors.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                />

                <Input
                  name="email"
                  label="Email Address"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  required
                  placeholder="name@example.com…"
                  value={formData.email}
                  error={errors.email}
                  onChange={(e) => updateField('email', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  name="phone"
                  label="Phone / WhatsApp Number"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  placeholder="+1 (555) 000-0000…"
                  value={formData.phone}
                  error={errors.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  helperText="We will send your itinerary quote here"
                />

                <Input
                  name="departureCity"
                  label="Departure City / Airport"
                  autoComplete="off"
                  required
                  placeholder="e.g. New York (JFK)…"
                  value={formData.departureCity}
                  error={errors.departureCity}
                  onChange={(e) => updateField('departureCity', e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-semibold text-navy-primary border-b border-border-gray pb-1.5">
                2. Trip particulars &amp; preferences
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input
                  name="travelDate"
                  label="Estimated Travel Month / Dates"
                  autoComplete="off"
                  required
                  placeholder="e.g. September 2027…"
                  value={formData.travelDate}
                  error={errors.travelDate}
                  onChange={(e) => updateField('travelDate', e.target.value)}
                />

                <Select
                  name="travelersAdults"
                  label="Adult Travelers"
                  options={[
                    { value: '1', label: '1 Adult' },
                    { value: '2', label: '2 Adults (Couple)' },
                    { value: '3', label: '3 Adults' },
                    { value: '4', label: '4 Adults' },
                    { value: '5', label: '5+ Adults (Group)' },
                  ]}
                  value={String(formData.travelersAdults)}
                  onChange={(e) => updateField('travelersAdults', Number(e.target.value))}
                />

                <Select
                  name="travelersChildren"
                  label="Children (Under 12)"
                  options={[
                    { value: '0', label: 'None' },
                    { value: '1', label: '1 Child' },
                    { value: '2', label: '2 Children' },
                    { value: '3', label: '3+ Children' },
                  ]}
                  value={String(formData.travelersChildren)}
                  onChange={(e) => updateField('travelersChildren', Number(e.target.value))}
                />
              </div>

              <Select
                name="hotelPreference"
                label="Hotel Category Preference"
                options={[
                  { value: '5-Star Luxury', label: '5-Star Luxury & Historic Palaces' },
                  { value: '4-Star', label: '4-Star Boutique & Premium Comfort' },
                  { value: 'Boutique Villa', label: 'Private Villa / Overwater Bungalow' },
                ]}
                value={formData.hotelPreference}
                onChange={(e) =>
                  updateField('hotelPreference', e.target.value as InquiryFormData['hotelPreference'])
                }
              />

              <div>
                <label htmlFor="inquiry-notes" className="text-sm font-semibold text-text-primary block mb-1.5">
                  Special Requests or Specific Destinations
                </label>
                <textarea
                  id="inquiry-notes"
                  name="specialRequests"
                  rows={3}
                  placeholder="Share special occasions, flight cabin preference, or must-see landmarks…"
                  value={formData.specialRequests}
                  onChange={(e) => updateField('specialRequests', e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-text-primary bg-white border border-border-gray rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-border-gray flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-text-muted">
                Your privacy is protected. No charges today.
              </span>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Button
                  variant="ghost"
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto"
                >
                  Cancel
                </Button>
                <Button
                  variant="accentRed"
                  size="md"
                  type="submit"
                  isLoading={isSubmitting}
                  className="w-full sm:w-auto min-w-[170px]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Inquiry</span>
                </Button>
              </div>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
};
