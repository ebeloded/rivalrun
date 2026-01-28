<script lang="ts">
  import Header from '$lib/components/Header.svelte';
  import AthletePanel from '$lib/components/AthletePanel.svelte';
  import WinProbabilityMeter from '$lib/components/WinProbabilityMeter.svelte';
  import RecentRuns from '$lib/components/RecentRuns.svelte';
  import StatComparison from '$lib/components/StatComparison.svelte';

  let { data } = $props();

  const { zhenya, ellz, ellzConnected } = data;

  // Calculate win probability based on stats
  // Weighted factors: weekly mileage 30%, long run 25%, pace 25%, consistency 20%
  function calculateWinProb() {
    const z = zhenya.stats;
    const e = ellz.stats;

    // Normalize each factor (higher is better, except pace where lower is better)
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

  const zhenyaWinProb = calculateWinProb();
  const ellzWinProb = 100 - zhenyaWinProb;
</script>

<div class="min-h-screen flex flex-col bg-stone-100 font-sans overflow-x-hidden">
  <Header />

  <!-- Main Arena -->
  <main class="flex-1 flex flex-row relative">

    <!-- Center VS Widget - Desktop -->
    <div class="hidden md:block absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 z-30 w-full max-w-[450px] pointer-events-none">
       <WinProbabilityMeter zhenyaProb={zhenyaWinProb} ellzProb={ellzWinProb} />
    </div>

    <!-- Mobile Win Probability - Prominent at top -->
    <div class="md:hidden w-full px-3 py-3 bg-yellow-400 border-b-4 border-black z-20">
      <WinProbabilityMeter zhenyaProb={zhenyaWinProb} ellzProb={ellzWinProb} />
    </div>

    <!-- Zhenya Side (Red) -->
    <div class="flex-1 min-h-screen md:min-h-[50vh] border-r-2 md:border-r-0 border-black">
      <AthletePanel athlete={zhenya} side="left">
        <!-- Content specific to Zhenya's panel -->
        <div class="space-y-4 md:space-y-6">
           <RecentRuns runs={zhenya.recentRuns} theme="red" />
        </div>
      </AthletePanel>
    </div>

    <!-- Ellz Side (Green) -->
    <div class="flex-1 min-h-screen md:min-h-[50vh] border-l-2 md:border-l-0 border-black">
      <AthletePanel athlete={ellz} side="right">
         <div class="space-y-4 md:space-y-6">
           <RecentRuns runs={ellz.recentRuns} theme="green" />
           {#if !ellzConnected}
             <div class="mt-4 text-center">
               <a
                 href="/api/strava/authorize?athlete=ellz"
                 class="inline-block px-6 py-3 bg-[#FC4C02] text-white font-bold uppercase border-4 border-black shadow-[4px_4px_0_black] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_black] transition-all"
               >
                 Connect Strava
               </a>
             </div>
           {/if}
         </div>
      </AthletePanel>
    </div>

  </main>

  <!-- Mobile Stat Comparison - Side by Side comparison -->
  <section class="md:hidden p-3 bg-yellow-400 border-t-4 border-black">
    <StatComparison zhenyaStats={zhenya.stats} ellzStats={ellz.stats} />
  </section>

</div>
