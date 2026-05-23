export type UserRole = "student" | "landlord" | "admin";

export type GenderPolicy = "male" | "female" | "mixed";

export type UnitType = "Single room" | "Shared room" | "Self-contain";

export type PaymentMode = "online" | "offline";

export type PaymentStatus = "pending" | "successful" | "failed";

export type BookingStatus = "pending" | "confirmed" | "cancelled";

export type RoommateGender = "male" | "female" | "no_preference";

export type SleepSchedule = "early_bird" | "night_owl" | "flexible";

export type NoisePreference = "quiet" | "social" | "no_preference";

export type Cleanliness = "very_tidy" | "average" | "relaxed";

export type Profile = {
  id: string;
  role: UserRole;
  fullName: string;
  email: string;
  phone?: string;
  university?: string;
  course?: string;
  isActive: boolean;
  verified: boolean;
};

export type LandlordProfile = Profile & {
  role: "landlord";
  businessName: string;
  approved: boolean;
  responseTime: string;
  flutterwaveSubaccountId?: string;
};

export type HostelUnit = {
  id: string;
  hostelId: string;
  unitType: UnitType;
  totalUnits: number;
  availableUnits: number;
};

export type HostelMedia = {
  id: string;
  hostelId: string;
  mediaType: "image" | "video";
  url: string;
  alt: string;
  displayOrder: number;
};

export type Hostel = {
  id: string;
  landlordId: string;
  name: string;
  description: string;
  address: string;
  distanceKm: number;
  genderPolicy: GenderPolicy;
  amenities: string[];
  terms: string;
  basePrice: number;
  isActive: boolean;
  isApproved: boolean;
  createdAt: string;
  landlord: LandlordProfile;
  units: HostelUnit[];
  media: HostelMedia[];
};

export type RoommateRequest = {
  id: string;
  studentId: string;
  studentFirstName: string;
  hostelId: string;
  hostelName: string;
  gender: RoommateGender;
  age: number;
  university: string;
  course: string;
  sleepSchedule: SleepSchedule;
  noisePreference: NoisePreference;
  cleanliness: Cleanliness;
  bio: string;
  status: "active" | "matched" | "cancelled";
  createdAt: string;
};

export type Booking = {
  id: string;
  studentName: string;
  hostelName: string;
  unitType: UnitType;
  paymentMode: PaymentMode;
  status: BookingStatus;
  baseAmount: number;
  platformFee: number;
  totalAmount: number;
  createdAt: string;
  paymentStatus: PaymentStatus;
  receiptUrl?: string;
};

export type Transaction = {
  id: string;
  studentName: string;
  landlordName: string;
  hostelName: string;
  amountPaid: number;
  platformFee: number;
  landlordPayout: number;
  status: PaymentStatus;
  paymentMode: PaymentMode;
  createdAt: string;
};

export type ChatThreadPreview = {
  id: string;
  hostelName: string;
  participantName: string;
  lastMessage: string;
  unreadCount: number;
  updatedAt: string;
};
