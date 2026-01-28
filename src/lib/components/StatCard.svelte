<script lang="ts">
  import type { AthleteStats } from '$lib/types';

  interface Props {
    stats: AthleteStats;
    theme: 'red' | 'green';
  }

  let { stats, theme }: Props = $props();

  let themeColor = $derived(theme === 'red' ? 'text-[var(--zhenya-primary)]' : 'text-[var(--ellz-primary)]');
  let themeBg = $derived(theme === 'red' ? 'bg-[var(--zhenya-secondary)]' : 'bg-[var(--ellz-secondary)]');

  const formatPace = (pace: number): string => {
    const minutes = Math.floor(pace);
    const seconds = Math.round((pace - minutes) * 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}/km`;
  };

  let statItems = $derived([
    {
      icon: '🛣️',
      label: 'WEEKLY MILEAGE',
      value: `${stats.weeklyMileageKm}km`
    },
    {
      icon: '🗓️',
      label: 'LAST 4 WEEKS',
      value: `${stats.monthlyVolumeKm}km`
    },
    {
      icon: '🏔️',
      label: 'LONGEST RUN',
      value: `${stats.longestRunKm}km`
    },
    {
      icon: '⏱️',
      label: 'PACE TREND',
      value: stats.paceTrend.value,
      descriptor: stats.paceTrend.label
    },
    {
      icon: '⛰️',
      label: 'ELEVATION GAIN',
      value: `${stats.elevationGain}m`
    },
    {
      icon: '🔥',
      label: 'TRAINING CONSISTENCY STREAK',
      value: `${stats.consistencyStreak} DAYS`,
      descriptor: stats.consistencyStreak >= 20 ? 'UNSTOPPABLE!' : stats.consistencyStreak >= 15 ? 'IRON WILL!' : 'KEEP GOING!'
    }
  ]);
</script>

<div class="bg-[var(--paper-beige)] border-[3px] border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-full">
  <div class="bg-black text-white font-display text-xl md:text-2xl text-center py-1 mb-3 uppercase tracking-widest transform -rotate-1">
    TALE OF THE TAPE
  </div>

  <div class="grid grid-cols-2 gap-3">
    {#each statItems as item}
      <div class="bg-white border-2 border-black p-3 relative">
        <!-- Icon -->
        <div class="flex justify-center mb-2">
          <div class="w-10 h-10 rounded-full {themeBg} flex items-center justify-center text-2xl border-2 border-black">
            {item.icon}
          </div>
        </div>

        <!-- Value -->
        <div class="text-center mb-1">
          <div class="font-display text-2xl md:text-3xl {themeColor} leading-none font-black">
            {item.value}
          </div>
        </div>

        <!-- Label -->
        <div class="text-center mb-1">
          <div class="font-comic text-xs uppercase font-bold text-gray-800 leading-tight">
            {item.label}
          </div>
        </div>

        <!-- Descriptor -->
        {#if item.descriptor}
          <div class="text-center mt-1">
            <span class="inline-block bg-black text-white text-xs font-comic font-bold px-2 py-1 border border-black transform rotate-[-1deg]">
              ({item.descriptor})
            </span>
          </div>
        {/if}
      </div>
    {/each}
  </div>
</div>
