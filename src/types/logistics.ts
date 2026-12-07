export type ServiceCode = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export interface LogisticsServiceItem {
  code: ServiceCode;
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface DestinationNode {
  id: string;
  name: string;
  regionLabel: string;
  type: 'hub' | 'national' | 'international';
  summary: string;
  modes: string[];
  x: number;
  y: number;
}

export interface QuoteFormData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceType: string;
  originCity: string;
  destinationCity: string;
  cargoNature: string;
  estimatedWeightVolume: string;
  preferredPickupDate: string;
  additionalDescription: string;
}

export interface SubmissionApiResponse {
  ok: boolean;
  referenceId: string;
  mode: 'relayed' | 'pending_mailer_config';
  receivedAt: string;
  message: string;
  errors?: Record<string, string>;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface TrackingEventMilestone {
  timestamp: string;
  location: string;
  description: string;
  stage: string;
}

export interface TrackingApiResponse {
  ok: boolean;
  connected: boolean;
  status: 'api_not_configured' | 'found' | 'not_found' | 'invalid_format' | 'provider_error';
  trackingNumber: string;
  message: string;
  shipment?: {
    currentStatus: string;
    origin?: string;
    destination?: string;
    service?: string;
    updatedAt?: string;
    milestones: TrackingEventMilestone[];
  };
}

export type LegalModalType = 'mentions' | 'confidentialite' | null;

export type GalleryCategory =
  | 'Tout'
  | 'Transport routier'
  | 'Transport maritime'
  | 'Transport aérien'
  | 'Transit & Entreposage';

export interface GalleryPhotoItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'Tout'>;
  linkedService: string;
  axisLabel: string;
  aspectClass: string;
  image: string;
  alt: string;
}

export interface CarouselSlideItem {
  id: string;
  index: string;
  mode: string;
  corridor: string;
  title: string;
  description: string;
  linkedService: string;
  image: string;
  alt: string;
}


