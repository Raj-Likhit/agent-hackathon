import { BusinessDomain } from './domain-config';

export type Confidence = 'HIGH' | 'MEDIUM' | 'LOW';

export interface BusinessProfile {
  name: string;
  tagline: string;
  type: string;
  domain: BusinessDomain;
  location: string;
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  paymentMethods: string;
  certifications: string[];
  taxNote: string;
  ageGroup: string;
  logoPlaceholder: string;
  brandColors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

export interface ItineraryDay {
  day: number;
  title: string;
  detail: string;
  distanceKm?: string;
  durationHrs?: string;
  altitude?: string;
}

export interface CarryList {
  footwear: string[];
  clothing: string[];
  gear: string[];
  hygiene: string[];
  documents: string[];
  misc: string[];
}

export interface ServiceListing {
  id: string;
  name: string;
  type: string;
  shortDescription: string;
  durationLabel: string;
  difficulty: string;
  price: number;
  priceLabel: string;
  currency: string;
  emiAvailable: boolean;
  startLocation: string;
  endLocation: string;
  maxAltitude: string;
  totalDistance: string;
  bestTime: string;
  ageGroup: string;
  startTime: string;
  endTime: string;
  bookingUrl: string;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  carryList: CarryList;
  tags: string[];
  confidence: Record<string, Confidence>;
}

export interface NexusCoreData {
  business: BusinessProfile;
  services: ServiceListing[];
  universalInclusions: string[];
  universalExclusions: string[];
}
