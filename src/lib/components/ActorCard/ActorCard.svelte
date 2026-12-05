<script lang="ts">
  import { resolve } from '$app/paths';
  import { imageUrl } from '#lib/helpers/tmdb-images.ts';
  import type { CastMember } from '#lib/types/tmdb/index.ts';

  interface Props {
    actor: CastMember;
  }
  let { actor }: Props = $props();
  let profileUrl = $derived(imageUrl({ path: actor.profile_path }));
</script>

<article class="group relative flex flex-col gap-2">
  <div
    class="relative aspect-2/3 overflow-hidden rounded-md bg-muted shadow-lg ring-1 shadow-black/40 ring-foreground/10 transition group-hover:scale-105 group-has-focus-visible:scale-105"
  >
    {#if profileUrl}
      <img src={profileUrl} alt="" class="absolute inset-0 h-full w-full object-cover" />
    {:else}
      <div
        class="flex h-full items-center justify-center text-5xl text-muted-foreground/40"
        aria-hidden="true"
      >
        👤
      </div>
    {/if}
  </div>

  <div class="flex flex-col">
    <h3 class="truncate text-sm font-semibold md:text-base">{actor.name}</h3>
    <p class="line-clamp-2 text-xs text-muted-foreground md:text-sm">
      {actor.character}
    </p>
    <a
      href={resolve('/person/[id=id]', { id: String(actor.id) })}
      class="mt-2 block truncate rounded-md bg-foreground/10 px-3 py-1.5 text-center text-sm font-semibold text-foreground transition group-hover:bg-primary group-hover:text-primary-foreground after:absolute after:inset-0 after:rounded-md focus-visible:bg-primary focus-visible:text-primary-foreground focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary"
    >
      Bekijk {actor.name}
    </a>
  </div>
</article>
