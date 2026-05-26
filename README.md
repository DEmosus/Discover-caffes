# ☕ Coffee Masters

> Discover, explore, and upvote the best coffee shops near you — powered by real-time location data, Foursquare Places, and Unsplash photography.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat-square&logo=tailwindcss)
![Airtable](https://img.shields.io/badge/Airtable-DB-18BFFF?style=flat-square&logo=airtable)

---

## Overview

Coffee Masters is a full-stack Next.js application that lets users discover coffee shops in their area or browse a curated list of Nairobi cafés. Each café has a dedicated detail page showing address, opening hours, rating, contact info, community tips, and a Google Maps link. Users can upvote their favourite spots, with votes persisted in Airtable.

### Key Features

- **Geolocation search** — finds real coffee shops near the user's current position via the Foursquare Places API
- **Rich café detail pages** — hours, rating, price tier, phone, website, community tips, and an interactive Google Maps link
- **Community upvoting** — vote counts stored and retrieved from Airtable
- **Curated fallback list** — a static set of Nairobi cafés is always shown, even when the Foursquare API is unavailable
- **Unsplash photography** — dynamic coffee shop photos fetched and paired with search results
- **Fully responsive UI** — mobile-first layout with glassmorphism design, smooth hover states, and skeleton loaders

---

## Tech Stack

| Layer         | Technology                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------- |
| Framework     | [Next.js 14](https://nextjs.org/) — App Router, Server Components, Route Handlers                 |
| Language      | [TypeScript 5](https://www.typescriptlang.org/) — strict mode throughout                          |
| Styling       | [Tailwind CSS 3](https://tailwindcss.com/) with custom glassmorphism utilities                    |
| State         | [Zustand 4](https://zustand-demo.pmnd.rs/) — lightweight global store                             |
| Data fetching | [SWR 2](https://swr.vercel.app/) — stale-while-revalidate for client-side fetches                 |
| Database      | [Airtable](https://airtable.com/) — stores café records and upvote counts                         |
| Places API    | [Foursquare Places API v3](https://location.foursquare.com/developer/) — search and place details |
| Photos        | [Unsplash API](https://unsplash.com/developers) — coffee shop imagery                             |
| Font          | Lato (self-hosted via `next/font/local`)                                                          |

---

## Project Structure

```
coffee-masters/
│
├── app/
│   ├── layout.tsx                        # Root layout — fonts, metadata
│   ├── page.tsx                          # Home server component — fetches Nairobi cafés at build time
│   ├── HomeClient.tsx                    # Home client component — geolocation, nearby search, card grid
│   ├── globals.css                       # Tailwind base + glass/button utility classes
│   │
│   ├── api/
│   │   ├── createCoffeeStore/route.ts    # POST   — upsert a café into Airtable
│   │   ├── getCoffeeStoreById/route.ts   # GET    — fetch one café record by id
│   │   ├── getCoffeeStoreDetails/route.ts# GET    — fetch rich Foursquare place details
│   │   ├── getCoffeeStoresByLocation/    # GET    — search cafés near a lat/long
│   │   └── upVoteCoffeeStoreById/        # PUT    — increment voting count in Airtable
│   │
│   └── coffee-store/
│       └── [id]/page.tsx                 # Café detail page — URL-seeded, SWR + Foursquare enriched
│
├── components/
│   ├── Banner.tsx                        # Hero heading + CTA button
│   ├── Card.tsx                          # Café card — encodes store data in navigation URL
│   └── CardSkeleton.tsx                  # Animated loading placeholder grid
│
├── hooks/
│   └── use-track-location.ts            # Wraps navigator.geolocation, dispatches to Zustand
│
├── lib/
│   ├── airtable.ts                       # Airtable client, record helpers, findRecordByFilter
│   └── coffee-store.ts                   # Foursquare search + detail fetch, Unsplash photos, fallback
│
├── store/
│   └── useStore.ts                       # Zustand store — latLong, coffeeStores
│
├── types/
│   └── index.ts                          # CoffeeStore, AirtableRecord interfaces
│
├── utils/
│   └── index.ts                          # isEmpty helper
│
└── public/
    ├── fonts/                            # Lato (Light, Regular, Bold)
    └── static/                           # background.png, barista.svg, icons
```

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm 9 or later
- Accounts on [Foursquare](https://location.foursquare.com/developer/), [Unsplash](https://unsplash.com/developers), and [Airtable](https://airtable.com/)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/coffee-masters.git
cd coffee-masters

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Open .env.local and fill in your API keys (see below)

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

Create a `.env.local` file in the project root with the following:

```env
# Foursquare Places API — server-side only (no NEXT_PUBLIC_ prefix)
FOURSQUARE_API_KEY=your_foursquare_service_key

# Unsplash — used client-side for photo search
NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=your_unsplash_access_key

# Airtable — server-side only
AIRTABLE_BASE_KEY=appXXXXXXXXXXXXXX
AIRTABLE_ACCESS_KEY=patXXXXXXXXXXXXXX
```

### Where to get each key

| Variable                          | Source                                                                                                      | Notes                                                                                               |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `FOURSQUARE_API_KEY`              | [Foursquare Developer Console](https://foursquare.com/developers) → Project Settings → **Service API Keys** | Must use the **Service Key**, not the Legacy API Key. No `Bearer` prefix needed — the code adds it. |
| `NEXT_PUBLIC_UNSPLASH_ACCESS_KEY` | [Unsplash Developers](https://unsplash.com/oauth/applications) → Your App → **Access Key**                  |                                                                                                     |
| `AIRTABLE_BASE_KEY`               | Your Airtable base URL — the `appXXXX` segment                                                              |                                                                                                     |
| `AIRTABLE_ACCESS_KEY`             | [Airtable Token Settings](https://airtable.com/create/tokens) → Personal Access Token                       | Needs `data.records:read` and `data.records:write` scopes                                           |

### Airtable Schema

Your Airtable base must have a table named **`cafés`** with these fields:

| Field      | Type                   |
| ---------- | ---------------------- |
| `id`       | Single line text       |
| `name`     | Single line text       |
| `address`  | Single line text       |
| `locality` | Single line text       |
| `imgUrl`   | Single line text (URL) |
| `voting`   | Number                 |

---

## Available Scripts

```bash
npm run dev          # Start development server at localhost:3000
npm run build        # Create optimised production build
npm run start        # Serve the production build
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler check without emitting
```

---

## How It Works

### Home Page

The server component (`app/page.tsx`) fetches a default set of Nairobi cafés at request time via the Foursquare API and passes them as props to the client component. If Foursquare is unavailable, it falls back to the static `data/caffees.json` list.

The client component (`HomeClient.tsx`) handles geolocation. When the user clicks "Find cafés near me", the browser's Geolocation API is called, the coordinates are stored in Zustand, and a fetch is made to `/api/getCoffeeStoresByLocation` which returns nearby cafés from Foursquare.

### Café Detail Page

Clicking a card navigates to `/coffee-store/[id]` with the store's name, address, locality, and image URL encoded as search params. This means the page renders instantly — no waiting for any API call. In the background it:

1. Calls `POST /api/createCoffeeStore` to upsert the café in Airtable (idempotent)
2. Once that resolves, calls `GET /api/getCoffeeStoreById` via SWR to load the current vote count
3. Simultaneously calls `GET /api/getCoffeeStoreDetails` to fetch enriched Foursquare data (hours, rating, price tier, phone, website, tips, coordinates)

### Upvoting

`PUT /api/upVoteCoffeeStoreById` increments the `voting` field in Airtable. The UI updates optimistically on the client without waiting for revalidation.

---

## API Reference

| Method | Endpoint                                                     | Description                                    |
| ------ | ------------------------------------------------------------ | ---------------------------------------------- |
| `GET`  | `/api/getCoffeeStoresByLocation?latLong={lat,lng}&limit={n}` | Returns nearby cafés from Foursquare           |
| `GET`  | `/api/getCoffeeStoreById?id={id}`                            | Returns a single café record from Airtable     |
| `GET`  | `/api/getCoffeeStoreDetails?id={id}`                         | Returns enriched place details from Foursquare |
| `POST` | `/api/createCoffeeStore`                                     | Upserts a café record in Airtable              |
| `PUT`  | `/api/upVoteCoffeeStoreById`                                 | Increments the vote count for a café           |

---

## Migrated From

This project was modernised from a JavaScript/Pages Router codebase. A summary of changes:

| Area             | Before                       | After                                        |
| ---------------- | ---------------------------- | -------------------------------------------- |
| Router           | `pages/` directory           | `app/` App Router                            |
| Language         | JavaScript                   | TypeScript (strict)                          |
| State management | React Context + `useReducer` | Zustand                                      |
| Styling          | CSS Modules                  | Tailwind CSS                                 |
| API routes       | `pages/api/*.js`             | Route Handlers (`app/api/*/route.ts`)        |
| Layout           | `_app.js` + `_document.js`   | `app/layout.tsx`                             |
| Fonts            | Manual `<link>` preload      | `next/font/local`                            |
| Loading UI       | Plain text                   | Animated skeleton cards                      |
| Image handling   | Default Next.js optimizer    | `unoptimized` in dev to avoid proxy timeouts |

---

## License

MIT
