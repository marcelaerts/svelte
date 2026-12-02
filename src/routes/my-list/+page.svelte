<script lang="ts">
  import ListXIcon from '@lucide/svelte/icons/list-x';
  import { onMount } from 'svelte';
  import { EmptyState } from '#lib/components/EmptyState/index.ts';
  import { MediaGrid } from '#lib/components/MediaGrid/index.ts';
  import { SITE_NAME } from '#lib/constants.ts';
  import { myList } from '#lib/state/my-list.svelte.ts';

  let isMounted = $state(false);

  onMount(() => {
    isMounted = true;
  });
</script>

<svelte:head>
  <title>Mijn lijst · {SITE_NAME}</title>
</svelte:head>

<section class="grid grid-cols-1 gap-10 px-6 py-8 md:px-12">
  <h1 class="text-3xl font-bold tracking-tight md:text-4xl">Mijn lijst</h1>
  {#if myList.items.length}
    <h2 class="-mt-8 text-sm font-medium text-muted-foreground md:text-base">
      {myList.items.length}
      {myList.items.length === 1 ? 'titel' : 'titels'}
    </h2>
  {/if}
  <MediaGrid items={myList.items}>
    {#snippet empty()}
      {#if isMounted}
        <EmptyState
          description="Voeg films en series toe om ze hier terug te zien."
          icon={ListXIcon}
          title="Mijn lijst is leeg"
        />
      {/if}
    {/snippet}
  </MediaGrid>
</section>
