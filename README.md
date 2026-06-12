# Inked Colorado

A searchable directory of Colorado tattoo artists, browsable by **style** and **city**.

> **About this project.** This is a standalone portfolio demo built by
> [Ciera Grace Consulting](https://cieragraceconsulting.com). The **studio
> locations are real, researched Colorado tattoo shops**. The **artists are
> fictional sample data** — names, bios, styles, and experience are
> deterministically generated and do not represent real people.

## Stack

- **Next.js 14** (App Router) + **TypeScript** (strict)
- **Tailwind CSS**
- **Drizzle ORM** over **libSQL / SQLite** (`@libsql/client`)
  - Local dev: a `file:` SQLite database (`local.db`)
  - Production: [Turso](https://turso.tech) via env vars
- Server Components with **server-side filtering via URL search params** (SEO-friendly).
  Filters live in the URL (`/artists?style=fine-line&city=Denver`) and require no client JS.

## Data model

Styles are a **normalized many-to-many** so style filtering is a clean indexed query
(the core feature):

```
shops ──1:N── artists ──M:N (artist_styles)── styles
```

- `shops` — real CO studios parsed from `data/shops.txt`
- `artists` — 3 fictional artists generated per shop (~246 total)
- `styles` — fixed 20-style taxonomy
- `artist_styles` — join table; each artist has 2–4 styles

Generation is **deterministic** (seeded from shop slug + artist index), so re-running
the seed produces identical data.

## Local setup

```bash
npm install

# 1. Generate the SQL migration from the Drizzle schema
npm run db:generate

# 2. Apply migrations to the local SQLite file
npm run db:migrate

# 3. Seed real shops + fictional artists + styles
npm run db:seed

# 4. Run the dev server
npm run dev          # http://localhost:3000
```

Shortcut: `npm run db:reset` re-applies migrations and re-seeds (the seed wipes
existing rows first).

By default the app uses `DATABASE_URL=file:./local.db` (see `.env`). No external
service is required for local development.

## Production (Turso)

Set these environment variables in your host (Vercel, etc.). When
`TURSO_DATABASE_URL` is present it **takes precedence** over `DATABASE_URL`:

```bash
TURSO_DATABASE_URL=libsql://your-db.turso.io
TURSO_AUTH_TOKEN=your-token
```

Create them with the Turso CLI:

```bash
turso db create inked-colorado
turso db show inked-colorado --url        # -> TURSO_DATABASE_URL
turso db tokens create inked-colorado     # -> TURSO_AUTH_TOKEN
```

Then run the migration + seed once against Turso (export the two vars first):

```bash
npm run db:migrate
npm run db:seed
```

## Scripts

| Script              | Purpose                                            |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Start the Next.js dev server                       |
| `npm run build`     | Production build                                   |
| `npm run typecheck` | `tsc --noEmit` (strict)                            |
| `npm run db:generate` | Generate SQL migrations from the Drizzle schema  |
| `npm run db:migrate`  | Apply migrations to the configured database      |
| `npm run db:seed`     | Parse `data/shops.txt`, seed shops/artists/styles |
| `npm run db:reset`    | Migrate + wipe + re-seed                          |

## Pages

- `/` — hero + style/city search, quick browse links, live counts
- `/artists?style=…&city=…` — server-filtered artist grid (shareable URL)
- `/artists/[slug]` — artist profile with clickable style chips
- `/shops/[slug]` — studio detail (links, artists, `TattooParlor` JSON-LD)
- `/styles`, `/cities` — browse hubs with counts

## Future iterations

This demo is the directory/search foundation. Natural ways to grow it into a full
product:

**Richer artist profiles**
- **Artist photos / portfolios** — image galleries of healed work, hosted on object
  storage (e.g. S3 / Cloudflare R2 / Vercel Blob) with responsive, lazy-loaded images
- **Verified / claimed profiles** — let real artists and shops "claim" and edit their
  listing (auth + an artist-side dashboard)
- Reviews & ratings, awards, guest-spot history, healed-vs-fresh tags

**Connect with artists**
- **Messaging** — in-app inquiries / DMs between clients and artists, with a contact
  inbox per artist
- **Scheduling & booking** — request an appointment, availability calendars, deposit
  collection (Stripe), waitlists, and booking confirmations
- Saved favorites / a client account to track artists, inquiries, and bookings

**Smarter discovery**
- Map view + "near me" geolocation; filter by neighborhood, price range, walk-ins,
  and availability
- Style recommendations and "similar artists" based on the style taxonomy
- Per-style and per-city landing pages with structured data for **SEO/AIO** reach

**Geographic expansion**
- **National** — extend beyond Colorado to all 50 states (the data model is already
  location-agnostic; it's a matter of sourcing real shops per region)
- **International** — multi-country support with localized cities/regions and currency
- Live data integration — replace the seeded sample data with real shop data via a
  maintained source or a public/business API, plus a moderation pipeline

> Built by [Ciera Grace Consulting](https://cieragraceconsulting.com).
