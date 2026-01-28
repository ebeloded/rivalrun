<script lang="ts">
  import type { Athlete } from '$lib/types';
  import type { Snippet } from 'svelte';
  import StatCard from './StatCard.svelte';

  interface Props {
    athlete: Athlete;
    side: 'left' | 'right';
    children?: Snippet;
  }

  let { athlete, side, children }: Props = $props();

  let isLeft = $derived(side === 'left');

  const themeColors = {
    red: {
      bg: 'bg-[var(--zhenya-secondary)]',
      border: 'border-[var(--zhenya-primary)]',
      primary: 'bg-[var(--zhenya-primary)]',
      text: 'text-[var(--zhenya-primary)]',
      bubble: 'bg-white border-[var(--zhenya-primary)]',
      pattern: 'sunburst-red'
    },
    green: {
      bg: 'bg-[var(--ellz-secondary)]',
      border: 'border-[var(--ellz-primary)]',
      primary: 'bg-[var(--ellz-primary)]',
      text: 'text-[var(--ellz-primary)]',
      bubble: 'bg-white border-[var(--ellz-primary)]',
      pattern: 'speedlines-green'
    }
  };

  let theme = $derived(themeColors[athlete.theme]);

</script>

<div class={`flex flex-col h-full ${theme.bg} relative overflow-hidden p-2 md:p-8 transition-colors`}>
  <!-- Background Pattern -->
  <div class="absolute inset-0 halftone-bg pointer-events-none"></div>
  <!-- Theme-specific background effect -->
  <div class={`absolute inset-0 ${theme.pattern} pointer-events-none opacity-60`}></div>

  <!-- Speech Bubble -->
  <div class={`absolute top-8 md:top-12 ${isLeft ? 'left-1/2 -translate-x-1/2 md:left-10 md:translate-x-0' : 'left-1/2 -translate-x-1/2 md:right-10 md:translate-x-0'} z-20 max-w-[160px] md:max-w-[200px]`}>
    <div class={`relative p-2 md:p-4 bg-white border-[2px] md:border-[3px] border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] md:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-lg md:rounded-xl`}>
      <p class="font-comic font-bold text-center leading-tight text-xs md:text-base">{athlete.tagline}</p>

      <!-- Tail -->
      <div class={`absolute bottom-[-9px] w-4 h-4 bg-white border-r-[3px] border-b-[3px] border-black transform rotate-45 ${isLeft ? 'left-1/2 -translate-x-1/2 md:left-8' : 'left-1/2 -translate-x-1/2 md:left-auto md:right-8'}`}></div>
    </div>
  </div>

  <!-- Athlete Content -->
  <div class={`flex flex-col items-center mt-24 md:mt-16 z-10 w-full ${isLeft ? 'md:pr-32' : 'md:pl-32'}`}>
    <!-- Avatar Placeholder -->
    <div class={`w-24 h-24 md:w-48 md:h-48 rounded-full border-3 md:border-4 border-black bg-gray-300 mb-2 md:mb-4 overflow-hidden relative shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] md:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.5)]`}>
       {#if athlete.avatar}
         <img src={athlete.avatar} alt={athlete.name} class="w-full h-full object-cover" />
       {:else}
         <div class="w-full h-full flex items-center justify-center bg-gray-200 text-4xl">🏃</div>
       {/if}

       <!-- Badge Number -->
       <div class="absolute bottom-2 right-2 md:bottom-4 md:right-4 w-8 h-8 md:w-10 md:h-10 bg-white border-2 border-black rounded-full flex items-center justify-center font-display text-lg md:text-xl">
         {isLeft ? '1' : '2'}
       </div>
    </div>

    <h2 class={`text-4xl md:text-8xl font-display uppercase tracking-tighter ${theme.text} drop-shadow-lg rotate-[-2deg] text-stroke-black`}>
      {athlete.name}
    </h2>
    <p class="font-comic text-base md:text-2xl font-bold text-gray-800 -mt-1 md:-mt-2 bg-white px-2 py-0.5 md:px-3 md:py-1 border-2 border-black transform rotate-[1deg] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
      {athlete.nickname}
    </p>

    <!-- Stat Card - Desktop only -->
    <div class="hidden md:block w-full mt-6 mb-6">
      <StatCard stats={athlete.stats} theme={athlete.theme} />
    </div>

    <div class="w-full mt-4">
      {@render children?.()}
    </div>
  </div>
</div>

<style>
  .text-stroke-black {
    -webkit-text-stroke: 2px black;
    text-stroke: 2px black;
    paint-order: stroke fill;
  }
</style>
