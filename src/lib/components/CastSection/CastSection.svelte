<script lang="ts">
  import { ActorCard } from '#lib/components/ActorCard/index.ts';
  import type { CastMember } from '#lib/types/tmdb/index.ts';

  interface Props {
    actors: CastMember[];
  }
  let { actors }: Props = $props();
</script>

{#if actors.length}
  <section class="mx-auto flex max-w-7xl flex-col gap-5 px-6 pt-4 pb-16 md:px-12">
    <h2 class="text-2xl font-bold tracking-tight md:text-3xl">Cast</h2>

    <ul class="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {#each actors as actor (actor.credit_id)}
        <li>
          <ActorCard {actor} />
        </li>
      {/each}
    </ul>
  </section>
{/if}
