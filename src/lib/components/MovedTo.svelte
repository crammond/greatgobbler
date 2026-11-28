<script lang="ts">
  // Old pages whose content now lives on RunSignup. The prerendered HTML forwards
  // visitors (and search engines, via the canonical link) to the new location; the link is a fallback.
  let { href, name }: { href: string; name: string } = $props();
</script>

<svelte:head>
  <meta http-equiv="refresh" content={`0; url=${href}`} />
  <link rel="canonical" {href} />
</svelte:head>

<div class="wrap page-head">
  <div class="eyebrow">This page has moved</div>
  <h1>{name} is on RunSignup</h1>
  <p>
    Taking you there now. If nothing happens,
    <a {href} rel="external">go to {name} on RunSignup</a>.
  </p>
</div>
