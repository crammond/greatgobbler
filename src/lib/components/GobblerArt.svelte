<script lang="ts">
  import greatGobblerLogo from '#lib/assets/gobblerlogo.png';
  import MineFallsLoop from '#lib/components/MineFallsLoop.svelte';

  /*
   * The Gobbler over the Mine Falls course outline. The parent sets the size with --art-width
   * (default 460px) and can move it in a grid with --art-row; course colours come from
   * --loop-water and --loop-route.
   */
  let {
    alt = '',
    size = 82,
    top = 10,
    tilt = 0,
    priority = false
  }: {
    /** Leave empty when the art is decorative. */
    alt?: string;
    /** Gobbler width as a percentage of the art. */
    size?: number;
    /** Gobbler's distance from the top, as a percentage of the art. */
    top?: number;
    /** Rotation in degrees. */
    tilt?: number;
    /** Load the image at high priority (the largest image on first load). */
    priority?: boolean;
  } = $props();
</script>

<div class="art" aria-hidden={alt ? undefined : 'true'}>
  <MineFallsLoop />
  <img
    src={greatGobblerLogo}
    {alt}
    width="601"
    height="503"
    fetchpriority={priority ? 'high' : undefined}
    style:width="{size}%"
    style:left="{(100 - size) / 2}%"
    style:top="{top}%"
    style:rotate="{tilt}deg"
  />
</div>

<style>
  .art {
    position: relative;
    width: 100%;
    max-width: var(--art-width, 460px);
    justify-self: center;
    grid-row: var(--art-row, auto);
  }

  .art :global(svg) {
    opacity: 0.9;
  }

  img {
    position: absolute;
    filter: drop-shadow(0 10px 18px rgb(0 0 0 / 0.25));
  }
</style>
