# Zylon — Next.js on Cloudflare storefront + ERP template

A production-grade template recovered from a real, deployed storefront:
**"Zylon Studio"**, a custom-framed-prints shop with a Supabase back end and a
password-protected back office — built with **Next.js (App Router) running on
Cloudflare Workers via [vinext](https://vinext.dev)**.

The storefront side is a heavily-designed marketing + catalog site (3D frame
customizer, parallax sections, smooth scrolling). The `/erp` side is a
pragmatic admin: analytics dashboards, frame/collection CRUD with image upload,
lead inbox, and store settings.

> **Provenance, honestly stated:** this codebase was *recovered from the
> deployed, minified Cloudflare Worker* — no original sources or source maps
> existed. Application logic is exact and complete; identifier names inside the
> larger page/component files are compiler-generated. A small set of core
> modules (libs, actions, middleware, layouts) has been rewritten clean.
> Everything private (credentials, project ids, domains, personal data) has
> been scrubbed or replaced with environment variables. Full details in
> [docs/RECOVERY.md](docs/RECOVERY.md).

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js App Router on Cloudflare Workers ([vinext](https://vinext.dev)) |
| Styling | Tailwind CSS |
| Database / auth / storage | Supabase (Postgres, Auth, Storage) |
| Browser analytics | Firebase (GA via `gtag`, optional) |
| Server analytics | GA4 Data API via service account (WebCrypto-signed JWT, no SDK) |
| 3D | three.js + @react-three/fiber |
| Animation | motion (framer-motion successor), Lenis smooth scroll |
| Charts | Recharts |
| Icons | Phosphor |
| Validation | Zod |

## What's inside

```
src/
├── app/
│   ├── page.js                      # storefront home (hero, featured, process)
│   ├── robots.js, sitemap.js        # SEO metadata routes (DB-driven)
│   ├── (main)/                      # public route group
│   │   ├── frames/[category]/…      # catalog: listing + product pages (+loading UIs)
│   │   ├── frames/search/           # search page (shared searchFrames action)
│   │   ├── frames/trending/[id]/
│   │   ├── customize/               # 3D frame customizer (client component)
│   │   └── legal/{privacy,terms}/
│   ├── erp/
│   │   ├── login/                   # Supabase password sign-in
│   │   └── (dashboard)/             # auth-guarded back office
│   │       ├── page.js              # overview + GA4 analytics chart
│   │       ├── analytics/           # 30-day GA4 dashboard
│   │       ├── collections/         # collection CRUD
│   │       ├── frames/[id]/         # frame editor incl. image upload to storage
│   │       ├── leads/               # lead inbox (status, delete)
│   │       └── settings/            # password + store settings
│   └── api/revalidate/             # secret-guarded ISR purge
├── components/                      # Navbar, Customizer (3D), Sidebar, AnalyticsDashboard,
│                                    # CartDrawer/CartContext, parallax sections, …
├── lib/                             # supabase client, GA4 Data API, searchFrames action
└── middleware.js                    # Supabase auth gate for /erp*
```

## Quickstart

```bash
# 1. install
npm install

# 2. configure
cp .env.example .env.local          # fill in Supabase URL + anon key (minimum)
cp .dev.vars.example .dev.vars      # optional: server secrets for local dev

# 3. database: run db/schema.sql in your Supabase SQL editor,
#    create the public 'pdi' storage bucket, and add an auth user for /erp

# 4. develop
npm run dev
```

Deploy to Cloudflare: `npm run deploy` — see
[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Documentation

| Doc | Contents |
|---|---|
| [docs/REUSE-GUIDE.md](docs/REUSE-GUIDE.md) | How to reuse this template: porting, components catalog, rebranding, env vars, limitations |
| [docs/SUPABASE.md](docs/SUPABASE.md) | Database schema, storage bucket, RLS, auth setup |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Cloudflare deploy, KV/Images bindings, secrets, GA4 service account |
| [docs/RECOVERY.md](docs/RECOVERY.md) | How this codebase was recovered from the deployed Worker |

## License

[MIT](LICENSE)
