# Supabase setup

The app uses one Supabase project for everything: Postgres (catalog + leads +
settings), Auth (the `/erp` back office), and Storage (frame artwork).

## 1. Create the project

1. Create a project at [supabase.com](https://supabase.com).
2. Copy the **Project URL** and **anon key** (Settings → API) into
   `.env.local` as `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## 2. Run the schema

Open the SQL editor and run [`db/schema.sql`](../db/schema.sql). It creates
four tables with RLS policies plus seed data:

| Table | Purpose | Key columns |
|---|---|---|
| `collections` | product groupings (`cars`, `sports`, …) | `name`, `slug` (unique) |
| `frames` | products; `id` is a human-readable slug | `title`, `collection` (→ collections.slug), `price`, `subject_matter`, `description`, `dimensions`, `frame_type`, `frame_color`, `mood`, `stock_status`, `is_limited_edition`, `image_path`, `created_at` |
| `leads` | inquiry inbox shown in `/erp/leads` | `phone_number`, `message`, `status` (`new`/`resolved`), `created_at` |
| `site_settings` | single row (`id = 1`) of store config edited in `/erp/settings` | contact email/phone, WhatsApp number, social URLs, announcement banner text + toggle |

Row-level security:

- **anon** can `select` on `collections`, `frames`, `site_settings` (the
  public storefront) — nothing else.
- **authenticated** gets full CRUD on all tables (the `/erp` back office,
  which signs in through Supabase Auth).
- Anonymous `insert` on `leads` is included but commented out — enable it if
  you add a storefront contact form.

## 3. Storage bucket

Create a **public** bucket named `pdi` (the name is hardcoded in
`src/app/erp/(dashboard)/frames/[id]/actions.js`):

Storage → New bucket → Name: `pdi` → Public bucket: **yes**.

Objects are addressed `<collection>/<frame-id>.<ext>` (e.g.
`cars/example-frame.jpg`) and served at
`https://<project>.supabase.co/storage/v1/object/public/pdi/<path>`. The ERP
frame editor uploads there with `upsert: true`.

> Note: `image_path` stores the *object path* (`cars/example-frame.jpg`),
> not a full URL — the components build the public URL around it.

## 4. Auth

1. Authentication → Providers → Email: enabled (default).
2. Authentication → Users → **Add user**: create the email/password account
   you'll use to sign in at `/erp/login`.

That's the whole auth model — `src/middleware.js` gates every `/erp*` route
by calling `supabase.auth.getUser()` with the request cookies; no extra
configuration exists.

## 5. Where each table is used

| Table | Read by | Written by |
|---|---|---|
| `collections` | home, category pages, sitemap, ERP collections | `addCollection` / `deleteCollection` actions |
| `frames` | home, catalog, product pages, search, sitemap, ERP editor | `saveFrame` / `deleteFrame` actions (+ storage upload) |
| `leads` | ERP leads page | `updateLeadStatus` / `deleteLead` actions (rows are created outside the storefront) |
| `site_settings` | Navbar/banner/CartDrawer (WhatsApp link), ERP settings page | `updateStoreSettings` action |
