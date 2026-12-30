import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, MessageCircle } from 'lucide-react';
import { Button } from '../ui/Button';

export interface NavbarProps {
  onOpenInquiry: (packageContext?: { id?: string; title?: string; destination?: string }) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Holiday Packages', href: '/packages' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-border-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary focus-visible:ring-offset-2 rounded-lg p-1 shrink-0"
          aria-label="PARiS Holidays Home"
        >
          <img
            src="/paris_logo.png"
            alt="PARiS Holidays — Dream. Plan. Travel."
            width={150}
            height={100}
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-semibold transition-colors duration-150 py-1.5 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary rounded-sm ${
                  active
                    ? 'text-navy-primary border-red-brand'
                    : 'text-text-primary border-transparent hover:text-navy-primary hover:border-navy-primary/20'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href="https://wa.me/33123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-primary hover:text-navy-primary transition-colors min-h-11 px-2.5 rounded-lg hover:bg-canvas-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
            aria-label="Chat with a travel specialist on WhatsApp"
          >
            <MessageCircle className="w-4 h-4 text-navy-primary" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <a
            href="tel:+18007274746"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-primary hover:text-navy-primary transition-colors min-h-11 px-2.5 rounded-lg hover:bg-canvas-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary whitespace-nowrap"
            aria-label="Call PARiS Holidays concierge at +1-800-PARIS-HL"
          >
            <Phone className="w-4 h-4 text-navy-primary" aria-hidden="true" />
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

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden min-w-11 min-h-11 flex items-center justify-center text-navy-primary hover:bg-canvas-soft rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-b border-border-gray bg-white px-4 pt-3 pb-6 anim-slide-down"
        >
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 min-h-11 flex items-center rounded-lg text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-primary ${
                    active
                      ? 'bg-blue-light text-navy-primary'
                      : 'text-text-primary hover:bg-canvas-soft'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="pt-4 mt-2 border-t border-border-gray flex flex-col gap-3">
              <a
                href="tel:+18007274746"
                className="flex items-center gap-2 px-3 min-h-11 text-sm font-semibold text-navy-primary rounded-lg hover:bg-canvas-soft"
              >
                <Phone className="w-4 h-4 text-red-brand" aria-hidden="true" />
                <span>+1 (800) PARIS-HL (24/7 Concierge)</span>
              </a>

              <Button
                variant="accentRed"
                size="md"
                className="w-full"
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
