import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ShieldCheck, Award, HeartHandshake, CheckCircle } from 'lucide-react';
import { Button } from '../ui/Button';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#001638] text-white pt-16 pb-12 border-t border-[#002050]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Trust Badge Ribbon */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-white/10 text-left">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/10 rounded-xl text-[#C80818]">
              <ShieldCheck className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">100% Tailor-Made & Insured</h3>
              <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                Bespoke travel itineraries crafted to your exact dates with bonded financial protection.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/10 rounded-xl text-white">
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
            <div className="p-3 bg-white/10 rounded-xl text-white">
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
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-block p-2 bg-white rounded-xl">
              <img
                src="/paris_logo.png"
                alt="PARiS Holidays"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
              PARiS Holidays is a premier boutique travel agency specializing in luxury European tours, Asian cultural odysseys, and secluded tropical island escapes.
            </p>
            <p className="text-xs font-semibold tracking-wider text-[#C80818] uppercase">
              DREAM. PLAN. TRAVEL.
            </p>
            <div className="space-y-2 text-xs text-gray-300 pt-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                <span>8 Avenue Montaigne, 75008 Paris, France</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                <a href="tel:+18007274746" className="hover:text-white transition-colors">
                  +1 (800) PARIS-HL • +33 1 42 68 55 00
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                <a href="mailto:concierge@parisholidays.com" className="hover:text-white transition-colors">
                  concierge@parisholidays.com
                </a>
              </div>
            </div>
          </div>

          {/* Destination Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Top Destinations</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/destinations/paris-france" className="hover:text-white transition-colors">Paris & Riviera</Link></li>
              <li><Link to="/destinations/swiss-alps" className="hover:text-white transition-colors">Swiss Alps & Lucerne</Link></li>
              <li><Link to="/destinations/amalfi-coast" className="hover:text-white transition-colors">Amalfi Coast & Rome</Link></li>
              <li><Link to="/destinations/kyoto-tokyo" className="hover:text-white transition-colors">Tokyo & Kyoto</Link></li>
              <li><Link to="/destinations/maldives-atolls" className="hover:text-white transition-colors">Maldives Overwater</Link></li>
              <li><Link to="/destinations/dubai-uae" className="hover:text-white transition-colors">Dubai & Abu Dhabi</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/about" className="hover:text-white transition-colors">About PARiS Holidays</Link></li>
              <li><Link to="/packages" className="hover:text-white transition-colors">Curated Holiday Packages</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Concierge</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Traveler Reviews</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Frequently Asked Questions</Link></li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Travel Journal</h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              Receive curated seasonal guides, exclusive early-bird itineraries, and private retreat previews.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 p-3 bg-white/10 rounded-lg text-emerald-400 text-xs">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>Thank you. Welcome to PARiS Holidays.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                />
                <Button variant="accentRed" size="sm" type="submit" className="w-full justify-center">
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} PARiS Holidays Inc. All rights reserved. Registered Travel Operator License #FR-75008-019.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-gray-200 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-200 cursor-pointer">Terms & Conditions</span>
            <span className="hover:text-gray-200 cursor-pointer">Consumer Travel Protection</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
