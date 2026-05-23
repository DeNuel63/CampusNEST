# HostelConnect — Full Project Specification

> A web-based hostel broker platform connecting university students to verified landlords/caretakers. Students find, compare, and book hostels; landlords manage listings and receive payments; the platform owner earns a 10% fee on every transaction.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [User Roles](#2-user-roles)
3. [Core Features](#3-core-features)
4. [Feature: Favorites & Comparison](#4-feature-favorites--comparison)
5. [Feature: Roommate Matching](#5-feature-roommate-matching)
6. [Revenue Model](#6-revenue-model)
7. [Tech Stack](#7-tech-stack)
8. [Project Structure](#8-project-structure)
9. [Database Schema](#9-database-schema)
10. [Authentication & Verification](#10-authentication--verification)
11. [Payment Integration](#11-payment-integration)
12. [Real-Time Features](#12-real-time-features)
13. [Media Handling](#13-media-handling)
14. [Design System](#14-design-system)
15. [Page & Route Map](#15-page--route-map)
16. [API Route Map](#16-api-route-map)
17. [Environment Variables](#17-environment-variables)
18. [Build & Run Instructions](#18-build--run-instructions)
19. [Key Business Rules](#19-key-business-rules)
20. [Out of Scope (v1)](#20-out-of-scope-v1)

---

## 1. Project Overview

**App name:** HostelConnect  
**Platform:** Web only (responsive — must work on mobile browsers)  
**Launch scope:** Single university / city  
**Language:** English only  
**Primary users:** University students looking for hostels near their campus  
**Secondary users:** Verified landlords and caretakers who manage hostel units  
**Admin:** Single super-admin (the platform owner)

The platform does NOT own any hostels. It is a marketplace/broker. All hostel data, media, and availability are managed by landlords. The platform's role is to connect students with landlords, facilitate safe transactions, and take a 10% fee automatically on every payment.

---

## 2. User Roles

### 2.1 Student
- Registers with a university email address (must be verified via OTP or email link)
- Can browse all active hostel listings without logging in (read-only)
- Must be logged in to: save favorites, compare, message landlords, request roommates, or pay
- Cannot post listings

### 2.2 Landlord / Caretaker
- Applies to join the platform by filling a registration form
- Account is **pending** until the admin approves it
- Once approved, can create and manage hostel listings
- Receives payouts via Flutterwave (90% of each payment)
- Can chat with students who inquire about their listings

### 2.3 Admin (Platform Owner)
- Single admin account, created manually (no public registration for admin)
- Reviews and approves or rejects landlord applications
- Can deactivate any landlord or listing
- Can view all transactions, payments, and platform revenue
- Cannot impersonate users, but can view all user data

---

## 3. Core Features

### 3.1 Student — Browse & Search
- Landing page shows all active hostel listings as cards
- Filter by: price range, distance from university, gender policy (male/female/mixed), amenities
- Sort by: price (low to high / high to low), newest, available units
- Each listing card shows: hostel name, thumbnail image, price per unit (with 10% fee included), units available, distance from campus, gender policy badge
- Listings with zero units available are shown as "Fully Booked" and cannot be booked but can be saved to favorites

### 3.2 Hostel Listing Detail Page
- Full hostel name, address, description
- Photo gallery (multiple images, swipeable)
- Video player (one or more videos uploaded by the landlord)
- Unit breakdown: how many units total, how many remaining, unit types (single/shared/self-contain)
- Price per unit (landlord's base price + 10% platform fee clearly shown)
- Terms & Conditions set by the landlord (student must scroll and accept before booking)
- Amenities list (water, electricity, security, Wi-Fi, etc.)
- Landlord profile snippet (name, response time, verified badge)
- "Message Landlord" button (opens in-app chat)
- "Book This Unit" button (proceeds to payment flow)
- "Save to Favorites" heart icon

### 3.3 In-App Messaging
- Students initiate chat from a listing page
- Landlords can reply from their dashboard
- One chat thread per student per hostel
- Messages are real-time (Supabase Realtime)
- No file attachments in v1 — text only
- Landlords see all their active conversations in a unified inbox

### 3.4 Booking & Payment
- Two payment modes available:
  - **In-app payment:** Student pays through Flutterwave directly in the browser
  - **Offline payment:** Student marks payment as "paid offline" — landlord must confirm receipt
- On successful in-app payment:
  - Receipt is automatically generated and available for both student and landlord
  - Unit count for that hostel decreases by 1 in real time
  - Landlord receives a notification
- On offline payment confirmation (landlord confirms):
  - Receipt is generated
  - Unit count decreases by 1

### 3.5 Receipts
- Auto-generated PDF receipt containing: student name, hostel name, unit type, amount paid, date, transaction reference, platform fee breakdown
- Accessible from student's booking history and landlord's payment records
- Receipts are immutable once generated

### 3.6 Landlord Dashboard
- Overview stats: total listings, total units, units booked, total revenue received
- Listing manager: create, edit, pause, or delete listings
- Unit availability updater: real-time toggle/counter per unit type
- Media uploader: drag-and-drop images and videos per listing
- T&Cs editor: rich text field per listing
- Inbox: all student conversations
- Payment history: all transactions with receipt links
- Payout summary: total earned (90% of payments)

### 3.7 Admin Dashboard
- Landlord applications queue: approve or reject with optional rejection note
- All landlords list: view, deactivate, reactivate
- All listings list: view, flag, deactivate
- All transactions: full log with amounts, fees, statuses
- Platform revenue summary: total 10% fees collected
- Student accounts: view, deactivate if needed

---

## 4. Feature: Favorites & Comparison

### 4.1 Favorites
- Every listing has a heart icon visible to logged-in students
- Clicking saves the listing to the student's favorites list
- Maximum **2 hostels** in favorites at any time
- If a student tries to add a 3rd, a modal appears: "You already have 2 favorites. Remove one to add this hostel." — they pick which to swap out
- Favorites persist across sessions (stored in database, not localStorage)
- Accessible via a "Favorites" link in the student nav

### 4.2 Comparison
- On the Favorites page, if 2 hostels are saved, a "Compare" button appears
- Clicking opens a side-by-side comparison view with these fields per hostel:
  - Hostel name
  - Price per unit (with fee)
  - Units available
  - Distance from campus
  - Gender policy
  - Amenities (checkmarks)
  - Terms & Conditions summary (first 100 characters + "View full")
  - Rating (if implemented)
- From the comparison view, student can click "Book" on either hostel directly

---

## 5. Feature: Roommate Matching

### 5.1 Posting a Roommate Request
- Student opens a hostel listing and clicks "Find a Roommate for This Hostel"
- They fill a roommate request form with:
  - **Gender** (Male / Female / No preference)
  - **Age**
  - **University and course of study**
  - **Sleep schedule** (Early bird / Night owl / Flexible)
  - **Noise preference** (Quiet / Social / No preference)
  - **Cleanliness level** (Very tidy / Average / Relaxed)
  - **Short bio** (max 200 characters)
- The request is linked to the specific hostel listing
- Request is visible to all verified students on the platform

### 5.2 Browsing Roommate Requests
- A "Find a Roommate" section/page lists all active roommate requests
- Filterable by: hostel, gender, university
- Each card shows: requester's first name, gender, age, course, hostel name, bio snippet
- Full profile shown on click (no contact info until matched)

### 5.3 Matching Flow (Mutual Acceptance)
- Student B clicks "I'm Interested" on Student A's request
- Student B's profile is shared with Student A (notification sent)
- Student A reviews Student B's profile and clicks "Accept" or "Decline"
- If **Accept**: Student B is notified and must confirm the match ("Confirm Roommate")
- Once **both accept**: the in-app chat is unlocked between A and B
- Contact details (phone, email) are **never shared** — all communication is in-app chat only
- If Student A **Declines**: Student B is notified, request remains active for others

### 5.4 Rent Split Logic
- Rent is always **split equally** between matched roommates
- Example: Unit costs ₦60,000 → platform adds 10% → total ₦66,000 → each roommate pays ₦33,000
- Each roommate pays their share independently via the app
- Each payment generates its own receipt
- Landlord receives 90% of total (₦54,000) once both payments are confirmed
- If one roommate does not pay within 48 hours of the other paying, the landlord is notified and the booking is flagged for manual resolution

### 5.5 Roommate Request Rules
- A student can only have one active roommate request at a time
- Once matched, the request is removed from the public listing
- A student can cancel their request at any time (if not yet matched)
- Matched roommates can "unmatch" before payment — this reopens the original request

---

## 6. Revenue Model

- Every hostel listing shows the landlord's base price
- The platform **adds 10% on top** of the base price — this is what the student sees and pays
- Example: Landlord sets ₦50,000/month → Student pays ₦55,000 → Landlord receives ₦50,000 → Platform keeps ₦5,000
- For roommate splits: the 10% is calculated on the total unit price, then split equally
- Flutterwave handles the payment split automatically using its split payment feature
- The admin dashboard shows total platform revenue (cumulative 10% fees collected)

---

## 7. Tech Stack

| Layer | Technology | Reason |
|---|---|---|
| Frontend framework | Next.js 14 (App Router) | SSR, file-based routing, React ecosystem |
| Styling | Tailwind CSS | Utility-first, rapid UI development |
| UI components | shadcn/ui | Accessible, unstyled base components |
| Backend / DB | Supabase | PostgreSQL + Auth + Realtime + Storage in one |
| ORM | Supabase JS client (direct) | No extra ORM needed with Supabase |
| Authentication | Supabase Auth | Email OTP for students, email/password for landlords & admin |
| Payments | Flutterwave | Nigerian market, split payments, Naira support |
| Media storage | Cloudinary | Auto image optimization, video transcoding |
| Real-time | Supabase Realtime | Live unit count updates, live chat |
| Receipts | pdf-lib or @react-pdf/renderer | Generate PDF receipts server-side |
| Deployment | Vercel | Native Next.js hosting |
| Email | Resend (or Supabase SMTP) | Transactional emails (OTP, notifications) |

---

## 8. Project Structure

```
hostelconnect/
├── app/
│   ├── (public)/                  # No auth required
│   │   ├── page.tsx               # Homepage / listing browse
│   │   ├── hostels/
│   │   │   └── [id]/page.tsx      # Hostel detail page
│   │   └── roommates/page.tsx     # Browse roommate requests
│   ├── (student)/                 # Student auth required
│   │   ├── favorites/page.tsx
│   │   ├── compare/page.tsx
│   │   ├── bookings/page.tsx
│   │   ├── chat/page.tsx
│   │   ├── chat/[threadId]/page.tsx
│   │   └── roommates/
│   │       ├── my-request/page.tsx
│   │       └── matches/page.tsx
│   ├── (landlord)/                # Landlord auth + approved required
│   │   ├── dashboard/page.tsx
│   │   ├── listings/page.tsx
│   │   ├── listings/new/page.tsx
│   │   ├── listings/[id]/edit/page.tsx
│   │   ├── inbox/page.tsx
│   │   └── payments/page.tsx
│   ├── (admin)/                   # Admin auth required
│   │   ├── dashboard/page.tsx
│   │   ├── landlords/page.tsx
│   │   ├── listings/page.tsx
│   │   └── transactions/page.tsx
│   └── api/
│       ├── auth/
│       ├── hostels/
│       ├── bookings/
│       ├── payments/
│       │   └── webhook/route.ts   # Flutterwave webhook
│       ├── chat/
│       ├── roommates/
│       ├── favorites/
│       ├── receipts/
│       └── admin/
├── components/
│   ├── ui/                        # shadcn/ui base components
│   ├── hostel/
│   │   ├── HostelCard.tsx
│   │   ├── HostelGallery.tsx
│   │   ├── HostelFilters.tsx
│   │   └── CompareView.tsx
│   ├── roommate/
│   │   ├── RoommateCard.tsx
│   │   ├── RoommateRequestForm.tsx
│   │   └── MatchFlow.tsx
│   ├── chat/
│   │   ├── ChatThread.tsx
│   │   └── ChatMessage.tsx
│   ├── payment/
│   │   ├── PaymentModal.tsx
│   │   └── ReceiptView.tsx
│   └── shared/
│       ├── Navbar.tsx
│       ├── Footer.tsx
│       └── AuthGuard.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts              # Browser client
│   │   └── server.ts              # Server client
│   ├── flutterwave.ts
│   ├── cloudinary.ts
│   └── utils.ts
├── hooks/
│   ├── useAuth.ts
│   ├── useRealtime.ts
│   └── useFavorites.ts
├── types/
│   └── index.ts                   # All TypeScript types/interfaces
├── middleware.ts                  # Route protection
└── .env.local                     # Environment variables
```

---

## 9. Database Schema

All tables live in Supabase (PostgreSQL). Use Row Level Security (RLS) on all tables.

### profiles
Extends Supabase auth.users. Created automatically on signup via trigger.
```sql
id               uuid PRIMARY KEY REFERENCES auth.users(id)
role             text NOT NULL CHECK (role IN ('student', 'landlord', 'admin'))
full_name        text NOT NULL
phone            text
university       text                        -- students only
course           text                        -- students only
created_at       timestamptz DEFAULT now()
is_active        boolean DEFAULT true
```

### landlord_applications
```sql
id               uuid PRIMARY KEY DEFAULT gen_random_uuid()
user_id          uuid REFERENCES profiles(id)
business_name    text NOT NULL
address          text NOT NULL
id_document_url  text                        -- uploaded ID scan
status           text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected'))
rejection_note   text
reviewed_at      timestamptz
reviewed_by      uuid REFERENCES profiles(id)
created_at       timestamptz DEFAULT now()
```

### hostels
```sql
id               uuid PRIMARY KEY DEFAULT gen_random_uuid()
landlord_id      uuid REFERENCES profiles(id)
name             text NOT NULL
description      text
address          text NOT NULL
latitude         numeric
longitude        numeric
distance_km      numeric                     -- distance from university campus
gender_policy    text CHECK (gender_policy IN ('male', 'female', 'mixed'))
amenities        text[]                      -- e.g. ['wifi', 'security', 'water']
terms            text                        -- landlord's T&Cs (rich text / markdown)
base_price       numeric NOT NULL            -- landlord's price WITHOUT platform fee
is_active        boolean DEFAULT true
is_approved      boolean DEFAULT false       -- admin must approve new listings
created_at       timestamptz DEFAULT now()
updated_at       timestamptz DEFAULT now()
```

### hostel_units
```sql
id               uuid PRIMARY KEY DEFAULT gen_random_uuid()
hostel_id        uuid REFERENCES hostels(id) ON DELETE CASCADE
unit_type        text NOT NULL               -- e.g. 'Single room', 'Self-contain'
total_units      integer NOT NULL
available_units  integer NOT NULL
created_at       timestamptz DEFAULT now()
```

### hostel_media
```sql
id               uuid PRIMARY KEY DEFAULT gen_random_uuid()
hostel_id        uuid REFERENCES hostels(id) ON DELETE CASCADE
media_type       text CHECK (media_type IN ('image', 'video'))
url              text NOT NULL               -- Cloudinary URL
display_order    integer DEFAULT 0
created_at       timestamptz DEFAULT now()
```

### favorites
```sql
id               uuid PRIMARY KEY DEFAULT gen_random_uuid()
student_id       uuid REFERENCES profiles(id)
hostel_id        uuid REFERENCES hostels(id)
created_at       timestamptz DEFAULT now()
UNIQUE(student_id, hostel_id)
-- Max 2 per student enforced at application level and via DB trigger
```

### bookings
```sql
id               uuid PRIMARY KEY DEFAULT gen_random_uuid()
student_id       uuid REFERENCES profiles(id)
hostel_id        uuid REFERENCES hostels(id)
unit_id          uuid REFERENCES hostel_units(id)
roommate_match_id uuid REFERENCES roommate_matches(id)  -- null if booking solo
payment_mode     text CHECK (payment_mode IN ('online', 'offline'))
status           text DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled'))
base_amount      numeric NOT NULL            -- landlord's price
platform_fee     numeric NOT NULL            -- 10% of base_amount
total_amount     numeric NOT NULL            -- base + fee
created_at       timestamptz DEFAULT now()
```

### payments
```sql
id               uuid PRIMARY KEY DEFAULT gen_random_uuid()
booking_id       uuid REFERENCES bookings(id)
student_id       uuid REFERENCES profiles(id)
flutterwave_ref  text UNIQUE
amount_paid      numeric NOT NULL
status           text DEFAULT 'pending' CHECK (status IN ('pending', 'successful', 'failed'))
payment_mode     text CHECK (payment_mode IN ('online', 'offline'))
offline_confirmed_by uuid REFERENCES profiles(id)  -- landlord who confirmed
paid_at          timestamptz
created_at       timestamptz DEFAULT now()
```

### receipts
```sql
id               uuid PRIMARY KEY DEFAULT gen_random_uuid()
payment_id       uuid REFERENCES payments(id)
booking_id       uuid REFERENCES bookings(id)
student_id       uuid REFERENCES profiles(id)
landlord_id      uuid REFERENCES profiles(id)
receipt_url      text NOT NULL               -- PDF stored in Supabase Storage
generated_at     timestamptz DEFAULT now()
```

### chat_threads
```sql
id               uuid PRIMARY KEY DEFAULT gen_random_uuid()
student_id       uuid REFERENCES profiles(id)
landlord_id      uuid REFERENCES profiles(id)
hostel_id        uuid REFERENCES hostels(id)
created_at       timestamptz DEFAULT now()
UNIQUE(student_id, landlord_id, hostel_id)
```

### chat_messages
```sql
id               uuid PRIMARY KEY DEFAULT gen_random_uuid()
thread_id        uuid REFERENCES chat_threads(id) ON DELETE CASCADE
sender_id        uuid REFERENCES profiles(id)
content          text NOT NULL
is_read          boolean DEFAULT false
created_at       timestamptz DEFAULT now()
```

### roommate_requests
```sql
id               uuid PRIMARY KEY DEFAULT gen_random_uuid()
student_id       uuid REFERENCES profiles(id)
hostel_id        uuid REFERENCES hostels(id)
gender           text CHECK (gender IN ('male', 'female', 'no_preference'))
age              integer
university       text
course           text
sleep_schedule   text CHECK (sleep_schedule IN ('early_bird', 'night_owl', 'flexible'))
noise_preference text CHECK (noise_preference IN ('quiet', 'social', 'no_preference'))
cleanliness      text CHECK (cleanliness IN ('very_tidy', 'average', 'relaxed'))
bio              text                        -- max 200 chars, enforced at app level
status           text DEFAULT 'active' CHECK (status IN ('active', 'matched', 'cancelled'))
created_at       timestamptz DEFAULT now()
```

### roommate_interests
```sql
id               uuid PRIMARY KEY DEFAULT gen_random_uuid()
request_id       uuid REFERENCES roommate_requests(id)
interested_student_id uuid REFERENCES profiles(id)
status           text DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined'))
created_at       timestamptz DEFAULT now()
UNIQUE(request_id, interested_student_id)
```

### roommate_matches
```sql
id               uuid PRIMARY KEY DEFAULT gen_random_uuid()
request_id       uuid REFERENCES roommate_requests(id)
student_a_id     uuid REFERENCES profiles(id)  -- original requester
student_b_id     uuid REFERENCES profiles(id)  -- matched student
hostel_id        uuid REFERENCES hostels(id)
status           text DEFAULT 'matched' CHECK (status IN ('matched', 'unmatched', 'booked'))
chat_thread_id   uuid REFERENCES chat_threads(id)  -- created on match
created_at       timestamptz DEFAULT now()
```

---

## 10. Authentication & Verification

### Student Signup
- Student enters: full name, university email (must end in a valid university domain or pass a basic email check), password
- Supabase sends a verification email with OTP or magic link
- On verification, profile is created with `role = 'student'`
- Student is redirected to homepage

### Landlord Signup
- Landlord enters: full name, email, phone, business/hostel name, address, uploads a government ID
- Account is created with `role = 'landlord'` and status `pending`
- Admin receives a notification of a new landlord application
- Landlord sees a "Your account is pending approval" screen after signup
- On admin approval: landlord receives an email and can now log in and create listings
- On admin rejection: landlord receives an email with the rejection note

### Admin Account
- Created manually in Supabase with `role = 'admin'`
- No public signup route for admin
- Logs in with email and password

### Route Protection (middleware.ts)
- `/student/*` routes → requires `role = 'student'` and verified email
- `/landlord/*` routes → requires `role = 'landlord'` and `status = 'approved'`
- `/admin/*` routes → requires `role = 'admin'`
- All other routes are public (read-only listing browse)

---

## 11. Payment Integration

**Provider:** Flutterwave  
**Currency:** NGN (Nigerian Naira)  
**Split:** 90% landlord, 10% platform

### In-App Payment Flow
1. Student clicks "Book This Unit" on a listing
2. App calculates: `total = base_price * 1.10`
3. A booking record is created with `status = 'pending'`
4. Flutterwave inline popup is initialized with the total amount and split config:
   - Subaccount: landlord's Flutterwave subaccount (90%)
   - Main account: platform account (10%)
5. On successful payment:
   - Flutterwave webhook fires → `/api/payments/webhook`
   - Payment record updated to `status = 'successful'`
   - Booking updated to `status = 'confirmed'`
   - `available_units` decremented by 1 in `hostel_units`
   - Receipt PDF is generated and stored
   - Both student and landlord receive an in-app and email notification
6. On failed payment:
   - Booking remains `pending`, student may retry

### Offline Payment Flow
1. Student clicks "Mark as Paid Offline" on booking
2. Booking created with `payment_mode = 'offline'`, `status = 'pending'`
3. Landlord sees a pending offline payment in their dashboard
4. Landlord clicks "Confirm Payment Received"
5. Payment record created with `status = 'successful'`, `offline_confirmed_by = landlord_id`
6. Same receipt and unit decrement flow as above

### Landlord Payout Setup
- Each landlord must create a Flutterwave account and provide their subaccount ID during onboarding (after admin approval)
- This subaccount ID is stored on their profile and used in all payment splits

### Flutterwave Webhook
- Endpoint: `POST /api/payments/webhook`
- Verifies Flutterwave signature header before processing
- Idempotent: checks if payment ref already exists before updating

---

## 12. Real-Time Features

All real-time features use **Supabase Realtime** (Postgres Changes).

| Event | Trigger | Who sees it |
|---|---|---|
| Unit count update | `hostel_units` row updated | All users viewing that listing |
| New chat message | `chat_messages` row inserted | Both parties in that thread |
| Roommate interest | `roommate_interests` row inserted | The request owner |
| Match accepted | `roommate_matches` row inserted | Both matched students |
| Payment confirmed | `payments` row updated | Student + landlord |

Subscribe on the client using Supabase Realtime channels. Unsubscribe on component unmount.

---

## 13. Media Handling

**Provider:** Cloudinary

### Image Upload (Landlord)
- Landlord drags and drops images in listing editor
- Frontend uploads directly to Cloudinary using an unsigned upload preset (or signed via a backend endpoint)
- Cloudinary returns a secure URL
- URL is saved to `hostel_media` table with `media_type = 'image'`
- Cloudinary auto-resizes images: listing card thumbnail → 400x300px, gallery → 1200x800px

### Video Upload (Landlord)
- Same flow as images
- Cloudinary handles video transcoding automatically
- Store the Cloudinary video URL in `hostel_media` with `media_type = 'video'`
- On the listing detail page, use a standard HTML5 `<video>` tag or Cloudinary's video player

### Constraints
- Images: max 10MB per file, max 10 images per listing
- Videos: max 100MB per file, max 2 videos per listing
- Accepted image formats: JPG, PNG, WEBP
- Accepted video formats: MP4, MOV

---

## 14. Design System

### 14.1 Color Palette

```
Primary:       #1B4FD8   (blue — main CTAs, links, active states)
Primary dark:  #1740B0   (hover state for primary)
Accent:        #F59E0B   (amber — highlights, badges, favorites heart)
Success:       #10B981   (green — confirmed, available, matched)
Danger:        #EF4444   (red — errors, fully booked, decline)
Warning:       #F97316   (orange — pending states)

Background:    #F8F9FA   (page background)
Surface:       #FFFFFF   (cards, modals, panels)
Border:        #E5E7EB   (all borders and dividers)

Text primary:  #111827   (headings, labels)
Text muted:    #6B7280   (subtitles, metadata)
Text disabled: #9CA3AF
```

### 14.2 Typography

```
Font family:   Inter (Google Fonts)
Fallback:      system-ui, sans-serif

Sizes:
  xs:   12px
  sm:   14px
  base: 16px
  lg:   18px
  xl:   20px
  2xl:  24px
  3xl:  30px

Weights:
  Regular: 400
  Medium:  500
  Semibold: 600
  Bold:    700

Line height: 1.6 for body, 1.2 for headings
```

### 14.3 Spacing

Use Tailwind's default spacing scale (4px base unit). Consistent padding:
- Cards: `p-4` (16px) on mobile, `p-6` (24px) on desktop
- Sections: `py-12` (48px) vertical padding
- Container max-width: `max-w-7xl mx-auto px-4`

### 14.4 Components

**Hostel Card**
- White surface, rounded-xl, subtle shadow (`shadow-sm`)
- Thumbnail image (16:9 ratio) at top
- Hostel name (semibold), price (bold primary color), units left badge
- Distance chip, gender policy badge
- Heart icon (top-right of image) for favorites
- Hover: slight scale up (`hover:scale-[1.02]`) with transition

**Badges**
- Available units: green background, green text
- Fully booked: red background, red text
- Pending: amber background, amber text
- Verified landlord: blue background, white text
- Gender: neutral gray

**Buttons**
- Primary: blue background, white text, rounded-lg
- Secondary: white background, blue border, blue text
- Destructive: red background, white text
- Ghost: no background, no border, colored text
- All buttons: `h-10` height, `px-4` padding, `text-sm font-medium`

**Forms**
- Label above input, always
- Input: white background, gray-300 border, rounded-md, focus ring in primary blue
- Error state: red border, red helper text below
- All inputs have placeholder text

**Modals**
- Centered overlay with dark backdrop
- Max width: `max-w-lg`
- Close button top-right
- Action buttons bottom-right, cancel button left

### 14.5 Layout

**Navigation (logged out)**
- Logo left, "Browse Hostels" | "Find a Roommate" | "Login" | "Register" right

**Navigation (student logged in)**
- Logo left, "Browse" | "Favorites" | "Roommates" | "My Bookings" | "Messages" | Profile avatar right

**Navigation (landlord logged in)**
- Logo left, "My Listings" | "Inbox" | "Payments" | Profile avatar right

**Navigation (admin logged in)**
- Logo left, "Landlords" | "Listings" | "Transactions" | Profile avatar right

**Footer**
- Simple: logo, tagline, links to About / Contact / Terms of Service / Privacy Policy

### 14.6 Responsive Breakpoints

```
Mobile:  < 768px   (1 column grid, stacked nav becomes hamburger menu)
Tablet:  768–1024px (2 column grid for listings)
Desktop: > 1024px  (3–4 column grid for listings)
```

---

## 15. Page & Route Map

```
/                             Homepage — browse all listings
/hostels/[id]                 Hostel detail page
/login                        Login page (shared, role detected after auth)
/register/student             Student registration
/register/landlord            Landlord registration form
/favorites                    Student's saved hostels (auth required)
/compare                      Side-by-side comparison (auth required)
/bookings                     Student's booking history (auth required)
/bookings/[id]                Single booking detail + receipt (auth required)
/chat                         Student's chat inbox (auth required)
/chat/[threadId]              Single chat thread (auth required)
/roommates                    Browse all roommate requests (public)
/roommates/post               Post a roommate request (student auth required)
/roommates/my-request         Manage your roommate request (student auth required)
/roommates/matches            Your roommate matches and chat (student auth required)

/landlord/dashboard           Landlord overview
/landlord/listings            Manage all listings
/landlord/listings/new        Create new listing
/landlord/listings/[id]/edit  Edit listing
/landlord/inbox               All student conversations
/landlord/payments            Payment history and payouts

/admin/dashboard              Admin overview
/admin/landlords              Landlord application queue + all landlords
/admin/listings               All listings
/admin/transactions           All transactions

/api/...                      API routes (see below)
```

---

## 16. API Route Map

```
POST   /api/auth/register/student
POST   /api/auth/register/landlord
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/verify-email

GET    /api/hostels                    list with filters
POST   /api/hostels                    create (landlord)
GET    /api/hostels/[id]               single hostel
PATCH  /api/hostels/[id]              update (landlord)
DELETE /api/hostels/[id]              deactivate (landlord/admin)

GET    /api/favorites                  student's favorites
POST   /api/favorites                  add to favorites
DELETE /api/favorites/[hostelId]       remove from favorites

POST   /api/bookings                   create booking
GET    /api/bookings                   student's bookings
GET    /api/bookings/[id]              single booking

POST   /api/payments/initiate          start Flutterwave payment
POST   /api/payments/webhook           Flutterwave webhook (public, verified by signature)
POST   /api/payments/offline-confirm   landlord confirms offline payment

GET    /api/receipts/[bookingId]       download receipt PDF

GET    /api/chat/threads               all threads for current user
POST   /api/chat/threads               create thread
GET    /api/chat/threads/[id]/messages
POST   /api/chat/threads/[id]/messages

GET    /api/roommates                  all active requests
POST   /api/roommates                  create request
DELETE /api/roommates/[id]             cancel request
POST   /api/roommates/[id]/interest    express interest
POST   /api/roommates/interest/[id]/respond  accept or decline
POST   /api/roommates/matches/[id]/confirm   mutual confirmation

GET    /api/admin/landlords            all landlords
PATCH  /api/admin/landlords/[id]       approve/reject/deactivate
GET    /api/admin/transactions         all transactions
GET    /api/admin/stats                platform revenue summary
```

---

## 17. Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Flutterwave
NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY=
FLUTTERWAVE_SECRET_KEY=
FLUTTERWAVE_WEBHOOK_HASH=
FLUTTERWAVE_PLATFORM_ACCOUNT_ID=

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=

# Email (Resend)
RESEND_API_KEY=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_UNIVERSITY_NAME=
NEXT_PUBLIC_CAMPUS_LATITUDE=
NEXT_PUBLIC_CAMPUS_LONGITUDE=
```

---

## 18. Build & Run Instructions

### Prerequisites
- Node.js 18+
- A Supabase project (free tier works)
- A Flutterwave account
- A Cloudinary account

### Setup

```bash
# Clone and install
git clone <repo-url>
cd hostelconnect
npm install

# Copy environment file
cp .env.example .env.local
# Fill in all values in .env.local

# Run Supabase migrations
# (Create all tables from schema above in Supabase SQL editor)
# Enable RLS on all tables
# Create the auth trigger for profiles table

# Run development server
npm run dev
```

### Supabase Setup Notes
- Enable Email Auth in Supabase dashboard
- Set up the `profiles` trigger: on new user insert in `auth.users`, insert into `profiles`
- Enable Realtime for tables: `hostel_units`, `chat_messages`, `roommate_interests`, `roommate_matches`, `payments`
- Create Storage bucket `receipts` (private) for generated PDFs

### Deployment (Vercel)
```bash
vercel --prod
# Add all .env.local variables to Vercel project settings
# Set Flutterwave webhook URL to: https://your-domain.com/api/payments/webhook
```

---

## 19. Key Business Rules

1. **10% fee is non-negotiable.** Never display the landlord's base price to the student — always show base + 10%. The breakdown can be shown at checkout.
2. **Landlords must be approved before listing.** No listing goes live without admin approval of the landlord account.
3. **Favorites cap is 2.** Enforced at both application and database level (DB trigger on insert).
4. **Roommate chat unlocks only after mutual acceptance.** Never show contact info — only in-app chat after match.
5. **Receipts are immutable.** Once generated, a receipt PDF cannot be edited.
6. **Unit count is the source of truth.** `available_units` in `hostel_units` is decremented atomically on payment confirmation to prevent race conditions (use a Supabase RPC function with `FOR UPDATE` lock).
7. **Offline payments require landlord confirmation.** A student marking themselves as paid does not decrement units — only landlord confirmation does.
8. **Roommate payment window is 48 hours.** If one roommate pays and the other does not within 48 hours, flag the booking and notify the landlord. Resolution is manual in v1.
9. **Students can only have one active roommate request at a time.** Enforced at application level before insert.
10. **Listings with 0 available units show as Fully Booked.** They are still visible for browsing and favorites but the Book button is disabled.

---

## 20. Out of Scope (v1)

These features are intentionally excluded from the first version and may be added later:

- Mobile app (iOS / Android)
- Multi-university / multi-city support
- Student ratings and reviews of hostels
- Landlord ratings
- In-app notifications (push) — email only in v1
- File/image attachments in chat
- Advanced analytics dashboard for landlords
- Automated payout scheduling (manual Flutterwave dashboard in v1)
- Dispute resolution system (manual via admin in v1)
- Social login (Google, Facebook)
- Map view of hostels
- Hostel inspection booking

---

*This document is the single source of truth for HostelConnect v1. All implementation decisions should align with the business rules, data model, and design system described above. When in doubt, build the simpler version first.*
