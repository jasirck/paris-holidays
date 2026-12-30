import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DESTINATIONS, TESTIMONIALS, TOUR_PACKAGES } from '../data/mockData';
import type {
  Destination,
  InquiryFormData,
  InquiryRecord,
  InquiryStatus,
  Testimonial,
  TourPackage,
} from '../types/travel';

const STORAGE_KEY = 'paris-holidays-store-v2-inr';

const SEED_INQUIRIES: InquiryRecord[] = [
  {
    id: 'inq-seed-1',
    referenceId: 'PH-482910',
    packageId: 'pkg-1',
    packageName: 'Royal France & Swiss Splendor',
    destination: 'Paris & The French Riviera',
    fullName: 'Clara Beaumont',
    email: 'clara.beaumont@example.com',
    phone: '+44 20 7946 0921',
    travelersAdults: 2,
    travelersChildren: 0,
    travelDate: 'June 2027',
    departureCity: 'London (LHR)',
    hotelPreference: '5-Star Luxury',
    specialRequests: 'Celebrating our 10th anniversary; Seine-view suite preferred.',
    status: 'Quoted',
    createdAt: '2026-12-26T14:20:00.000Z',
    source: 'quote-drawer',
    internalNotes: 'Sent initial itemized quote with business-class Eurostar/TGV upgrade.',
  },
  {
    id: 'inq-seed-2',
    referenceId: 'PH-483044',
    packageId: 'pkg-4',
    packageName: 'Maldives Private Lagoon Retreat',
    destination: 'Maldives Private Atolls',
    fullName: 'Rohan Mehta',
    email: 'rohan.mehta@example.com',
    phone: '+971 50 555 0148',
    travelersAdults: 2,
    travelersChildren: 0,
    travelDate: 'February 2027',
    departureCity: 'Dubai (DXB)',
    hotelPreference: 'Boutique Villa',
    specialRequests: 'Sunset overwater pool villa with private sandbank dinner.',
    status: 'New',
    createdAt: '2026-12-28T09:15:00.000Z',
    source: 'quote-drawer',
    internalNotes: '',
  },
  {
    id: 'inq-seed-3',
    referenceId: 'PH-482715',
    packageId: 'pkg-3',
    packageName: 'Tokyo Neon to Kyoto Zen: Cultural Odyssey',
    destination: 'Tokyo & Ancient Kyoto',
    fullName: 'Hannah Gallagher',
    email: 'hannah.g@example.com',
    phone: '+1 415 555 0199',
    travelersAdults: 4,
    travelersChildren: 2,
    travelDate: 'October 2027',
    departureCity: 'San Francisco (SFO)',
    hotelPreference: '5-Star Luxury',
    specialRequests: 'Family trip with two kids aged 9 and 11; interconnecting rooms.',
    status: 'Confirmed',
    createdAt: '2026-12-22T18:40:00.000Z',
    source: 'quote-drawer',
    internalNotes: '25% deposit confirmed. Green Car Shinkansen reserved.',
  },
  {
    id: 'inq-seed-4',
    referenceId: 'PH-482988',
    destination: 'Amalfi Coast & Rome',
    fullName: 'Lucas Fernandez',
    email: 'lucas.f@example.com',
    phone: '+34 91 555 0172',
    travelersAdults: 2,
    travelersChildren: 0,
    travelDate: 'May 2027',
    departureCity: 'Madrid (MAD)',
    hotelPreference: '4-Star',
    specialRequests: 'Interested in private Capri boat charter and Chianti tasting.',
    status: 'Contacted',
    createdAt: '2026-12-27T11:05:00.000Z',
    source: 'contact-page',
    internalNotes: 'Called client; awaiting preferred hotel tier confirmation.',
  },
];

interface PersistedState {
  destinations: Destination[];
  packages: TourPackage[];
  inquiries: InquiryRecord[];
  testimonials: Testimonial[];
}

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        destinations: DESTINATIONS,
        packages: TOUR_PACKAGES,
        inquiries: SEED_INQUIRIES,
        testimonials: TESTIMONIALS,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      destinations: Array.isArray(parsed.destinations) && parsed.destinations.length >= 0 ? parsed.destinations : DESTINATIONS,
      packages: Array.isArray(parsed.packages) && parsed.packages.length >= 0 ? parsed.packages : TOUR_PACKAGES,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : SEED_INQUIRIES,
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : TESTIMONIALS,
    };
  } catch {
    return {
      destinations: DESTINATIONS,
      packages: TOUR_PACKAGES,
      inquiries: SEED_INQUIRIES,
      testimonials: TESTIMONIALS,
    };
  }
}

export interface TravelDataContextValue {
  destinations: Destination[];
  packages: TourPackage[];
  inquiries: InquiryRecord[];
  testimonials: Testimonial[];
  addDestination: (destination: Destination) => void;
  updateDestination: (destination: Destination) => void;
  deleteDestination: (id: string) => void;
  addPackage: (pkg: TourPackage) => void;
  updatePackage: (pkg: TourPackage) => void;
  deletePackage: (id: string) => void;
  addInquiry: (data: InquiryFormData, source?: 'quote-drawer' | 'contact-page') => InquiryRecord;
  updateInquiryStatus: (id: string, status: InquiryStatus) => void;
  updateInquiryNotes: (id: string, notes: string) => void;
  deleteInquiry: (id: string) => void;
  addTestimonial: (testimonial: Testimonial) => void;
  updateTestimonial: (testimonial: Testimonial) => void;
  deleteTestimonial: (id: string) => void;
  resetDemoData: () => void;
  exportSnapshotJson: () => string;
}

const TravelDataContext = createContext<TravelDataContextValue | null>(null);

export const TravelDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted browsing modes
    }
  }, [state]);

  const addDestination = useCallback((destination: Destination) => {
    setState((prev) => ({ ...prev, destinations: [destination, ...prev.destinations] }));
  }, []);

  const updateDestination = useCallback((destination: Destination) => {
    setState((prev) => ({
      ...prev,
      destinations: prev.destinations.map((d) => (d.id === destination.id ? destination : d)),
    }));
  }, []);

  const deleteDestination = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      destinations: prev.destinations.filter((d) => d.id !== id),
    }));
  }, []);

  const addPackage = useCallback((pkg: TourPackage) => {
    setState((prev) => ({ ...prev, packages: [pkg, ...prev.packages] }));
  }, []);

  const updatePackage = useCallback((pkg: TourPackage) => {
    setState((prev) => ({
      ...prev,
      packages: prev.packages.map((p) => (p.id === pkg.id ? pkg : p)),
    }));
  }, []);

  const deletePackage = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      packages: prev.packages.filter((p) => p.id !== id),
    }));
  }, []);

  const addInquiry = useCallback(
    (data: InquiryFormData, source: 'quote-drawer' | 'contact-page' = 'quote-drawer'): InquiryRecord => {
      const record: InquiryRecord = {
        ...data,
        id: `inq-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        referenceId: `PH-${Math.floor(100000 + Math.random() * 900000)}`,
        status: 'New',
        createdAt: new Date().toISOString(),
        source,
        internalNotes: '',
      };
      setState((prev) => ({ ...prev, inquiries: [record, ...prev.inquiries] }));
      return record;
    },
    []
  );

  const updateInquiryStatus = useCallback((id: string, status: InquiryStatus) => {
    setState((prev) => ({
      ...prev,
      inquiries: prev.inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq)),
    }));
  }, []);

  const updateInquiryNotes = useCallback((id: string, internalNotes: string) => {
    setState((prev) => ({
      ...prev,
      inquiries: prev.inquiries.map((inq) => (inq.id === id ? { ...inq, internalNotes } : inq)),
    }));
  }, []);

  const deleteInquiry = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      inquiries: prev.inquiries.filter((inq) => inq.id !== id),
    }));
  }, []);

  const addTestimonial = useCallback((testimonial: Testimonial) => {
    setState((prev) => ({ ...prev, testimonials: [testimonial, ...prev.testimonials] }));
  }, []);

  const updateTestimonial = useCallback((testimonial: Testimonial) => {
    setState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((t) => (t.id === testimonial.id ? testimonial : t)),
    }));
  }, []);

  const deleteTestimonial = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((t) => t.id !== id),
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    const seeded: PersistedState = {
      destinations: DESTINATIONS,
      packages: TOUR_PACKAGES,
      inquiries: SEED_INQUIRIES,
      testimonials: TESTIMONIALS,
    };
    setState(seeded);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const exportSnapshotJson = useCallback(() => JSON.stringify(state, null, 2), [state]);

  const value = useMemo<TravelDataContextValue>(
    () => ({
      ...state,
      addDestination,
      updateDestination,
      deleteDestination,
      addPackage,
      updatePackage,
      deletePackage,
      addInquiry,
      updateInquiryStatus,
      updateInquiryNotes,
      deleteInquiry,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      resetDemoData,
      exportSnapshotJson,
    }),
    [
      state,
      addDestination,
      updateDestination,
      deleteDestination,
      addPackage,
      updatePackage,
      deletePackage,
      addInquiry,
      updateInquiryStatus,
      updateInquiryNotes,
      deleteInquiry,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      resetDemoData,
      exportSnapshotJson,
    ]
  );

  return <TravelDataContext.Provider value={value}>{children}</TravelDataContext.Provider>;
};

export function useTravelData(): TravelDataContextValue {
  const ctx = useContext(TravelDataContext);
  if (!ctx) {
    return {
      destinations: DESTINATIONS,
      packages: TOUR_PACKAGES,
      inquiries: SEED_INQUIRIES,
      testimonials: TESTIMONIALS,
      addDestination: () => undefined,
      updateDestination: () => undefined,
      deleteDestination: () => undefined,
      addPackage: () => undefined,
      updatePackage: () => undefined,
      deletePackage: () => undefined,
      addInquiry: (data, source = 'quote-drawer') => ({
        ...data,
        id: 'inq-fallback',
        referenceId: `PH-${Math.floor(100000 + Math.random() * 900000)}`,
        status: 'New',
        createdAt: new Date().toISOString(),
        source,
      }),
      updateInquiryStatus: () => undefined,
      updateInquiryNotes: () => undefined,
      deleteInquiry: () => undefined,
      addTestimonial: () => undefined,
      updateTestimonial: () => undefined,
      deleteTestimonial: () => undefined,
      resetDemoData: () => undefined,
      exportSnapshotJson: () => '{}',
    };
  }
  return ctx;
}
