-- Run in Supabase SQL Editor. This schema is a secure starting point, not a complete LMS.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'student' check (role in ('student','mentor','admin')),
  full_name text,
  phone text,
  education text,
  created_at timestamptz not null default now()
);
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text,
  topic text,
  category text not null default 'School',
  class_level text,
  description text,
  is_premium boolean not null default false,
  regular_price numeric(10,2) not null default 0 check (regular_price >= 0),
  sale_price numeric(10,2) check (sale_price is null or sale_price >= 0),
  is_published boolean not null default false,
  cover_url text,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);
create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','free','refunded')),
  created_at timestamptz not null default now(),
  unique(student_id,course_id)
);
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.enrollments enable row level security;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.profiles where id=auth.uid() and role='admin'); $$;
create policy "profiles read self or admin" on public.profiles for select using (id=auth.uid() or public.is_admin());
create policy "profiles update self or admin" on public.profiles for update using (id=auth.uid() or public.is_admin()) with check (id=auth.uid() or public.is_admin());
create policy "users create own profile" on public.profiles for insert with check (id=auth.uid() and role in ('student','mentor'));
create policy "published courses public read" on public.courses for select using (is_published=true or public.is_admin());
create policy "admin manages courses" on public.courses for all using (public.is_admin()) with check (public.is_admin());
create policy "students read own enrollments" on public.enrollments for select using (student_id=auth.uid() or public.is_admin());
create policy "students request own enrollment" on public.enrollments for insert with check (student_id=auth.uid());
create policy "admin manages enrollments" on public.enrollments for all using (public.is_admin()) with check (public.is_admin());
-- IMPORTANT: assign admin role manually to your own verified auth.users UUID from Supabase SQL Editor.
