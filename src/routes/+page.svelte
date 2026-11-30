<script lang="ts">
  import { resolve } from '$app/paths';
  import Contours from '#lib/components/Contours.svelte';
  import GobblerArt from '#lib/components/GobblerArt.svelte';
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
      <h1 class="display">Nashua's Thanksgiving tradition</h1>
      <p class="lede">
        Family, friends, Nashua High cross country alumni and the Greater Nashua community start the
        holiday together in a healthy way, all in support of the Nashua North and South cross
        country and track programs.
      </p>
      <div class="actions">
        <a class="btn" href={links.register} target="_blank" rel="external noopener noreferrer">
          Register on RunSignup ↗
        </a>
        <a class="btn ghost" href={resolve('results')}>Past results</a>
      </div>
    </div>
    <GobblerArt alt="The Great Gobbler" priority />
  </div>
</div>

<div class="wrap">
  <section class="raceday card" aria-label="This year's race">
    <div>
      <small>Thanksgiving Day</small>
      <b>{race.date}</b>
      <span>{race.venue}</span>
    </div>
    <div>
      <small>Start times</small>
      <ul class="times">
        <li><b>{race.kidsStart}</b> <span>Little Gobbler 400m</span></li>
        <li><b>{race.fiveKStart}</b> <span>5K</span></li>
      </ul>
    </div>
    <div class="presented">
      <small>Presented by</small>
      {#if presentingSponsor}
        <a href={presentingSponsor.href} target="_blank" rel="external noopener noreferrer">
          <img src={presentingSponsor.logo} alt={presentingSponsor.name} width="160" height="56" />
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

  .hero .lede {
    color: var(--forest-ink);
  }

  .hero .btn.ghost {
    color: #fff;
    border-color: #fff;
  }

  .hero .btn.ghost:hover {
    background: #fff;
    color: var(--forest);
  }

  .raceday {
    position: relative;
    margin-top: -36px;
    padding: 0;
    display: grid;
    /* The date and times never wrap; the logo shrinks instead. */
    grid-template-columns: repeat(2, minmax(max-content, 1fr)) minmax(0, 1fr);
    overflow: hidden;
  }

  .raceday > div {
    display: flex;
    flex-direction: column;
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

  .raceday span {
    color: var(--muted);
    font-size: 15px;
  }

  .times li {
    display: grid;
    grid-template-columns: 6.75rem 1fr;
    align-items: baseline;
  }

  .presented {
    text-align: center;
  }

  .presented a {
    display: block;
    margin: auto;
    /* A light chip so the logo stays legible in dark mode. */
    background: var(--logo-bg);
    border-radius: 8px;
    padding: var(--logo-chip-pad);
  }

  .presented img {
    display: block;
    height: 56px;
    width: auto;
    max-width: 100%;
    object-fit: contain;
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
      --art-width: 340px;
    }

    .raceday {
      grid-template-columns: 1fr;
    }

    .raceday > div:not(:last-child) {
      border-right: 0;
      border-bottom: 1px solid var(--rule);
    }

    .presented {
      text-align: left;
    }

    .presented a {
      margin: 0;
      align-self: flex-start;
    }
  }
</style>
