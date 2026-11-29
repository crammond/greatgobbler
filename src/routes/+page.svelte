<script lang="ts">
  import { resolve } from '$app/paths';
  import greatGobblerLogo from '#lib/assets/gobblerlogo.png';
  import Contours from '#lib/components/Contours.svelte';
  import MineFallsLoop from '#lib/components/MineFallsLoop.svelte';
  import RiverDivider from '#lib/components/RiverDivider.svelte';
  import { links, race } from '#lib/race.ts';
  import { logoWidth, presentingSponsor, sponsorYear, supportingSponsors } from '#lib/sponsors.ts';

  const raceWeek = [
    { href: links.courseMap, name: 'Course map', detail: 'Route and conditions' },
    { href: links.packetPickup, name: 'Packet pickup', detail: 'Bibs and shirts' },
    { href: links.faq, name: 'FAQ', detail: 'Weather, pricing, more' },
    { href: links.volunteer, name: 'Volunteer', detail: 'Pick a shift' },
    { href: links.donate, name: 'Donate', detail: 'Support XC and track' }
  ];
</script>

<div class="top">
  <Contours />
  <div class="wrap hero">
    <div>
      <div class="eyebrow">{race.edition} annual · {race.year}</div>
      <h1>Nashua's Thanksgiving tradition</h1>
      <p>
        Family, friends, Nashua High cross country alumni and the Greater Nashua community start the
        holiday together at Nashua High School South, all in support of the Nashua North and South
        cross country and track programs.
      </p>
      <div class="actions">
        <a class="btn" href={links.register} target="_blank" rel="external noopener noreferrer">
          Register on RunSignup ↗
        </a>
        <a class="btn ghost" href={resolve('results')}>Past results</a>
      </div>
    </div>
    <div class="art">
      <MineFallsLoop />
      <img
        src={greatGobblerLogo}
        alt="The Great Gobbler"
        width="601"
        height="503"
        fetchpriority="high"
      />
    </div>
  </div>
</div>

<div class="wrap">
  <section class="raceday card" aria-label="This year's race">
    <div>
      <small>Thanksgiving Day</small>
      <b>{race.date}</b>
    </div>
    <div>
      <small>Little Gobbler 400m</small>
      <b>{race.kidsStart}</b>
    </div>
    <div>
      <small>5K start</small>
      <b>{race.fiveKStart}</b>
    </div>
    <div class="presented">
      <small>Presented by</small>
      {#if presentingSponsor}
        <a href={presentingSponsor.href} target="_blank" rel="external noopener noreferrer">
          <img src={presentingSponsor.logo} alt={presentingSponsor.name} width="120" height="42" />
        </a>
      {/if}
    </div>
  </section>

  <RiverDivider />
  <section>
    <div class="sec-head">
      <div>
        <div class="eyebrow">Our {sponsorYear} sponsors</div>
        <h2>What we're thankful for</h2>
      </div>
      <p>
        Their support keeps Nashua's cross country and track programs running.
        <a href={resolve('sponsors')}>Meet our sponsors</a>
      </p>
    </div>
    <ul class="sponsor-strip card">
      {#each supportingSponsors as sp (sp.name)}
        <li>
          <a href={sp.href} target="_blank" rel="external noopener noreferrer" title={sp.name}>
            <img
              src={sp.logo}
              alt={sp.name}
              style={sp.style}
              style:width="{logoWidth(sp, 4400)}px"
              loading="lazy"
            />
          </a>
        </li>
      {/each}
    </ul>
  </section>

  <RiverDivider />
  <section>
    <div class="sec-head">
      <div>
        <div class="eyebrow">Race week</div>
        <h2>Race day details are on RunSignup</h2>
      </div>
    </div>
    <ul class="links">
      {#each raceWeek as l (l.name)}
        <li>
          <a class="card" href={l.href} target="_blank" rel="external noopener noreferrer">
            {l.name} ↗<small>{l.detail}</small>
          </a>
        </li>
      {/each}
    </ul>
  </section>
</div>

<style>
  .top {
    position: relative;
    overflow: hidden;
    margin-top: -1px;
    background: var(--forest);
    color: #fff;
    padding-bottom: 36px;
    --contour: #2d4c39;
    --focus: #fff;
  }

  .hero {
    position: relative;
    display: grid;
    grid-template-columns: 1.05fr 1fr;
    align-items: center;
    gap: 32px;
    padding-top: 28px;
    padding-bottom: 32px;
  }

  .hero .eyebrow {
    color: var(--forest-label);
  }

  h1 {
    font-size: clamp(40px, 6vw, 58px);
    line-height: 1.02;
    margin: 12px 0 18px;
  }

  .hero p {
    font-size: 18px;
    color: var(--forest-ink);
    max-width: 40ch;
    margin: 0 0 28px;
  }

  .actions {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .hero .btn.ghost {
    color: #fff;
    border-color: #fff;
  }

  .hero .btn.ghost:hover {
    background: #fff;
    color: var(--forest);
  }

  .art {
    position: relative;
    max-width: 460px;
    width: 100%;
    justify-self: center;
  }

  .art :global(svg) {
    opacity: 0.9;
  }

  .art img {
    position: absolute;
    width: 82%;
    left: 9%;
    top: 10%;
    filter: drop-shadow(0 10px 18px rgb(0 0 0 / 0.25));
  }

  .raceday {
    position: relative;
    margin-top: -36px;
    padding: 0;
    display: grid;
    grid-template-columns: 1.35fr 1fr 1fr 1.5fr;
    overflow: hidden;
  }

  .raceday > div {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 4px;
    padding: 16px 22px;
    border-right: 1px solid var(--rule);
  }

  .raceday > div:last-child {
    border-right: 0;
  }

  .raceday small {
    display: block;
    color: var(--muted);
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-weight: 600;
  }

  .raceday b {
    font-family: var(--serif);
    font-size: 20px;
  }

  .presented a {
    display: block;
    align-self: flex-start;
    /* A light chip so the logo stays legible in dark mode. */
    background: var(--logo-bg);
    border-radius: 8px;
    padding: var(--logo-chip-pad);
  }

  .presented img {
    display: block;
    height: 42px;
    width: auto;
    max-width: 100%;
    object-fit: contain;
    object-position: left center;
  }

  section:not(.raceday) {
    padding-top: 24px;
  }

  .sponsor-strip {
    list-style: none;
    margin: 0;
    padding: 22px 28px;
    background: var(--logo-bg);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 20px 28px;
  }

  .sponsor-strip a {
    display: block;
    opacity: 0.92;
    transition: opacity 0.15s;
  }

  .sponsor-strip a:hover {
    opacity: 1;
  }

  .sponsor-strip img {
    display: block;
    max-width: 100%;
    height: auto;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .links {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
    gap: 12px;
  }

  .links a {
    display: block;
    padding: 16px;
    text-decoration: none;
    font-weight: 500;
    border-radius: 14px;
  }

  .links a:hover {
    border-color: var(--orange);
  }

  .links small {
    display: block;
    color: var(--muted);
    font-weight: 400;
    font-size: 13px;
  }

  @media (max-width: 820px) {
    .hero {
      grid-template-columns: 1fr;
      gap: 8px;
      padding-top: 24px;
    }

    .art {
      max-width: 340px;
    }

    .raceday {
      grid-template-columns: 1fr 1fr;
    }

    .raceday > div:first-child {
      grid-column: 1 / -1;
      border-right: 0;
      border-bottom: 1px solid var(--rule);
    }

    .raceday > div:nth-child(3) {
      border-right: 0;
    }

    .raceday .presented {
      grid-column: 1 / -1;
      border-top: 1px solid var(--rule);
    }
  }
</style>
