# WorldTrip Guide

A simple black-and-white travel MVP built with Next.js App Router, TypeScript, Tailwind CSS, Cloudflare Workers, OpenNext, Wrangler, D1, KV, and R2 placeholders.

## Features

- Public pages for home, countries, country detail, city detail, place detail, recommendations, local tips, and planner.
- Seed data for Cambodia, South Korea, and Japan.
- Search across countries, cities, places, and recommendations.
- Planner API that uses itinerary templates first and static fallback schedules second.
- Admin login with HTTP-only cookie auth.
- Admin dashboard and CRUD screens for countries, cities, places, recommendations, itineraries, and local tips.
- D1 schema migration plus seed utility.
- Wrangler config for Workers, D1, KV, and R2 bindings.

## Local Development

```bash
npm install
cp .dev.vars.example .dev.vars
npm run dev
```

Use `.dev.vars` for local Cloudflare/OpenNext development. Plain Next.js
`.env.local` also works, but `.dev.vars` wins when both files exist so the same
admin credentials are used by Wrangler and `next dev`.

Default admin credentials in the example files:

```txt
admin@example.com
change-this-password
```

Open:

```txt
http://localhost:3000
http://localhost:3000/admin/login
```

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Cloudflare D1

Create resources:

```bash
npx wrangler d1 create worldtrip-guide-db
npx wrangler kv namespace create CACHE
npx wrangler r2 bucket create worldtrip-guide-media
```

Put the returned IDs into `wrangler.jsonc`, replacing the placeholder IDs.

Apply schema locally:

```bash
npx wrangler d1 migrations apply worldtrip-guide-db --local
```

Seed local D1:

```bash
npm run seed -- --execute
```

Apply schema and seed remote D1:

```bash
npx wrangler d1 migrations apply worldtrip-guide-db --remote
npm run seed -- --execute --remote
```

## Cloudflare Secrets

Production uses Cloudflare Worker secrets, not `.dev.vars` directly. Set these
secret names in Cloudflare:

```bash
npx wrangler secret put ADMIN_EMAIL
npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put SESSION_SECRET
```

## Google Maps

Set:

```env
NEXT_PUBLIC_MAP_PROVIDER=google
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
```

For production, restrict the key in Google Cloud Console by domain/referrer and
API. Never commit real keys.

## Preview And Deploy

```bash
npm run preview
npm run deploy
```

The app falls back to static seed data when the Cloudflare `DB` binding is not available, so normal `next dev` works before D1 is created.
