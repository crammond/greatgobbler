<script lang="ts">
  import MovedTo from '#lib/components/MovedTo.svelte';

  let { data } = $props();
</script>

<MovedTo href={data.href} name="The course map" />
