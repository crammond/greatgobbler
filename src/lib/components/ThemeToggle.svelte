<script lang="ts">
  import { onMount } from 'svelte';

  type Theme = 'light' | 'dark' | 'system';
  const KEY = 'theme';

  const options: { value: Theme; label: string; icon: string }[] = [
    {
      value: 'light',
      label: 'Light',
      icon: 'M12 4V2M12 22v-2M4 12H2M22 12h-2M6.3 6.3 4.9 4.9M19.1 19.1l-1.4-1.4M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z'
    },
    { value: 'dark', label: 'Dark', icon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z' },
    { value: 'system', label: 'System', icon: 'M3 5h18v11H3zM8 20h8M12 16v4' }
  ];

  let theme = $state<Theme>('system');

  // app.html applies any saved choice to <html data-theme> before paint; read it back from there.
  onMount(() => {
    const current = document.documentElement.dataset.theme;
    if (current === 'light' || current === 'dark') theme = current;
  });

  function choose(value: Theme) {
    theme = value;
    const root = document.documentElement;
    if (value === 'system') delete root.dataset.theme;
    else root.dataset.theme = value;
    // Keep the browser's own hint in step, so its default canvas matches too.
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) meta.content = value === 'system' ? 'light dark' : value;
    try {
      if (value === 'system') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, value);
    } catch {
      // Storage blocked (e.g. some private modes): the choice still applies for this page.
    }
  }
</script>

<div class="toggle" role="group" aria-label="Colour theme">
  {#each options as o (o.value)}
    <button type="button" aria-pressed={theme === o.value} onclick={() => choose(o.value)}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d={o.icon} /></svg>
      <span>{o.label}</span>
    </button>
  {/each}
</div>

<style>
  .toggle {
    display: inline-flex;
    gap: 2px;
    padding: 3px;
    border-radius: 999px;
    background: rgb(255 255 255 / 0.1);
  }

  button {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font: inherit;
    font-size: 13px;
    color: inherit;
    background: transparent;
    border: 0;
    border-radius: 999px;
    padding: 5px 10px;
    cursor: pointer;
  }

  button:hover {
    color: #fff;
  }

  button[aria-pressed='true'] {
    background: rgb(255 255 255 / 0.9);
    color: var(--footer);
  }

  path {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
</style>
