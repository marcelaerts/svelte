<script lang="ts">
  import SearchXIcon from '@lucide/svelte/icons/search-x';
  import { EmptyState } from '#lib/components/EmptyState/index.ts';
  import { MediaGrid } from '#lib/components/MediaGrid/index.ts';
  import { SITE_NAME } from '#lib/constants.ts';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>Zoeken · {SITE_NAME}</title>
</svelte:head>

<section class="grid grid-cols-1 gap-10 px-6 py-8 md:px-12">
  <h1 class="text-3xl font-bold tracking-tight md:text-4xl">
    {#if data.searchValue}
      <span class="text-muted-foreground">Resultaten voor</span>
      <span class="text-primary">“{data.searchValue}”</span>
    {:else}
      Waar ben je naar op zoek?
    {/if}
  </h1>
  {#if data.results.length}
    <h2 class="-mt-8 text-sm font-medium text-muted-foreground md:text-base">
      {data.results.length}
      {data.results.length === 1 ? 'resultaat' : 'resultaten'}
    </h2>
  {/if}
  <MediaGrid items={data.results}>
    {#snippet empty()}
      {#if data.searchValue}
        <EmptyState
          description="Controleer de spelling of probeer een andere zoekterm."
          icon={SearchXIcon}
          title="Geen resultaten gevonden"
        />
      {/if}
    {/snippet}
  </MediaGrid>
</section>
