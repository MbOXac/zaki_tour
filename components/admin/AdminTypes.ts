import type { DifficultyLevel, SeasonKey } from "@/lib/readiness";
import type { ContactPreference, CustomTripSpec } from "@/lib/mailer";
import type { Locale } from "@/lib/i18n/config";

export interface AdminItineraryStep {
  step: string;
  title: string;
  detail: string;
}

export interface AdminExcursionLocaleFields {
  title: string;
  duration: string;
  location: string;
  groupType: string;
  difficulty: string;
  overnightStyle: string;
  summary: string;
  highlights: string[];
  itinerary: AdminItineraryStep[];
  included: string[];
  excluded: string[];
  goodToKnow: string[];
  gearChecklist: string[];
}

export type AdminExcursionLocalizedMap = Record<
  Locale,
  AdminExcursionLocaleFields
>;

export type InquiryStatus = "new" | "contacted" | "confirmed" | "archived";
export type BookingStatus =
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface AdminInquiry {
  id: string;
  reference: string;
  fullName: string;
  email: string;
  phone?: string;
  category: string;
  excursionTitle?: string | null;
  preferredDate?: string;
  travelers: number;
  message?: string;
  status: InquiryStatus;
  source?: string;
  preferredContactMethod?: ContactPreference;
  customTripSpec?: CustomTripSpec;
  notes?: string;
  bookingCode?: string;
  createdAt: string;
}

export interface AdminBooking {
  id: string;
  code: string;
  pin?: string;
  travelerName: string;
  email?: string;
  phone?: string;
  excursionTitle: string;
  category: string;
  startDate: string;
  endDate?: string;
  travelers: number;
  assignedGuide?: string;
  totalEur: number;
  depositEur: number;
  spentEur: number;
  status: BookingStatus;
  notes?: string;
  createdAt: string;
}

export interface AdminExcursion {
  id: string;
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  duration: string;
  location: string;
  groupType: string;
  difficulty: string;
  difficultyLevel?: DifficultyLevel;
  overnightStyle?: string;
  maxAltitudeMeters?: number;
  bestSeasons?: SeasonKey[];
  gearChecklist?: string[];
  priceEur: number;
  groupDiscountStepEur?: number;
  soloSupplementEur?: number;
  image: string;
  galleryImages?: string[];
  summary: string;
  highlights: string[];
  itinerary?: AdminItineraryStep[];
  included?: string[];
  excluded?: string[];
  goodToKnow?: string[];
  localized?: AdminExcursionLocalizedMap;
  active: boolean;
  featured: boolean;
  order: number;
}

export interface AdminTeamMember {
  id: string;
  name: string;
  role: string;
  phone: string;
  languages: string;
  dailyRateEur: number;
  region: string;
  photo?: string;
  active: boolean;
}

export interface AdminExpense {
  id: string;
  label: string;
  category: string;
  amountEur: number;
  bookingCode?: string | null;
  date: string;
  notes?: string;
}

export interface AdminTestimonial {
  id: string;
  author: string;
  country: string;
  tourTaken: string;
  rating: number;
  quote: string;
  dateLabel: string;
  published: boolean;
  verifiedBookingCode?: string;
  source?: string;
}
