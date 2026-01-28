<script lang="ts">
  let { title = "OAK BAY HALF - RIVALRY MODE" } = $props();
</script>

<header class="w-full bg-yellow-400 border-b-4 border-black p-4 md:p-6 flex flex-col md:flex-row justify-between items-center shadow-[0_4px_0_0_rgba(0,0,0,1)] z-10 relative">
  <div class="flex items-center gap-2 mb-2 md:mb-0">
    <div class="text-4xl md:text-5xl font-black italic tracking-tighter transform -skew-x-6">
      <span class="text-black">RIVAL</span><span class="text-yellow-400 text-stroke-black">RUN</span>
    </div>
  </div>

  <h1 class="text-3xl md:text-5xl font-display text-center uppercase tracking-wider text-black drop-shadow-lg font-black">
    {title}
  </h1>

  <button class="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 md:py-3 md:px-6 border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all uppercase font-display tracking-widest text-base md:text-lg cursor-pointer">
    Connect Strava
  </button>
</header>

<style>
  .text-stroke-black {
    -webkit-text-stroke: 2px black;
    text-stroke: 2px black;
    paint-order: stroke fill;
  }
</style>
