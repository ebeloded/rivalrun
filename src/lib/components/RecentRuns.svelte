<script lang="ts">
  import type { Run } from '$lib/types';

  interface Props {
    runs: Run[];
    theme: 'red' | 'green';
  }

  let { runs, theme }: Props = $props();

  let themeColor = $derived(theme === 'red' ? 'text-[var(--zhenya-primary)]' : 'text-[var(--ellz-primary)]');
  let iconColor = $derived(theme === 'red' ? 'text-[var(--zhenya-primary)]' : 'text-[var(--ellz-primary)]');

</script>

<div class="w-full mt-6">
  <h3 class="font-display text-xl md:text-2xl uppercase mb-3 text-center transform -rotate-1 bg-white inline-block px-3 py-1 border-[3px] border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] mx-auto block w-max">
    RECENT RUNS
  </h3>

  <div class="space-y-2 md:space-y-3">
    {#each runs as run}
      <div class="bg-white border-[3px] border-black p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
        <div class="flex items-center gap-3">
           <div class={`text-2xl md:text-3xl ${iconColor}`}>
             {#if run.type === 'workout'}⚡{:else if run.type === 'long_run'}🏔️{:else}👟{/if}
           </div>
           <div>
             <div class="font-bold font-comic text-sm md:text-base leading-none">{run.title}</div>
             <div class="text-xs text-gray-600 font-comic">{run.date}</div>
           </div>
        </div>
        <div class="text-right">
          <div class={`font-display text-xl md:text-2xl leading-none font-black ${themeColor}`}>{run.distanceKm}KM</div>
          <div class="text-xs font-mono text-gray-600">{run.paceMinPerKm}/km</div>
        </div>
      </div>
    {/each}
  </div>
</div>
