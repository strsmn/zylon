-- ─────────────────────────────────────────────────────────────────────────────
-- zylon template — Supabase schema
--
-- Reconstructed from the application code recovered from the production
-- deployment (every column below is referenced by the source in src/).
-- Run in the Supabase SQL editor. See docs/SUPABASE.md for details.
-- ─────────────────────────────────────────────────────────────────────────────

-- ── Tables ───────────────────────────────────────────────────────────────────

create table if not exists public.collections (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  slug       text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.frames (
  id                 text primary key,               -- human-readable slug, e.g. 'sunset-departure-audi-r8'
  title              text not null,
  collection         text not null,                  -- matches collections.slug
  subject_matter     text,
  description        text,
  price              numeric not null,
  dimensions         text,
  frame_type         text,
  frame_color        text,
  mood               text,
  stock_status       text,
  is_limited_edition boolean not null default false,
  image_path         text,                           -- object path inside the 'pdi' storage bucket
  created_at         timestamptz not null default now()
);

create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  phone_number text,
  message     text,
  status      text not null default 'new',          -- 'new' | 'resolved'
  created_at  timestamptz not null default now()
);

create table if not exists public.site_settings (
  id                 int primary key,                -- single row, always id = 1
  contact_email      text,
  phone_number       text,
  whatsapp_number    text,
  instagram_url      text,
  facebook_url       text,
  tiktok_url         text,
  announcement_text   text,
  announcement_active boolean not null default false
);

-- ── Row-level security ───────────────────────────────────────────────────────
-- The storefront reads publicly; the /erp back office writes through the
-- authenticated Supabase session created by the login flow.

alter table public.collections    enable row level security;
alter table public.frames         enable row level security;
alter table public.leads          enable row level security;
alter table public.site_settings  enable row level security;

-- Public storefront reads
create policy "public read collections"   on public.collections   for select using (true);
create policy "public read frames"         on public.frames        for select using (true);
create policy "public read site_settings" on public.site_settings for select using (true);

-- Authenticated ERP writes
create policy "erp write collections"  on public.collections  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "erp write frames"        on public.frames        for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "erp write leads"         on public.leads         for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "erp write site_settings" on public.site_settings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- If your storefront has a contact form that inserts leads from the browser,
-- additionally allow anonymous inserts (writes stay invisible to the public):
-- create policy "public insert leads" on public.leads for insert with check (true);

-- ── Storage ─────────────────────────────────────────────────────────────────
-- Frame artwork lives in a public bucket named 'pdi' (name is hardcoded in
-- src/app/erp/(dashboard)/frames/[id]/actions.js).
-- Create it in the Supabase dashboard: Storage → New bucket → name: pdi,
-- Public bucket: yes. Objects are stored as '<collection>/<frame-id>.<ext>'.

-- ── Seed ────────────────────────────────────────────────────────────────────

insert into public.collections (name, slug)
values ('Cars', 'cars'), ('Sports', 'sports')
on conflict (slug) do nothing;

insert into public.frames (id, title, collection, subject_matter, description, price, dimensions, frame_type, frame_color, mood, stock_status, is_limited_edition, image_path)
values (
  'example-frame',
  'Example Frame',
  'cars',
  'Automotive',
  'A placeholder frame. Upload an image to the pdi bucket at cars/example-frame.jpg to see it on the storefront.',
  199.00,
  '24x36 in',
  'Box',
  'Black',
  'Bold',
  'in_stock',
  false,
  'cars/example-frame.jpg'
)
on conflict (id) do nothing;

insert into public.site_settings (id, contact_email, phone_number, whatsapp_number, announcement_text, announcement_active)
values (1, 'hello@example.com', '+10000000000', '10000000000', 'Announcement banner text', false)
on conflict (id) do nothing;

-- Finally: in Supabase → Authentication → Users, create the user that will
-- sign in to /erp/login (email + password).
