<script lang="ts">
  let { data } = $props();

  function calculateWinProb() {
    const z = data.zhenya.stats;
    const e = data.ellz.stats;

    const maxMileage = Math.max(z.weeklyMileageKm, e.weeklyMileageKm) || 1;
    const maxLongRun = Math.max(z.longestRunKm, e.longestRunKm) || 1;
    const minPace = Math.min(z.avgPaceMinPerKm, e.avgPaceMinPerKm) || 1;
    const maxConsistency = Math.max(z.consistencyScore, e.consistencyScore) || 1;

    const zScore =
      (z.weeklyMileageKm / maxMileage) * 0.3 +
      (z.longestRunKm / maxLongRun) * 0.25 +
      (minPace / z.avgPaceMinPerKm) * 0.25 +
      (z.consistencyScore / maxConsistency) * 0.2;

    const eScore =
      (e.weeklyMileageKm / maxMileage) * 0.3 +
      (e.longestRunKm / maxLongRun) * 0.25 +
      (minPace / e.avgPaceMinPerKm) * 0.25 +
      (e.consistencyScore / maxConsistency) * 0.2;

    const total = zScore + eScore;
    return Math.round((zScore / total) * 100);
  }

  const zhenyaWinProb = $derived(calculateWinProb());
  const ellzWinProb = $derived(100 - zhenyaWinProb);
</script>

<main>
  <h1>RivalRun</h1>

  <section>
    <h2>Win Probability</h2>
    <p>{data.zhenya.name}: {zhenyaWinProb}%</p>
    <p>{data.ellz.name}: {ellzWinProb}%</p>
  </section>

  <section>
    <h2>{data.zhenya.name}</h2>
    <p>Connected to Strava: {data.zhenyaConnected ? 'yes' : 'no'}</p>

    {#if !data.zhenyaConnected}
      <a href="/api/strava/authorize?athlete=zhenya">Connect Strava</a>
    {/if}

    <h3>Stats</h3>
    <ul>
      <li>Weekly mileage (km): {data.zhenya.stats.weeklyMileageKm}</li>
      <li>Monthly volume (km): {data.zhenya.stats.monthlyVolumeKm}</li>
      <li>Longest run (km): {data.zhenya.stats.longestRunKm}</li>
      <li>Average pace (min/km): {data.zhenya.stats.avgPaceMinPerKm}</li>
      <li>Consistency score: {data.zhenya.stats.consistencyScore}</li>
      <li>Total runs: {data.zhenya.stats.totalRuns}</li>
    </ul>

    <h3>Recent Runs</h3>
    <ul>
      {#each data.zhenya.recentRuns as run}
        <li>{run.date} - {run.title} ({run.distanceKm} km)</li>
      {/each}
    </ul>
  </section>

  <section>
    <h2>{data.ellz.name}</h2>
    <p>Connected to Strava: {data.ellzConnected ? 'yes' : 'no'}</p>

    {#if data.ellzUsingMockData}
      <p>Using dummy data until separate Ellz Strava app/token is configured.</p>
    {/if}

    <h3>Stats</h3>
    <ul>
      <li>Weekly mileage (km): {data.ellz.stats.weeklyMileageKm}</li>
      <li>Monthly volume (km): {data.ellz.stats.monthlyVolumeKm}</li>
      <li>Longest run (km): {data.ellz.stats.longestRunKm}</li>
      <li>Average pace (min/km): {data.ellz.stats.avgPaceMinPerKm}</li>
      <li>Consistency score: {data.ellz.stats.consistencyScore}</li>
      <li>Total runs: {data.ellz.stats.totalRuns}</li>
    </ul>

    <h3>Recent Runs</h3>
    <ul>
      {#each data.ellz.recentRuns as run}
        <li>{run.date} - {run.title} ({run.distanceKm} km)</li>
      {/each}
    </ul>
  </section>
</main>
