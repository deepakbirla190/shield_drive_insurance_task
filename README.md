# ShieldDrive Insurance — Quote Landing Page


**Live stack:** Next.js (App Router) · TypeScript · Tailwind CSS + shadcnui · PostgreSQL
(`pg`) · react-hook-form + zod

## 1. Setup

### Prerequisites
- Node.js 18+
- A Postgres database — [Neon](https://neon.tech)

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Configure your database connection
cp .env
# then edit .env and set DATABASE_URL to your (https://neon.tech) Postgres or other connection string 

# 3. Create the schema and seed vehicle reference data
npm run db:seed

# 4. Run the dev server
npm run dev
# → http://localhost:3000
```

`npm run db:seed` runs `scripts/seed.ts`, which:
1. Applies `sql/schema.sql` (creates `vehicles` and `leads` if they don't exist).
2. Truncates `vehicles` and bulk-inserts `scripts/seed-data.json`.

It's safe to re-run any time.

## 2. Performance

Run against a production build (`next build && next start`), Lighthouse
mobile (throttled, Chrome DevTools default):

| Metric | Target | Result |
| --- | --- | --- |
| LCP |  .6
| INP |  NA
| CLS | 0
| FCP | .2
| TTFB | 10ms
| Performance score | 100
| Accessibility score | ≥ 100 
| Best Practices score | ≥ 96

How to start project:
npm run build && npm run start