<script lang="ts">
  import northLogo from '#lib/assets/titan_logo.png';
  import southLogo from '#lib/assets/panther_logo.png';
  import ThemeToggle from '#lib/components/ThemeToggle.svelte';
  import { links } from '#lib/race.ts';
</script>

<footer>
  <svg viewBox="0 0 1000 46" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 26 C 140 6, 260 44, 400 24 S 640 4, 780 24 S 920 40, 1000 22 L 1000 46 L 0 46 Z" />
  </svg>
  <div class="band">
    <div class="wrap">
      <p>
        Questions?
        <a href={links.contact} target="_blank" rel="external noopener noreferrer">
          Contact us on RunSignup
        </a>
        · Follow us on
        <a href={links.facebook} target="_blank" rel="external noopener noreferrer">Facebook</a>
      </p>
      <p class="schools">
        Supporting Nashua North and South cross country and track
        <img src={northLogo} alt="Nashua High School North" width="34" height="34" loading="lazy" />
        <img src={southLogo} alt="Nashua High School South" width="34" height="34" loading="lazy" />
      </p>
      <div class="theme"><ThemeToggle /></div>
    </div>
  </div>
</footer>

<style>
  footer {
    --focus: #fff;
    margin-top: 80px;
  }

  svg {
    display: block;
    width: 100%;
    height: 46px;
    margin-bottom: -1px;
  }

  svg path {
    fill: var(--footer);
  }

  .band {
    background: var(--footer);
    color: var(--footer-ink);
    font-size: 14px;
    padding: 18px 0 44px;
  }

  .band .wrap {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  p {
    margin: 0;
  }

  a {
    color: #fff;
  }

  .theme {
    flex-basis: 100%;
    padding-top: 14px;
    border-top: 1px solid rgb(255 255 255 / 0.12);
  }

  .schools {
    display: flex;
    align-items: center;
    gap: 10px;
  }
</style>
