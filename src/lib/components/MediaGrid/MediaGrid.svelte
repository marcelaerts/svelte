<script lang="ts">
  import type { Snippet } from 'svelte';
  import { MediaCard } from '#lib/components/MediaCard/index.ts';
  import type { MediaItem } from '#lib/types/media.ts';

  interface Props {
    items: MediaItem[];
    empty?: Snippet;
  }

  let { empty, items }: Props = $props();
</script>

<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7">
  {#each items as item (`${item.type}+${item.id}`)}
    <MediaCard {item} />
  {:else}
    {@render empty?.()}
  {/each}
</div>
