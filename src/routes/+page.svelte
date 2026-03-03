<script lang="ts">
  import vsBurst from '$lib/assets/icons/vs-burst.png';
  import nextRaceBadge from '$lib/assets/icons/next-race-badge.png';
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

  const EVENT_TITLE = 'OAK BAY HALF - RIVALRY MODE';
  const ZHENYA_PROB = 62;
  const ELLZ_PROB = 38;
  const COUNTDOWN_DAYS = 26;

  const workoutIcons: Record<string, string> = {
    run: iconRun,
    long_run: iconLongRun,
    speed: iconSpeed,
    hills: iconHills
  };

  let { data } = $props();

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
      label: 'Consistency',
      unit: '%',
      icon: iconConsistency,
      left: data.zhenya.stats.consistencyScore,
      right: data.ellz.stats.consistencyScore
    }
  ]);

  const timeline = [
    { week: 'WEEK 1', left: 'Easy Run', right: 'Hill Sprints' },
    { week: 'WEEK 2', left: 'Tempo 10k', right: 'Speed Session' },
    { week: 'WEEK 3', left: 'Long Run 22k', right: 'Long Run 24k' },
    { week: 'WEEK 4', left: 'Recovery Block', right: 'Recovery Block' },
    { week: 'WEEK 5', left: 'Race Pace Tune', right: 'Race Pace Tune' },
    { week: 'WEEK 6', left: 'Race Prep', right: 'Race Prep' }
  ];

  function formatPace(value: number): string {
    const minutes = Math.floor(value);
    const seconds = Math.round((value - minutes) * 60)
      .toString()
      .padStart(2, '0');
    return `${minutes}:${seconds}`;
  }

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
      <div class="brand-mark">
        <span class="brand-word">RIVALRUN</span>
      </div>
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

    <section class="comparison-section probability-section">
      <div class="section-title">WIN PROBABILITY</div>
      <div class="probability-track">
        <div class="probability-fill probability-fill-red" style={`width: ${ZHENYA_PROB}%`}>
          <span>ZHENYA {ZHENYA_PROB}%</span>
        </div>
        <div class="probability-fill probability-fill-green" style={`width: ${ELLZ_PROB}%`}>
          <span>ELLZ {ELLZ_PROB}%</span>
        </div>
      </div>
      <div class="countdown-row">
        <img src={nextRaceBadge} alt="Next Race: Oak Bay Half" class="badge-img" />
        <div class="countdown-card">
          <span class="countdown-number">{COUNTDOWN_DAYS}</span>
          <span class="countdown-label">DAYS</span>
        </div>
      </div>
    </section>

    <section class="comparison-section">
      <div class="section-title section-title-tape">TALE OF THE TAPE</div>
      {#each statsRows as row}
        <div class="compare-row">
          <div class={`value-cell value-cell-red ${rowWinnerClass(row.left, row.right, row.inverse, 'left')}`}>
            <span class="value">{row.label === 'Avg Pace' ? formatPace(row.left) : row.left}</span>
            <span class="unit">{row.unit}</span>
          </div>
          <div class="metric-cell">
            <img src={row.icon} alt={row.label} class="stat-icon" />
            <span>{row.label}</span>
          </div>
          <div class={`value-cell value-cell-green ${rowWinnerClass(row.left, row.right, row.inverse, 'right')}`}>
            <span class="value">{row.label === 'Avg Pace' ? formatPace(row.right) : row.right}</span>
            <span class="unit">{row.unit}</span>
          </div>
        </div>
      {/each}
    </section>

    <section class="comparison-section">
      <div class="section-title">RECENT WORKOUTS</div>
      <div class="compare-row compare-row-header">
        <div class="metric-side metric-side-red">ZHENYA</div>
        <div class="metric-cell">TYPE</div>
        <div class="metric-side metric-side-green">ELLZ</div>
      </div>
      {#each Array.from({ length: Math.min(data.zhenya.recentRuns.length, data.ellz.recentRuns.length, 3) }) as _, index}
        <div class="compare-row">
          <div class="run-cell run-cell-red">
            <span>{data.zhenya.recentRuns[index].title}</span>
            <small>{data.zhenya.recentRuns[index].distanceKm} km</small>
          </div>
          <div class="metric-cell">{data.zhenya.recentRuns[index].type.replace('_', ' ')}</div>
          <div class="run-cell run-cell-green">
            <span>{data.ellz.recentRuns[index].title}</span>
            <small>{data.ellz.recentRuns[index].distanceKm} km</small>
          </div>
        </div>
      {/each}
    </section>

    <section class="comparison-section timeline-section">
      <div class="section-title">TRAINING TIMELINE</div>
      {#each timeline as item}
        <div class="compare-row timeline-row">
          <div class="timeline-note timeline-note-red">{item.left}</div>
          <div class="metric-cell">
            <span>{item.week}</span>
          </div>
          <div class="timeline-note timeline-note-green">{item.right}</div>
        </div>
      {/each}
    </section>

    <footer class="poster-footer">
      <span>RIVALRUN COMIC EDITION</span>
      <span>OAK BAY HALF</span>
      <span>TRAIN HARD. RACE KIND.</span>
    </footer>
  </div>
</main>
