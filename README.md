# ARC Raiders Blueprints Companion

A cross-platform web app for tracking ARC Raiders blueprints with your squad. Mimic the in-game grid, track ownership and extras, and trade efficiently.

## Features

- **Blueprint Grid**: 10x8 layout matching the game.
- **Squad Tracking**: Syncs with Supabase. View friends' collections in real-time.
- **Trading Intelligence**: "Trade Offers" and "Donation Opportunities" tables show exactly who needs what and who has extras.
- **OCR Import**: Upload screenshots of your in-game grid to auto-magically update your collection using client-side OCR (Tesseract.js).
- **Mobile Friendly**: Tap to toggle, long-press to set extras.

## Setup

### Prerequisites

1.  **Node.js** 18+
2.  **Supabase** Project (Free tier works great)

### 1. Environment Variables

Create `.env.local` in the root:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key # Only needed for seeding
```

### 2. Database Setup

Run the SQL in `db/migrations.sql` in your Supabase SQL Editor.
This creates the tables (Profiles, Groups, Blueprints, etc.) and sets up Row Level Security (RLS).

### 3. Seed Catalog

Populate the static blueprint catalog:

```bash
npx tsx db/seed.ts
```

### 4. Run Locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Deployment (Vercel)

1.  Push to GitHub.
2.  Import project in Vercel.
3.  Add Environment Variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
4.  Deploy.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS
- **State**: TanStack Query
- **OCR**: Tesseract.js
- **Fuzzy Matching**: Fuse.js

## Usage Tips

- **Extras**: Long-press a tile (or right-click) to set the number of extra copies you have.
- **Import**: Use high-contrast screenshots. Ensure names are legible. The OCR runs locally in your browser.
