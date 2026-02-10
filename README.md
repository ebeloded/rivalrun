# RivalRun

A playful, comic-book styled web app that visualizes a friendly running rivalry between two athletes training for the Oak Bay Half Marathon.

Think UFC "tale of the tape" - but wholesome and fun.

## The Rivalry

**Zhenya** (RED) vs **Ellz** (GREEN)

Two friends. One race. Who's got the edge?

## Features

### Athlete Showdown
Split-screen layout with each athlete's stats displayed in their signature color. Weekly mileage, long runs, average pace, and consistency scores at a glance.

### Win Probability Meter
A central gauge that estimates race-day advantage based on recent training. Fully transparent - click "Show math" to see exactly how it's calculated.

### Tale of the Tape
UFC-style side-by-side comparison bars. See who's ahead in each training metric with visual indicators.

### Recent Runs
The last few activities for each athlete, pulled from Strava. Distance, pace, and run titles.

### Demo Mode
Toggle between mock data and live Strava integration. Perfect for testing or showing off the concept.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | SvelteKit + Svelte 5 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Hosting | Cloudflare Pages |
| Data | Strava API (OAuth 2.0) |

## Development

```bash
# Install dependencies
bun install

# Start dev server
bun run dev

# Type check
bun run check

# Build for production
bun run build

# Deploy to Cloudflare
bun run deploy
```

## Project Structure

```
src/
├── lib/
│   ├── components/     # UI components
│   │   ├── AthletePanel.svelte
│   │   ├── WinProbabilityMeter.svelte
│   │   ├── TaleOfTheTape.svelte
│   │   ├── RecentRuns.svelte
│   │   └── Header.svelte
│   ├── data/           # Mock data for demo mode
│   ├── services/       # Strava API integration
│   ├── stores/         # Svelte stores (state)
│   ├── types/          # TypeScript interfaces
│   └── utils/          # Win probability calculation
├── routes/
│   ├── +page.svelte    # Main page
│   └── api/strava/     # Server routes for OAuth
└── app.css             # CSS variables, base styles
```

## Win Probability Heuristic

The win probability is calculated using a weighted formula:

| Factor | Weight | Logic |
|--------|--------|-------|
| Weekly mileage | 30% | Higher volume = better base |
| Long run | 25% | Longest run matters for half marathon |
| Average pace | 25% | Faster training pace = faster race |
| Consistency | 20% | Regular running beats sporadic efforts |

Each factor is normalized to a 0-1 scale, weighted, and combined. The formula is intentionally simple and debatable - that's part of the fun.

## Strava Integration

Zhenya uses OAuth through this app. Ellz uses a separate Strava app/token setup and falls back to mock data until those credentials are configured.

### Required Scopes
- `read` - Basic profile info
- `activity:read` - Access to activities

### Setup
1. Create a Strava API application for Zhenya at [strava.com/settings/api](https://www.strava.com/settings/api)
2. Authorize Zhenya once through `/api/strava/authorize?athlete=zhenya`
3. Configure Ellz with a separate app/token via environment variables

## Environment Variables

```
STRAVA_CLIENT_ID=your_client_id
STRAVA_CLIENT_SECRET=your_client_secret
ELLZ_STRAVA_CLIENT_ID=ellz_client_id
ELLZ_STRAVA_CLIENT_SECRET=ellz_client_secret
ELLZ_STRAVA_REFRESH_TOKEN=ellz_refresh_token
# optional fallback if refresh flow is not configured
ELLZ_STRAVA_ACCESS_TOKEN=ellz_access_token
# optional if known (otherwise fetched from /athlete)
ELLZ_STRAVA_ATHLETE_ID=123456
```

Set these in the Cloudflare Pages dashboard for production.

## Visual Style

Comic book / fight poster aesthetic:
- Bold borders and high contrast
- Halftone dot patterns
- Condensed bold typography
- Red vs Green color theming
- Angled panels and speech bubbles

## Roadmap

- [x] Project setup with SvelteKit + Cloudflare
- [ ] Mock data and type definitions
- [ ] Split-screen layout
- [ ] Athlete panel components
- [ ] Win probability calculation
- [ ] Tale of the tape comparison
- [ ] Comic book styling
- [ ] Strava OAuth integration
- [ ] Mobile responsive layout

## License

Private project - not for distribution.
