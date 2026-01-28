<script lang="ts">
  import type { AthleteStats } from '$lib/types';

  interface Props {
    zhenyaStats: AthleteStats;
    ellzStats: AthleteStats;
  }

  let { zhenyaStats, ellzStats }: Props = $props();

  let metrics = $derived([
    {
      label: 'Weekly Mileage',
      zhenyaValue: `${zhenyaStats.weeklyMileageKm}km`,
      ellzValue: `${ellzStats.weeklyMileageKm}km`,
      icon: '🛣️',
      zhenyaWin: zhenyaStats.weeklyMileageKm > ellzStats.weeklyMileageKm,
      ellzWin: ellzStats.weeklyMileageKm > zhenyaStats.weeklyMileageKm
    },
    {
      label: 'Last 4 Weeks',
      zhenyaValue: `${zhenyaStats.monthlyVolumeKm}km`,
      ellzValue: `${ellzStats.monthlyVolumeKm}km`,
      icon: '🗓️',
      zhenyaWin: zhenyaStats.monthlyVolumeKm > ellzStats.monthlyVolumeKm,
      ellzWin: ellzStats.monthlyVolumeKm > zhenyaStats.monthlyVolumeKm
    },
    {
      label: 'Longest Run',
      zhenyaValue: `${zhenyaStats.longestRunKm}km`,
      ellzValue: `${ellzStats.longestRunKm}km`,
      icon: '🏔️',
      zhenyaWin: zhenyaStats.longestRunKm > ellzStats.longestRunKm,
      ellzWin: ellzStats.longestRunKm > zhenyaStats.longestRunKm
    },
    {
      label: 'Avg Pace',
      zhenyaValue: `${zhenyaStats.avgPaceMinPerKm}/km`,
      ellzValue: `${ellzStats.avgPaceMinPerKm}/km`,
      icon: '⏱️',
      zhenyaWin: zhenyaStats.avgPaceMinPerKm < ellzStats.avgPaceMinPerKm, // Lower is better
      ellzWin: ellzStats.avgPaceMinPerKm < zhenyaStats.avgPaceMinPerKm
    },
    {
      label: 'Consistency',
      zhenyaValue: `${zhenyaStats.consistencyScore}%`,
      ellzValue: `${ellzStats.consistencyScore}%`,
      icon: '🔥',
      zhenyaWin: zhenyaStats.consistencyScore > ellzStats.consistencyScore,
      ellzWin: ellzStats.consistencyScore > zhenyaStats.consistencyScore
    }
  ]);

</script>

<div class="bg-orange-50 border-[3px] border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-full max-w-2xl mx-auto mt-8">
  <div class="bg-black text-white font-display text-2xl text-center py-1 mb-4 uppercase tracking-widest transform -rotate-1">
    Tale of the Tape
  </div>

  <div class="space-y-4">
    {#each metrics as metric}
      <div class="flex items-center justify-between bg-white border-2 border-black p-2 shadow-sm">
        <!-- Zhenya (Left) -->
        <div class={`flex-1 text-center font-display text-2xl ${metric.zhenyaWin ? 'text-red-600 scale-110' : 'text-gray-500'}`}>
          {metric.zhenyaValue}
        </div>

        <!-- Label -->
        <div class="flex flex-col items-center w-32">
           <span class="text-2xl">{metric.icon}</span>
           <span class="font-comic text-xs uppercase font-bold text-center leading-none">{metric.label}</span>
        </div>

        <!-- Ellz (Right) -->
        <div class={`flex-1 text-center font-display text-2xl ${metric.ellzWin ? 'text-green-600 scale-110' : 'text-gray-500'}`}>
          {metric.ellzValue}
        </div>
      </div>
    {/each}
  </div>
</div>
