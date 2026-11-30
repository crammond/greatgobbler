<script lang="ts">
  import SponsorGrid from '#lib/components/SponsorGrid.svelte';
  import { links } from '#lib/race.ts';
  import { sponsorYear } from '#lib/sponsors.ts';
</script>

<div class="wrap">
  <div class="page-head">
    <div class="eyebrow">Thank you</div>
    <h1>Our {sponsorYear} sponsors</h1>
    <p>We're incredibly thankful for the sponsors who make this Thanksgiving tradition possible.</p>
  </div>

  <section>
    <SponsorGrid />
  </section>

  <section>
    <div class="become card">
      <div>
        <h2>Become a sponsor</h2>
        <p>
          Your sponsorship supports the Nashua High School North and South boys' and girls' cross
          country and track programs. These teams keep students active, strive for academic
          excellence, and promote community service.
        </p>
      </div>
      <a class="btn" href={links.contact} target="_blank" rel="external noopener noreferrer">
        Get in touch ↗
      </a>
    </div>
  </section>
</div>

<style>
  .become {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px 40px;
    padding: 28px 32px;
    border: 2px dashed var(--orange);
    flex-wrap: wrap;
  }

  .become h2 {
    font-size: 30px;
    margin: 0 0 8px;
  }

  .become p {
    color: var(--muted);
    margin: 0;
    max-width: 60ch;
  }
</style>
