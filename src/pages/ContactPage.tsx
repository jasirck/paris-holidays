import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Clock, ChevronDown, CheckCircle } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useTravelData } from '../context/TravelDataContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const FAQS = [
  {
    q: 'Are all PARiS Holidays tours completely private?',
    a: 'Yes. Every vacation itinerary is 100% private to your traveling party. You will never be joined by strangers on airport transfers, hotel check-ins, or scheduled sightseeing tours.',
  },
  {
    q: 'How does the custom quote process work?',
    a: 'Once you submit an inquiry, our senior travel designer reviews your destination preferences and travel dates. You receive an itemized itinerary and quote within 4 business hours, which we refine until it fits perfectly.',
  },
  {
    q: 'Can you book international business or first-class flights?',
    a: 'Absolutely. We partner with major global airlines for competitive premium economy, business class, and first-class cabins, along with dedicated lounge access and seat selection.',
  },
  {
    q: 'What is your deposit and cancellation policy?',
    a: 'A flexible 25% deposit secures hotels and private guides upon itinerary confirmation. The remaining balance is due 45 days prior to departure. Flexible cancellation protection options are available on request.',
  },
] as const;

export const ContactPage: React.FC = () => {
  useDocumentMeta({
    title: 'Contact & FAQs | PARiS Holidays',
    description:
      'Speak with the PARiS Holidays 24/7 travel concierge or review answers to frequently asked questions about our private tours.',
  });

  const { addInquiry } = useTravelData();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addInquiry(
      {
        fullName: formData.name,
        email: formData.email,
        phone: formData.phone || 'Not provided',
        destination: formData.subject || 'General Concierge Inquiry',
        travelersAdults: 2,
        travelersChildren: 0,
        travelDate: 'Flexible',
        departureCity: 'To be confirmed',
        hotelPreference: '5-Star Luxury',
        specialRequests: formData.message,
      },
      'contact-page'
    );
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-canvas-soft min-h-screen py-12 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-medium text-red-brand block mb-2">
            Contact
          </span>
          <h1 className="text-3xl sm:text-5xl font-medium font-heading text-navy-primary tracking-[-0.025em]">
            Contact the trip desk
          </h1>
          <p className="mt-2 text-sm sm:text-base text-text-muted max-w-xl">
            Our luxury travel specialists in Paris and North America are available 24/7 to design your next journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 bg-white p-6 sm:p-10 rounded-2xl border border-border-gray shadow-card" aria-live="polite">
            {submitted ? (
              <div className="text-center py-12 space-y-4 anim-fade-in">
                <div className="w-16 h-16 bg-blue-light text-navy-primary rounded-full flex items-center justify-center mx-auto border border-navy-primary/15">
                  <CheckCircle className="w-8 h-8" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold font-heading text-navy-primary">Message Received</h2>
                <p className="text-sm text-text-muted max-w-md mx-auto">
                  Thank you, <strong className="text-text-primary">{formData.name}</strong>. A travel specialist will respond via{' '}
                  <strong className="text-text-primary">{formData.email}</strong> within 4 business hours.
                </p>
                <Button variant="outlineNavy" size="md" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-xl font-bold font-heading text-navy-primary">
                  Send an Inquiry Directly to Our Team
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    name="name"
                    label="Full Name"
                    autoComplete="name"
                    required
                    placeholder="e.g. Laurent Mercier…"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    name="phone"
                    label="Phone / WhatsApp"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+1 (555) 000-0000…"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />

                  <Input
                    name="subject"
                    label="Destination or Package of Interest"
                    autoComplete="off"
                    placeholder="e.g. Swiss Alps, Paris, Maldives…"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="contact-msg" className="text-sm font-semibold text-text-primary block mb-1.5">
                    Your Message &amp; Travel Dates <span className="text-red-brand" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-msg"
                    name="message"
                    rows={4}
                    required
                    placeholder="Share your traveler count, preferred hotel category, and questions…"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm text-text-primary bg-white border border-border-gray rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
                  />
                </div>

                <Button variant="accentRed" size="lg" type="submit">
                  Send Message
                </Button>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            <div className="bg-navy-primary text-white p-6 sm:p-8 rounded-2xl shadow-elevated space-y-6">
              <h2 className="text-lg font-bold font-heading text-white">
                Global Travel Concierge
              </h2>

              <div className="space-y-4 text-xs text-gray-200">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-red-subtle shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="block text-white">Headquarters</strong>
                    <span>8 Avenue Montaigne, 75008 Paris, France</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-red-subtle shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="block text-white">Toll-Free &amp; Direct</strong>
                    <a href="tel:+18007274746" className="hover:underline">
                      +1 (800) PARIS-HL • +33 1 42 68 55 00
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-red-subtle shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="block text-white">Direct Email</strong>
                    <a href="mailto:concierge@parisholidays.com" className="hover:underline">
                      concierge@parisholidays.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-red-subtle shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="block text-white">Concierge Hours</strong>
                    <span>Mon – Sun: 24/7 Dedicated Client Support</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10">
                <a
                  href="https://wa.me/33123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-11 px-4 bg-white text-navy-primary hover:bg-blue-light rounded-xl text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        <section id="faq" className="mt-16 bg-white p-6 sm:p-10 rounded-2xl border border-border-gray shadow-card max-w-4xl">
          <h2 className="text-2xl font-bold font-heading text-navy-primary mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={faq.q} className="border border-border-gray rounded-xl overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 min-h-11 flex items-center justify-between gap-4 text-left font-bold text-sm text-navy-primary hover:bg-canvas-soft transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy-primary"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      className="p-4 pt-3 text-sm text-text-muted leading-relaxed border-t border-border-gray/70 bg-canvas-soft/40 anim-fade-in"
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
