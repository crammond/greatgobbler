<script lang="ts">
  import FinishersChart from '#lib/components/FinishersChart.svelte';
  import { race } from '#lib/race.ts';
  import { results, resultLink, type ResultYear } from '#lib/results.ts';

  const gobblers = results.filter((r) => !r.alumni);
  const alumni = results.filter((r) => r.alumni);

  // This year's race, until its results are added to results.ts.
  const pending = results.some((r) => r.year === race.year) ? null : race;
</script>

{#snippet table(rows: ResultYear[], upcoming?: typeof race | null)}
  <table>
    <thead>
      <tr><th scope="col">Year</th><th scope="col">Finishers</th><th scope="col">Results</th></tr>
    </thead>
    <tbody>
      {#if upcoming}
        <tr class="pending">
          <th scope="row">{upcoming.year}</th>
          <td>
            Pending
            <span class="note">Race day {upcoming.date}</span>
          </td>
          <td><span class="posted">Results posted after the race</span></td>
        </tr>
      {/if}
      {#each rows as r (r.year)}
        <tr>
          <th scope="row">
            {r.year}
          </th>
          <td>
            {r.finishers == null ? 'Not on file' : r.finishers.toLocaleString('en-US')}
            {#if r.note}<span class="note">{r.note}</span>{/if}
          </td>
          <td>
            <a href={resultLink(r)} target="_blank" rel="external noopener noreferrer">
              View results ↗
            </a>
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
{/snippet}

<div class="wrap">
  <div class="page-head">
    <div class="eyebrow">Results archive</div>
    <h1>Every Gobbler since 2003</h1>
  </div>

  <section>
    <FinishersChart />
  </section>

  <section>
    <div class="sec-head"><h2>Great Gobbler 5K</h2></div>
    {@render table(gobblers, pending)}
  </section>

  <section>
    <div class="sec-head">
      <h2>Nashua High Alumni X‑Country Race</h2>
      <p>The race's first three years, before it became the Great Gobbler.</p>
    </div>
    {@render table(alumni)}
  </section>
</div>

<style>
  table {
    width: 100%;
    border-collapse: collapse;
    background: var(--paper);
    border: 1px solid var(--rule);
    border-radius: 16px;
    overflow: hidden;
    font-size: 15px;
  }

  th,
  td {
    text-align: left;
    padding: 12px 20px;
    border-bottom: 1px solid var(--rule);
  }

  tbody tr:last-child > * {
    border-bottom: 0;
  }

  thead th {
    font-family: var(--sans);
    font-weight: 500;
    font-size: 13px;
    color: var(--muted);
    background: var(--cream);
  }

  tbody th {
    font-family: var(--serif);
    font-size: 18px;
  }

  a {
    white-space: nowrap;
    color: var(--orange-dk);
    font-weight: 600;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }

  .pending th,
  .pending td {
    color: var(--muted);
  }

  .pending th {
    font-style: italic;
  }

  .posted {
    color: var(--muted);
    font-size: 14px;
  }

  .note {
    margin-left: 8px;
    font-size: 12px;
    color: var(--muted);
    border: 1px solid var(--rule);
    border-radius: 999px;
    padding: 2px 8px;
  }

  @media (max-width: 560px) {
    th,
    td {
      padding: 10px 12px;
    }
  }
</style>
