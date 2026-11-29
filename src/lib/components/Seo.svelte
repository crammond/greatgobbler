<script lang="ts">
  let { title, description }: { title?: string; description?: string } = $props();

  const defaultTitle = 'Great Gobbler 5K';

  const defaultDescription =
    "Nashua's Thanksgiving morning 5K since 2003, in support of Nashua North and South cross country and track. Results from every year, and the sponsors who make it possible.";

  let fullTitle = $derived(title ? `${title} | ${defaultTitle}` : defaultTitle);
  let metaDescription = $derived(description || defaultDescription);
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={metaDescription} />
  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={metaDescription} />
</svelte:head>
