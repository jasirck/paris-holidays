import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Clock, ChevronDown, CheckCircle } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Are all PARiS Holidays tours completely private?',
      a: 'Yes. Every vacation itinerary is 100% private to your traveling party. You will never be joined by strangers on airport transfers, hotel check-ins, or scheduled sightseeing tours.',
    },
    {
      q: 'How does the custom quote process work?',
      a: 'Once you submit an inquiry, our senior travel designer will review your destination preferences and travel dates. You will receive an initial itemized itinerary and quote within 4 business hours, which we can customize until it is perfect.',
    },
    {
      q: 'Can you book international business or first-class flights?',
      a: 'Absolutely. We hold direct partnerships with major global airlines to provide competitive premium economy, business class, and first-class cabins, along with dedicated VIP lounge access and seat selection.',
    },
    {
      q: 'What is your deposit and cancellation policy?',
      a: 'A flexible 25% deposit secures your hotels and private guides upon itinerary confirmation. The remaining balance is due 45 days prior to departure. We also offer fully flexible cancellation protection options.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-[#F7F9FC] min-h-screen py-12 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-10">
          <span className="text-xs font-bold text-[#C80818] uppercase tracking-wider block mb-2">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#002050] tracking-tight">
            Contact the PARiS Holidays Concierge
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#637187] max-w-xl">
            Our luxury travel specialists in Paris and North America are available 24/7 to design your next dream vacation.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-2 bg-white p-6 sm:p-10 rounded-2xl border border-[#E1E7EF] shadow-xs">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-heading text-[#002050]">Message Received</h3>
                <p className="text-sm text-[#637187] max-w-md mx-auto">
                  Thank you, <strong>{formData.name}</strong>. A luxury travel specialist will respond to your inquiry via <strong>{formData.email}</strong> within 4 business hours.
                </p>
                <Button variant="outlineNavy" size="sm" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-xl font-bold font-heading text-[#002050]">
                  Send an Inquiry Directly to Our Team
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    required
                    placeholder="e.g. Laurent Mercier"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />

                  <Input
                    label="Email Address"
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Phone / WhatsApp"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />

                  <Input
                    label="Destination or Package of Interest"
                    placeholder="e.g. Swiss Alps, Paris, Maldives"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="contact-msg" className="text-sm font-semibold text-[#17243A] block mb-1.5">
                    Your Message & Travel Dates
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    placeholder="Tell us about your traveler count, preferred hotel category, and questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm text-[#17243A] bg-white border border-[#E1E7EF] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002050]"
                  />
                </div>

                <Button variant="accentRed" size="lg" type="submit">
                  Send Message
                </Button>
              </form>
            )}
          </div>

          {/* Right Column: Office Credentials & WhatsApp */}
          <div className="space-y-6">
            
            <div className="bg-[#002050] text-white p-6 sm:p-8 rounded-2xl shadow-md space-y-6">
              <h3 className="text-lg font-bold font-heading text-white">
                Global Travel Concierge
              </h3>

              <div className="space-y-4 text-xs text-gray-200">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C80818] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white">Headquarters</strong>
                    <span>8 Avenue Montaigne, 75008 Paris, France</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C80818] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white">Toll-Free & Direct</strong>
                    <a href="tel:+18007274746" className="hover:underline">
                      +1 (800) PARIS-HL • +33 1 42 68 55 00
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#C80818] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white">Direct Email</strong>
                    <a href="mailto:concierge@parisholidays.com" className="hover:underline">
                      concierge@parisholidays.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C80818] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white">Concierge Hours</strong>
                    <span>Mon - Sun: 24/7 Dedicated Client Support</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10">
                <a
                  href="https://wa.me/33123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 p-3 bg-white text-[#002050] hover:bg-gray-100 rounded-xl text-xs font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* 3.0 FAQ ACCORDION SECTION */}
        <div className="mt-16 bg-white p-6 sm:p-10 rounded-2xl border border-[#E1E7EF] shadow-xs max-w-4xl">
          <h2 className="text-2xl font-bold font-heading text-[#002050] mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border border-[#E1E7EF] rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 flex items-center justify-between gap-4 text-left font-bold text-sm text-[#002050] hover:bg-[#F7F9FC] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="p-4 pt-0 text-xs text-[#637187] leading-relaxed border-t border-[#E1E7EF]/40 bg-[#F7F9FC]/30">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
