import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ShieldCheck, Award, HeartHandshake, CheckCircle } from 'lucide-react';
import { Button } from '../ui/Button';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-navy-deep text-white pt-16 pb-12 border-t border-navy-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Badge Ribbon */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-white/10 text-left">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/10 rounded-xl text-white shrink-0">
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">100% Tailor-Made &amp; Insured</h3>
              <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                Bespoke travel itineraries crafted to your exact dates with bonded financial protection.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/10 rounded-xl text-white shrink-0">
              <Award className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Handpicked 5-Star Partners</h3>
              <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                Direct partnerships with luxury hotel chains, private aviation, and licensed local scholars.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/10 rounded-xl text-white shrink-0">
              <HeartHandshake className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">24/7 Dedicated Concierge</h3>
              <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                Continuous assistance from your initial consultation until you safely return home.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12 text-left">
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block px-3 py-2 bg-white rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <img
                src="/paris_logo.png"
                alt="PARiS Holidays"
                width={150}
                height={100}
                loading="lazy"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
              PARiS Holidays plans private international tours across Europe, Japan, the Maldives, and Dubai.
            </p>
            <p className="text-xs font-medium text-gray-300">
              Dream. Plan. Travel.
            </p>
            <div className="space-y-2 text-xs text-gray-300 pt-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-400 shrink-0" aria-hidden="true" />
                <span>8 Avenue Montaigne, 75008 Paris, France</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-400 shrink-0" aria-hidden="true" />
                <a href="tel:+18007274746" className="hover:text-white transition-colors">
                  +1 (800) PARIS-HL • +33 1 42 68 55 00
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-400 shrink-0" aria-hidden="true" />
                <a href="mailto:concierge@parisholidays.com" className="hover:text-white transition-colors">
                  concierge@parisholidays.com
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Top destinations</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/destinations/paris-france" className="hover:text-white transition-colors">Paris &amp; Riviera</Link></li>
              <li><Link to="/destinations/swiss-alps" className="hover:text-white transition-colors">Swiss Alps &amp; Lucerne</Link></li>
              <li><Link to="/destinations/amalfi-coast" className="hover:text-white transition-colors">Amalfi Coast &amp; Rome</Link></li>
              <li><Link to="/destinations/kyoto-tokyo" className="hover:text-white transition-colors">Tokyo &amp; Kyoto</Link></li>
              <li><Link to="/destinations/maldives-atolls" className="hover:text-white transition-colors">Maldives Overwater</Link></li>
              <li><Link to="/destinations/dubai-uae" className="hover:text-white transition-colors">Dubai &amp; Abu Dhabi</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Company</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/about" className="hover:text-white transition-colors">About PARiS Holidays</Link></li>
              <li><Link to="/packages" className="hover:text-white transition-colors">Curated Holiday Packages</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Concierge</Link></li>
              <li><Link to="/contact#faq" className="hover:text-white transition-colors">Frequently Asked Questions</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white">Travel journal</h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              Receive curated seasonal guides, early-bird itineraries, and private retreat previews.
            </p>
            <div aria-live="polite">
              {subscribed ? (
                <div className="flex items-center gap-2 p-3 bg-white/10 rounded-lg text-gray-100 text-xs">
                  <CheckCircle className="w-4 h-4 shrink-0 text-white" aria-hidden="true" />
                  <span>Thank you. Welcome to PARiS Holidays.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address for travel journal
                  </label>
                  <input
                    id="footer-newsletter"
                    name="newsletterEmail"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    required
                    placeholder="name@example.com…"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full min-h-11 px-3.5 py-2 text-xs bg-white/10 border border-white/25 rounded-lg text-white placeholder:text-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  />
                  <Button variant="accentRed" size="md" type="submit" className="w-full">
                    Subscribe
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-300">
          <p>© {CURRENT_YEAR} PARiS Holidays Inc. All rights reserved. Registered Travel Operator License #FR-75008-019.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/contact" className="hover:text-white transition-colors underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors underline-offset-4 hover:underline">
              Terms &amp; Conditions
            </Link>
            <Link to="/about" className="hover:text-white transition-colors underline-offset-4 hover:underline">
              Travel Protection
            </Link>
            <Link to="/admin" className="hover:text-white transition-colors underline-offset-4 hover:underline">
              Admin Console
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
