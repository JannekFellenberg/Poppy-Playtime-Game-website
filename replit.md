# Poppy Playtime - Chapter Showcase Website

## Overview

This is a single-page promotional website for "Poppy Playtime," a horror video game franchise. It displays game chapters (1-5) in a dark, cinematic layout with horror-themed styling. Released chapters show their prices and artwork, while unreleased chapters (Chapter 5) display a blurred image with a countdown timer. The app uses a full-stack TypeScript architecture with React on the frontend and Express on the backend, backed by PostgreSQL via Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router) — currently just `/` (Home) and a 404 page
- **State Management**: TanStack React Query for server state; the chapters hook currently uses static data hardcoded in the frontend rather than fetching from the API
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives with Tailwind CSS
- **Animations**: Framer Motion for scroll-triggered animations, hover effects, and hero section entrance
- **Styling**: Tailwind CSS with CSS custom properties for theming. Dark horror theme — black background (`#0a0a0a`), neon pink/red accent (`hsl(340 82% 52%)`). Custom fonts: Creepster (horror titles), Oswald (display), Inter/DM Sans (body)
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`, `@assets/` maps to `attached_assets/`

### Backend
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript, executed via `tsx` in development
- **API**: Simple REST — single endpoint `GET /api/chapters` returns all chapters
- **Data Seeding**: On startup, if no chapters exist in the database, the server seeds 5 chapters with hardcoded data
- **Dev Server**: Vite dev server is integrated as Express middleware with HMR support
- **Production**: Client is built with Vite to `dist/public`, server is bundled with esbuild to `dist/index.cjs`

### Database
- **Database**: PostgreSQL (required, via `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with `drizzle-zod` for schema validation
- **Schema**: Single `chapters` table with fields: `id` (serial PK), `title` (text), `subtitle` (text, nullable), `imageUrl` (text), `price` (text, nullable — allows "Free" or formatted currency), `isReleased` (boolean), `releaseDate` (text, nullable)
- **Migrations**: Use `npm run db:push` (drizzle-kit push) to sync schema to database
- **Connection**: `pg` Pool via `node-postgres`

### Build System
- **Dev**: `npm run dev` — runs tsx with Vite middleware for HMR
- **Build**: `npm run build` — runs custom `script/build.ts` which builds client with Vite and server with esbuild
- **Production**: `npm start` — runs the built `dist/index.cjs`

### Key Design Decisions
1. **Static data in frontend hook**: The `use-chapters` hook imports images directly and returns static chapter data rather than calling the API. This ensures correct Vite asset handling for bundled images. The API exists but is supplementary.
2. **Text-based price field**: The `price` column is text rather than numeric to accommodate "Free" and locale-formatted prices like "9,75 €".
3. **Release date as text**: Stored as ISO string text rather than a timestamp column, used for countdown timer calculations on the frontend.

## External Dependencies

### Database
- **PostgreSQL**: Required. Connection via `DATABASE_URL` environment variable. Uses `connect-pg-simple` for session storage capability and `pg` for the connection pool.

### Frontend Libraries
- **Framer Motion**: Page animations and transitions
- **date-fns**: Date calculations for the countdown timer (specifically `differenceInSeconds`)
- **Recharts**: Charting library (available via shadcn chart component, not currently used)
- **Google Fonts**: Creepster, Oswald, DM Sans, Fira, Architects Daughter (loaded via CDN in index.html)

### Replit-specific
- `@replit/vite-plugin-runtime-error-modal`: Runtime error overlay in development
- `@replit/vite-plugin-cartographer`: Dev tooling (dev only)
- `@replit/vite-plugin-dev-banner`: Dev banner (dev only)