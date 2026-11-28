<script lang="ts">
  import { mineFalls } from '#lib/mineFalls.ts';

  const [x, y, w, h] = mineFalls.viewBox.split(' ').map(Number);
</script>

<svg viewBox={mineFalls.viewBox} aria-hidden="true">
  <defs>
    <!-- Fade the water out toward the edges so it doesn't end in a hard rectangle. -->
    <radialGradient id="mine-falls-fade" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0.6" stop-color="#fff" />
      <stop offset="1" stop-color="#fff" stop-opacity="0" />
    </radialGradient>
    <mask id="mine-falls-mask" maskUnits="userSpaceOnUse" {x} {y} width={w} height={h}>
      <rect {x} {y} width={w} height={h} fill="url(#mine-falls-fade)" />
    </mask>
  </defs>
  <g mask="url(#mine-falls-mask)">
    {#each mineFalls.water as d, i (i)}
      <path class="water" {d} />
    {/each}
    <path class="canal" d={mineFalls.canal} />
  </g>
  <path class="route" d={mineFalls.route} />
</svg>

<style>
  svg {
    display: block;
    width: 100%;
    height: auto;
  }

  .water {
    fill: var(--loop-water, #2e5a6e);
  }

  .canal {
    fill: none;
    stroke: var(--loop-water, #2e5a6e);
    stroke-width: 5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .route {
    fill: none;
    stroke: var(--loop-route, #c4501a);
    stroke-width: 3;
    stroke-linejoin: round;
    stroke-linecap: round;
    stroke-dasharray: 1 6;
  }
</style>
