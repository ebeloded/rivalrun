# RivalRun - Agent Instructions

## Project Overview

RivalRun is a single-page web app comparing two runners (Zhenya vs Ellz) training for the Oak Bay Half Marathon. Comic-book aesthetic, split-screen layout, Strava integration.

## Tech Stack

- SvelteKit 2 + Svelte 5 (runes)
- TypeScript (strict)
- Tailwind CSS v4
- Cloudflare Pages (adapter-cloudflare)
- Strava API for running data

## Architecture

### Components (`src/lib/components/`)

- `AthletePanel.svelte` - One side of the split screen. Props: `athlete`, `side` (left/right)
- `WinProbabilityMeter.svelte` - Center gauge showing win probability
- `TaleOfTheTape.svelte` - Comparison rows with visual bars
- `RecentRuns.svelte` - List of recent activities
- `Header.svelte` - Title, event name, demo toggle

### Data Types (`src/lib/types/`)

```typescript
interface Athlete {
  id: string;
  name: string;
  nickname: string;
  tagline: string;
  avatar?: string;
  theme: 'red' | 'green';
  stats: AthleteStats;
  recentRuns: Run[];
}

interface AthleteStats {
  weeklyMileageKm: number;
  monthlyVolumeKm: number;
  longestRunKm: number;
  avgPaceMinPerKm: number;
  consistencyScore: number;
  totalRuns: number;
}

interface Run {
  id: string;
  date: string;
  distanceKm: number;
  durationMin: number;
  paceMinPerKm: number;
  title: string;
}
```

### Stores (`src/lib/stores/`)

- `app.ts` - Demo mode toggle, athlete data state

### Services (`src/lib/services/`)

- `strava.ts` - Strava API client (token refresh, fetch activities)

### Server Routes (`src/routes/api/`)

- `strava/callback/+server.ts` - OAuth callback, token exchange
- `strava/athletes/+server.ts` - Fetch both athletes' data

## Styling Conventions

### CSS Variables (in `app.css`)

```css
--zhenya-primary: #DC2626;    /* red-600 */
--zhenya-secondary: #FEE2E2;  /* red-100 */
--ellz-primary: #16A34A;      /* green-600 */
--ellz-secondary: #DCFCE7;    /* green-100 */
```

### Visual Style

- Bold borders (2-4px)
- Halftone dot patterns for backgrounds
- Condensed bold font for headings (Bebas Neue or similar)
- Angled panels / speech bubble elements
- High contrast, readable text

## Code Conventions

- Use Svelte 5 runes (`$state`, `$derived`, `$effect`)
- Prefer `const` over `let`
- Use TypeScript strict mode
- Keep components focused and small
- Extract logic into `$lib/utils/` when reusable

## Testing

Run type checking:
```bash
bun run check
```

## Deployment

```bash
bun run deploy
```

Deploys to Cloudflare Pages via Wrangler.

## Key Files

- `/src/routes/+page.svelte` - Main (only) page
- `/src/lib/data/mock.ts` - Mock Strava data for demo mode
- `/src/lib/utils/probability.ts` - Win probability calculation
- `/wrangler.jsonc` - Cloudflare configuration
