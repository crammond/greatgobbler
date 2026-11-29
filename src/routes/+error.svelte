<script lang="ts">
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import GobblerArt from '#lib/components/GobblerArt.svelte';

  const notFound = $derived(page.status === 404);
</script>

<div class="wrap error">
  <div>
    <div class="eyebrow">{notFound ? 'Page not found' : `Error ${page.status}`}</div>
    <h1 class="display">{notFound ? 'This page wandered off course' : 'Something went wrong'}</h1>
    <p class="lede">
      {notFound
        ? "The page you're looking for doesn't exist or has moved."
        : 'Please try again in a moment.'}
    </p>
    <div class="actions">
      <a class="btn" href={resolve('')}>Back to the start</a>
      <a class="btn ghost" href={resolve('results')}>Past results</a>
    </div>
  </div>
  <GobblerArt size={70} top={22} tilt={-8} />
</div>

<style>
  .error {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    align-items: center;
    gap: 32px;
    padding-top: 56px;
    padding-bottom: 24px;
    /* The course outline in the page's own colours. */
    --loop-water: var(--river);
    --art-width: 360px;
  }

  @media (max-width: 720px) {
    .error {
      grid-template-columns: 1fr;
      padding-top: 36px;
      --art-width: 240px;
      --art-row: 1;
    }
  }
</style>
