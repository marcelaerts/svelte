<script lang="ts">
  import ClapperboardIcon from '@lucide/svelte/icons/clapperboard';
  import { EmptyState } from '#lib/components/EmptyState/index.ts';
  import { MediaGrid } from '#lib/components/MediaGrid/index.ts';
  import { SITE_NAME } from '#lib/constants.ts';
  import { formatDate } from '#lib/helpers/date-utils.ts';
  import { imageUrl } from '#lib/helpers/tmdb-images.ts';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
  let credits = $derived(data.credits);
  let person = $derived(data.person);
  let profileUrl = $derived(imageUrl({ path: person.profile_path }));

  let birthdayLabel = $derived(formatDate(person.birthday));
</script>

<svelte:head>
  <title>{person.name} · {SITE_NAME}</title>

  {#if person.biography}
    <meta name="description" content={person.biography} />
  {/if}
</svelte:head>

<div class="mx-auto flex max-w-7xl flex-col gap-16 px-6 py-8 md:px-12 md:py-12">
  <section class="flex flex-col gap-8 md:flex-row md:items-start md:gap-12 lg:gap-16">
    <div
      class="relative aspect-2/3 w-48 shrink-0 overflow-hidden rounded-md bg-muted shadow-[0_40px_80px_-20px_rgb(0_0_0/0.95),0_20px_30px_-10px_rgb(0_0_0/0.7)] ring-1 ring-foreground/15 md:w-64 lg:w-72"
    >
      {#if profileUrl}
        <img src={profileUrl} alt={person.name} class="h-full w-full object-cover" />
      {:else}
        <div
          class="flex h-full items-center justify-center text-6xl text-muted-foreground/40"
          aria-hidden="true"
        >
          👤
        </div>
      {/if}
    </div>

    <div class="flex max-w-3xl flex-col gap-5">
      <h1 class="text-4xl leading-[1.05] font-extrabold tracking-tight text-balance md:text-6xl">
        {person.name}
      </h1>

      {#if birthdayLabel}
        <p class="text-sm font-medium text-foreground/80 md:text-base">
          Geboren op {birthdayLabel}
        </p>
      {/if}

      {#if person.biography}
        <p
          class="max-w-prose text-base leading-relaxed text-pretty whitespace-pre-line text-foreground/85 md:text-lg"
        >
          {person.biography}
        </p>
      {/if}
    </div>
  </section>

  <section class="flex flex-col gap-5">
    <h2 class="text-2xl font-bold tracking-tight md:text-3xl">Bekend van</h2>
    <MediaGrid items={credits}>
      {#snippet empty()}
        <EmptyState
          description="Er zijn (nog) geen films of series van deze persoon bekend."
          icon={ClapperboardIcon}
          title="Geen films of series gevonden"
        />
      {/snippet}
    </MediaGrid>
  </section>
</div>
