# Affiliate Finder

A browseable directory of affiliate programs organized by product category, with filters for commission rates, recurring payouts, and search.

## Stack

- [Next.js](https://nextjs.org/) 15 (App Router)
- TypeScript + Tailwind CSS
- Program data lives in `data/affiliatePrograms.ts` (sample curated entries)

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Data

Each program includes category, commission display text, cookie window, payout threshold, network, and links to the official affiliate signup page. Commission terms change frequently—verify on each program's site before promoting.

To add programs, append objects to `affiliatePrograms` in `data/affiliatePrograms.ts` following the `AffiliateProgram` type in `lib/types.ts`.