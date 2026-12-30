import React from 'react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export interface AboutPageProps {
  onOpenInquiry: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenInquiry }) => {
  useDocumentMeta({
    title: 'About Us | PARiS Holidays',
    description:
      'Discover the PARiS Holidays philosophy: Dream. Plan. Travel. Private, tailor-made luxury travel crafted with architectural precision.',
  });

  return (
    <div className="w-full bg-canvas-soft pb-20">
      <section className="bg-navy-primary text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Badge variant="subtleRed" size="md">
            The PARiS Holidays Story
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-medium font-heading tracking-[-0.025em]">
            Planning private travel since 2012
          </h1>
          <p className="text-sm sm:text-base text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Built with a passion for European elegance and global discovery, PARiS Holidays elevates travel planning into an effortless, tailored experience.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl border border-border-gray shadow-elevated p-8 sm:p-12 text-left space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-border-gray pb-10">
            <div className="space-y-2">
              <span className="text-sm font-semibold font-heading tabular-nums text-red-brand">01 · Dream</span>
              <h2 className="text-base font-bold font-heading text-navy-primary">Inspiration Without Limits</h2>
              <p className="text-sm text-text-muted leading-relaxed">
                Whether watching the sunset over the Amalfi cliffs or unwinding in an overwater villa in the Maldives, your vision is our blueprint.
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-sm font-semibold font-heading tabular-nums text-navy-primary">02 · Plan</span>
              <h2 className="text-base font-bold font-heading text-navy-primary">Architectural Precision</h2>
              <p className="text-sm text-text-muted leading-relaxed">
                We coordinate every flight connection, luxury hotel suite, and private guide reservation with transparent pricing upfront.
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-sm font-semibold font-heading tabular-nums text-red-brand">03 · Travel</span>
              <h2 className="text-base font-bold font-heading text-navy-primary">Seamless Arrival</h2>
              <p className="text-sm text-text-muted leading-relaxed">
                From airport chauffeur greeting to 24/7 dedicated on-ground concierge support, you are cared for throughout your journey.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold font-heading text-navy-primary">
              Our Promise to Discerning Travelers
            </h2>
            <p className="text-sm text-text-primary leading-relaxed">
              At PARiS Holidays, true luxury lies in privacy, personalized access, and seamless execution. Instead of mass group tours, every party enjoys hand-selected 4-star and 5-star properties, licensed local guides, and private transfers.
            </p>
            <p className="text-sm text-text-primary leading-relaxed">
              Our travel specialists work directly with trusted hospitality partners worldwide so every itinerary reflects your exact dates, pace, and interests.
            </p>
          </div>

          <div className="pt-6 border-t border-border-gray flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/paris_logo.png"
                alt="PARiS Holidays"
                width={150}
                height={100}
                loading="lazy"
                className="h-11 w-auto object-contain"
              />
              <span className="text-xs font-semibold text-text-muted">
                Registered Travel Operator License #FR-75008-019
              </span>
            </div>

            <Button variant="accentRed" size="md" onClick={onOpenInquiry}>
              Start Planning With a Specialist
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
