# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

RivalRun is a comic-book styled web app comparing two runners (Zhenya vs Ellz) training for the Oak Bay Half Marathon. Split-screen layout with RED (Zhenya) and GREEN (Ellz) theming, Strava integration for running data.

## Commands

```bash
bun run dev          # Start dev server
bun run check        # TypeScript type checking
bun run build        # Build for production
bun run deploy       # Build and deploy to Cloudflare Pages
```

## Tech Stack

- SvelteKit 2 + Svelte 5 (use runes: `$state`, `$derived`, `$effect`)
- TypeScript (strict mode)
- Tailwind CSS v4
- Cloudflare Pages (adapter-cloudflare)

## Architecture

**Main page**: `src/routes/+page.svelte` - single-page app with server-side data loading

**Structure under `src/lib/`**:
- `components/` - AthletePanel, WinProbabilityMeter, StatComparison, RecentRuns, Header, StatCard
- `data/mock.ts` - Mock Strava data for demo mode and fallback
- `services/strava.ts` - Strava API client (token refresh, activity fetching, data transformation)
- `types/index.ts` - Athlete, AthleteStats, Run interfaces

**Server routes**:
- `src/routes/+page.server.ts` - Loads athlete data from KV/Strava with caching
- `src/routes/api/strava/authorize/` - Initiates OAuth flow
- `src/routes/api/strava/callback/` - Handles OAuth callback, stores tokens in KV

## Key Types

```typescript
interface Athlete {
  id: string;
  name: string;
  nickname: string;
  tagline: string;
  theme: 'red' | 'green';
  stats: AthleteStats;
  recentRuns: Run[];
}
```

## Win Probability Formula

Weighted factors (normalized 0-1): weekly mileage 30%, long run 25%, pace 25%, consistency 20%

## Styling

CSS variables for theming:
- `--zhenya-primary: #DC2626` (red)
- `--ellz-primary: #16A34A` (green)

Comic book aesthetic: bold borders, halftone patterns, condensed bold fonts (Bebas Neue), high contrast.

## Cloudflare Configuration

**Secrets** (set via `wrangler secret put`):
- `STRAVA_CLIENT_ID` - Strava API app client ID
- `STRAVA_CLIENT_SECRET` - Strava API app client secret

**KV Namespace** (`RIVALRUN_KV`):
- `tokens:zhenya` / `tokens:ellz` - Strava refresh/access tokens (auto-rotated)
- `athletes:zhenya` / `athletes:ellz` - Cached athlete data (1-hour TTL)

**Data Flow**:
1. Page load checks KV cache for athlete data
2. If expired/missing, refreshes Strava access token
3. Fetches activities and stats from Strava API
4. Transforms to Athlete type and caches in KV
5. New refresh token stored back to KV (Strava rotates these)

**OAuth Flow** (for connecting new athletes):
1. User clicks "Connect Strava" -> `/api/strava/authorize?athlete=ellz`
2. Redirects to Strava authorization page
3. User approves -> Strava redirects to `/api/strava/callback`
4. Callback exchanges code for tokens and stores in KV
