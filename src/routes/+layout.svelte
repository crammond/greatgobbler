<script lang="ts">
  import { page } from '$app/state';
  import favicon from '#lib/assets/favicon.ico';
  import Footer from '#lib/components/Footer.svelte';
  import Header from '#lib/components/Header.svelte';
  import Seo from '#lib/components/Seo.svelte';
  import '@fontsource-variable/fraunces/opsz.css';
  import '@fontsource-variable/inter';
  import './layout.css';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" sizes="16x16" href={favicon} />
</svelte:head>

<Seo title={page.data.meta?.title} description={page.data.meta?.description} />

<a class="skip" href="#main">Skip to content</a>
<Header />
<main id="main" tabindex="-1">
  {@render children()}
</main>
<Footer />
