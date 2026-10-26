import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, MessageCircle } from 'lucide-react';
import { Button } from '../ui/Button';

export interface NavbarProps {
  onOpenInquiry: (packageContext?: { id?: string; title?: string; destination?: string }) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Destinations', href: '/destinations' },
    { label: 'Holiday Packages', href: '/packages' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E1E7EF] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002050] rounded-lg p-1"
          aria-label="PARiS Holidays Home"
        >
          <img
            src="/paris_logo.png"
            alt="PARiS Holidays - Dream. Plan. Travel."
            className="h-11 sm:h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                to={link.href}
                className={`text-sm font-semibold transition-colors duration-150 py-1 border-b-2 ${
                  active
                    ? 'text-[#002050] border-[#C80818]'
                    : 'text-[#17243A] border-transparent hover:text-[#002050] hover:border-[#002050]/20'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Phone / Concierge Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="https://wa.me/33123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17243A] hover:text-[#002050] transition-colors p-2 rounded-lg hover:bg-[#F7F9FC]"
            aria-label="Chat with a travel specialist on WhatsApp"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" aria-hidden="true" />
            <span>WhatsApp Concierge</span>
          </a>

          <a
            href="tel:+18007274746"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17243A] hover:text-[#002050] transition-colors p-2 rounded-lg hover:bg-[#F7F9FC]"
            aria-label="Call PARiS Holidays concierge at +1-800-PARIS-HL"
          >
            <Phone className="w-4 h-4 text-[#002050]" aria-hidden="true" />
            <span>+1 (800) PARIS-HL</span>
          </a>

          <Button
            variant="accentRed"
            size="md"
            onClick={() => onOpenInquiry()}
          >
            Plan Your Trip
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2.5 text-[#002050] hover:bg-[#F7F9FC] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002050]"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown / Slide Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-b border-[#E1E7EF] bg-white px-4 pt-3 pb-6 animate-in slide-in-from-top-2 duration-200"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-base font-semibold transition-colors ${
                  isActive(link.href)
                    ? 'bg-[#EAF0F8] text-[#002050]'
                    : 'text-[#17243A] hover:bg-[#F7F9FC]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            <div className="pt-4 mt-2 border-t border-[#E1E7EF] flex flex-col gap-3">
              <a
                href="tel:+18007274746"
                className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-[#002050]"
              >
                <Phone className="w-4 h-4 text-[#C80818]" />
                <span>+1 (800) PARIS-HL (24/7 Concierge)</span>
              </a>

              <Button
                variant="accentRed"
                size="md"
                className="w-full justify-center"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
              >
                Plan Your Trip
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
