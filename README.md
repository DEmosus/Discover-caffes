# Coffee Masters

Discover and upvote the best coffee shops near you. Built with Next.js 14, TypeScript, Tailwind CSS, Zustand, Airtable, Foursquare, and Unsplash.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Create a `.env.local` file at the project root with the following keys:

```
AIRTABLE_ACCESS_KEY=
AIRTABLE_BASE_KEY=
NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=
FOURSQUARE_API_KEY=
```

| Variable                          | Where to get it                                                                          |
| --------------------------------- | ---------------------------------------------------------------------------------------- |
| `AIRTABLE_ACCESS_KEY`             | [airtable.com/create/tokens](https://airtable.com/create/tokens) — personal access token |
| `AIRTABLE_BASE_KEY`               | Your base ID from the Airtable URL (`appXXXXXXXX`)                                       |
| `NEXT_PUBLIC_UNSPLASH_ACCESS_KEY` | [unsplash.com/oauth/applications](https://unsplash.com/oauth/applications)               |
| `FOURSQUARE_API_KEY`              | [foursquare.com/developers](https://location.foursquare.com/developer)                   |

Your Airtable base needs a table called `cafés` with these fields: `id`, `name`, `address`, `locality`, `imgUrl`, `voting` (number).

## Project structure

```
app/
  layout.tsx                      # Root layout, fonts
  page.tsx                        # Home — server component, fetches Nairobi cafés
  HomeClient.tsx                  # Home — client component, geolocation + Zustand
  globals.css                     # Tailwind base + glass/button utilities
  api/
    createCoffeeStore/route.ts    # POST  — upsert a café into Airtable
    getCoffeeStoreById/route.ts   # GET   — fetch one café by id
    getCoffeeStoresByLocation/    # GET   — fetch cafés near a lat/long
    upVoteCoffeeStoreById/        # PUT   — increment voting count
  coffee-store/[id]/page.tsx      # Café detail page

components/
  Banner.tsx                      # Hero heading + CTA button
  Card.tsx                        # Café card with image
  CardSkeleton.tsx                # Animated loading placeholder

hooks/
  use-track-location.ts           # Wraps navigator.geolocation

lib/
  airtable.ts                     # Airtable client + helpers
  coffee-store.ts                 # Foursquare + Unsplash fetching

store/
  useStore.ts                     # Zustand store (latLong, coffeeStores)

types/
  index.ts                        # CoffeeStore, AirtableRecord interfaces
```

## Scripts

| Command              | Description                       |
| -------------------- | --------------------------------- |
| `npm run dev`        | Start development server          |
| `npm run build`      | Production build                  |
| `npm run start`      | Start production server           |
| `npm run lint`       | ESLint                            |
| `npm run type-check` | TypeScript check without emitting |

## What changed from v1

This project was modernized from a JavaScript/Pages Router codebase. Key changes:

| Area       | Before                     | After                               |
| ---------- | -------------------------- | ----------------------------------- |
| Router     | `pages/`                   | `app/` (Next.js App Router)         |
| Language   | JavaScript                 | TypeScript                          |
| State      | React Context + useReducer | Zustand                             |
| Styling    | CSS Modules                | Tailwind CSS                        |
| API routes | `pages/api/*.js`           | `app/api/*/route.ts` Route Handlers |
| Layout     | `_app.js` + `_document.js` | `app/layout.tsx`                    |
| Loading UI | Plain text                 | Animated skeleton cards             |
