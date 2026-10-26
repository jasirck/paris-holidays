import React, { useState } from 'react';
import { CheckCircle, ShieldCheck, Clock, Send } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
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

export const InquiryDrawer: React.FC<InquiryDrawerProps> = ({
  isOpen,
  onClose,
  initialContext,
}) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    packageName: initialContext?.title || '',
    destination: initialContext?.destination || '',
    fullName: '',
    email: '',
    phone: '',
    travelersAdults: 2,
    travelersChildren: 0,
    travelDate: '',
    departureCity: '',
    hotelPreference: '5-Star Luxury',
    specialRequests: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Update context when initialContext changes
  React.useEffect(() => {
    if (initialContext) {
      setFormData((prev) => ({
        ...prev,
        packageName: initialContext.title || prev.packageName,
        destination: initialContext.destination || prev.destination,
      }));
    }
  }, [initialContext]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Please enter your full name';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required for quote confirmation';
    if (!formData.travelDate.trim()) newErrors.travelDate = 'Please select your estimated travel dates';
    if (!formData.departureCity.trim()) newErrors.departureCity = 'Please enter your departure city';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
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
    });
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={isSubmitted ? 'Inquiry Confirmed' : 'Request Your Tailored Travel Quote'}
      description={
        isSubmitted
          ? 'Reference #PH-' + Math.floor(100000 + Math.random() * 900000)
          : initialContext?.title
          ? `Inquiring for: ${initialContext.title}`
          : 'Tell us about your dream trip. Our concierge team will build your custom itinerary.'
      }
      maxWidth="lg"
    >
      {isSubmitted ? (
        <div className="text-center py-8 space-y-5 animate-in fade-in duration-300">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs border border-emerald-100">
            <CheckCircle className="w-9 h-9" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold font-heading text-[#002050]">
              Thank You, {formData.fullName}!
            </h3>
            <p className="text-sm text-[#17243A] max-w-md mx-auto leading-relaxed">
              We have received your travel request for{' '}
              <strong>{formData.packageName || formData.destination || 'your custom journey'}</strong>.
            </p>
          </div>

          <div className="p-4 bg-[#F7F9FC] border border-[#E1E7EF] rounded-xl max-w-md mx-auto text-xs text-[#637187] space-y-2 text-left">
            <div className="flex items-center gap-2 text-[#002050] font-semibold">
              <Clock className="w-4 h-4 text-[#C80818]" />
              <span>Response Window: Within 4 Business Hours</span>
            </div>
            <p>
              A Senior Travel Specialist has been assigned to your request and will contact you via{' '}
              <strong className="text-[#17243A]">{formData.email}</strong> or{' '}
              <strong className="text-[#17243A]">{formData.phone}</strong> with pricing, flight options, and personalized itinerary adjustments.
            </p>
          </div>

          <div className="pt-4">
            <Button variant="primaryNavy" size="md" onClick={handleReset}>
              Close & Continue Browsing
            </Button>
          </div>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit} className="space-y-5 text-left">
          
          {/* Reassurance Banner */}
          <div className="flex items-center gap-2.5 p-3 bg-[#EAF0F8] border border-[#002050]/15 rounded-xl text-xs text-[#002050]">
            <ShieldCheck className="w-4 h-4 text-[#C80818] shrink-0" />
            <span>
              <strong>Zero Obligation:</strong> Free itinerary planning, transparent pricing, and 100% tailor-made options.
            </span>
          </div>

          {/* Context Prefill Field if available */}
          {initialContext?.title && (
            <div className="p-3 bg-[#F7F9FC] border border-[#E1E7EF] rounded-lg text-xs">
              <span className="text-[#637187] block">Selected Tour Package:</span>
              <span className="font-bold text-[#002050] text-sm">{initialContext.title}</span>
            </div>
          )}

          {/* Section 1: Contact Details */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-[#002050] uppercase tracking-wider border-b border-[#E1E7EF] pb-1.5">
              1. Your Contact Information
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                required
                placeholder="e.g. Catherine Dupont"
                value={formData.fullName}
                error={errors.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              />

              <Input
                label="Email Address"
                type="email"
                required
                placeholder="name@example.com"
                value={formData.email}
                error={errors.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Phone / WhatsApp Number"
                type="tel"
                required
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                error={errors.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                helperText="We will send your itinerary quote here"
              />

              <Input
                label="Departure City / Airport"
                required
                placeholder="e.g. New York (JFK) / London (LHR)"
                value={formData.departureCity}
                error={errors.departureCity}
                onChange={(e) => setFormData({ ...formData, departureCity: e.target.value })}
              />
            </div>
          </div>

          {/* Section 2: Trip Particulars */}
          <div className="space-y-4 pt-2">
            <h4 className="text-xs font-bold text-[#002050] uppercase tracking-wider border-b border-[#E1E7EF] pb-1.5">
              2. Trip Particulars & Preferences
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Estimated Travel Month / Dates"
                required
                placeholder="e.g. September 2026"
                value={formData.travelDate}
                error={errors.travelDate}
                onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
              />

              <Select
                label="Adult Travelers"
                options={[
                  { value: '1', label: '1 Adult' },
                  { value: '2', label: '2 Adults (Couple)' },
                  { value: '3', label: '3 Adults' },
                  { value: '4', label: '4 Adults' },
                  { value: '5+', label: '5+ Adults (Group)' },
                ]}
                value={String(formData.travelersAdults)}
                onChange={(e) => setFormData({ ...formData, travelersAdults: Number(e.target.value) })}
              />

              <Select
                label="Children (Under 12)"
                options={[
                  { value: '0', label: 'None' },
                  { value: '1', label: '1 Child' },
                  { value: '2', label: '2 Children' },
                  { value: '3+', label: '3+ Children' },
                ]}
                value={String(formData.travelersChildren)}
                onChange={(e) => setFormData({ ...formData, travelersChildren: Number(e.target.value) })}
              />
            </div>

            <Select
              label="Hotel Category Preference"
              options={[
                { value: '5-Star Luxury', label: '5-Star Luxury & Historic Palaces' },
                { value: '4-Star', label: '4-Star Boutique & Premium Comfort' },
                { value: 'Boutique Villa', label: 'Private Villa / Overwater Bungalow' },
              ]}
              value={formData.hotelPreference}
              onChange={(e) => setFormData({ ...formData, hotelPreference: e.target.value as any })}
            />

            <div>
              <label htmlFor="inquiry-notes" className="text-sm font-semibold text-[#17243A] block mb-1.5">
                Special Requests or Specific Destinations
              </label>
              <textarea
                id="inquiry-notes"
                rows={3}
                placeholder="Tell us about special occasions (anniversary, honeymoon), flight class preference, or must-see landmarks..."
                value={formData.specialRequests}
                onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm text-[#17243A] bg-white border border-[#E1E7EF] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002050]"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="pt-4 border-t border-[#E1E7EF] flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-[11px] text-[#637187]">
              🔒 Your privacy is protected. We never sell your contact information.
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
                <Send className="w-4 h-4" />
                <span>Submit Inquiry</span>
              </Button>
            </div>
          </div>
        </form>
      )}
    </Modal>
  );
};
