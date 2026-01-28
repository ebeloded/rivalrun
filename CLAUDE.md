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

**Main page**: `src/routes/+page.svelte` - single-page app

**Planned structure under `src/lib/`**:
- `components/` - AthletePanel, WinProbabilityMeter, TaleOfTheTape, RecentRuns, Header
- `data/mock.ts` - Mock Strava data for demo mode
- `services/strava.ts` - Strava API client
- `stores/app.ts` - Demo mode toggle, athlete data state
- `types/index.ts` - Athlete, AthleteStats, Run interfaces
- `utils/probability.ts` - Win probability calculation

**Server routes** (`src/routes/api/strava/`): Handle Strava OAuth and data fetching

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

## Environment Variables

For Strava integration (set in Cloudflare dashboard):
```
STRAVA_CLIENT_ID
STRAVA_CLIENT_SECRET
ZHENYA_REFRESH_TOKEN
ELLZ_REFRESH_TOKEN
```
