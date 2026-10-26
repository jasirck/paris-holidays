import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export interface AboutPageProps {
  onOpenInquiry: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenInquiry }) => {
  return (
    <div className="w-full bg-[#F7F9FC] pb-20">
      
      {/* Hero Header */}
      <section className="bg-[#002050] text-white py-20 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Badge variant="subtleRed" size="md">
            The PARiS Holidays Story
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight">
            Curating Extraordinary Journeys Since 2012
          </h1>
          <p className="text-sm sm:text-base text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Founded with a passion for European elegance and global wanderlust, PARiS Holidays elevates travel into an art form.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl border border-[#E1E7EF] shadow-lg p-8 sm:p-12 text-left space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-[#E1E7EF] pb-10">
            <div className="space-y-2">
              <span className="text-2xl font-bold font-mono text-[#C80818]">01. DREAM</span>
              <h3 className="text-base font-bold font-heading text-[#002050]">Inspiration Without Limits</h3>
              <p className="text-xs text-[#637187] leading-relaxed">
                Whether it is watching the sunset over the Amalfi cliffs or sleeping in an overwater villa in the Maldives, your dream is our blueprint.
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-2xl font-bold font-mono text-[#002050]">02. PLAN</span>
              <h3 className="text-base font-bold font-heading text-[#002050]">Architectural Precision</h3>
              <p className="text-xs text-[#637187] leading-relaxed">
                We handle every connection, luxury hotel room allocation, and private curator reservation with zero friction.
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-2xl font-bold font-mono text-[#C80818]">03. TRAVEL</span>
              <h3 className="text-base font-bold font-heading text-[#002050]">Seamless Arrival</h3>
              <p className="text-xs text-[#637187] leading-relaxed">
                From airport chauffeur greet to 24/7 dedicated on-ground concierge support, you are cared for every moment.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold font-heading text-[#002050]">
              Our Promise to Discerning Travelers
            </h2>
            <p className="text-sm text-[#17243A] leading-relaxed">
              At PARiS Holidays, we believe that true luxury lies in privacy, personalized access, and seamless execution. We do not sell mass group tours. Instead, our private clients enjoy hand-selected 4-star and 5-star properties, licensed expert guides, and private luxury transfers.
            </p>
            <p className="text-sm text-[#17243A] leading-relaxed">
              Our travel specialists have personally walked every route, tested every hotel bed, and established personal relationships with palace managers and local purveyors.
            </p>
          </div>

          <div className="pt-6 border-t border-[#E1E7EF] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/paris_logo.png"
                alt="PARiS Holidays"
                className="h-10 w-auto"
              />
              <span className="text-xs font-semibold text-[#637187]">
                Licensed International Travel Operator #FR-75008-019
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
