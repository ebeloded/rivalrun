<script lang="ts">
  interface Props {
    zhenyaProb: number; // 0-100
    ellzProb: number;   // 0-100
  }

  let { zhenyaProb, ellzProb }: Props = $props();

  // Needle rotation: -90deg (full left/red) to 90deg (full right/green)
  // Let's assume 50/50 is 0deg (up).
  // If Zhenya has 100%, needle should point to Red (Left). Wait, usually gauge:
  // 0 (min) -> 100 (max).
  // But here it's a VS gauge.
  // Let's say -90 is 100% Zhenya, +90 is 100% Ellz.
  // 0 is Tie.

  // Actually, usually "Win Probability" is just one number (Zhenya's win prob).
  // If Zhenya is 62%, then Ellz is 38%.
  // So the needle should point 62% towards Zhenya's side.
  // Let's map 0-100 (Zhenya%) to angle.
  // If Zhenya% = 100, Angle = -90.
  // If Zhenya% = 0, Angle = 90.
  // Angle = 90 - (Zhenya% / 100 * 180)
  // Example: 62% -> 90 - (0.62 * 180) = 90 - 111.6 = -21.6 deg (Left of center). Correct.

  const needleRotation = $derived(90 - (zhenyaProb / 100 * 180));
</script>

<div class="relative w-full max-w-[450px] mx-auto flex flex-col items-center">
  <!-- Title -->
  <div class="mb-4 text-center bg-white border-[3px] border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-1 max-w-[250px] mx-auto">
    <h3 class="font-display text-xl md:text-2xl uppercase leading-none text-black">Win Probability</h3>
  </div>

  <div class="relative w-full aspect-[2/1] overflow-visible">
    <!-- Gauge Background -->
    <div class="absolute inset-0 bg-white rounded-t-full border-4 border-black border-b-0 overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
       <div class="w-full h-full flex">
         <!-- Red Zone -->
         <div class="w-1/2 h-full bg-[var(--zhenya-primary)] relative">
            <div class="absolute inset-0 halftone-bg opacity-20"></div>
            <!-- Flame icon area -->
            <div class="absolute top-4 left-4 text-2xl">🔥</div>
         </div>
         <!-- Green Zone -->
         <div class="w-1/2 h-full bg-[var(--ellz-primary)] relative">
            <div class="absolute inset-0 halftone-bg opacity-20"></div>
            <!-- Leaf icon area -->
            <div class="absolute top-4 right-4 text-2xl">🍃</div>
         </div>
       </div>
    </div>

    <!-- Needle -->
    <div class="absolute bottom-0 left-1/2 w-full h-full flex items-end justify-center pb-0 pointer-events-none origin-bottom-center z-10"
         style="transform: rotate({needleRotation}deg); transform-origin: bottom center; transition: transform 1s ease-out;">
       <div class="h-[85%] w-3 md:w-4 bg-black relative flex flex-col justify-start items-center">
          <div class="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[24px] border-l-transparent border-r-transparent border-b-black -mt-5"></div>
       </div>
    </div>

    <!-- Center pivot -->
    <div class="absolute bottom-[-18px] left-1/2 -translate-x-1/2 w-10 h-10 bg-white border-4 border-black rounded-full z-20 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"></div>

    <!-- VS Badge -->
    <div class="absolute bottom-[-30px] left-1/2 -translate-x-1/2 z-30">
      <div class="text-5xl md:text-6xl font-black italic text-yellow-400 drop-shadow-[3px_3px_0px_rgba(0,0,0,1)] text-stroke-black">
        VS
      </div>
    </div>
  </div>

  <!-- Labels -->
  <div class="absolute top-[45%] w-full flex justify-between px-6 md:px-10 font-display text-white text-lg md:text-2xl drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] pointer-events-none z-5">
     <span class="-rotate-12 transform origin-center font-black">ZHENYA<br/>{zhenyaProb}%</span>
     <span class="rotate-12 transform origin-center font-black">ELLZ<br/>{ellzProb}%</span>
  </div>
</div>

<style>
  .text-stroke-black {
    -webkit-text-stroke: 2px black;
    text-stroke: 2px black;
    paint-order: stroke fill;
  }
</style>
