<script lang="ts">
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import greatGobblerLogo from '#lib/assets/gobblerlogo.png';
  import MineFallsLoop from '#lib/components/MineFallsLoop.svelte';

  const notFound = $derived(page.status === 404);
</script>

<div class="wrap error">
  <div>
    <div class="eyebrow">{notFound ? 'Page not found' : `Error ${page.status}`}</div>
    <h1>{notFound ? 'This page wandered off course' : 'Something went wrong'}</h1>
    <p>
      {notFound
        ? "The page you're looking for doesn't exist or has moved."
        : 'Please try again in a moment.'}
    </p>
    <div class="actions">
      <a class="btn" href={resolve('')}>Back to the start</a>
      <a class="btn ghost" href={resolve('results')}>Past results</a>
    </div>
  </div>
  <div class="art" aria-hidden="true">
    <MineFallsLoop />
    <img src={greatGobblerLogo} alt="" width="601" height="503" />
  </div>
</div>

<style>
  .error {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    align-items: center;
    gap: 32px;
    padding-top: 56px;
    padding-bottom: 24px;
  }

  h1 {
    font-size: clamp(36px, 5.5vw, 54px);
    line-height: 1.05;
    margin: 12px 0 16px;
  }

  p {
    font-size: 18px;
    color: var(--muted);
    max-width: 40ch;
    margin: 0 0 28px;
  }

  .actions {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .art {
    position: relative;
    width: 100%;
    max-width: 360px;
    justify-self: center;
    /* The course outline in the page's own colours, faint behind the Gobbler. */
    --loop-water: var(--river);
    opacity: 0.95;
  }

  .art img {
    position: absolute;
    width: 70%;
    left: 15%;
    top: 22%;
    transform: rotate(-8deg);
  }

  @media (max-width: 720px) {
    .error {
      grid-template-columns: 1fr;
      padding-top: 36px;
    }

    .art {
      max-width: 240px;
      grid-row: 1;
    }
  }
</style>
