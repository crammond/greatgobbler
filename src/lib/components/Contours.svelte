<script lang="ts">
  import { contourPaths } from '#lib/mineFalls.ts';

  let {
    lines = 14,
    height = 640,
    seed = 1
  }: { lines?: number; height?: number; seed?: number } = $props();

  const paths = $derived(contourPaths(lines, 1200, height, seed));
</script>

<svg viewBox="0 0 1200 {height}" preserveAspectRatio="none" aria-hidden="true">
  {#each paths as d, i (i)}
    <path {d} />
  {/each}
</svg>

<style>
  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  path {
    fill: none;
    stroke: var(--contour, #33533f);
    stroke-width: 1;
  }
</style>
