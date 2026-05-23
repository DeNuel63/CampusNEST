-- CampusNEST v1 schema starter for Supabase PostgreSQL.
-- Paste into the Supabase SQL editor after creating the project, then enable Realtime for the listed tables.

create extension if not exists "pgcrypto";

create table if not exists profiles (
  id uuid primary key references auth.users(id),
  role text not null check (role in ('student', 'landlord', 'admin')),
  full_name text not null,
  phone text,
  university text,
  course text,
  flutterwave_subaccount_id text,
  created_at timestamptz default now(),
  is_active boolean default true
);

create table if not exists landlord_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  business_name text not null,
  address text not null,
  id_document_url text,
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  rejection_note text,
  reviewed_at timestamptz,
  reviewed_by uuid references profiles(id),
  created_at timestamptz default now()
);

create table if not exists hostels (
  id uuid primary key default gen_random_uuid(),
  landlord_id uuid references profiles(id),
  name text not null,
  description text,
  address text not null,
  latitude numeric,
  longitude numeric,
  distance_km numeric,
  gender_policy text check (gender_policy in ('male', 'female', 'mixed')),
  amenities text[],
  terms text,
  base_price numeric not null,
  is_active boolean default true,
  is_approved boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists hostel_units (
  id uuid primary key default gen_random_uuid(),
  hostel_id uuid references hostels(id) on delete cascade,
  unit_type text not null,
  total_units integer not null,
  available_units integer not null check (available_units >= 0),
  created_at timestamptz default now()
);

create table if not exists hostel_media (
  id uuid primary key default gen_random_uuid(),
  hostel_id uuid references hostels(id) on delete cascade,
  media_type text check (media_type in ('image', 'video')),
  url text not null,
  display_order integer default 0,
  created_at timestamptz default now()
);

create table if not exists favorites (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references profiles(id),
  hostel_id uuid references hostels(id),
  created_at timestamptz default now(),
  unique(student_id, hostel_id)
);

create or replace function enforce_favorites_limit()
returns trigger language plpgsql as $$
begin
  if (select count(*) from favorites where student_id = new.student_id) >= 2 then
    raise exception 'Students can only have 2 favorites';
  end if;
  return new;
end;
$$;

drop trigger if exists favorites_limit on favorites;
create trigger favorites_limit
before insert on favorites
for each row execute function enforce_favorites_limit();

create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references profiles(id),
  hostel_id uuid references hostels(id),
  unit_id uuid references hostel_units(id),
  roommate_match_id uuid,
  payment_mode text check (payment_mode in ('online', 'offline')),
  status text default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  base_amount numeric not null,
  platform_fee numeric not null,
  total_amount numeric not null,
  created_at timestamptz default now()
);

create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid references bookings(id),
  student_id uuid references profiles(id),
  flutterwave_ref text unique,
  amount_paid numeric not null,
  status text default 'pending' check (status in ('pending', 'successful', 'failed')),
  payment_mode text check (payment_mode in ('online', 'offline')),
  offline_confirmed_by uuid references profiles(id),
  paid_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists receipts (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid references payments(id),
  booking_id uuid references bookings(id),
  student_id uuid references profiles(id),
  landlord_id uuid references profiles(id),
  receipt_url text not null,
  generated_at timestamptz default now()
);

create table if not exists chat_threads (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references profiles(id),
  landlord_id uuid references profiles(id),
  hostel_id uuid references hostels(id),
  created_at timestamptz default now(),
  unique(student_id, landlord_id, hostel_id)
);

create table if not exists chat_messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid references chat_threads(id) on delete cascade,
  sender_id uuid references profiles(id),
  content text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

create table if not exists roommate_requests (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references profiles(id),
  hostel_id uuid references hostels(id),
  gender text check (gender in ('male', 'female', 'no_preference')),
  age integer,
  university text,
  course text,
  sleep_schedule text check (sleep_schedule in ('early_bird', 'night_owl', 'flexible')),
  noise_preference text check (noise_preference in ('quiet', 'social', 'no_preference')),
  cleanliness text check (cleanliness in ('very_tidy', 'average', 'relaxed')),
  bio text check (char_length(bio) <= 200),
  status text default 'active' check (status in ('active', 'matched', 'cancelled')),
  created_at timestamptz default now()
);

create table if not exists roommate_interests (
  id uuid primary key default gen_random_uuid(),
  request_id uuid references roommate_requests(id),
  interested_student_id uuid references profiles(id),
  status text default 'pending' check (status in ('pending', 'accepted', 'declined')),
  created_at timestamptz default now(),
  unique(request_id, interested_student_id)
);

create table if not exists roommate_matches (
  id uuid primary key default gen_random_uuid(),
  request_id uuid references roommate_requests(id),
  student_a_id uuid references profiles(id),
  student_b_id uuid references profiles(id),
  hostel_id uuid references hostels(id),
  status text default 'matched' check (status in ('matched', 'unmatched', 'booked')),
  chat_thread_id uuid references chat_threads(id),
  created_at timestamptz default now()
);

alter table bookings
  add constraint bookings_roommate_match_fk
  foreign key (roommate_match_id) references roommate_matches(id);

create or replace function decrement_unit(unit uuid)
returns void language plpgsql as $$
declare
  remaining integer;
begin
  select available_units
  into remaining
  from hostel_units
  where id = unit
  for update;

  if remaining is null then
    raise exception 'Unit not found';
  end if;

  if remaining <= 0 then
    raise exception 'No units available';
  end if;

  update hostel_units
  set available_units = available_units - 1
  where id = unit;
end;
$$;

create unique index if not exists one_active_roommate_request_per_student
on roommate_requests(student_id)
where status = 'active';

create index if not exists hostels_public_listing_idx
on hostels(is_active, is_approved, distance_km);

create index if not exists payments_status_idx
on payments(status, created_at);

create or replace function current_profile_role()
returns text language sql stable as $$
  select role from profiles where id = auth.uid()
$$;

create or replace function is_admin()
returns boolean language sql stable as $$
  select current_profile_role() = 'admin'
$$;

create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into profiles (id, role, full_name, phone, university, course)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'role', 'student'),
    coalesce(new.raw_user_meta_data ->> 'full_name', new.email),
    new.raw_user_meta_data ->> 'phone',
    new.raw_user_meta_data ->> 'university',
    new.raw_user_meta_data ->> 'course'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function handle_new_user();

alter table profiles enable row level security;
alter table landlord_applications enable row level security;
alter table hostels enable row level security;
alter table hostel_units enable row level security;
alter table hostel_media enable row level security;
alter table favorites enable row level security;
alter table bookings enable row level security;
alter table payments enable row level security;
alter table receipts enable row level security;
alter table chat_threads enable row level security;
alter table chat_messages enable row level security;
alter table roommate_requests enable row level security;
alter table roommate_interests enable row level security;
alter table roommate_matches enable row level security;

create policy "Profiles can view self or admin can view all"
on profiles for select
using (id = auth.uid() or is_admin());

create policy "Landlords view own applications"
on landlord_applications for select
using (user_id = auth.uid() or is_admin());

create policy "Landlords create own applications"
on landlord_applications for insert
with check (user_id = auth.uid());

create policy "Admins review landlord applications"
on landlord_applications for update
using (is_admin())
with check (is_admin());

create policy "Public can view approved active hostels"
on hostels for select
using (is_active = true and is_approved = true);

create policy "Landlords can manage own hostels"
on hostels for all
using (landlord_id = auth.uid())
with check (landlord_id = auth.uid());

create policy "Admins can manage hostels"
on hostels for all
using (is_admin())
with check (is_admin());

create policy "Public can view units for public hostels"
on hostel_units for select
using (
  exists (
    select 1 from hostels
    where hostels.id = hostel_units.hostel_id
      and hostels.is_active = true
      and hostels.is_approved = true
  )
);

create policy "Landlords manage units for own hostels"
on hostel_units for all
using (
  exists (
    select 1 from hostels
    where hostels.id = hostel_units.hostel_id
      and hostels.landlord_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from hostels
    where hostels.id = hostel_units.hostel_id
      and hostels.landlord_id = auth.uid()
  )
);

create policy "Public can view media for public hostels"
on hostel_media for select
using (
  exists (
    select 1 from hostels
    where hostels.id = hostel_media.hostel_id
      and hostels.is_active = true
      and hostels.is_approved = true
  )
);

create policy "Landlords manage media for own hostels"
on hostel_media for all
using (
  exists (
    select 1 from hostels
    where hostels.id = hostel_media.hostel_id
      and hostels.landlord_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from hostels
    where hostels.id = hostel_media.hostel_id
      and hostels.landlord_id = auth.uid()
  )
);

create policy "Students manage own favorites"
on favorites for all
using (student_id = auth.uid())
with check (student_id = auth.uid());

create policy "Students view own bookings"
on bookings for select
using (student_id = auth.uid() or is_admin());

create policy "Students create own bookings"
on bookings for insert
with check (student_id = auth.uid());

create policy "Landlords view bookings for own hostels"
on bookings for select
using (
  exists (
    select 1 from hostels
    where hostels.id = bookings.hostel_id
      and hostels.landlord_id = auth.uid()
  )
);

create policy "Users view own payments"
on payments for select
using (student_id = auth.uid() or offline_confirmed_by = auth.uid() or is_admin());

create policy "Users view own receipts"
on receipts for select
using (student_id = auth.uid() or landlord_id = auth.uid() or is_admin());

create policy "Thread participants view chat threads"
on chat_threads for select
using (student_id = auth.uid() or landlord_id = auth.uid() or is_admin());

create policy "Thread participants view messages"
on chat_messages for select
using (
  exists (
    select 1 from chat_threads
    where chat_threads.id = chat_messages.thread_id
      and (chat_threads.student_id = auth.uid() or chat_threads.landlord_id = auth.uid())
  )
  or is_admin()
);

create policy "Thread participants send messages"
on chat_messages for insert
with check (
  sender_id = auth.uid()
  and exists (
    select 1 from chat_threads
    where chat_threads.id = chat_messages.thread_id
      and (chat_threads.student_id = auth.uid() or chat_threads.landlord_id = auth.uid())
  )
);

create policy "Verified students view active roommate requests"
on roommate_requests for select
using (status = 'active' or student_id = auth.uid() or is_admin());

create policy "Students manage own roommate requests"
on roommate_requests for all
using (student_id = auth.uid())
with check (student_id = auth.uid());

create policy "Students manage roommate interests they own"
on roommate_interests for all
using (interested_student_id = auth.uid() or is_admin())
with check (interested_student_id = auth.uid());

create policy "Request owners view roommate interests"
on roommate_interests for select
using (
  exists (
    select 1 from roommate_requests
    where roommate_requests.id = roommate_interests.request_id
      and roommate_requests.student_id = auth.uid()
  )
  or is_admin()
);

create policy "Matched students view matches"
on roommate_matches for select
using (student_a_id = auth.uid() or student_b_id = auth.uid() or is_admin());
