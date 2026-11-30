<script lang="ts">
  import { logoWidth, presentingSponsor, supportingSponsors, type Sponsor } from '#lib/sponsors.ts';
</script>

{#snippet logo(s: Sponsor)}
  <a href={s.href} target="_blank" rel="external noopener noreferrer" title={s.name}>
    <img src={s.logo} alt={s.name} style={s.style} loading="lazy" />
  </a>
{/snippet}

{#if presentingSponsor}
  <div class="presenting-sponsor">
    <div class="label">
      <span class="eyebrow">Presenting sponsor</span>
      <p>Thank you to {presentingSponsor.name}, the Great Gobbler's longtime presenting sponsor.</p>
    </div>
    {@render logo(presentingSponsor)}
  </div>
{/if}

<ul>
  {#each supportingSponsors as s (s.name)}
    <li style:--w={logoWidth(s, 14500)}>{@render logo(s)}</li>
  {/each}
</ul>

<style>
  .presenting-sponsor {
    display: grid;
    grid-template-columns: 1fr minmax(0, 1.4fr);
    align-items: center;
    gap: 24px 40px;
    /* White box for the logo, so its text uses the light palette in both schemes. */
    --ink: var(--ink-light);
    --muted: var(--muted-light);
    --accent: var(--accent-light);
    color: var(--ink);
    background: var(--logo-bg);
    border: 2px solid var(--orange);
    border-radius: 18px;
    padding: 28px 36px;
    margin-bottom: 14px;
  }

  .presenting-sponsor p {
    margin: 6px 0 0;
    color: var(--muted);
    max-width: 30ch;
  }

  .presenting-sponsor > a {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 120px;
  }

  .presenting-sponsor img {
    max-height: 100%;
    max-width: 100%;
    object-fit: contain;
  }

  /*
   * Justified rows: each box starts at its logo's width plus padding and grows in proportion to
   * it, so rows fill the width without stretching any one box far past its logo.
   */
  ul {
    --s: 1;
    --pad-x: 20px;
    --pad-y: 22px;
    --gap: 16px;
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--gap);
  }

  li {
    --basis: calc(var(--w) * var(--s) * 1px + 2 * var(--pad-x));
    flex: var(--w) 1 var(--basis);
    max-width: calc(var(--basis) * 1.6);
  }

  li > a {
    background: var(--logo-bg);
    border: 1px solid var(--rule);
    border-radius: 14px;
    /* Tall enough for a square logo of the shared area. */
    height: calc(120px * var(--s) + 2 * var(--pad-y));
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--pad-y) var(--pad-x);
  }

  li > a:hover {
    border-color: var(--orange);
  }

  li img {
    width: calc(var(--w) * var(--s) * 1px);
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }

  @media (max-width: 820px) {
    ul {
      --s: 0.85;
    }
  }

  @media (max-width: 640px) {
    ul {
      --s: 0.72;
      --pad-x: 14px;
      --pad-y: 14px;
      --gap: 10px;
    }

    .presenting-sponsor {
      grid-template-columns: 1fr;
      padding: 22px;
    }

    .presenting-sponsor > a {
      height: 90px;
    }
  }
</style>
