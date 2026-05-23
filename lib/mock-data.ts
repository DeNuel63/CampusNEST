import type {
  Booking,
  ChatThreadPreview,
  Hostel,
  LandlordProfile,
  RoommateRequest,
  Transaction
} from "@/types";
import {
  calculateLandlordPayout,
  calculatePlatformFee,
  calculateStudentTotal
} from "@/lib/utils";

export const landlords: LandlordProfile[] = [
  {
    id: "landlord-1",
    role: "landlord",
    fullName: "Grace Adeniyi",
    email: "grace@sunrisehomes.test",
    phone: "+234 801 555 0120",
    businessName: "Sunrise Homes",
    approved: true,
    responseTime: "Usually replies in 12 min",
    isActive: true,
    verified: true,
    flutterwaveSubaccountId: "RS_4389SUNRISE"
  },
  {
    id: "landlord-2",
    role: "landlord",
    fullName: "Musa Ibrahim",
    email: "musa@greenview.test",
    phone: "+234 802 555 0144",
    businessName: "Greenview Apartments",
    approved: true,
    responseTime: "Usually replies in 25 min",
    isActive: true,
    verified: true,
    flutterwaveSubaccountId: "RS_8812GREEN"
  },
  {
    id: "landlord-3",
    role: "landlord",
    fullName: "Ifeoma Okonkwo",
    email: "ifeoma@cedar.test",
    phone: "+234 803 555 0168",
    businessName: "Cedar Lodge",
    approved: false,
    responseTime: "Pending approval",
    isActive: true,
    verified: false
  }
];

export const hostels: Hostel[] = [
  {
    id: "sunrise-court",
    landlordId: "landlord-1",
    name: "Sunrise Court",
    description:
      "A quiet student-focused hostel with steady water, prepaid electricity meters, and guarded access. Best for students who want a calm walkable place near lecture halls.",
    address: "12 Campus Gate Road, Akoka",
    distanceKm: 0.7,
    genderPolicy: "mixed",
    amenities: ["Water", "Electricity", "Security", "Wi-Fi", "Study room"],
    terms:
      "Rent covers one academic year. Students must keep shared spaces clean, report maintenance issues promptly, and accept quiet hours from 10pm to 6am.",
    basePrice: 500000,
    isActive: true,
    isApproved: true,
    createdAt: "2026-04-10T09:00:00.000Z",
    landlord: landlords[0],
    units: [
      {
        id: "sunrise-single",
        hostelId: "sunrise-court",
        unitType: "Single room",
        totalUnits: 18,
        availableUnits: 5
      },
      {
        id: "sunrise-shared",
        hostelId: "sunrise-court",
        unitType: "Shared room",
        totalUnits: 12,
        availableUnits: 4
      }
    ],
    media: [
      {
        id: "sunrise-img-1",
        hostelId: "sunrise-court",
        mediaType: "image",
        url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
        alt: "Bright furnished student room",
        displayOrder: 0
      },
      {
        id: "sunrise-img-2",
        hostelId: "sunrise-court",
        mediaType: "image",
        url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
        alt: "Shared lounge in hostel",
        displayOrder: 1
      }
    ]
  },
  {
    id: "greenview-residence",
    landlordId: "landlord-2",
    name: "Greenview Residence",
    description:
      "Self-contained units with private bathrooms, backup power in common areas, and fast access to the faculty bus stop.",
    address: "4 Medical Road, Yaba",
    distanceKm: 1.4,
    genderPolicy: "female",
    amenities: ["Water", "Security", "Private bathroom", "Generator", "Laundry"],
    terms:
      "Female students only. Rent is annual. Visitors must sign in with security, and overnight guests require caretaker approval.",
    basePrice: 650000,
    isActive: true,
    isApproved: true,
    createdAt: "2026-04-29T12:30:00.000Z",
    landlord: landlords[1],
    units: [
      {
        id: "greenview-self",
        hostelId: "greenview-residence",
        unitType: "Self-contain",
        totalUnits: 10,
        availableUnits: 2
      }
    ],
    media: [
      {
        id: "greenview-img-1",
        hostelId: "greenview-residence",
        mediaType: "image",
        url: "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=1200&q=80",
        alt: "Clean self-contained student apartment",
        displayOrder: 0
      },
      {
        id: "greenview-img-2",
        hostelId: "greenview-residence",
        mediaType: "image",
        url: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80",
        alt: "Compact student apartment interior",
        displayOrder: 1
      }
    ]
  },
  {
    id: "cedar-lodge",
    landlordId: "landlord-3",
    name: "Cedar Lodge",
    description:
      "Affordable shared rooms near the science complex with a resident caretaker and flexible move-in dates.",
    address: "29 Science Avenue, Bariga",
    distanceKm: 2.1,
    genderPolicy: "male",
    amenities: ["Water", "Security", "Kitchen", "Reading desk"],
    terms:
      "Male students only. Rent excludes personal electricity token. Damage to fixtures is deducted from caution fee.",
    basePrice: 360000,
    isActive: true,
    isApproved: true,
    createdAt: "2026-03-18T15:15:00.000Z",
    landlord: { ...landlords[2], approved: true, verified: true, responseTime: "Usually replies in 1 hr" },
    units: [
      {
        id: "cedar-shared",
        hostelId: "cedar-lodge",
        unitType: "Shared room",
        totalUnits: 20,
        availableUnits: 0
      }
    ],
    media: [
      {
        id: "cedar-img-1",
        hostelId: "cedar-lodge",
        mediaType: "image",
        url: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
        alt: "Student hostel room with multiple beds",
        displayOrder: 0
      }
    ]
  },
  {
    id: "maple-hall",
    landlordId: "landlord-1",
    name: "Maple Hall",
    description:
      "Modern rooms with controlled access, neat corridors, and a small study lounge for residents.",
    address: "8 Library Close, Akoka",
    distanceKm: 0.4,
    genderPolicy: "mixed",
    amenities: ["Wi-Fi", "Security", "Study room", "Water", "CCTV"],
    terms:
      "Students must present valid school ID before move-in. Booking is confirmed only after successful app payment or landlord-confirmed offline payment.",
    basePrice: 580000,
    isActive: true,
    isApproved: true,
    createdAt: "2026-05-02T10:45:00.000Z",
    landlord: landlords[0],
    units: [
      {
        id: "maple-single",
        hostelId: "maple-hall",
        unitType: "Single room",
        totalUnits: 14,
        availableUnits: 6
      }
    ],
    media: [
      {
        id: "maple-img-1",
        hostelId: "maple-hall",
        mediaType: "image",
        url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
        alt: "Modern bedroom with study desk",
        displayOrder: 0
      }
    ]
  }
];

export const roommateRequests: RoommateRequest[] = [
  {
    id: "roommate-1",
    studentId: "student-1",
    studentFirstName: "Tomi",
    hostelId: "sunrise-court",
    hostelName: "Sunrise Court",
    gender: "female",
    age: 20,
    university: "University of Lagos",
    course: "Mass Communication",
    sleepSchedule: "early_bird",
    noisePreference: "quiet",
    cleanliness: "very_tidy",
    bio: "Looking for someone calm, tidy, and okay with weekday study nights.",
    status: "active",
    createdAt: "2026-05-08T08:00:00.000Z"
  },
  {
    id: "roommate-2",
    studentId: "student-2",
    studentFirstName: "Daniel",
    hostelId: "cedar-lodge",
    hostelName: "Cedar Lodge",
    gender: "male",
    age: 22,
    university: "University of Lagos",
    course: "Computer Science",
    sleepSchedule: "night_owl",
    noisePreference: "social",
    cleanliness: "average",
    bio: "Prefer a roommate who is friendly, respectful, and comfortable with late coding sessions.",
    status: "active",
    createdAt: "2026-05-11T16:00:00.000Z"
  }
];

export const bookings: Booking[] = [
  {
    id: "booking-1",
    studentName: "Ada Balogun",
    hostelName: "Sunrise Court",
    unitType: "Single room",
    paymentMode: "online",
    status: "confirmed",
    baseAmount: 500000,
    platformFee: calculatePlatformFee(500000),
    totalAmount: calculateStudentTotal(500000),
    createdAt: "2026-05-05T11:15:00.000Z",
    paymentStatus: "successful",
    receiptUrl: "/api/receipts/booking-1"
  },
  {
    id: "booking-2",
    studentName: "Kelechi Nwosu",
    hostelName: "Greenview Residence",
    unitType: "Self-contain",
    paymentMode: "offline",
    status: "pending",
    baseAmount: 650000,
    platformFee: calculatePlatformFee(650000),
    totalAmount: calculateStudentTotal(650000),
    createdAt: "2026-05-12T14:25:00.000Z",
    paymentStatus: "pending"
  }
];

export const transactions: Transaction[] = bookings.map((booking, index) => ({
  id: `txn-${index + 1}`,
  studentName: booking.studentName,
  landlordName: index === 0 ? "Grace Adeniyi" : "Musa Ibrahim",
  hostelName: booking.hostelName,
  amountPaid: booking.totalAmount,
  platformFee: booking.platformFee,
  landlordPayout: calculateLandlordPayout(booking.totalAmount),
  status: booking.paymentStatus,
  paymentMode: booking.paymentMode,
  createdAt: booking.createdAt
}));

export const chatThreads: ChatThreadPreview[] = [
  {
    id: "thread-1",
    hostelName: "Sunrise Court",
    participantName: "Grace Adeniyi",
    lastMessage: "Yes, the shared unit is still available for inspection on Saturday.",
    unreadCount: 2,
    updatedAt: "2026-05-15T09:15:00.000Z"
  },
  {
    id: "thread-2",
    hostelName: "Greenview Residence",
    participantName: "Musa Ibrahim",
    lastMessage: "Please upload your school ID before offline confirmation.",
    unreadCount: 0,
    updatedAt: "2026-05-14T18:40:00.000Z"
  }
];

export function getHostelById(id: string) {
  return hostels.find((hostel) => hostel.id === id);
}
