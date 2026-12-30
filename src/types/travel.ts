export type Region = 'Europe' | 'Asia' | 'Middle East' | 'Americas' | 'Tropical Islands';

export type TravelTheme = 'Luxury' | 'Cultural' | 'Family' | 'Honeymoon' | 'Adventure';

export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: Region;
  tagline: string;
  description: string;
  heroImage: string;
  gallery: string[];
  startingPrice: number;
  duration: string;
  bestSeason: string;
  currency: string;
  visaInfo: string;
  highlights: string[];
  topAttractions: { name: string; description: string }[];
  isFeatured?: boolean;
  bentoSpan?: 'featured' | 'standard' | 'tall' | 'wide';
  rating: number;
  reviewsCount: number;
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  description: string;
  meals: string[];
  hotel: string;
  activities: string[];
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  destinationId: string;
  destinationName: string;
  country: string;
  region: Region;
  durationDays: number;
  durationNights: number;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  travelTheme: TravelTheme;
  hotelRating: number;
  flightIncluded: boolean;
  heroImage: string;
  gallery: string[];
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
  availableMonths: string[];
  badgeText?: string;
  isBestseller?: boolean;
  rating: number;
  reviewsCount: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  packageTitle: string;
  rating: number;
  travelDate: string;
  quote: string;
}

export type InquiryStatus = 'New' | 'Contacted' | 'Quoted' | 'Confirmed' | 'Archived';

export interface InquiryRecord extends InquiryFormData {
  id: string;
  referenceId: string;
  status: InquiryStatus;
  createdAt: string;
  source: 'quote-drawer' | 'contact-page';
  internalNotes?: string;
}

export interface InquiryFormData {
  packageId?: string;
  packageName?: string;
  destination?: string;
  fullName: string;
  email: string;
  phone: string;
  travelersAdults: number;
  travelersChildren: number;
  travelDate: string;
  departureCity: string;
  hotelPreference: '4-Star' | '5-Star Luxury' | 'Boutique Villa';
  specialRequests?: string;
}

