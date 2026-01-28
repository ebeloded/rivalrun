<script lang="ts">
  import type { AthleteStats } from '$lib/types';

  interface Props {
    zhenyaStats: AthleteStats;
    ellzStats: AthleteStats;
  }

  let { zhenyaStats, ellzStats }: Props = $props();

  let statItems = $derived([
    {
      icon: '🛣️',
      label: 'WEEKLY MILEAGE',
      zhenyaValue: `${zhenyaStats.weeklyMileageKm}km`,
      ellzValue: `${ellzStats.weeklyMileageKm}km`,
      zhenyaWins: zhenyaStats.weeklyMileageKm > ellzStats.weeklyMileageKm,
      ellzWins: ellzStats.weeklyMileageKm > zhenyaStats.weeklyMileageKm
    },
    {
      icon: '🗓️',
      label: 'LAST 4 WEEKS',
      zhenyaValue: `${zhenyaStats.monthlyVolumeKm}km`,
      ellzValue: `${ellzStats.monthlyVolumeKm}km`,
      zhenyaWins: zhenyaStats.monthlyVolumeKm > ellzStats.monthlyVolumeKm,
      ellzWins: ellzStats.monthlyVolumeKm > zhenyaStats.monthlyVolumeKm
    },
    {
      icon: '🏔️',
      label: 'LONGEST RUN',
      zhenyaValue: `${zhenyaStats.longestRunKm}km`,
      ellzValue: `${ellzStats.longestRunKm}km`,
      zhenyaWins: zhenyaStats.longestRunKm > ellzStats.longestRunKm,
      ellzWins: ellzStats.longestRunKm > zhenyaStats.longestRunKm
    },
    {
      icon: '⏱️',
      label: 'PACE TREND',
      zhenyaValue: zhenyaStats.paceTrend.value,
      ellzValue: ellzStats.paceTrend.value,
      zhenyaDescriptor: zhenyaStats.paceTrend.label,
      ellzDescriptor: ellzStats.paceTrend.label,
      zhenyaWins: zhenyaStats.avgPaceMinPerKm < ellzStats.avgPaceMinPerKm, // Lower is better
      ellzWins: ellzStats.avgPaceMinPerKm < zhenyaStats.avgPaceMinPerKm
    },
    {
      icon: '⛰️',
      label: 'ELEVATION GAIN',
      zhenyaValue: `${zhenyaStats.elevationGain}m`,
      ellzValue: `${ellzStats.elevationGain}m`,
      zhenyaWins: zhenyaStats.elevationGain > ellzStats.elevationGain,
      ellzWins: ellzStats.elevationGain > zhenyaStats.elevationGain
    },
    {
      icon: '🔥',
      label: 'CONSISTENCY STREAK',
      zhenyaValue: `${zhenyaStats.consistencyStreak} DAYS`,
      ellzValue: `${ellzStats.consistencyStreak} DAYS`,
      zhenyaDescriptor: zhenyaStats.consistencyStreak >= 20 ? 'UNSTOPPABLE!' : zhenyaStats.consistencyStreak >= 15 ? 'IRON WILL!' : 'KEEP GOING!',
      ellzDescriptor: ellzStats.consistencyStreak >= 20 ? 'UNSTOPPABLE!' : ellzStats.consistencyStreak >= 15 ? 'IRON WILL!' : 'KEEP GOING!',
      zhenyaWins: zhenyaStats.consistencyStreak > ellzStats.consistencyStreak,
      ellzWins: ellzStats.consistencyStreak > zhenyaStats.consistencyStreak
    }
  ]);
</script>

<div class="bg-[var(--paper-beige)] border-[3px] border-black p-3 md:p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-full">
  <div class="bg-black text-white font-display text-lg md:text-2xl text-center py-1 mb-3 uppercase tracking-widest transform -rotate-1">
    TALE OF THE TAPE
  </div>

  <div class="space-y-2 md:space-y-3">
    {#each statItems as item}
      <div class="bg-white border-2 border-black p-2 md:p-3">
        <!-- Label & Icon -->
        <div class="flex items-center justify-center gap-2 mb-2">
          <span class="text-xl md:text-2xl">{item.icon}</span>
          <div class="font-comic text-xs md:text-sm uppercase font-bold text-gray-800 text-center">
            {item.label}
          </div>
        </div>

        <!-- Comparison Values -->
        <div class="relative grid grid-cols-2 gap-2 md:gap-4">
          <!-- Zhenya -->
          <div class="text-center pr-2 md:pr-4">
            <div class={`font-display text-xl md:text-2xl leading-none font-black ${item.zhenyaWins ? 'text-[var(--zhenya-primary)] scale-110' : 'text-gray-600'}`}>
              {item.zhenyaValue}
            </div>
            {#if item.zhenyaDescriptor}
              <div class="mt-1">
                <span class="inline-block bg-[var(--zhenya-primary)] text-white text-xs font-comic font-bold px-1.5 py-0.5 border border-black transform rotate-[-1deg]">
                  ({item.zhenyaDescriptor})
                </span>
              </div>
            {/if}
          </div>

          <!-- VS Divider -->
          <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-yellow-400 border-2 border-black rounded-full flex items-center justify-center font-display text-xs md:text-sm font-black transform rotate-[-2deg] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] z-10">
            VS
          </div>

          <!-- Ellz -->
          <div class="text-center pl-2 md:pl-4">
            <div class={`font-display text-xl md:text-2xl leading-none font-black ${item.ellzWins ? 'text-[var(--ellz-primary)] scale-110' : 'text-gray-600'}`}>
              {item.ellzValue}
            </div>
            {#if item.ellzDescriptor}
              <div class="mt-1">
                <span class="inline-block bg-[var(--ellz-primary)] text-white text-xs font-comic font-bold px-1.5 py-0.5 border border-black transform rotate-[1deg]">
                  ({item.ellzDescriptor})
                </span>
              </div>
            {/if}
          </div>
        </div>
      </div>
    {/each}
  </div>
</div>
