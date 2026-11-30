<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import { type Path } from '$app/types';
  import greatGobblerLogo from '#lib/assets/gobblerlogo.png';
  import { links } from '#lib/race.ts';
  import { onMount } from 'svelte';

  const items: { key: Path; name: string }[] = [
    { key: '', name: 'Home' },
    { key: 'results', name: 'Results' },
    { key: 'sponsors', name: 'Sponsors' }
  ];

  let open = $state(false);
  // Close the phone menu after any navigation, whichever link was used.
  afterNavigate(() => (open = false));

  // Slim the header down (and give it a shadow) once the page has scrolled. The gap between the
  // two thresholds is larger than the height it loses, so shrinking can't scroll it back open.
  let scrolled = $state(false);
  function onscroll() {
    if (window.scrollY > 24) scrolled = true;
    else if (window.scrollY < 4) scrolled = false;
  }
  onMount(onscroll);

  let menuButton: HTMLButtonElement;
  // Escape closes the phone menu. If focus was on one of its links, which are about to be hidden,
  // move it to the menu button so keyboard users keep their place.
  function onkeydown(e: KeyboardEvent) {
    if (e.key !== 'Escape' || !open) return;
    const focusInMenu = document.getElementById('nav-links')?.contains(document.activeElement);
    open = false;
    if (focusInMenu) menuButton.focus();
  }

  const path = $derived(page.url.pathname.replace(/\/$/, ''));
  const isActive = (key: string) => path === `/${key}`.replace(/\/$/, '');
</script>

<svelte:window {onscroll} {onkeydown} />

<header class={{ scrolled }}>
  <nav class="wrap" aria-label="Main">
    <a class="brand" href={resolve('')}>
      {#if !isActive('')}
        <img src={greatGobblerLogo} alt="" width="48" height="40" />
      {/if}
      Great Gobbler 5K
    </a>
    <button
      bind:this={menuButton}
      class="menu"
      aria-expanded={open}
      aria-controls="nav-links"
      aria-label="Menu"
      onclick={() => (open = !open)}
    >
      <!-- Three bars that fold into an X while the menu is open. -->
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <path class="top" d="M4 7h16" />
        <path class="mid" d="M4 12h16" />
        <path class="bot" d="M4 17h16" />
      </svg>
    </button>
    <ul id="nav-links" class={{ open }}>
      {#each items as { key, name } (key)}
        <li>
          <a href={resolve(key)} aria-current={isActive(key) ? 'page' : undefined}>{name}</a>
        </li>
      {/each}
      <li>
        <a class="btn" href={links.register} target="_blank" rel="external noopener noreferrer">
          Register ↗
        </a>
      </li>
    </ul>
  </nav>
</header>

<style>
  header {
    --focus: #fff;
    position: sticky;
    top: 0;
    z-index: 10;
    background: var(--forest);
    color: #fff;
    transition: box-shadow 0.2s;
  }

  header.scrolled {
    box-shadow: 0 2px 12px rgb(0 0 0 / 0.18);
  }

  nav {
    display: flex;
    align-items: center;
    gap: 16px;
    padding-top: 18px;
    padding-bottom: 18px;

    @media (prefers-reduced-motion: no-preference) {
      transition: padding 0.2s;
    }
  }

  .scrolled nav {
    padding-top: 10px;
    padding-bottom: 10px;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: var(--serif);
    font-weight: 700;
    font-size: 20px;
    text-decoration: none;
    margin-right: auto;
  }

  .brand img {
    height: 40px;
    width: auto;

    @media (prefers-reduced-motion: no-preference) {
      transition: height 0.2s;
    }
  }

  .scrolled .brand img {
    height: 32px;
  }

  ul {
    display: flex;
    align-items: center;
    gap: 28px;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  ul a:not(.btn) {
    text-decoration: none;
    color: var(--forest-ink);
    font-weight: 500;
    font-size: 15px;
  }

  ul a:not(.btn):hover,
  ul a[aria-current='page'] {
    color: #fff;
  }

  ul a[aria-current='page'] {
    text-decoration: underline;
    text-decoration-color: var(--forest-accent);
    text-decoration-thickness: 2px;
    text-underline-offset: 6px;
  }

  .menu {
    display: none;
    background: transparent;
    border: 0;
    color: #fff;
    border-radius: 8px;
    padding: 8px;
    margin-right: -8px;
    cursor: pointer;
  }

  .menu svg {
    display: block;
  }

  .menu path {
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    transform-origin: 12px 12px;

    /* The bars fold into an X; with reduced motion they just switch. */
    @media (prefers-reduced-motion: no-preference) {
      transition:
        transform 0.2s,
        opacity 0.2s;
    }
  }

  .menu[aria-expanded='true'] .top {
    transform: translateY(5px) rotate(45deg);
  }

  .menu[aria-expanded='true'] .mid {
    opacity: 0;
  }

  .menu[aria-expanded='true'] .bot {
    transform: translateY(-5px) rotate(-45deg);
  }

  @media (max-width: 720px) {
    nav {
      flex-wrap: wrap;
    }

    .menu {
      display: block;
    }

    ul {
      display: none;
      flex-basis: 100%;
      flex-direction: column;
      align-items: stretch;
      gap: 0;
      padding-top: 8px;
    }

    ul.open {
      display: flex;
    }

    ul li a:not(.btn) {
      display: block;
      padding: 12px 0;
      font-size: 17px;
      border-top: 1px solid rgb(255 255 255 / 0.12);
    }

    ul li:last-child {
      padding-top: 12px;
    }
  }
</style>
