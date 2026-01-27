# RivalRun Development Plan

## Phase 1: Foundation

### 1.1 Project Structure Setup
- [ ] Create directory structure under `src/lib/`
  - `components/`
  - `data/`
  - `services/`
  - `stores/`
  - `types/`
  - `utils/`
- [ ] Set up CSS variables and base styles in `app.css`
- [ ] Add Google Font (Bebas Neue or similar) for headings

### 1.2 TypeScript Types
- [ ] Create `src/lib/types/index.ts` with:
  - `Athlete` interface
  - `AthleteStats` interface
  - `Run` interface
  - `WinProbability` interface (for breakdown display)

### 1.3 Mock Data
- [ ] Create `src/lib/data/mock.ts` with realistic data:
  - Zhenya: ~40km/week, 5:15/km pace, consistent
  - Ellz: ~35km/week, 5:30/km pace, improving
  - 5-7 recent runs each with varied distances/paces

---

## Phase 2: Core Components

### 2.1 Layout Structure
- [ ] Update `+page.svelte` with split-screen layout
  - Left panel (Zhenya - red)
  - Center column (VS badge, win probability)
  - Right panel (Ellz - green)
- [ ] Make responsive: stack vertically on mobile

### 2.2 Header Component
- [ ] Create `Header.svelte`
  - App title "RivalRun"
  - Event: "Oak Bay Half Marathon"
  - Demo mode toggle switch

### 2.3 Athlete Panel Component
- [ ] Create `AthletePanel.svelte`
  - Props: `athlete: Athlete`, `side: 'left' | 'right'`
  - Avatar placeholder (circle with initials)
  - Name and tagline
  - Stat cards grid (4 key stats)
  - Theme color based on `athlete.theme`

### 2.4 Win Probability Meter
- [ ] Create `WinProbabilityMeter.svelte`
  - Visual: tug-of-war bar or gauge
  - Shows percentage for each athlete
  - "VS" badge in center
  - Expandable "Show math" section

### 2.5 Tale of the Tape
- [ ] Create `TaleOfTheTape.svelte`
  - Horizontal comparison bars
  - Each stat row: value - bar - value
  - Color coding for who's ahead
  - Stats: mileage, long run, pace, consistency

### 2.6 Recent Runs
- [ ] Create `RecentRuns.svelte`
  - Props: `runs: Run[]`, `theme: 'red' | 'green'`
  - List of 5 most recent runs
  - Each item: date, distance, pace, title

---

## Phase 3: Win Probability Logic

### 3.1 Calculation Utility
- [ ] Create `src/lib/utils/probability.ts`
  - `calculateWinProbability(athlete1, athlete2): WinProbabilityResult`
  - Normalize each factor to 0-1 scale
  - Apply weights: mileage 30%, long run 25%, pace 25%, consistency 20%
  - Return breakdown for "Show math" display

### 3.2 Integrate with UI
- [ ] Connect calculation to `WinProbabilityMeter`
- [ ] Show factor breakdown on expand

---

## Phase 4: State Management

### 4.1 App Store
- [ ] Create `src/lib/stores/app.ts`
  - `demoMode: boolean` (default: true)
  - `athletes: Athlete[]` (loaded from mock or API)
  - `loading: boolean`
  - `error: string | null`

### 4.2 Wire Up Demo Toggle
- [ ] Toggle switches between mock data and (future) live data
- [ ] Show loading state during data fetch

---

## Phase 5: Styling Polish

### 5.1 Comic Book Aesthetic
- [ ] Bold borders on panels (3-4px)
- [ ] Halftone dot pattern backgrounds (CSS)
- [ ] Angled panel edges or clip-paths
- [ ] Speech bubble style for stat callouts
- [ ] Drop shadows / depth effects

### 5.2 Typography
- [ ] Bebas Neue for headings
- [ ] System font stack for body
- [ ] Large, bold numbers for stats

### 5.3 Animations
- [ ] Win probability bar animation on load
- [ ] Hover effects on stat cards
- [ ] Smooth transitions for demo toggle

### 5.4 Responsive Design
- [ ] Desktop: side-by-side layout
- [ ] Tablet: narrower panels, smaller fonts
- [ ] Mobile: stacked layout, collapsible sections

---

## Phase 6: Strava Integration

### 6.1 API Service
- [ ] Create `src/lib/services/strava.ts`
  - `refreshAccessToken(refreshToken): Promise<string>`
  - `fetchAthleteActivities(accessToken): Promise<Activity[]>`
  - `transformToAthlete(profile, activities): Athlete`

### 6.2 Server Routes
- [ ] Create `src/routes/api/strava/+server.ts`
  - GET: Fetch both athletes' data
  - Handles token refresh
  - Returns normalized athlete data

### 6.3 Environment Setup
- [ ] Add env vars to Cloudflare dashboard
- [ ] Document token acquisition process

### 6.4 Manual Token Setup
- [ ] Create script or instructions for getting initial refresh tokens
- [ ] Both athletes authorize once via Strava

---

## Phase 7: Final Polish

### 7.1 Error Handling
- [ ] Graceful fallback to demo mode on API errors
- [ ] User-friendly error messages
- [ ] Retry logic for transient failures

### 7.2 Loading States
- [ ] Skeleton loaders for panels
- [ ] Loading indicator on data refresh

### 7.3 Meta & SEO
- [ ] Page title and description
- [ ] Open Graph tags for sharing
- [ ] Favicon update

### 7.4 Performance
- [ ] Optimize images (if any)
- [ ] Lazy load non-critical components
- [ ] Check Lighthouse scores

---

## Development Order (Suggested)

1. **Phase 1** - Foundation (types, mock data, CSS setup)
2. **Phase 2.1-2.3** - Basic layout + Header + AthletePanel
3. **Phase 3** - Win probability logic
4. **Phase 2.4-2.6** - Remaining components
5. **Phase 4** - State management
6. **Phase 5** - Styling polish
7. **Phase 6** - Strava integration
8. **Phase 7** - Final polish

---

## Definition of Done (v1)

- [ ] Split-screen layout renders correctly on desktop
- [ ] Mock data displays for both athletes
- [ ] Win probability calculates and displays
- [ ] Tale of the tape shows comparison bars
- [ ] Recent runs list works
- [ ] Demo mode toggle functional
- [ ] Deployed to Cloudflare Pages
- [ ] Mobile layout is usable (doesn't need to be perfect)
