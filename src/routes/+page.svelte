<script lang="ts">
  import vsBurst from '$lib/assets/icons/vs-burst.png';

  import iconMileage from '$lib/assets/icons/stat-mileage.png';
  import iconVolume from '$lib/assets/icons/stat-volume.png';
  import iconLongestRun from '$lib/assets/icons/stat-longest-run.png';
  import iconPace from '$lib/assets/icons/stat-pace.png';
  import iconConsistency from '$lib/assets/icons/stat-consistency.png';
  import iconRun from '$lib/assets/icons/workout-run.png';
  import iconSpeed from '$lib/assets/icons/workout-speed.png';
  import iconLongRun from '$lib/assets/icons/workout-long-run.png';
  import iconHills from '$lib/assets/icons/workout-hills.png';
  import zhenyaImage from '$lib/assets/zhenya-profile-comic-v2.jpeg';
  import ellzImage from '$lib/assets/elliot-profile-comic-v7a-buffed.png';
  import winDialFace from '$lib/assets/icons/win-dial-face.png';

  let { data } = $props();

  const EVENT_TITLE = 'OAK BAY HALF - RIVALRY MODE';
  const RACE_DATE = new Date('2026-05-24');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const COUNTDOWN_DAYS = Math.max(0, Math.ceil((RACE_DATE.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));

  function calcWinProb(a: typeof data.zhenya, b: typeof data.ellz): number {
    // Weighted factors (normalized 0-1): weekly mileage 30%, long run 25%, pace 25%, consistency 20%
    const normalize = (val: number, lo: number, hi: number) =>
      hi === lo ? 0.5 : Math.max(0, Math.min(1, (val - lo) / (hi - lo)));

    const mileageLo = Math.min(a.stats.weeklyMileageKm, b.stats.weeklyMileageKm);
    const mileageHi = Math.max(a.stats.weeklyMileageKm, b.stats.weeklyMileageKm);
    const longLo = Math.min(a.stats.longestRunKm, b.stats.longestRunKm);
    const longHi = Math.max(a.stats.longestRunKm, b.stats.longestRunKm);
    const paceLo = Math.min(a.stats.avgPaceMinPerKm, b.stats.avgPaceMinPerKm);
    const paceHi = Math.max(a.stats.avgPaceMinPerKm, b.stats.avgPaceMinPerKm);
    const consLo = Math.min(a.stats.consistencyScore, b.stats.consistencyScore);
    const consHi = Math.max(a.stats.consistencyScore, b.stats.consistencyScore);

    const score =
      normalize(a.stats.weeklyMileageKm, mileageLo, mileageHi) * 0.30 +
      normalize(a.stats.longestRunKm, longLo, longHi) * 0.25 +
      // pace: lower is better, so invert
      normalize(b.stats.avgPaceMinPerKm, paceLo, paceHi) * 0.25 +
      normalize(a.stats.consistencyScore, consLo, consHi) * 0.20;

    return Math.round(score * 100);
  }

  const ZHENYA_PROB = $derived(calcWinProb(data.zhenya, data.ellz));
  const ELLZ_PROB = $derived(100 - ZHENYA_PROB);

  const workoutIcons: Record<string, string> = {
    run: iconRun,
    long_run: iconLongRun,
    speed: iconSpeed,
    hills: iconHills
  };

  const statsRows = $derived([
    {
      label: 'Weekly Mileage',
      unit: 'km',
      icon: iconMileage,
      left: data.zhenya.stats.weeklyMileageKm,
      right: data.ellz.stats.weeklyMileageKm
    },
    {
      label: '4 Week Volume',
      unit: 'km',
      icon: iconVolume,
      left: data.zhenya.stats.monthlyVolumeKm,
      right: data.ellz.stats.monthlyVolumeKm
    },
    {
      label: 'Longest Run',
      unit: 'km',
      icon: iconLongestRun,
      left: data.zhenya.stats.longestRunKm,
      right: data.ellz.stats.longestRunKm
    },
    {
      label: 'Avg Pace',
      unit: '/km',
      icon: iconPace,
      left: data.zhenya.stats.avgPaceMinPerKm,
      right: data.ellz.stats.avgPaceMinPerKm,
      inverse: true
    },
    {
      label: 'Elevation Gain',
      unit: 'm',
      icon: iconMileage,
      left: data.zhenya.stats.elevationGain,
      right: data.ellz.stats.elevationGain
    },
    {
      label: 'Consistency',
      unit: '%',
      icon: iconConsistency,
      left: data.zhenya.stats.consistencyScore,
      right: data.ellz.stats.consistencyScore
    },
    {
      label: 'Streak',
      unit: 'days',
      icon: iconConsistency,
      left: data.zhenya.stats.consistencyStreak,
      right: data.ellz.stats.consistencyStreak
    }
  ]);

  function formatPace(value: number): string {
    const minutes = Math.floor(value);
    const seconds = Math.round((value - minutes) * 60)
      .toString()
      .padStart(2, '0');
    return `${minutes}:${seconds}`;
  }

  function timeAgo(dateStr: string): string {
    const d = new Date(dateStr + 'T00:00:00');
    const diffMs = today.getTime() - d.getTime();
    const days = Math.round(diffMs / (1000 * 60 * 60 * 24));
    if (days === 0) return 'today';
    if (days === 1) return 'yesterday';
    if (days < 7) return `${days} days ago`;
    const weeks = Math.floor(days / 7);
    if (weeks === 1) return '1 week ago';
    return `${weeks} weeks ago`;
  }

  function paceTrendIcon(direction: string): string {
    if (direction === 'down') return '\u2B07';
    if (direction === 'up') return '\u2B06';
    return '\u27A1';
  }

  function strengthPercent(left: number, right: number, inverse = false): { leftPct: number; rightPct: number } {
    const l = inverse ? right : left;
    const r = inverse ? left : right;
    const total = l + r;
    if (total === 0) return { leftPct: 50, rightPct: 50 };
    return {
      leftPct: Math.round((l / total) * 100),
      rightPct: Math.round((r / total) * 100)
    };
  }

  // Training Log chart: merge all runs by date, show distance bars
  interface ChartDay {
    date: string;
    label: string;
    zRun?: { distanceKm: number; type: string };
    eRun?: { distanceKm: number; type: string };
  }

  const trainingDays = $derived.by(() => {
    const dayMap = new Map<string, ChartDay>();
    for (const r of data.zhenya.recentRuns) {
      const d = new Date(r.date + 'T00:00:00');
      const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      if (!dayMap.has(r.date)) dayMap.set(r.date, { date: r.date, label, zRun: undefined, eRun: undefined });
      dayMap.get(r.date)!.zRun = { distanceKm: r.distanceKm, type: r.type };
    }
    for (const r of data.ellz.recentRuns) {
      const d = new Date(r.date + 'T00:00:00');
      const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      if (!dayMap.has(r.date)) dayMap.set(r.date, { date: r.date, label, zRun: undefined, eRun: undefined });
      dayMap.get(r.date)!.eRun = { distanceKm: r.distanceKm, type: r.type };
    }
    return [...dayMap.values()].sort((a, b) => a.date.localeCompare(b.date));
  });

  const LOG_MAX_DIST = $derived(Math.max(
    ...trainingDays.map(d => Math.max(d.zRun?.distanceKm ?? 0, d.eRun?.distanceKm ?? 0))
  ));
  const LOG_CHART_H = 320;
  const LOG_BAR_W = 14;
  const LOG_BAR_GAP = 3;
  const LOG_GROUP_W = $derived(LOG_BAR_W * 2 + LOG_BAR_GAP);
  const LOG_GROUP_GAP = 8;
  const LOG_LEFT_PAD = 36;
  const LOG_CHART_W = $derived(LOG_LEFT_PAD + trainingDays.length * (LOG_GROUP_W + LOG_GROUP_GAP));

function rowWinnerClass(left: number, right: number, inverse = false, side: 'left' | 'right') {
    const leftWins = inverse ? left < right : left > right;
    const rightWins = inverse ? right < left : right > left;

    if (side === 'left') return leftWins ? 'is-winning-red' : rightWins ? 'is-losing-red' : '';
    return rightWins ? 'is-winning-green' : leftWins ? 'is-losing-green' : '';
  }
</script>

<main class="rivalrun-page">
  <div class="poster-shell">
    <header class="poster-header">
<h1>{EVENT_TITLE}</h1>
    </header>

    <section class="hero-row">
      <article class="hero-side hero-side-red">
        <img src={zhenyaImage} alt="Zhenya in comic running pose" />
        <h2 class="hero-name hero-name-left">ZHENYA</h2>
      </article>

      <img src={vsBurst} alt="VS" class="vs-overlay" />

      <article class="hero-side hero-side-green">
        <img src={ellzImage} alt="Ellz in comic running pose" />
        <h2 class="hero-name hero-name-right">ELLZ</h2>
      </article>
    </section>

    <section class="speech-bubbles-row">
      <div class="speech-bubble speech-bubble-red">
        <p class="bubble-text">{data.zhenya.tagline}</p>
        <span class="bubble-nickname">{data.zhenya.nickname}</span>
      </div>
      <div class="speech-bubble speech-bubble-green">
        <p class="bubble-text">{data.ellz.tagline}</p>
        <span class="bubble-nickname">{data.ellz.nickname}</span>
      </div>
    </section>

    <div class="comic-divider">
      <span class="divider-text">THE ODDS</span>
    </div>

    <section class="comparison-section probability-section">
      <div class="section-title">WIN PROBABILITY</div>
      <div class="dial-container">
        <div class="dial-face">
          <img src={winDialFace} alt="" class="dial-face-img" />
          <svg viewBox="0 0 200 120" class="dial-needle-svg" preserveAspectRatio="xMidYMax meet">
            <text x="30" y="105" text-anchor="middle" class="dial-pct-label dial-pct-red">{ZHENYA_PROB}%</text>
            <text x="30" y="115" text-anchor="middle" class="dial-name-label">ZHENYA</text>
            <text x="170" y="105" text-anchor="middle" class="dial-pct-label dial-pct-green">{ELLZ_PROB}%</text>
            <text x="170" y="115" text-anchor="middle" class="dial-name-label">ELLZ</text>
            <g transform={`rotate(${(50 - ZHENYA_PROB) * 1.8}, 100, 100)`}>
              <line x1="100" y1="100" x2="100" y2="20" stroke="#111" stroke-width="4" stroke-linecap="round" />
              <line x1="100" y1="100" x2="100" y2="24" stroke="#ff4444" stroke-width="2.5" stroke-linecap="round" />
            </g>
            <circle cx="100" cy="100" r="6" fill="#111" />
            <circle cx="100" cy="100" r="3.5" fill="#ff9800" />
          </svg>
        </div>
      </div>
      <div class="countdown-burst">
        <div class="burst-rays"></div>
        <div class="burst-content">
          <span class="burst-number">{COUNTDOWN_DAYS}</span>
          <span class="burst-label">DAYS TO RACE</span>
          <span class="burst-race-name">OAK BAY HALF MARATHON</span>
        </div>
      </div>
    </section>

    <div class="comic-divider">
      <span class="divider-text">TALE OF THE TAPE</span>
    </div>

    <section class="comparison-section">
      {#each statsRows as row}
        <div class="compare-row">
          <div class={`value-cell value-cell-red ${rowWinnerClass(row.left, row.right, row.inverse, 'left')}`}>
            <span class="value">{row.label === 'Avg Pace' ? formatPace(row.left) : row.left}</span>
            <span class="unit">{row.unit}</span>
            {#if row.label === 'Avg Pace'}
              <span class="pace-trend-inline pace-trend-inline-red">
                {paceTrendIcon(data.zhenya.stats.paceTrend.direction)} {data.zhenya.stats.paceTrend.label}
              </span>
            {/if}
          </div>
          <div class="metric-cell">
            <img src={row.icon} alt={row.label} class="stat-icon" />
            <span>{row.label}</span>
          </div>
          <div class={`value-cell value-cell-green ${rowWinnerClass(row.left, row.right, row.inverse, 'right')}`}>
            <span class="value">{row.label === 'Avg Pace' ? formatPace(row.right) : row.right}</span>
            <span class="unit">{row.unit}</span>
            {#if row.label === 'Avg Pace'}
              <span class="pace-trend-inline pace-trend-inline-green">
                {paceTrendIcon(data.ellz.stats.paceTrend.direction)} {data.ellz.stats.paceTrend.label}
              </span>
            {/if}
          </div>
        </div>
        {@const str = strengthPercent(row.left, row.right, row.inverse)}
        <div class="strength-bar-row">
          <div class="strength-bar">
            <div class="strength-fill strength-fill-red" style={`width: ${str.leftPct}%`}></div>
            <div class="strength-fill strength-fill-green" style={`width: ${str.rightPct}%`}></div>
          </div>
        </div>
      {/each}
    </section>

    <div class="comic-divider">
      <span class="divider-text">MEANWHILE...</span>
    </div>

    <section class="comparison-section">
      <div class="section-title">RECENT WORKOUTS</div>
      {#each Array.from({ length: Math.min(data.zhenya.recentRuns.length, data.ellz.recentRuns.length, 3) }) as _, index}
        <div class="workout-pair">
          <div class="run-card run-card-red">
            <span class="run-type-badge run-type-badge-red">
              <img src={workoutIcons[data.zhenya.recentRuns[index].type] || iconRun} alt="" class="run-type-icon" />
              {data.zhenya.recentRuns[index].type.replace('_', ' ')}
            </span>
            <span class="run-title">{data.zhenya.recentRuns[index].title}</span>
            <div class="run-stats">
              <span class="run-distance">{data.zhenya.recentRuns[index].distanceKm} <small>km</small></span>
              <span class="run-pace">{formatPace(data.zhenya.recentRuns[index].paceMinPerKm)} <small>/km</small></span>
              <span class="run-duration">{data.zhenya.recentRuns[index].durationMin} <small>min</small></span>
            </div>
            <span class="run-time-ago">{timeAgo(data.zhenya.recentRuns[index].date)}</span>
          </div>

          <div class="workout-divider">
            <span class="workout-vs">VS</span>
          </div>

          <div class="run-card run-card-green">
            <span class="run-type-badge run-type-badge-green">
              <img src={workoutIcons[data.ellz.recentRuns[index].type] || iconRun} alt="" class="run-type-icon" />
              {data.ellz.recentRuns[index].type.replace('_', ' ')}
            </span>
            <span class="run-title">{data.ellz.recentRuns[index].title}</span>
            <div class="run-stats">
              <span class="run-distance">{data.ellz.recentRuns[index].distanceKm} <small>km</small></span>
              <span class="run-pace">{formatPace(data.ellz.recentRuns[index].paceMinPerKm)} <small>/km</small></span>
              <span class="run-duration">{data.ellz.recentRuns[index].durationMin} <small>min</small></span>
            </div>
            <span class="run-time-ago">{timeAgo(data.ellz.recentRuns[index].date)}</span>
          </div>
        </div>
      {/each}
    </section>

    <div class="comic-divider">
      <span class="divider-text">TRAINING LOG</span>
    </div>

    <section class="comparison-section training-log-section">
      <div class="training-chart-container">
        <svg viewBox={`0 0 ${LOG_CHART_W} ${LOG_CHART_H + 50}`} class="training-chart" preserveAspectRatio="xMidYMid meet">
          <!-- Defs for hatch patterns -->
          <defs>
            <pattern id="hatch-red" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(-45)">
              <rect width="6" height="6" fill="#dc2626" />
              <line x1="0" y1="0" x2="0" y2="6" stroke="#ff6b6b" stroke-width="2.5" />
            </pattern>
            <pattern id="hatch-green" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
              <rect width="6" height="6" fill="#16a34a" />
              <line x1="0" y1="0" x2="0" y2="6" stroke="#4ade80" stroke-width="2.5" />
            </pattern>
          </defs>

          <!-- Grid lines -->
          {#each [0.25, 0.5, 0.75] as frac}
            <line
              x1={LOG_LEFT_PAD}
              y1={LOG_CHART_H * (1 - frac)}
              x2={LOG_CHART_W}
              y2={LOG_CHART_H * (1 - frac)}
              stroke="#bbb"
              opacity="0.6"
              stroke-width="1"
              stroke-dasharray="4 3"
            />
            <text
              x={LOG_LEFT_PAD - 4}
              y={LOG_CHART_H * (1 - frac) + 4}
              text-anchor="end"
              class="grid-label"
            >{Math.round(LOG_MAX_DIST * frac)}</text>
          {/each}

          <!-- Y-axis label -->
          <text x="10" y="14" class="axis-label">KM</text>

          <!-- Bars -->
          {#each trainingDays as day, i}
            {@const gx = LOG_LEFT_PAD + i * (LOG_GROUP_W + LOG_GROUP_GAP)}
            {@const zH = day.zRun ? (day.zRun.distanceKm / LOG_MAX_DIST) * LOG_CHART_H * 0.9 : 0}
            {@const eH = day.eRun ? (day.eRun.distanceKm / LOG_MAX_DIST) * LOG_CHART_H * 0.9 : 0}

            {#if day.zRun}
              <rect
                x={gx}
                y={LOG_CHART_H - zH}
                width={LOG_BAR_W}
                height={zH}
                fill="url(#hatch-red)"
                stroke="#111"
                stroke-width="2"
                rx="2"
              />
            {/if}

            {#if day.eRun}
              <rect
                x={gx + LOG_BAR_W + LOG_BAR_GAP}
                y={LOG_CHART_H - eH}
                width={LOG_BAR_W}
                height={eH}
                fill="url(#hatch-green)"
                stroke="#111"
                stroke-width="2"
                rx="2"
              />
            {/if}

            <!-- Date label (show every 3rd to avoid clutter) -->
            {#if i % 3 === 0}
              <text
                x={gx + LOG_GROUP_W / 2}
                y={LOG_CHART_H + 16}
                text-anchor="middle"
                class="date-label"
              >{day.label}</text>
            {/if}
          {/each}

          <!-- Baseline -->
          <line x1={LOG_LEFT_PAD} y1={LOG_CHART_H} x2={LOG_CHART_W} y2={LOG_CHART_H} stroke="#111" stroke-width="2.5" />
          <!-- Y-axis line -->
          <line x1={LOG_LEFT_PAD} y1={0} x2={LOG_LEFT_PAD} y2={LOG_CHART_H} stroke="#111" stroke-width="2.5" />
        </svg>
        <div class="pace-chart-legend">
          <span class="legend-item legend-red"><span class="legend-swatch"></span> ZHENYA</span>
          <span class="legend-item legend-green"><span class="legend-swatch"></span> ELLZ</span>
        </div>
      </div>
    </section>

    <footer class="poster-footer">
      <span>RIVALRUN COMIC EDITION</span>
      <span>OAK BAY HALF</span>
      <span>TRAIN HARD. RACE KIND.</span>
    </footer>
  </div>
</main>
