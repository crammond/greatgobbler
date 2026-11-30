<script lang="ts">
  import { maxFinishers, results, resultLink } from '#lib/results.ts';

  // Track hover and keyboard focus separately so one doesn't clear the other.
  let hovered = $state<number | null>(null);
  let focused = $state<number | null>(null);
  const highlighted = $derived(hovered ?? focused);

  const years = [...results].sort((a, b) => a.year - b.year);
  const first = years[0].year;
  // Label the first year and every fifth year. A fifth-year label right after the first one
  // (2005 after 2003) is hidden on narrow screens, where the two would overlap.
  const showLabel = (year: number) => year === first || year % 5 === 0;
  const crowded = (year: number) => year !== first && year - first < 5;

  const label = (r: (typeof years)[number]) =>
    r.finishers == null
      ? `${r.year}: finisher count not on file`
      : `${r.year}: ${r.finishers.toLocaleString('en-US')} finishers${r.note ? ` (${r.note.toLowerCase()})` : ''}`;

  const active = $derived(years.find((r) => r.year === highlighted));
</script>

<figure>
  <div class={['chart', { focused: highlighted != null }]}>
    {#each years as r (r.year)}
      <a
        class={[
          'bar',
          { alumni: r.alumni, missing: r.finishers == null, active: highlighted === r.year }
        ]}
        href={resultLink(r)}
        target="_blank"
        rel="external noopener noreferrer"
        aria-label={`${label(r)}. Open results.`}
        onmouseenter={() => (hovered = r.year)}
        onmouseleave={() => (hovered = null)}
        onfocus={() => (focused = r.year)}
        onblur={() => (focused = null)}
      >
        <span
          style:height={r.finishers == null
            ? '100%'
            : `${Math.max(2, (r.finishers / maxFinishers) * 100)}%`}
        ></span>
        {#if showLabel(r.year)}
          <em class={{ crowded: crowded(r.year) }}>{r.year}</em>
        {/if}
      </a>
    {/each}
  </div>
  <figcaption>
    <span><i class="key alumni"></i>Alumni race</span>
    <span><i class="key"></i>Great Gobbler</span>
    {#if years.some((r) => r.finishers == null)}
      <span><i class="key missing"></i>Count not on file</span>
    {/if}
    <!-- Visual only: each bar's aria-label already says the same thing. -->
    <span class="hint" aria-hidden="true">
      {#if active}
        <strong>{label(active)}</strong>
      {:else}
        Finishers per year. Select a bar to open that year's results.
      {/if}
    </span>
  </figcaption>
</figure>

<style>
  figure {
    margin: 0;
  }

  .chart {
    display: flex;
    align-items: flex-end;
    height: 200px;
    padding-bottom: 22px;
    border-bottom: 1px solid var(--rule);
  }

  /* Bars touch so hovering across them never drops into a gap; the visible
     spacing comes from padding inside each bar's hover area. */
  .bar {
    flex: 1;
    min-width: 0;
    padding: 0 3px;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    position: relative;
  }

  .bar span,
  .key {
    display: block;
    background: var(--orange);
    border-radius: 4px 4px 0 0;
  }

  .bar span {
    transition:
      opacity 0.15s,
      background-color 0.15s;
  }

  .focused .bar:not(.active) span {
    opacity: 0.4;
  }

  .bar.active:not(.missing) span {
    background: var(--orange-dk);
  }

  .bar.alumni.active span {
    background: var(--navy-dk);
  }

  .alumni span,
  .key.alumni {
    background: var(--navy);
  }

  .missing span,
  .key.missing {
    background: repeating-linear-gradient(135deg, transparent 0 4px, var(--rule) 4px 6px);
  }

  .bar em {
    position: absolute;
    bottom: -22px;
    left: 50%;
    transform: translateX(-50%);
    font-style: normal;
    font-size: 12px;
    color: var(--muted);
  }

  figcaption {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 18px;
    font-size: 13px;
    color: var(--muted);
    margin-top: 32px;
  }

  .key {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 2px;
    margin-right: 6px;
    vertical-align: -1px;
  }

  .hint strong {
    color: var(--ink);
    font-weight: 600;
  }

  .hint {
    margin-left: auto;
  }

  @media (max-width: 640px) {
    .bar {
      padding: 0 1.5px;
    }

    .bar em.crowded {
      display: none;
    }

    .chart {
      height: 160px;
    }

    .hint {
      margin-left: 0;
    }
  }
</style>
